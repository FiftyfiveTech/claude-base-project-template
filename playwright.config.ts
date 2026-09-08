import { defineConfig, devices } from "@playwright/test";

// One thin end-to-end spec covers the Must-slice golden path through a real
// browser (see e2e/goldenPath.spec.ts) — the full API surface, including
// edge cases (AC-3/4/8, role gating), is already exercised by
// apps/api/src/test/leaveRequests.integration.test.ts. This config expects
// both dev servers already running (see e2e/README or docs/testing notes);
// it does not start them itself, to avoid guessing at ports docker-compose
// vs. local dev already define differently.
export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  fullyParallel: false,
  retries: 0,
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:5173",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
