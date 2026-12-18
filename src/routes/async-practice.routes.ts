import { Router } from "express";
import { getTask } from "../controllers/async-practice.controller.js";

const router = Router();

router.get("/:id", getTask);

export default router;