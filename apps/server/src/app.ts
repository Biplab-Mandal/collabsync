import express from "express";
import healthRouter from "./routes/health.route";
import authRoutes from "./auth/auth.routes";
import path from "path";
const app = express();
import { apiRateLimiter } from "./utils/rateLimiter";

app.use(apiRateLimiter);
app.use(express.json());
app.use(
  express.static(path.join(__dirname, "client"))
);
app.use("/auth", authRoutes);

app.use("/health", healthRouter);

export default app;
