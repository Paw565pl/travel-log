import { SQL } from "bun";
import { drizzle } from "drizzle-orm/bun-sql";

import { serverEnv } from "@/lib/env/server-env";
import * as schema from "~/lib/db/schema";
import * as relations from "~/lib/db/schema/relations";

const client = new SQL(serverEnv.DATABASE_URL);

export const db = drizzle({ client, schema, ...relations });
