import { pool } from "../db/pool.js";

export async function getHealth() {
  try {
    await pool.query("SELECT 1");
    return { status: "ok" as const };
  } catch {
    return { status: "unavailable" as const };
  }
}
