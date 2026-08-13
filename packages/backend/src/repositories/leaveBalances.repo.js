import { pool } from "../db/pool.js";

export async function findForEmployeeYear(employeeId, year) {
  const { rows } = await pool.query(
    `SELECT lb.id, lb.leave_type_id, lt.name AS leave_type_name, lb.year,
            lb.total_days, lb.used_days
     FROM leave_balances lb
     JOIN leave_types lt ON lt.id = lb.leave_type_id
     WHERE lb.employee_id = $1 AND lb.year = $2
     ORDER BY lt.name`,
    [employeeId, year],
  );
  return rows;
}

export async function findOneForUpdate(client, employeeId, leaveTypeId, year) {
  const { rows } = await client.query(
    `SELECT id, total_days, used_days FROM leave_balances
     WHERE employee_id = $1 AND leave_type_id = $2 AND year = $3
     FOR UPDATE`,
    [employeeId, leaveTypeId, year],
  );
  return rows[0] ?? null;
}

export async function incrementUsedDays(client, balanceId, days) {
  await client.query("UPDATE leave_balances SET used_days = used_days + $1 WHERE id = $2", [
    days,
    balanceId,
  ]);
}

export async function decrementUsedDays(client, balanceId, days) {
  await client.query("UPDATE leave_balances SET used_days = used_days - $1 WHERE id = $2", [
    days,
    balanceId,
  ]);
}
