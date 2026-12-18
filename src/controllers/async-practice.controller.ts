import type { Request, Response } from "express";

import { getPracticeTask } from "../services/async-practice.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getTask = asyncHandler(
  async (req: Request, res: Response) => {
    const taskId = req.params.id;

if (typeof taskId !== "string") {
  throw new Error("Invalid task ID");
}

const task = await getPracticeTask(taskId);

    res.status(200).json(
      new ApiResponse(200, task, "Task fetched successfully")
    );
  }
);