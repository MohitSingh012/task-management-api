import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

export const authenticate: RequestHandler = (
  req,
  res,
  next
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new ApiError(401, "Access token is required"));
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(new ApiError(401, "Access token is required"));
  }

  try {
    const decoded = jwt.verify(
      token,
      env.JWT_ACCESS_SECRET
    );

    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string"
    ) {
      return next(new ApiError(401, "Invalid access token"));
    }

    req.user = {
      userId: decoded.userId
    };

    next();
  } catch {
    return next(new ApiError(401, "Invalid or expired access token"));
  }
};