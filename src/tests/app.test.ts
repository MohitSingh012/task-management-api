import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("API Health Check", () => {
  it("should return 200", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
  });
});