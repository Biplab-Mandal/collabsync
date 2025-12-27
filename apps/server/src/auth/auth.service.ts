import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import {
  createUser,
  findUserByEmail,
} from "../persistence/mysql/user.repo";

/**
 * Register a new user (MySQL-backed)
 */
export async function register(email: string, password: string) {
  // Check if user already exists
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new Error("User already exists");
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // Store user in MySQL
  const userId = await createUser(email, passwordHash);

  return {
    id: userId,
    email,
  };
}

/**
 * Login user and issue JWT (MySQL-backed)
 */
export async function login(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { userId: user.id },
    env.jwtSecret,
    { expiresIn: "1h" }
  );

  return { token };
}
