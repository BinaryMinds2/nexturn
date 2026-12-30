import { describe, expect, it } from "vitest";
import { parseEnv } from "./env.js";

const validEnv = {
  BETTER_AUTH_SECRET: "nexturn-local-development-secret-32-characters",
};

describe("parseEnv", () => {
  it("provides safe local defaults while requiring an auth secret", () => {
    expect(parseEnv(validEnv)).toMatchObject({
      APP_URL: "http://localhost:3000",
      DATABASE_URL: "postgresql://nexturn:nexturn@localhost:5432/nexturn",
      REDIS_URL: "redis://localhost:6379",
      NODE_ENV: "development",
    });
  });

  it("rejects invalid service URLs and short auth secrets", () => {
    expect(() => parseEnv({ ...validEnv, REDIS_URL: "not-a-url" })).toThrow();
    expect(() => parseEnv({ BETTER_AUTH_SECRET: "too-short" })).toThrow();
  });
});
