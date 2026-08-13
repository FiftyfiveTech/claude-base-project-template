import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "pg";
import { config } from "../config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATIONS_DIR = path.join(__dirname, "..", "..", "migrations");

async function run() {
  const client = new Client({ connectionString: config.databaseUrl });
  await client.connect();

  const { rows } = await client.query<{ name: string }>(
    "SELECT name FROM schema_migrations ORDER BY applied_at DESC LIMIT 1",
  );

  if (rows.length === 0) {
    console.log("No migrations to roll back.");
    await client.end();
    return;
  }

  const upFile = rows[0].name;
  const downFile = upFile.replace(/\.up\.sql$/, ".down.sql");
  const sql = await readFile(path.join(MIGRATIONS_DIR, downFile), "utf8");

  console.log(`Rolling back ${upFile}`);
  await client.query("BEGIN");
  try {
    await client.query(sql);
    await client.query("DELETE FROM schema_migrations WHERE name = $1", [upFile]);
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  }

  await client.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
