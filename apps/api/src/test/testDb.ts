import { Client } from "pg";
import { config } from "../config.js";
import { applyMigrations } from "../db/migrate.js";

const DUPLICATE_DATABASE = "42P04";

function quoteIdent(name: string): string {
  return `"${name.replace(/"/g, '""')}"`;
}

async function ensureDatabaseExists(connectionString: string) {
  const target = new URL(connectionString);
  const dbName = target.pathname.slice(1);
  const maintenance = new URL(connectionString);
  maintenance.pathname = "/postgres";

  const client = new Client({ connectionString: maintenance.toString() });
  await client.connect();
  try {
    await client.query(`CREATE DATABASE ${quoteIdent(dbName)}`);
  } catch (err) {
    const code = err instanceof Error && "code" in err ? (err as { code?: string }).code : undefined;
    if (code !== DUPLICATE_DATABASE) throw err;
  } finally {
    await client.end();
  }
}

/** Creates the test database (if needed) and brings it up to date. Idempotent. */
export async function setupTestDb() {
  await ensureDatabaseExists(config.databaseUrl);
  await applyMigrations(config.databaseUrl, { quiet: true });
}

/** Clears request data between tests while keeping the seeded users/leave_types. */
export async function resetTestData() {
  const client = new Client({ connectionString: config.databaseUrl });
  await client.connect();
  await client.query("TRUNCATE leave_requests RESTART IDENTITY");
  await client.end();
}
