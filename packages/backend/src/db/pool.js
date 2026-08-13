import { Pool } from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required — set it in packages/backend/.env");
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
