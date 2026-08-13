import { Router } from "express";
import * as leaveTypesRepo from "../repositories/leaveTypes.repo.js";

export const leaveTypesRouter = Router();

leaveTypesRouter.get("/leave-types", async (req, res, next) => {
  try {
    const data = await leaveTypesRepo.findAll();
    res.json({ data });
  } catch (err) {
    next(err);
  }
});
