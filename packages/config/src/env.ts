import { z } from "zod";

export const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    APP_URL: z.url().default("http://localhost:3000"),
    DATABASE_URL: z.url().optional(),
    REDIS_URL: z.url().default("redis://localhost:6379"),
    POSTGRES_USER: z.string().min(1).default("nexturn"),
    POSTGRES_PASSWORD: z.string().min(1).default("nexturn"),
    POSTGRES_DB: z.string().min(1).default("nexturn"),
    BETTER_AUTH_URL: z.url().default("http://localhost:3000"),
    BETTER_AUTH_SECRET: z.string().min(32),
    RESEND_API_KEY: z.string().min(1).optional(),
    EMAIL_FROM: z.email().default("turnos@example.test"),
  })
  .transform((env) => ({
    ...env,
    DATABASE_URL:
      env.DATABASE_URL ??
      `postgresql://${encodeURIComponent(env.POSTGRES_USER)}:${encodeURIComponent(env.POSTGRES_PASSWORD)}@localhost:5432/${encodeURIComponent(env.POSTGRES_DB)}`,
  }));

export type Environment = z.infer<typeof envSchema>;

export function parseEnv(
  input: Record<string, string | undefined> = process.env,
) {
  return envSchema.parse(input);
}
