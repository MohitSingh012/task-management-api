
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("API Health Check", () => {
  it("should return 200", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
  });
});

describe("Root Route", () => {
  it("should return API running message", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe(
      "Task Management API is running"
    );
  });
});

describe("404 Handler", () => {
  it("should return 404 for an unknown route", async () => {
    const response = await request(app).get("/unknown-route");

    expect(response.status).toBe(404);
  });
});


describe("Authentication Validation", () => {
  it("should reject registration with missing fields", async () => {
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send({});

    expect(response.status).toBe(400);
  });

  it("should reject login with missing fields", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({});

    expect(response.status).toBe(400);
  });

  it("should reject refresh without a refresh token", async () => {
    const response = await request(app)
      .post("/api/v1/auth/refresh");

    expect(response.status).toBe(401);
  });
});
