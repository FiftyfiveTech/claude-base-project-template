import { Router } from "express";
import { ForbiddenError, ValidationError } from "../errors.js";
import { actingUser } from "../middleware/actingUser.js";
import { requireManager } from "../middleware/requireManager.js";
import {
  decideLeaveRequest,
  listLeaveRequests,
  submitLeaveRequest,
} from "../services/leaveRequests.service.js";

export const leaveRequestsRouter = Router();

leaveRequestsRouter.use(actingUser);

leaveRequestsRouter.post("/leave-requests", async (req, res, next) => {
  try {
    const { leaveTypeId, startDate, endDate, reason } = req.body ?? {};
    if (
      typeof leaveTypeId !== "number" ||
      typeof startDate !== "string" ||
      typeof endDate !== "string" ||
      typeof reason !== "string"
    ) {
      throw new ValidationError("leaveTypeId, startDate, endDate and reason are required.");
    }
    const created = await submitLeaveRequest({
      employeeId: req.actingUser!.id,
      leaveTypeId,
      startDate,
      endDate,
      reason,
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

leaveRequestsRouter.get("/leave-requests", async (req, res, next) => {
  try {
    const scope = req.query.scope === "team" ? "team" : "mine";
    if (scope === "team" && req.actingUser!.role !== "manager") {
      throw new ForbiddenError("Only a manager can view the team queue.");
    }
    const status = typeof req.query.status === "string" ? req.query.status : undefined;
    const requests = await listLeaveRequests({ scope, employeeId: req.actingUser!.id, status });
    res.status(200).json(requests);
  } catch (err) {
    next(err);
  }
});

leaveRequestsRouter.post("/leave-requests/:id/approve", requireManager, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new ValidationError("Invalid request id.");
    const decided = await decideLeaveRequest(id, "APPROVED", req.actingUser!.id);
    res.status(200).json(decided);
  } catch (err) {
    next(err);
  }
});

leaveRequestsRouter.post("/leave-requests/:id/reject", requireManager, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new ValidationError("Invalid request id.");
    const comment = typeof req.body?.comment === "string" ? req.body.comment : undefined;
    const decided = await decideLeaveRequest(id, "REJECTED", req.actingUser!.id, comment);
    res.status(200).json(decided);
  } catch (err) {
    next(err);
  }
});
