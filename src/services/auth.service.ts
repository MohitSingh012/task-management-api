import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import type { RegisterInput } from "../types/auth.schema.js";
import { ApiError } from "../utils/ApiError.js";

import { randomBytes, createHash } from "node:crypto";

import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import type { LoginInput } from "../types/auth.schema.js";

const generateAccessToken = (userId: string) => {
  return jwt.sign(
    { userId },
    env.JWT_ACCESS_SECRET,
    { expiresIn: "15m" }
  );
};

const generateRefreshToken = () => {
  return randomBytes(64).toString("hex");
};

const hashRefreshToken = (token: string) => {
  return createHash("sha256").update(token).digest("hex");
};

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
const accessToken = generateAccessToken(user.id);
const refreshToken = generateRefreshToken();

const tokenHash = hashRefreshToken(refreshToken);

await prisma.session.create({
  data: {
    tokenHash,
    userId: user.id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  }
});

return {
  accessToken,
  refreshToken,
  user: {
    id: user.id,
    name: user.name,
    email: user.email
  } 
};
};


export const refreshUserToken = async (refreshToken: string) => {
  const tokenHash = hashRefreshToken(refreshToken);

  const session = await prisma.session.findUnique({
    where: { tokenHash }
  });

  if (!session || session.expiresAt <= new Date()) {
    if (session) {
      await prisma.session.deleteMany({
        where: { id: session.id }
      });
    }

    throw new ApiError(401, "Invalid or expired refresh token");
  }

  const newRefreshToken = generateRefreshToken();
  const newTokenHash = hashRefreshToken(newRefreshToken);

  await prisma.$transaction(async (tx) => {
    const deleted = await tx.session.deleteMany({
      where: { id: session.id }
    });

    if (deleted.count !== 1) {
      throw new ApiError(401, "Invalid or expired refresh token");
    }

    await tx.session.create({
      data: {
        tokenHash: newTokenHash,
        userId: session.userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    });
  });

  return {
    accessToken: generateAccessToken(session.userId),
    refreshToken: newRefreshToken
  };
};


export const logoutUser = async (refreshToken: string) => {
  const tokenHash = hashRefreshToken(refreshToken);

  await prisma.session.deleteMany({
    where: { tokenHash }
  });
};