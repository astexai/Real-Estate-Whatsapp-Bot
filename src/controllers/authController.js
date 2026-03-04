import bcrypt from "bcryptjs";

import User from "@/models/User";
import { signToken } from "@/utils/jwt";
import { validateRequiredFields } from "@/utils/validators";

export async function registerAdmin(payload) {
  const errors = validateRequiredFields(payload, ["name", "email", "password"]);
  if (errors.length) {
    const error = new Error("Validation failed");
    error.status = 400;
    error.details = errors;
    throw error;
  }

  const existing = await User.findOne({ email: payload.email.toLowerCase() });
  if (existing) {
    const error = new Error("Email already registered");
    error.status = 409;
    throw error;
  }

  const hashed = await bcrypt.hash(payload.password, 10);
  const user = await User.create({
    name: payload.name,
    email: payload.email.toLowerCase(),
    password: hashed,
    role: payload.role || "admin",
  });

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

export async function loginAdmin(payload) {
  const errors = validateRequiredFields(payload, ["email", "password"]);
  if (errors.length) {
    const error = new Error("Validation failed");
    error.status = 400;
    error.details = errors;
    throw error;
  }

  const user = await User.findOne({ email: payload.email.toLowerCase() });
  if (!user) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  const matches = await bcrypt.compare(payload.password, user.password);
  if (!matches) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  const token = signToken({
    id: user._id,
    email: user.email,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}
