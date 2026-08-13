import { UnauthorizedError } from "../errors.js";
import * as employeesRepo from "../repositories/employees.repo.js";

// Dev-only stand-in for real auth: the caller identifies themselves via
// the x-acting-user header (an employee email). Replace with real session/
// token auth before this ships anywhere but local dev.
export async function attachActingUser(req, res, next) {
  try {
    const email = req.header("x-acting-user");
    if (!email) {
      throw new UnauthorizedError("Missing x-acting-user header.");
    }

    const employee = await employeesRepo.findByEmail(email);
    if (!employee) {
      throw new UnauthorizedError(`No employee found for ${email}.`);
    }

    req.user = employee;
    next();
  } catch (err) {
    next(err);
  }
}
