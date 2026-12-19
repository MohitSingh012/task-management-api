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

export const env = {
  PORT: port,
  NODE_ENV: process.env.NODE_ENV ?? "development",
  DATABASE_URL: databaseUrl
};