import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors.js";

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: { code: err.code, message: err.message } });
    return;
  }

  console.error({
    msg: "unhandled_error",
    path: req.path,
    error: err instanceof Error ? err.stack : String(err),
  });
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Something went wrong." } });
}
