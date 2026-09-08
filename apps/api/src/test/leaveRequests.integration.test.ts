import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { pool } from "../db/pool.js";
import { resetTestData, setupTestDb } from "./testDb.js";

const app = createApp();

let employeeId: number;
let managerId: number;

async function loginAs(email: string) {
  const res = await request(app).post("/auth/login").send({ email, password: "unused" });
  expect(res.status).toBe(200);
  return res.body as { id: number; name: string; role: string };
}

beforeAll(async () => {
  await setupTestDb();
});

beforeEach(async () => {
  await resetTestData();
  employeeId = (await loginAs("arjun.rao@leavedesk.example")).id;
  managerId = (await loginAs("ananya.verma@leavedesk.example")).id;
});

afterAll(async () => {
  await pool.end();
});

describe("the Must-slice golden path", () => {
  it("rejects an unknown login email (cosmetic login, AC-1)", async () => {
    const res = await request(app).post("/auth/login").send({ email: "nobody@leavedesk.example" });
    expect(res.status).toBe(404);
  });

  it("lists all four leave types, Unpaid with no quota", async () => {
    const res = await request(app).get("/leave-types");
    expect(res.status).toBe(200);
    const unpaid = res.body.find((t: { name: string }) => t.name === "Unpaid");
    expect(unpaid.defaultDaysPerYear).toBeNull();
  });

  it("starts an employee with the full seeded balance", async () => {
    const res = await request(app).get("/me/balances").set("x-acting-user", String(employeeId));
    expect(res.status).toBe(200);
    const casual = res.body.find((b: { leaveTypeName: string }) => b.leaveTypeName === "Casual");
    expect(casual.remaining).toBe(10);
  });

  it("refuses a request whose end date precedes its start date (AC-3)", async () => {
    const res = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 1, startDate: "2026-08-10", endDate: "2026-08-09", reason: "Trip" });
    expect(res.status).toBe(400);
  });

  it("refuses a request exceeding the remaining balance and names the shortfall (AC-4)", async () => {
    const res = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 1, startDate: "2026-08-01", endDate: "2026-08-11", reason: "Trip" });
    expect(res.status).toBe(400);
    expect(res.body.error.message).toBe("Requested 11 day(s) of Casual; only 10 remaining.");
  });

  it("never refuses Unpaid for exceeding a balance (it has none)", async () => {
    const res = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 4, startDate: "2026-08-01", endDate: "2026-08-31", reason: "Unpaid trip" });
    expect(res.status).toBe(201);
  });

  it("rejects a malformed or non-existent date instead of crashing (AC-3)", async () => {
    const res = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 1, startDate: "2026-02-30", endDate: "2026-03-01", reason: "Trip" });
    expect(res.status).toBe(400);
  });

  it("re-checks the balance at approval, not just at submission (AC-4)", async () => {
    // Two individually-fine PENDING requests for the same quota'd type
    // (6 + 6 days against a 10-day Casual quota) must not both be approvable.
    const first = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 1, startDate: "2026-08-01", endDate: "2026-08-06", reason: "Trip 1" });
    const second = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 1, startDate: "2026-08-10", endDate: "2026-08-15", reason: "Trip 2" });
    expect(first.status).toBe(201);
    expect(second.status).toBe(201);

    const approveFirst = await request(app)
      .post(`/leave-requests/${first.body.id}/approve`)
      .set("x-acting-user", String(managerId));
    expect(approveFirst.status).toBe(200);

    const approveSecond = await request(app)
      .post(`/leave-requests/${second.body.id}/approve`)
      .set("x-acting-user", String(managerId));
    expect(approveSecond.status).toBe(400);
    expect(approveSecond.body.error.message).toBe("Requested 6 day(s) of Casual; only 4 remaining.");

    const balances = await request(app).get("/me/balances").set("x-acting-user", String(employeeId));
    const casual = balances.body.find((b: { leaveTypeName: string }) => b.leaveTypeName === "Casual");
    expect(casual.used).toBe(6);
  });

  it("runs the full submit -> queue -> approve -> balance path, and blocks re-deciding (AC-2,5,6,8,9)", async () => {
    const submit = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 1, startDate: "2026-08-10", endDate: "2026-08-14", reason: "Family trip" });
    expect(submit.status).toBe(201);
    expect(submit.body.status).toBe("PENDING");
    const requestId = submit.body.id;

    // AC-5: an employee cannot see the team queue.
    const forbidden = await request(app)
      .get("/leave-requests")
      .query({ scope: "team" })
      .set("x-acting-user", String(employeeId));
    expect(forbidden.status).toBe(403);

    // AC-5: an employee only ever sees their own history.
    const mine = await request(app)
      .get("/leave-requests")
      .query({ scope: "mine" })
      .set("x-acting-user", String(employeeId));
    expect(mine.body.map((r: { id: number }) => r.id)).toEqual([requestId]);

    const queue = await request(app)
      .get("/leave-requests")
      .query({ scope: "team", status: "PENDING" })
      .set("x-acting-user", String(managerId));
    expect(queue.status).toBe(200);
    expect(queue.body.map((r: { id: number }) => r.id)).toContain(requestId);

    // Only a manager may approve.
    const employeeApproves = await request(app)
      .post(`/leave-requests/${requestId}/approve`)
      .set("x-acting-user", String(employeeId));
    expect(employeeApproves.status).toBe(403);

    const approve = await request(app)
      .post(`/leave-requests/${requestId}/approve`)
      .set("x-acting-user", String(managerId));
    expect(approve.status).toBe(200);
    expect(approve.body.status).toBe("APPROVED");

    // AC-6: balance decremented by the day count (5 days).
    const balances = await request(app).get("/me/balances").set("x-acting-user", String(employeeId));
    const casual = balances.body.find((b: { leaveTypeName: string }) => b.leaveTypeName === "Casual");
    expect(casual.used).toBe(5);
    expect(casual.remaining).toBe(5);

    // AC-8: an already-decided request cannot be decided again.
    const reapprove = await request(app)
      .post(`/leave-requests/${requestId}/approve`)
      .set("x-acting-user", String(managerId));
    expect(reapprove.status).toBe(409);
  });

  it("rejects with a comment and leaves the balance unchanged (AC-7), filterable by status (AC-9)", async () => {
    const submit = await request(app)
      .post("/leave-requests")
      .set("x-acting-user", String(employeeId))
      .send({ leaveTypeId: 2, startDate: "2026-09-01", endDate: "2026-09-01", reason: "Not feeling well" });
    const requestId = submit.body.id;

    const reject = await request(app)
      .post(`/leave-requests/${requestId}/reject`)
      .set("x-acting-user", String(managerId))
      .send({ comment: "Team is short-staffed that week." });
    expect(reject.status).toBe(200);
    expect(reject.body.status).toBe("REJECTED");
    expect(reject.body.managerComment).toBe("Team is short-staffed that week.");

    const balances = await request(app).get("/me/balances").set("x-acting-user", String(employeeId));
    const sick = balances.body.find((b: { leaveTypeName: string }) => b.leaveTypeName === "Sick");
    expect(sick.used).toBe(0);
    expect(sick.remaining).toBe(6);

    const rejected = await request(app)
      .get("/leave-requests")
      .query({ scope: "mine", status: "REJECTED" })
      .set("x-acting-user", String(employeeId));
    expect(rejected.body.map((r: { id: number }) => r.id)).toEqual([requestId]);
  });
});
