import type { Request, Response } from "express";
import * as authService from "../services/auth.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";

import { ApiError } from "../utils/ApiError.js";
import { env } from "../config/env.js";


const refreshCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/api/v1/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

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

  const { refreshToken, ...responseData } = result;

  res.cookie(
    "refreshToken",
    refreshToken,
    refreshCookieOptions
  );

  res.status(200).json(
    new ApiResponse(200, responseData, "Login successful")
  );
};

export const refreshController = async (
  req: Request,
  res: Response
) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    throw new ApiError(401, "Refresh token is required");
  }

  const result = await authService.refreshUserToken(refreshToken);

  res.cookie(
    "refreshToken",
    result.refreshToken,
    refreshCookieOptions
  );

  res.status(200).json(
    new ApiResponse(
      200,
      { accessToken: result.accessToken },
      "Access token refreshed successfully"
    )
  );
};

export const logoutController = async (
  req: Request,
  res: Response
) => {
  const refreshToken = req.cookies?.refreshToken;

  if (refreshToken) {
    await authService.logoutUser(refreshToken);
  }

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/v1/auth"
  });

  res.status(200).json(
    new ApiResponse(200, null, "Logout successful")
  );
};