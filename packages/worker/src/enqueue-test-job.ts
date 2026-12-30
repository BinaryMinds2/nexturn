import { parseEnv } from "@nexturn/config/env";
import { Redis } from "ioredis";
import { createTestQueue, TEST_JOB_NAME } from "./queue.js";

const env = parseEnv();
const connection = new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });
const queue = createTestQueue(connection);

try {
  const job = await queue.add(TEST_JOB_NAME, {
    message: "NexTurn worker connectivity check",
    retryOnce: true,
  });
  console.log(`Enqueued test job ${job.id}.`);
} finally {
  await queue.close();
  await connection.quit();
}
