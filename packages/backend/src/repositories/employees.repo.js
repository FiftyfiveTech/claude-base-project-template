import { pool } from "../db/pool.js";

export async function findByEmail(email) {
  const { rows } = await pool.query(
    "SELECT id, name, email, role, manager_id FROM employees WHERE email = $1",
    [email],
  );
  return rows[0] ?? null;
}

export async function findById(id) {
  const { rows } = await pool.query(
    "SELECT id, name, email, role, manager_id FROM employees WHERE id = $1",
    [id],
  );
  return rows[0] ?? null;
}

export async function findDirectReportIds(managerId) {
  const { rows } = await pool.query("SELECT id FROM employees WHERE manager_id = $1", [
    managerId,
  ]);
  return rows.map((r) => r.id);
}
