import * as leaveBalancesRepo from "../repositories/leaveBalances.repo.js";

export async function getBalancesForYear(employeeId, year) {
  return leaveBalancesRepo.findForEmployeeYear(employeeId, year);
}
