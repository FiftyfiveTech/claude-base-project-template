import { Router } from "express";
import { actingUser } from "../middleware/actingUser.js";
import { getBalancesForEmployee } from "../services/leaveRequests.service.js";

export const meRouter = Router();

meRouter.use(actingUser);

meRouter.get("/me/balances", async (req, res, next) => {
  try {
    const balances = await getBalancesForEmployee(req.actingUser!.id);
    res.status(200).json(balances);
  } catch (err) {
    next(err);
  }
});
