import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import type { RegisterInput } from "../types/auth.schema.js";
import { ApiError } from "../utils/ApiError.js";

import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import type { LoginInput } from "../types/auth.schema.js";

export const registerUser = async (data: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email
    }
  });

  if (existingUser) {
    throw new ApiError(409, "Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true
    }
  });

  return user;
};

export const loginUser = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email
    }
  });

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  const accessToken = jwt.sign(
    {
      userId: user.id
    },
    env.JWT_ACCESS_SECRET,
    {
      expiresIn: "15m"
    }
  );

  return {
    accessToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
};