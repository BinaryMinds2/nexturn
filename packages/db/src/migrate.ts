import { readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parseEnv } from "@nexturn/config/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";

const migrationsFolder = fileURLToPath(
  new URL("../migrations", import.meta.url),
);
const migrationFiles = (await readdir(migrationsFolder)).filter((file) =>
  file.endsWith(".sql"),
);

if (migrationFiles.length === 0) {
  console.log("No SQL migrations found; skipping database migration.");
} else {
  const env = parseEnv();
  const pool = new Pool({ connectionString: env.DATABASE_URL });

  try {
    await migrate(drizzle({ client: pool }), { migrationsFolder });
  } finally {
    await pool.end();
  }
}
