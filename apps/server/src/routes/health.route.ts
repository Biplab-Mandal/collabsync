import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    status: "OK",
    service: "CollabSync Backend",
    timestamp: new Date().toISOString()
  });
});

export default router;
