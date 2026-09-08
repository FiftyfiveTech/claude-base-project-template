import "dotenv/config";

// Test-only defaults so apps/api's config.ts (which fails loudly on a missing
// var) has something to read even when a contributor hasn't set up a .env.
// A real DATABASE_URL/PORT already in the environment always wins.
process.env.PORT ??= "4000";
process.env.CORS_ORIGIN ??= "http://localhost:5173";
process.env.DATABASE_URL ??=
  process.env.TEST_DATABASE_URL ?? "postgres://leavedesk:leavedesk@localhost:5433/leavedesk_test";
