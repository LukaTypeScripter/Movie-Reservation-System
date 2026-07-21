import "dotenv/config";
import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z
    .string()
    .regex(
      /^postgres(ql)?:\/\//,
      "must be a postgres connection string (postgresql://user:pass@host:port/db)",
    ),
  BETTER_AUTH_SECRET: z
    .string()
    .min(32, "must be at least 32 characters — generate one with: npx @better-auth/cli secret"),
  BETTER_AUTH_URL: z.url().default("http://localhost:3000"),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;
