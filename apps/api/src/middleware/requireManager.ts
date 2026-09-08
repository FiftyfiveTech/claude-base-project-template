import type { NextFunction, Request, Response } from "express";
import { ForbiddenError } from "../errors.js";

// Must run after actingUser — relies on req.actingUser being set.
export function requireManager(req: Request, _res: Response, next: NextFunction) {
  if (req.actingUser?.role !== "manager") {
    next(new ForbiddenError("Only a manager can do this."));
    return;
  }
  next();
}
