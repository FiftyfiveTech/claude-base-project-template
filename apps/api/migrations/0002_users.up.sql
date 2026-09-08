CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('employee', 'manager'))
);

-- Seed data for the PRD's "3 seeded employees + 1 manager" (docs/prd.md Users).
-- Employee names reuse the only ones already in the repo (apps/web/src/components/
-- ActingAsSwitcher.tsx's STUB_USERS); the manager name is invented, since no
-- source material names one. Emails are invented placeholders
-- (firstname.lastname@leavedesk.example) — deliberately not the imported
-- design's mock email/surname, which is UI copy, not seed data.
INSERT INTO users (name, email, role) VALUES
  ('Arjun Rao', 'arjun.rao@leavedesk.example', 'employee'),
  ('Meera Nair', 'meera.nair@leavedesk.example', 'employee'),
  ('Priya Sharma', 'priya.sharma@leavedesk.example', 'employee'),
  ('Ananya Verma', 'ananya.verma@leavedesk.example', 'manager');
