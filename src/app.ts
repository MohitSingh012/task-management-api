import express from "express";
import cors from "cors";
import healthRouter from "./routes/health.routes.js";
import { notFoundHandler } from "./middleware/notFound.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management API is running"
  });
});

// API routes
app.use("/api/v1/health", healthRouter);

// Handle unknown routes
app.use(notFoundHandler);

// Centralized error handler (must be last)
app.use(errorHandler);

export default app;

// Temporary REST API practice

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