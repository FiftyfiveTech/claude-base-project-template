import "dotenv/config";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "pg";
import { config } from "../config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATIONS_DIR = path.join(__dirname, "..", "..", "migrations");

// Exported so test setup (src/test/testDb.ts) can apply the same migrations
// against a separate test database without duplicating this logic.
export async function applyMigrations(connectionString: string, options: { quiet?: boolean } = {}) {
  const log = options.quiet ? () => {} : console.log;
  const client = new Client({ connectionString });
  await client.connect();

  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);

  const applied = new Set(
    (await client.query("SELECT name FROM schema_migrations")).rows.map((r) => r.name as string),
  );

  const files = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".up.sql")).sort();

  for (const file of files) {
    if (applied.has(file)) continue;
    const sql = await readFile(path.join(MIGRATIONS_DIR, file), "utf8");
    log(`Applying migration ${file}`);
    await client.query("BEGIN");
    try {
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    }
  }

  log("Migrations up to date.");
  await client.end();
}

async function isMainModule() {
  return path.resolve(process.argv[1] ?? "") === path.resolve(fileURLToPath(import.meta.url));
}

if (await isMainModule()) {
  applyMigrations(config.databaseUrl).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
