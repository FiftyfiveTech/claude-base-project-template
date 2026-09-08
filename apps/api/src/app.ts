import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { authRouter } from "./routes/auth.routes.js";
import { healthRouter } from "./routes/health.routes.js";
import { leaveRequestsRouter } from "./routes/leaveRequests.routes.js";
import { leaveTypesRouter } from "./routes/leaveTypes.routes.js";
import { meRouter } from "./routes/me.routes.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json());

  app.use(healthRouter);
  app.use(authRouter);
  app.use(leaveTypesRouter);
  app.use(leaveRequestsRouter);
  app.use(meRouter);

  app.use(errorHandler);

  return app;
}
