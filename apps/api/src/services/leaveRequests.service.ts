import { ConflictError, NotFoundError, ValidationError } from "../errors.js";
import { pool } from "../db/pool.js";
import { calculateDayCount, formatShortfallMessage, isValidDateString } from "./leaveRequests.logic.js";

export interface Balance {
  leaveTypeId: number;
  leaveTypeName: string;
  defaultDaysPerYear: number | null;
  used: number;
  /** null for a no-quota type (Unpaid) — there is nothing to run out of. */
  remaining: number | null;
}

export interface LeaveRequestRow {
  id: number;
  employeeId: number;
  employeeName: string;
  leaveTypeId: number;
  leaveTypeName: string;
  startDate: string;
  endDate: string;
  dayCount: number;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  managerComment: string | null;
  createdAt: string;
  decidedAt: string | null;
}

const STATUSES = ["PENDING", "APPROVED", "REJECTED"] as const;
type Status = (typeof STATUSES)[number];

function isStatus(value: unknown): value is Status {
  return typeof value === "string" && (STATUSES as readonly string[]).includes(value);
}

export async function getBalancesForEmployee(employeeId: number): Promise<Balance[]> {
  const result = await pool.query<{
    leave_type_id: number;
    name: string;
    default_days_per_year: number | null;
    used: string;
  }>(
    `SELECT lt.id AS leave_type_id, lt.name, lt.default_days_per_year,
            COALESCE(SUM(lr.day_count), 0) AS used
     FROM leave_types lt
     LEFT JOIN leave_requests lr
       ON lr.leave_type_id = lt.id AND lr.employee_id = $1 AND lr.status = 'APPROVED'
     GROUP BY lt.id, lt.name, lt.default_days_per_year
     ORDER BY lt.id`,
    [employeeId],
  );
  return result.rows.map((row) => {
    const used = Number(row.used);
    return {
      leaveTypeId: row.leave_type_id,
      leaveTypeName: row.name,
      defaultDaysPerYear: row.default_days_per_year,
      used,
      remaining: row.default_days_per_year === null ? null : row.default_days_per_year - used,
    };
  });
}

/** The snake_case shape every query below selects; `mapRow` is the only reader. */
interface LeaveRequestDbRow {
  id: number;
  employee_id: number;
  employee_name: string;
  leave_type_id: number;
  leave_type_name: string;
  start_date: string;
  end_date: string;
  day_count: number;
  reason: string;
  status: Status;
  manager_comment: string | null;
  created_at: string;
  decided_at: string | null;
}

// Shared by the INSERT and the UPDATE below so a written row comes back in the
// same shape the list query produces, without a follow-up lookup per name.
const RETURNING_COLUMNS = `id, employee_id,
     (SELECT name FROM users WHERE users.id = leave_requests.employee_id) AS employee_name,
     leave_type_id,
     (SELECT name FROM leave_types WHERE leave_types.id = leave_requests.leave_type_id)
       AS leave_type_name,
     start_date, end_date, day_count, reason, status, manager_comment, created_at, decided_at`;

function mapRow(row: LeaveRequestDbRow): LeaveRequestRow {
  return {
    id: row.id,
    employeeId: row.employee_id,
    employeeName: row.employee_name,
    leaveTypeId: row.leave_type_id,
    leaveTypeName: row.leave_type_name,
    startDate: row.start_date,
    endDate: row.end_date,
    dayCount: row.day_count,
    reason: row.reason,
    status: row.status,
    managerComment: row.manager_comment,
    createdAt: row.created_at,
    decidedAt: row.decided_at,
  };
}

export interface SubmitLeaveRequestInput {
  employeeId: number;
  leaveTypeId: number;
  startDate: string;
  endDate: string;
  reason: string;
}

export async function submitLeaveRequest(input: SubmitLeaveRequestInput): Promise<LeaveRequestRow> {
  const { employeeId, leaveTypeId, startDate, endDate, reason } = input;

  if (!reason.trim()) {
    throw new ValidationError("A reason is required.");
  }
  if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
    throw new ValidationError("Dates must be valid calendar dates in YYYY-MM-DD format.");
  }
  if (endDate < startDate) {
    // AC-3
    throw new ValidationError("End date must be on or after the start date.");
  }

  const balances = await getBalancesForEmployee(employeeId);
  const balance = balances.find((b) => b.leaveTypeId === leaveTypeId);
  if (!balance) {
    throw new ValidationError("Unknown leave type.");
  }

  const dayCount = calculateDayCount(startDate, endDate);

  if (balance.remaining !== null && dayCount > balance.remaining) {
    // AC-4
    throw new ValidationError(
      formatShortfallMessage({
        requested: dayCount,
        typeName: balance.leaveTypeName,
        remaining: balance.remaining,
      }),
    );
  }

  const result = await pool.query<LeaveRequestDbRow>(
    `INSERT INTO leave_requests
       (employee_id, leave_type_id, start_date, end_date, day_count, reason)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${RETURNING_COLUMNS}`,
    [employeeId, leaveTypeId, startDate, endDate, dayCount, reason.trim()],
  );

  return mapRow(result.rows[0]);
}

export interface ListLeaveRequestsInput {
  scope: "mine" | "team";
  employeeId: number;
  status?: string;
}

export async function listLeaveRequests(input: ListLeaveRequestsInput): Promise<LeaveRequestRow[]> {
  if (input.status !== undefined && !isStatus(input.status)) {
    throw new ValidationError(`Unknown status filter: ${input.status}`);
  }

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (input.scope === "mine") {
    params.push(input.employeeId);
    conditions.push(`lr.employee_id = $${params.length}`);
  }
  if (input.status) {
    params.push(input.status);
    conditions.push(`lr.status = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query<LeaveRequestDbRow>(
    `SELECT lr.id, lr.employee_id, u.name AS employee_name, lr.leave_type_id,
            lt.name AS leave_type_name, lr.start_date, lr.end_date, lr.day_count,
            lr.reason, lr.status, lr.manager_comment, lr.created_at, lr.decided_at
     FROM leave_requests lr
     JOIN users u ON u.id = lr.employee_id
     JOIN leave_types lt ON lt.id = lr.leave_type_id
     ${where}
     ORDER BY lr.created_at DESC`,
    params,
  );
  return result.rows.map(mapRow);
}

export async function decideLeaveRequest(
  id: number,
  decision: "APPROVED" | "REJECTED",
  managerId: number,
  comment?: string,
): Promise<LeaveRequestRow> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Row-level lock: closes the AC-8 race for two decisions on *this*
    // request. `FOR UPDATE` blocks a concurrent decision on the same row
    // until this transaction commits or rolls back, rather than racing two
    // unlocked reads.
    const current = await client.query<{
      employee_id: number;
      leave_type_id: number;
      day_count: number;
      status: Status;
    }>(
      "SELECT employee_id, leave_type_id, day_count, status FROM leave_requests WHERE id = $1 FOR UPDATE",
      [id],
    );
    if (!current.rows[0]) {
      throw new NotFoundError("Leave request not found.");
    }
    const target = current.rows[0];
    if (target.status !== "PENDING") {
      // AC-8: already decided.
      throw new ConflictError(
        `This request is already ${target.status.toLowerCase()} and cannot be changed.`,
      );
    }

    if (decision === "APPROVED") {
      // Re-check the balance at the moment it's actually consumed, not just
      // at submission: AC-4's shortfall check on its own only guards a
      // single submission against balance already APPROVED at that instant.
      // Two independent PENDING requests for the same type can each pass
      // that check individually and later both be approved — without this,
      // the second approval would silently push the balance negative.
      const type = await client.query<{ name: string; default_days_per_year: number | null }>(
        "SELECT name, default_days_per_year FROM leave_types WHERE id = $1",
        [target.leave_type_id],
      );
      const used = await client.query<{ used: string }>(
        `SELECT COALESCE(SUM(day_count), 0) AS used FROM leave_requests
         WHERE employee_id = $1 AND leave_type_id = $2 AND status = 'APPROVED'`,
        [target.employee_id, target.leave_type_id],
      );
      const quota = type.rows[0].default_days_per_year;
      if (quota !== null) {
        const remaining = quota - Number(used.rows[0].used);
        if (target.day_count > remaining) {
          throw new ValidationError(
            formatShortfallMessage({
              requested: target.day_count,
              typeName: type.rows[0].name,
              remaining,
            }),
          );
        }
      }
    }

    const result = await client.query<LeaveRequestDbRow>(
      `UPDATE leave_requests
       SET status = $2, decided_by = $3, decided_at = now(), manager_comment = $4
       WHERE id = $1
       RETURNING ${RETURNING_COLUMNS}`,
      [id, decision, managerId, comment?.trim() || null],
    );

    await client.query("COMMIT");

    return mapRow(result.rows[0]);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
