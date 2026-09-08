import { Pool, types } from "pg";
import { config } from "../config.js";

// node-postgres's default DATE (OID 1082) parser returns a JS Date built from
// the value at local-timezone midnight, which then serializes back out
// shifted by the server's UTC offset (e.g. 2026-08-01 becomes
// "2026-07-31T18:30:00.000Z" on a UTC+5:30 host). start_date/end_date are
// plain calendar dates (SRS Section 4's inclusive calendar-day rule doesn't
// involve a time-of-day at all), so keep them as the raw "YYYY-MM-DD" string
// Postgres sends instead of letting `pg` promote them to a Date.
types.setTypeParser(types.builtins.DATE, (value) => value);

export const pool = new Pool({ connectionString: config.databaseUrl });
