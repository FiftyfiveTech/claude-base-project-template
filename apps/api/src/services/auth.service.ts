import { NotFoundError } from "../errors.js";
import { findUserByEmail, type User } from "./users.service.js";

// Cosmetic login only (see docs/design.md) — password is accepted but never
// checked against anything; there is no credential store. This is the "acting
// as" switcher (PRD Must #1 / AC-1) wearing the imported design's login form.
export async function login(email: string): Promise<User> {
  const user = await findUserByEmail(email);
  if (!user) {
    // Deliberately NotFoundError, not an "invalid credentials" error — there
    // is no credential check here to fail, only a lookup that can miss.
    throw new NotFoundError("No account found for that email.");
  }
  return user;
}
