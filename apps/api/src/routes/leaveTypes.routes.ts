import { Router } from "express";
import { listLeaveTypes } from "../services/leaveTypes.service.js";

export const leaveTypesRouter = Router();

leaveTypesRouter.get("/leave-types", async (_req, res, next) => {
  try {
    const types = await listLeaveTypes();
    res.status(200).json(types);
  } catch (err) {
    next(err);
  }
});
