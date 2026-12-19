import { Router } from "express";
import { createPracticeTask } from "../controllers/validation-practice.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { createTaskSchema } from "../types/task.schema.js";

const router = Router();

router.post("/", validate(createTaskSchema), createPracticeTask);

export default router;