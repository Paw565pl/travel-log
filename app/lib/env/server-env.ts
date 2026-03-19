import { createEnv } from "@t3-oss/env-nuxt";
import * as z from "zod";

export const serverEnv = createEnv({
  server: {
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    DATABASE_URL: z.url().trim().min(1),
    BETTER_AUTH_SECRET: z.string().trim().min(32),
    BETTER_AUTH_URL: z.url().trim().min(1),
    S3_URL: z.url().trim().min(1),
    S3_REGION: z.string().trim().min(1),
    S3_ACCESS_KEY: z.string().trim().min(8),
    S3_ACCESS_SECRET: z.string().trim().min(8),
    S3_BUCKET: z.string().trim().min(1),
  },
});
