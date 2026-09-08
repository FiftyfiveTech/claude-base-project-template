import type { NextFunction, Request, Response } from "express";
import { UnauthenticatedError } from "../errors.js";
import { findUserById, type User } from "../services/users.service.js";

// Cosmetic identity only — there is no real authentication (see docs/design.md,
// docs/architecture.md "Authentication"). The client sends back the id it got
// from POST /auth/login in this header; the header is trivially forgeable by
// anyone who can reach the API directly, which is an accepted, explicitly
// scoped-out risk (real auth is a PRD Could-cut). What this DOES enforce is
// that a legitimate client genuinely cannot read another user's data or hit
// manager-only endpoints without the right role in the DB (AC-5).
const ACTING_USER_HEADER = "x-acting-user";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      actingUser?: User;
    }
  }
}

export async function actingUser(req: Request, _res: Response, next: NextFunction) {
  try {
    const header = req.header(ACTING_USER_HEADER);
    const id = header ? Number(header) : NaN;
    const user = Number.isInteger(id) ? await findUserById(id) : null;
    if (!user) {
      throw new UnauthenticatedError();
    }
    req.actingUser = user;
    next();
  } catch (err) {
    next(err);
  }
}
