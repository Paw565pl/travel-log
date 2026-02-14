import { defineConfig } from "drizzle-kit";

import { serverEnv } from "@/lib/env/server-env";

export default defineConfig({
  out: "./migrations",
  schema: "./app/lib/db/schema/index.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: serverEnv.DATABASE_URL,
  },
});
