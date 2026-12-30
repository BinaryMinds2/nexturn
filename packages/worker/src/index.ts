import { Worker } from "bullmq";
import { parseEnv } from "@nexturn/config/env";
import { Redis } from "ioredis";
import { processTestJob } from "./jobs.js";
import { TEST_QUEUE_NAME, type TestJobData } from "./queue.js";
import { closeWorker } from "./shutdown.js";

const env = parseEnv();
const connection = new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });
const worker = new Worker<TestJobData, string>(
  TEST_QUEUE_NAME,
  processTestJob,
  { connection, concurrency: 1 },
);

worker.on("completed", (job) => {
  console.log(`Processed test job ${job.id}.`);
});
worker.on("failed", (job, error) => {
  console.error(`Test job ${job?.id ?? "unknown"} failed: ${error.message}`);
});

let shuttingDown = false;

async function shutdown(signal: NodeJS.Signals): Promise<void> {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`Received ${signal}; closing the test worker.`);

  try {
    await closeWorker(worker, connection);
    console.log("Test worker closed cleanly.");
  } catch (error) {
    console.error("Failed to close the test worker cleanly.", error);
    connection.disconnect();
    process.exitCode = 1;
  }
}

process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));

try {
  await worker.waitUntilReady();
  console.log(`Test worker is listening on ${TEST_QUEUE_NAME}.`);
} catch (error) {
  await worker.close();
  await connection.quit();
  throw error;
}
