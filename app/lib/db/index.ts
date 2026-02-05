import { SQL } from "bun";
import { drizzle } from "drizzle-orm/bun-sql";

import * as schema from "@/lib/db/schemas";
import { serverEnv } from "@/lib/env/server-env";

const client = new SQL(serverEnv.DATABASE_URL);

export const db = drizzle({ client, schema });
