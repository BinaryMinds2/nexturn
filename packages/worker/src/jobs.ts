import type { Job } from "bullmq";
import type { TestJobData } from "./queue.js";

export async function processTestJob(
  job: Pick<Job<TestJobData>, "id" | "data" | "attemptsMade">,
): Promise<string> {
  if (job.data.retryOnce && job.attemptsMade === 0) {
    throw new Error("Intentional first-attempt failure to verify retries.");
  }

  return `Processed test job ${job.id ?? "without id"}: ${job.data.message}`;
}
