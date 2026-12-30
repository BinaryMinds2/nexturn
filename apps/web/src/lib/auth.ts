import { betterAuth } from "better-auth";
import { parseEnv } from "@nexturn/config/env";

export function createAuth() {
  const env = parseEnv();

  return betterAuth({
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
  });
}
