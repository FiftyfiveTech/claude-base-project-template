import { ConflictError, NotFoundError, ValidationError } from "../errors.js";
import { pool } from "../db/pool.js";
import { calculateDayCount, formatShortfallMessage } from "./leaveRequests.logic.js";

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

function mapRow(row: Record<string, unknown>): LeaveRequestRow {
  return {
    id: row.id as number,
    employeeId: row.employee_id as number,
    employeeName: row.employee_name as string,
    leaveTypeId: row.leave_type_id as number,
    leaveTypeName: row.leave_type_name as string,
    startDate: row.start_date as string,
    endDate: row.end_date as string,
    dayCount: row.day_count as number,
    reason: row.reason as string,
    status: row.status as Status,
    managerComment: (row.manager_comment as string | null) ?? null,
    createdAt: row.created_at as string,
    decidedAt: (row.decided_at as string | null) ?? null,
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

  const result = await pool.query(
    `INSERT INTO leave_requests
       (employee_id, leave_type_id, start_date, end_date, day_count, reason)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, employee_id, leave_type_id, start_date, end_date, day_count, reason,
               status, manager_comment, created_at, decided_at`,
    [employeeId, leaveTypeId, startDate, endDate, dayCount, reason.trim()],
  );

  return mapRow({
    ...result.rows[0],
    employee_name: (await pool.query("SELECT name FROM users WHERE id = $1", [employeeId])).rows[0]
      .name,
    leave_type_name: balance.leaveTypeName,
  });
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
  const result = await pool.query(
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

async function findRequestOrThrow(id: number): Promise<{ status: Status }> {
  const result = await pool.query<{ status: Status }>(
    "SELECT status FROM leave_requests WHERE id = $1",
    [id],
  );
  if (!result.rows[0]) {
    throw new NotFoundError("Leave request not found.");
  }
  return result.rows[0];
}

export async function decideLeaveRequest(
  id: number,
  decision: "APPROVED" | "REJECTED",
  managerId: number,
  comment?: string,
): Promise<LeaveRequestRow> {
  const result = await pool.query(
    `UPDATE leave_requests
     SET status = $2, decided_by = $3, decided_at = now(), manager_comment = $4
     WHERE id = $1 AND status = 'PENDING'
     RETURNING id, employee_id, leave_type_id, start_date, end_date, day_count, reason,
               status, manager_comment, created_at, decided_at`,
    [id, decision, managerId, comment?.trim() || null],
  );

  if (result.rowCount === 0) {
    // AC-8: either the request doesn't exist, or it's already been decided.
    const existing = await findRequestOrThrow(id);
    throw new ConflictError(
      `This request is already ${existing.status.toLowerCase()} and cannot be changed.`,
    );
  }

  const row = result.rows[0];
  const [employee, leaveType] = await Promise.all([
    pool.query("SELECT name FROM users WHERE id = $1", [row.employee_id]),
    pool.query("SELECT name FROM leave_types WHERE id = $1", [row.leave_type_id]),
  ]);

  return mapRow({
    ...row,
    employee_name: employee.rows[0].name,
    leave_type_name: leaveType.rows[0].name,
  });
}
