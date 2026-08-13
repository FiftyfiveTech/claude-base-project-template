import { AppError } from "../errors.js";

export function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: { message: err.message } });
    return;
  }

  console.error({ msg: "unhandled_error", path: req.path, error: err.stack ?? String(err) });
  res.status(500).json({ error: { message: "Something went wrong." } });
}
