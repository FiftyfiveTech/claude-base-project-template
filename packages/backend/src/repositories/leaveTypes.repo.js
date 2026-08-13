import { pool } from "../db/pool.js";

export async function findAll() {
  const { rows } = await pool.query(
    "SELECT id, name, default_days_per_year FROM leave_types ORDER BY name",
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    "SELECT id, name, default_days_per_year FROM leave_types WHERE id = $1",
    [id],
  );
  return rows[0] ?? null;
}
