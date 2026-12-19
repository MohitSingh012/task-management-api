import type { Request, Response } from "express";
import type { CreateTaskInput } from "../types/task.schema.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createPracticeTask = asyncHandler(
  async (req: Request, res: Response) => {
    const task: CreateTaskInput = req.body;

    res.status(201).json(
      new ApiResponse(201, task, "Task validated successfully")
    );
  }
);