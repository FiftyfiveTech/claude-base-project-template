CREATE TABLE leave_types (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  default_days_per_year INTEGER NOT NULL CHECK (default_days_per_year >= 0)
);

INSERT INTO leave_types (name, default_days_per_year) VALUES
  ('Casual', 10),
  ('Sick', 6),
  ('Earned', 12);
