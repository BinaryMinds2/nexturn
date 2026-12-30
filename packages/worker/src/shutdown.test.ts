import { describe, expect, it, vi } from "vitest";
import { closeWorker } from "./shutdown.js";

describe("closeWorker", () => {
  it("closes the worker before quitting its Redis connection", async () => {
    const order: string[] = [];
    const worker = {
      close: vi.fn(async () => {
        order.push("worker");
      }),
    };
    const connection = {
      status: "ready" as const,
      quit: vi.fn(async () => {
        order.push("redis");
        return "OK" as const;
      }),
      disconnect: vi.fn(),
    };

    await closeWorker(worker, connection);

    expect(order).toEqual(["worker", "redis"]);
    expect(connection.disconnect).not.toHaveBeenCalled();
  });

  it("disconnects a Redis connection that is not ready", async () => {
    const worker = { close: vi.fn(async () => undefined) };
    const connection = {
      status: "end" as const,
      quit: vi.fn(async () => "OK" as const),
      disconnect: vi.fn(),
    };

    await closeWorker(worker, connection);

    expect(worker.close).toHaveBeenCalledOnce();
    expect(connection.disconnect).toHaveBeenCalledOnce();
    expect(connection.quit).not.toHaveBeenCalled();
  });
});
