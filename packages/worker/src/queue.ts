import { Queue } from "bullmq";
import type { Redis } from "ioredis";

export const TEST_QUEUE_NAME = "nexturn-test";
export const TEST_JOB_NAME = "retry-check";

export type TestJobData = {
  message: string;
  retryOnce: boolean;
};

export const testJobOptions = {
  attempts: 3,
  backoff: { type: "exponential" as const, delay: 1000 },
  removeOnComplete: { count: 100 },
  removeOnFail: { count: 100 },
};

export function createTestQueue(connection: Redis) {
  return new Queue<TestJobData>(TEST_QUEUE_NAME, {
    connection,
    defaultJobOptions: testJobOptions,
  });
}
