import jwt from "jsonwebtoken";

const JWT_SECRET = "dev-secret"; // move to env later

export type JwtPayload = {
  userId: number;
  email: string;
};

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
}
