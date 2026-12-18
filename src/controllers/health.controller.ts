import type { Request, Response } from "express";
import { getHealthStatus } from "../services/health.service.js";

export function checkHealth(req: Request, res: Response): void {
  const health = getHealthStatus();

  res.status(200).json({
    success: true,
    data: health
  });
}