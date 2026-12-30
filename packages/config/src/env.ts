import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  APP_URL: z.url().default("http://localhost:3000"),
  DATABASE_URL: z
    .url()
    .default("postgresql://nexturn:nexturn@localhost:5432/nexturn"),
  REDIS_URL: z.url().default("redis://localhost:6379"),
  BETTER_AUTH_URL: z.url().default("http://localhost:3000"),
  BETTER_AUTH_SECRET: z.string().min(32),
  RESEND_API_KEY: z.string().min(1).optional(),
  EMAIL_FROM: z.email().default("turnos@example.test"),
});

export type Environment = z.infer<typeof envSchema>;

export function parseEnv(
  input: Record<string, string | undefined> = process.env,
) {
  return envSchema.parse(input);
}
