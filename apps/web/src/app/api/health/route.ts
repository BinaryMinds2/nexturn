import { verifyDatabase } from "@nexturn/db";
import { parseEnv } from "@nexturn/config/env";
import { Redis } from "ioredis";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function verifyRedis(connectionString: string): Promise<void> {
  const redis = new Redis(connectionString, {
    lazyConnect: true,
    connectTimeout: 1500,
    commandTimeout: 1500,
    maxRetriesPerRequest: 1,
    retryStrategy: () => null,
  });

  try {
    await redis.connect();
    const reply = await redis.ping();
    if (reply !== "PONG") {
      throw new Error("Redis did not return PONG.");
    }
  } finally {
    if (redis.status === "ready") {
      await redis.quit();
    } else {
      redis.disconnect();
    }
  }
}

export async function GET() {
  const env = parseEnv();
  const checks = await Promise.allSettled([
    verifyDatabase(env.DATABASE_URL),
    verifyRedis(env.REDIS_URL),
  ]);
  const healthy = checks.every((check) => check.status === "fulfilled");

  return NextResponse.json(
    { status: healthy ? "ok" : "unhealthy" },
    { status: healthy ? 200 : 503 },
  );
}
