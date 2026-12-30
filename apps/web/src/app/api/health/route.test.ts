import { beforeEach, describe, expect, it, vi } from "vitest";

const { verifyDatabase, redis } = vi.hoisted(() => ({
  verifyDatabase: vi.fn<() => Promise<void>>(),
  redis: {
    status: "ready",
    connect: vi.fn<() => Promise<void>>(async () => undefined),
    ping: vi.fn<() => Promise<string>>(async () => "PONG"),
    quit: vi.fn<() => Promise<"OK">>(async () => "OK"),
    disconnect: vi.fn<() => void>(),
  },
}));

vi.mock("@nexturn/db", () => ({ verifyDatabase }));
vi.mock("ioredis", () => ({
  Redis: class {
    status = "ready";
    connect = redis.connect;
    ping = redis.ping;
    quit = redis.quit;
    disconnect = redis.disconnect;
  },
}));

import { GET } from "./route.js";

describe("GET /api/health", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("BETTER_AUTH_SECRET", "test-only-secret-that-is-long-enough");
    verifyDatabase.mockResolvedValue();
    redis.connect.mockResolvedValue();
    redis.ping.mockResolvedValue("PONG");
    redis.quit.mockResolvedValue("OK");
  });

  it("returns 200 when PostgreSQL and Redis are healthy", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: "ok" });
  });

  it.each(["PostgreSQL", "Redis"])(
    "returns a sanitized 503 when %s is unavailable",
    async (service) => {
      if (service === "PostgreSQL") {
        verifyDatabase.mockRejectedValueOnce(
          new Error("database password must not be returned"),
        );
      } else {
        redis.ping.mockRejectedValueOnce(
          new Error("redis connection details must not be returned"),
        );
      }

      const response = await GET();
      const body = await response.json();

      expect(response.status).toBe(503);
      expect(body).toEqual({ status: "unhealthy" });
      expect(JSON.stringify(body)).not.toMatch(/password|connection details/i);
    },
  );
});
