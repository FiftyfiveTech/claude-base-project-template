import { pool } from "../db/pool.js";
import { ForbiddenError, NotFoundError, ValidationError } from "../errors.js";
import * as employeesRepo from "../repositories/employees.repo.js";
import * as leaveBalancesRepo from "../repositories/leaveBalances.repo.js";
import * as leaveRequestsRepo from "../repositories/leaveRequests.repo.js";
import * as leaveTypesRepo from "../repositories/leaveTypes.repo.js";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function countBusinessDays(startDate, endDate) {
  let count = 0;
  for (let t = startDate.getTime(); t <= endDate.getTime(); t += MS_PER_DAY) {
    const day = new Date(t).getUTCDay();
    if (day !== 0 && day !== 6) count++;
  }
  return count;
}

function parseDate(value, field) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    throw new ValidationError(`${field} must be a valid date (YYYY-MM-DD).`);
  }
  return date;
}

export async function listMine(employeeId, { limit, offset }) {
  return leaveRequestsRepo.findByEmployee(employeeId, { limit, offset });
}

export async function listForTeam(manager, { limit, offset }) {
  if (manager.role !== "manager") {
    throw new ForbiddenError("Only managers can view team leave requests.");
  }
  const reportIds = await employeesRepo.findDirectReportIds(manager.id);
  return leaveRequestsRepo.findByEmployeeIds(reportIds, { limit, offset });
}

export async function createRequest(employee, { leaveTypeId, startDate, endDate, reason }) {
  if (!leaveTypeId || !startDate || !endDate) {
    throw new ValidationError("leaveTypeId, startDate, and endDate are required.");
  }

  const leaveType = await leaveTypesRepo.findById(leaveTypeId);
  if (!leaveType) {
    throw new ValidationError(`No leave type with id ${leaveTypeId}.`);
  }

  const start = parseDate(startDate, "startDate");
  const end = parseDate(endDate, "endDate");
  if (end < start) {
    throw new ValidationError("endDate must be on or after startDate.");
  }

  const daysRequested = countBusinessDays(start, end);
  const year = start.getUTCFullYear();

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const balance = await leaveBalancesRepo.findOneForUpdate(
      client,
      employee.id,
      leaveTypeId,
      year,
    );
    if (!balance) {
      throw new ValidationError(`No ${leaveType.name} balance found for ${year}.`);
    }

    const remaining = balance.total_days - balance.used_days;
    if (daysRequested > remaining) {
      throw new ValidationError(
        `Not enough ${leaveType.name} balance: requested ${daysRequested} day(s), ${remaining} remaining.`,
      );
    }

    const id = await leaveRequestsRepo.create(client, {
      employeeId: employee.id,
      leaveTypeId,
      startDate,
      endDate,
      daysRequested,
      reason,
    });
    await leaveBalancesRepo.incrementUsedDays(client, balance.id, daysRequested);

    await client.query("COMMIT");
    return leaveRequestsRepo.findById(id);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function decideRequest(manager, requestId, decision) {
  if (manager.role !== "manager") {
    throw new ForbiddenError("Only managers can approve or reject leave requests.");
  }
  if (!["approved", "rejected"].includes(decision)) {
    throw new ValidationError("decision must be 'approved' or 'rejected'.");
  }

  const request = await leaveRequestsRepo.findById(requestId);
  if (!request) {
    throw new NotFoundError(`No leave request with id ${requestId}.`);
  }

  const reportIds = await employeesRepo.findDirectReportIds(manager.id);
  if (!reportIds.includes(request.employee_id)) {
    throw new ForbiddenError("You can only decide on requests from your direct reports.");
  }
  if (request.status !== "pending") {
    throw new ValidationError(`Request is already ${request.status}.`);
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await leaveRequestsRepo.setDecision(client, requestId, {
      status: decision,
      decidedBy: manager.id,
    });

    if (decision === "rejected") {
      const year = new Date(request.start_date).getUTCFullYear();
      const balance = await leaveBalancesRepo.findOneForUpdate(
        client,
        request.employee_id,
        request.leave_type_id,
        year,
      );
      if (balance) {
        await leaveBalancesRepo.decrementUsedDays(client, balance.id, request.days_requested);
      }
    }

    await client.query("COMMIT");
    return leaveRequestsRepo.findById(requestId);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
