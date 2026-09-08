import { pool } from "../db/pool.js";

export interface LeaveType {
  id: number;
  name: string;
  defaultDaysPerYear: number | null;
}

export async function listLeaveTypes(): Promise<LeaveType[]> {
  const result = await pool.query<{ id: number; name: string; default_days_per_year: number | null }>(
    "SELECT id, name, default_days_per_year FROM leave_types ORDER BY id",
  );
  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    defaultDaysPerYear: row.default_days_per_year,
  }));
}
