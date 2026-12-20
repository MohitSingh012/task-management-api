import authRoutes from "./routes/auth.routes.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";

import healthRouter from "./routes/health.routes.js";
import asyncPracticeRouter from "./routes/async-practice.routes.js";

import { notFoundHandler } from "./middleware/notFound.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

import validationPracticeRouter from "./routes/validation-practice.routes.js";
import databaseRoutes from "./routes/database.routes.js";

import taskRoutes from "./routes/task.routes.js";

const app = express();

// 1. Global middleware
app.use(cors());
app.use(express.json());

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
// 2. Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management API is running"
  });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 3. API routes
app.use("/api/v1/health", healthRouter);
app.use("/api/v1/practice/tasks", asyncPracticeRouter);


app.use("/api/v1/practice/validated-tasks", validationPracticeRouter);
app.use("/api/v1", databaseRoutes);



app.use(notFoundHandler);
app.use(errorHandler);

// 4. Temporary REST API practice routes
app.get("/api/v1/practice", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GET request successful"
  });
});

app.post("/api/v1/practice", (req, res) => {
  res.status(201).json({
    success: true,
    message: "POST request successful",
    receivedData: req.body
  });
});

app.put("/api/v1/practice/:id", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PUT request successful",
    taskId: req.params.id
  });
});

app.patch("/api/v1/practice/:id", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PATCH request successful",
    taskId: req.params.id
  });
});

app.delete("/api/v1/practice/:id", (req, res) => {
  res.status(204).send();
});

// 5. Handle unknown routes
app.use(notFoundHandler);

// 6. Centralized error handler (must be last)
app.use(errorHandler);

export default app;
