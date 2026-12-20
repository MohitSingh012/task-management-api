import { Router } from "express";
import {
  createTaskController,
  getAllTasksController,
  getTaskByIdController,
  updateTaskController,
  deleteTaskController
} from "../controllers/task.controller.js";

import {
  createTaskSchema,
  updateTaskSchema
} from "../types/task.schema.js";

import { asyncHandler } from "../utils/asyncHandler.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

router.post(
  "/",
  validate(createTaskSchema),
  asyncHandler(createTaskController)
);

router.get(
  "/",
  asyncHandler(getAllTasksController)
);

router.get(
  "/:id",
  asyncHandler(getTaskByIdController)
);

router.patch(
  "/:id",
  validate(updateTaskSchema),
  asyncHandler(updateTaskController)
);

router.delete(
  "/:id",
  asyncHandler(deleteTaskController)
);

export default router;