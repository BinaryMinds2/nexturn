import type { Redis } from "ioredis";

type ClosableWorker = {
  close(): Promise<void>;
};

export async function closeWorker(
  worker: ClosableWorker,
  connection: Pick<Redis, "status" | "quit" | "disconnect">,
): Promise<void> {
  await worker.close();

  if (connection.status === "ready") {
    await connection.quit();
  } else {
    connection.disconnect();
  }
}
