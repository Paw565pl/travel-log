import { locations } from "@@/layers/location/app/lib/db/schema";
import { eq, desc, asc } from "drizzle-orm";

import { db } from "@/lib/db";

export const findLocationsByUserIdQuery = (userId: string) =>
  db
    .select()
    .from(locations)
    .where(eq(locations.userId, userId))
    .orderBy(desc(locations.createdAt), asc(locations.id));
