import { Router } from "express";
import * as leaveBalancesService from "../services/leaveBalances.service.js";

export const leaveBalancesRouter = Router();

leaveBalancesRouter.get("/leave-balances/me", async (req, res, next) => {
  try {
    const year = Number.parseInt(req.query.year, 10) || new Date().getFullYear();
    const data = await leaveBalancesService.getBalancesForYear(req.user.id, year);
    res.json({ data });
  } catch (err) {
    next(err);
  }
});
