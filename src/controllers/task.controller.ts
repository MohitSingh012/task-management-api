import type { Request, Response } from "express";
import * as taskService from "../services/task.service.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { getTasksQuerySchema } from "../types/task.schema.js";


const getAuthenticatedUserId = (req: Request): string => {
  if (!req.user) {
    throw new ApiError(401, "Authentication required");
  }

  return req.user.userId;
};

// Temporary user ID until authentication is implemented
const TEMP_USER_ID = "0be5eeb4-7f5d-48fc-9cc7-d528719d3adf";

export const createTaskController = async (
  req: Request,
  res: Response
) => {
  const task = await taskService.createTask(
    req.body,
    getAuthenticatedUserId(req)
  );

  res.status(201).json(
    new ApiResponse(201, task, "Task created successfully")
  );
};

export const getAllTasksController = async (
  req: Request,
  res: Response
) => {
  const result = getTasksQuerySchema.safeParse(req.query);

  if (!result.success) {
    throw new ApiError(
      400,
      result.error.issues
        .map((issue) => issue.message)
        .join(", ")
    );
  }

  const tasks = await taskService.getAllTasks(
    getAuthenticatedUserId(req),
    result.data
  );

  res.status(200).json(
    new ApiResponse(200, tasks, "Tasks fetched successfully")
  );
};
export const getTaskByIdController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const task = await taskService.getTaskById(
    req.params.id,
    getAuthenticatedUserId(req)
  );

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  res.status(200).json(
    new ApiResponse(200, task, "Task fetched successfully")
  );
};
export const updateTaskController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const task = await taskService.updateTask(
    req.params.id,
    getAuthenticatedUserId(req),
    req.body
  );

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  res.status(200).json(
    new ApiResponse(200, task, "Task updated successfully")
  );
};
export const deleteTaskController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const deleted = await taskService.deleteTask(
    req.params.id,
    getAuthenticatedUserId(req)
  );

  if (!deleted) {
    throw new ApiError(404, "Task not found");
  }

  res.status(200).json(
    new ApiResponse(200, null, "Task deleted successfully")
  );
};