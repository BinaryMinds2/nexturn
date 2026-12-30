import { describe, expect, it } from "vitest";
import { processTestJob } from "./jobs.js";
import type { TestJobData } from "./queue.js";

const testData: TestJobData = {
  message: "worker test",
  retryOnce: true,
};

describe("processTestJob", () => {
  it("fails the initial test attempt and succeeds on retry", async () => {
    await expect(
      processTestJob({ id: "test-job", data: testData, attemptsMade: 0 }),
    ).rejects.toThrow("Intentional first-attempt failure to verify retries.");

    await expect(
      processTestJob({ id: "test-job", data: testData, attemptsMade: 1 }),
    ).resolves.toBe("Processed test job test-job: worker test");
  });
});
