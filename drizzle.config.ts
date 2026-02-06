import { defineConfig } from "drizzle-kit";

// eslint-disable-next-line no-relative-import-paths/no-relative-import-paths
import { serverEnv } from "./app/lib/env/server-env";

export default defineConfig({
  out: "./app/lib/migrations",
  schema: "./layers/**/app/lib/db/schema/index.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: serverEnv.DATABASE_URL,
  },
});
