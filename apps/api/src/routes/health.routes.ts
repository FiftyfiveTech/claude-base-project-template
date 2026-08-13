import { Router } from "express";
import { getHealth } from "../services/health.service.js";

export const healthRouter = Router();

healthRouter.get("/health", async (req, res, next) => {
  try {
    const data = await getHealth();
    res.status(data.status === "ok" ? 200 : 503).json(data);
  } catch (err) {
    next(err);
  }
});
