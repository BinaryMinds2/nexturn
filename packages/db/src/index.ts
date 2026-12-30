import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

export function createDb(connectionString: string) {
  if (!connectionString) {
    throw new Error("A PostgreSQL connection string is required.");
  }

  const pool = new Pool({ connectionString });

  return drizzle({ client: pool });
}

export async function verifyDatabase(connectionString: string): Promise<void> {
  if (!connectionString) {
    throw new Error("A PostgreSQL connection string is required.");
  }

  const pool = new Pool({
    connectionString,
    connectionTimeoutMillis: 1500,
    query_timeout: 1500,
    max: 1,
  });

  try {
    await pool.query("SELECT 1");
  } finally {
    await pool.end();
  }
}
