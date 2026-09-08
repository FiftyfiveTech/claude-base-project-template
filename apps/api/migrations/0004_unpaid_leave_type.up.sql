-- Adds "Unpaid" as a fourth leave type with no quota, reconciling the imported
-- design (docs/design.md) against the SRS's original fixed Casual/Sick/Earned
-- quotas (docs/srs.md Section 3). default_days_per_year must become nullable
-- so "no quota" is representable; NULL means unlimited/unquota'd, not zero.
ALTER TABLE leave_types
  DROP CONSTRAINT leave_types_default_days_per_year_check;

ALTER TABLE leave_types
  ALTER COLUMN default_days_per_year DROP NOT NULL;

ALTER TABLE leave_types
  ADD CONSTRAINT leave_types_default_days_per_year_check
  CHECK (default_days_per_year IS NULL OR default_days_per_year >= 0);

INSERT INTO leave_types (name, default_days_per_year) VALUES ('Unpaid', NULL);
