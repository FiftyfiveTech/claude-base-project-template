CREATE TABLE leave_requests (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES users (id),
  leave_type_id INTEGER NOT NULL REFERENCES leave_types (id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL CHECK (end_date >= start_date),
  day_count INTEGER NOT NULL CHECK (day_count > 0),
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
  manager_comment TEXT,
  decided_by INTEGER REFERENCES users (id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  decided_at TIMESTAMPTZ
);

-- No balance ledger table: a per-user-per-type balance is derived on read as
-- SUM(day_count) WHERE status = 'APPROVED', grouped by employee_id/leave_type_id.
-- This table IS the ledger; see docs/database-schema.md. No secondary indexes:
-- at a fixed 4-seeded-user scale a sequential scan is cheaper than maintaining
-- one, and premature indexing here would be optimizing for a load this app
-- will never see.
