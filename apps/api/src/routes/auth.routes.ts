import { Router } from "express";
import { ValidationError } from "../errors.js";
import { login } from "../services/auth.service.js";

export const authRouter = Router();

authRouter.post("/auth/login", async (req, res, next) => {
  try {
    const email = req.body?.email;
    if (typeof email !== "string" || !email.trim()) {
      throw new ValidationError("Email is required.");
    }
    const user = await login(email.trim());
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
});
