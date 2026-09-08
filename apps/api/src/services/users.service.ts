import { pool } from "../db/pool.js";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "employee" | "manager";
}

export async function findUserById(id: number): Promise<User | null> {
  const result = await pool.query<User>(
    "SELECT id, name, email, role FROM users WHERE id = $1",
    [id],
  );
  return result.rows[0] ?? null;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const result = await pool.query<User>(
    "SELECT id, name, email, role FROM users WHERE email = $1",
    [email],
  );
  return result.rows[0] ?? null;
}
