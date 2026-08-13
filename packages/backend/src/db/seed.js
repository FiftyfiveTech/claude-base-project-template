import "dotenv/config";
import { pool } from "./pool.js";

const YEAR = new Date().getFullYear();

async function run() {
  const { rows: managerRows } = await pool.query(
    `INSERT INTO employees (name, email, role)
     VALUES ('Priya Sharma', 'priya@leavedesk.dev', 'manager')
     ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
     RETURNING id`,
  );
  const managerId = managerRows[0].id;

  const employees = [
    { name: "Arjun Rao", email: "arjun@leavedesk.dev" },
    { name: "Meera Nair", email: "meera@leavedesk.dev" },
  ];

  for (const emp of employees) {
    await pool.query(
      `INSERT INTO employees (name, email, role, manager_id)
       VALUES ($1, $2, 'employee', $3)
       ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, manager_id = EXCLUDED.manager_id`,
      [emp.name, emp.email, managerId],
    );
  }

  const leaveTypes = [
    { name: "Annual Leave", days: 20 },
    { name: "Sick Leave", days: 10 },
    { name: "Unpaid Leave", days: 0 },
  ];

  for (const lt of leaveTypes) {
    await pool.query(
      `INSERT INTO leave_types (name, default_days_per_year)
       VALUES ($1, $2)
       ON CONFLICT (name) DO UPDATE SET default_days_per_year = EXCLUDED.default_days_per_year`,
      [lt.name, lt.days],
    );
  }

  const { rows: allEmployees } = await pool.query("SELECT id FROM employees");
  const { rows: allLeaveTypes } = await pool.query(
    "SELECT id, default_days_per_year FROM leave_types",
  );

  for (const emp of allEmployees) {
    for (const lt of allLeaveTypes) {
      await pool.query(
        `INSERT INTO leave_balances (employee_id, leave_type_id, year, total_days, used_days)
         VALUES ($1, $2, $3, $4, 0)
         ON CONFLICT (employee_id, leave_type_id, year) DO NOTHING`,
        [emp.id, lt.id, YEAR, lt.default_days_per_year],
      );
    }
  }

  console.log("Seed complete.");
  await pool.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
