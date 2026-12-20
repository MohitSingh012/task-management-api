import { Router } from "express";
import { validate } from "../middleware/validate.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

import {
  registerController,
  loginController
} from "../controllers/auth.controller.js";

import {
  registerSchema,
  loginSchema
} from "../types/auth.schema.js";

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  asyncHandler(registerController)
);
router.post(
  "/login",
  validate(loginSchema),
  asyncHandler(loginController)
);

export default router;