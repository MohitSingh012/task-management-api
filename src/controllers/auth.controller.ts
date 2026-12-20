import type { Request, Response } from "express";
import * as authService from "../services/auth.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const registerController = async (
  req: Request,
  res: Response
) => {
  const user = await authService.registerUser(req.body);

  res.status(201).json(
    new ApiResponse(
      201,
      user,
      "User registered successfully"
    )
  );
};

export const loginController = async (
  req: Request,
  res: Response
) => {
  const result = await authService.loginUser(req.body);

  res.status(200).json(
    new ApiResponse(
      200,
      result,
      "Login successful"
    )
  );
};