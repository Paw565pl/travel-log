import { locations } from "@@/layers/location/app/lib/db/schema";
import { and, eq } from "drizzle-orm";

import { db } from "@/lib/db";

export const deleteLocationBySlugAndUserIdQuery = async (slug: string, userId: string) => {
  const results = await db
    .delete(locations)
    .where(and(eq(locations.slug, slug), eq(locations.userId, userId)))
    .returning();
  return results.length > 0;
};
