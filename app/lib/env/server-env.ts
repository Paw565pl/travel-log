import { createEnv } from "@t3-oss/env-nuxt";
import { z } from "zod";

export const serverEnv = createEnv({
  server: {
    DATABASE_URL: z.url().trim().min(1),
  },
});
