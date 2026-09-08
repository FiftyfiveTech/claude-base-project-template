-- Rollback limitation: this fails if any leave_requests row already references
-- the Unpaid type (its FK blocks the DELETE below), and separately fails if
-- restoring NOT NULL races a NULL row that wasn't cleared first — both are
-- acceptable, dev-only limitations of `npm run db:rollback`, not silently
-- swallowed: rolling back after Unpaid has real usage is not supported.
DELETE FROM leave_types WHERE name = 'Unpaid';

ALTER TABLE leave_types
  DROP CONSTRAINT leave_types_default_days_per_year_check;

ALTER TABLE leave_types
  ALTER COLUMN default_days_per_year SET NOT NULL;

ALTER TABLE leave_types
  ADD CONSTRAINT leave_types_default_days_per_year_check
  CHECK (default_days_per_year >= 0);
