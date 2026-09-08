import { expect, test } from "@playwright/test";

// One browser-driven smoke test for the Must-slice golden path. Uses the
// Unpaid leave type deliberately (it has no quota) so the spec stays
// repeatable against a real, persistent dev database without depleting a
// seeded balance run over run. Edge cases (AC-3/AC-4 refusals, AC-8 conflict,
// role-gated 403s) are already covered by
// apps/api/src/test/leaveRequests.integration.test.ts — this spec's only job
// is proving the real browser flow works end to end.
// A random future date, distinct on every run, so re-running this spec
// against a real persistent dev database never collides with a request a
// previous run left behind (Unpaid has no quota, so it's always submittable
// regardless of how many prior runs' rows still exist).
function randomFutureDate(): string {
  const daysOut = 3650 + Math.floor(Math.random() * 3650);
  const date = new Date(Date.now() + daysOut * 24 * 60 * 60 * 1000);
  return date.toISOString().slice(0, 10);
}

test("employee submits a request and the manager approves it", async ({ page }) => {
  const date = randomFutureDate();

  await page.goto("/");

  await page.getByLabel("Email").fill("arjun.rao@leavedesk.example");
  await page.getByLabel("Password").fill("anything");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByRole("heading", { name: "Your leave" })).toBeVisible();

  await page.getByRole("button", { name: "+ Apply for Leave" }).click();
  await page.getByLabel("Leave type").selectOption({ label: "Unpaid" });
  await page.getByLabel("Start date").fill(date);
  await page.getByLabel("End date").fill(date);
  await page.getByLabel("Reason").fill("E2E golden path");
  await page.getByRole("button", { name: "Submit Request" }).click();

  await expect(page.getByText(`${date} → ${date}`)).toBeVisible();

  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Sign out" }).click();

  await page.getByLabel("Email").fill("ananya.verma@leavedesk.example");
  await page.getByLabel("Password").fill("anything");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByRole("heading", { name: "Approvals" })).toBeVisible();
  // .border-line-2 is the per-request row's own class (not shared by any
  // ancestor container), so scoping on it plus the unique date reliably
  // finds this one row even if other pending requests exist in the queue.
  const queueRow = page.locator(".border-line-2", { hasText: date });
  await queueRow.getByRole("button", { name: "Approve" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Approve" }).click();

  await expect(queueRow).not.toBeVisible();
});
