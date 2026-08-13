import { Router } from "express";
import { parsePagination } from "../lib/pagination.js";
import * as leaveRequestsService from "../services/leaveRequests.service.js";

export const leaveRequestsRouter = Router();

leaveRequestsRouter.get("/leave-requests", async (req, res, next) => {
  try {
    const pagination = parsePagination(req.query);
    const data =
      req.query.scope === "team"
        ? await leaveRequestsService.listForTeam(req.user, pagination)
        : await leaveRequestsService.listMine(req.user.id, pagination);
    res.json({ data });
  } catch (err) {
    next(err);
  }
});

leaveRequestsRouter.post("/leave-requests", async (req, res, next) => {
  try {
    const { leaveTypeId, startDate, endDate, reason } = req.body;
    const data = await leaveRequestsService.createRequest(req.user, {
      leaveTypeId,
      startDate,
      endDate,
      reason,
    });
    res.status(201).json({ data });
  } catch (err) {
    next(err);
  }
});

leaveRequestsRouter.patch("/leave-requests/:id/decision", async (req, res, next) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    const data = await leaveRequestsService.decideRequest(req.user, id, req.body.decision);
    res.json({ data });
  } catch (err) {
    next(err);
  }
});
