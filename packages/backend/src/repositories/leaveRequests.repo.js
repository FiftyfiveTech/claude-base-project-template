import { pool } from "../db/pool.js";

const LIST_COLUMNS = `
  lr.id, lr.employee_id, e.name AS employee_name, lr.leave_type_id,
  lt.name AS leave_type_name, lr.start_date, lr.end_date, lr.days_requested,
  lr.status, lr.reason, lr.decided_by, lr.decided_at, lr.created_at
`;

export async function findByEmployee(employeeId, { limit, offset }) {
  const { rows } = await pool.query(
    `SELECT ${LIST_COLUMNS}
     FROM leave_requests lr
     JOIN employees e ON e.id = lr.employee_id
     JOIN leave_types lt ON lt.id = lr.leave_type_id
     WHERE lr.employee_id = $1
     ORDER BY lr.created_at DESC
     LIMIT $2 OFFSET $3`,
    [employeeId, limit, offset],
  );
  return rows;
}

export async function findByEmployeeIds(employeeIds, { limit, offset }) {
  if (employeeIds.length === 0) return [];
  const { rows } = await pool.query(
    `SELECT ${LIST_COLUMNS}
     FROM leave_requests lr
     JOIN employees e ON e.id = lr.employee_id
     JOIN leave_types lt ON lt.id = lr.leave_type_id
     WHERE lr.employee_id = ANY($1::int[])
     ORDER BY lr.created_at DESC
     LIMIT $2 OFFSET $3`,
    [employeeIds, limit, offset],
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${LIST_COLUMNS}
     FROM leave_requests lr
     JOIN employees e ON e.id = lr.employee_id
     JOIN leave_types lt ON lt.id = lr.leave_type_id
     WHERE lr.id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function create(client, { employeeId, leaveTypeId, startDate, endDate, daysRequested, reason }) {
  const { rows } = await client.query(
    `INSERT INTO leave_requests
       (employee_id, leave_type_id, start_date, end_date, days_requested, reason)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [employeeId, leaveTypeId, startDate, endDate, daysRequested, reason ?? null],
  );
  return rows[0].id;
}

export async function setDecision(client, id, { status, decidedBy }) {
  await client.query(
    `UPDATE leave_requests
     SET status = $1, decided_by = $2, decided_at = now()
     WHERE id = $3`,
    [status, decidedBy, id],
  );
}
