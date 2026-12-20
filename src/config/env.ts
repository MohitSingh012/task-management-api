import dotenv from "dotenv";

dotenv.config();

const port = Number(process.env.PORT ?? 5000);
const databaseUrl = process.env.DATABASE_URL;

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid PORT environment variable");
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing");
}
const jwtAccessSecret = process.env.JWT_ACCESS_SECRET;

if (!jwtAccessSecret || jwtAccessSecret.length < 32) {
  throw new Error("JWT_ACCESS_SECRET must be at least 32 characters");
}

export const env = {
  PORT: port,
  NODE_ENV: process.env.NODE_ENV ?? "development",
  DATABASE_URL: databaseUrl,
  JWT_ACCESS_SECRET: jwtAccessSecret
};