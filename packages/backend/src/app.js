import cors from "cors";
import express from "express";
import { attachActingUser } from "./middleware/auth.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { healthRouter } from "./routes/health.routes.js";
import { leaveBalancesRouter } from "./routes/leaveBalances.routes.js";
import { leaveRequestsRouter } from "./routes/leaveRequests.routes.js";
import { leaveTypesRouter } from "./routes/leaveTypes.routes.js";
import { meRouter } from "./routes/me.routes.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:5173" }));
  app.use(express.json());

  app.use(healthRouter);

  const api = express.Router();
  api.use(attachActingUser);
  api.use(meRouter);
  api.use(leaveTypesRouter);
  api.use(leaveBalancesRouter);
  api.use(leaveRequestsRouter);
  app.use("/api", api);

  app.use(errorHandler);

  return app;
}
