import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

export function createDb(connectionString: string) {
  if (!connectionString) {
    throw new Error("A PostgreSQL connection string is required.");
  }

  const pool = new Pool({ connectionString });

  return drizzle({ client: pool });
}
