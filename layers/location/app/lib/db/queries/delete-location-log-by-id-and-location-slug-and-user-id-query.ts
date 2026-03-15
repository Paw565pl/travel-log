import { and, eq, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { locationLogs, locations } from "@/lib/db/schema";

export const deleteLocationLogByIdAndLocationSlugAndUserIdQuery = async (
  locationLogId: string,
  locationSlug: string,
  userId: string,
) => {
  const selectLocationId = db
    .select({ id: locations.id })
    .from(locations)
    .where(and(eq(locations.slug, locationSlug), eq(locations.userId, userId)))
    .limit(1);
  const results = await db
    .delete(locationLogs)
    .where(
      and(
        eq(locationLogs.id, locationLogId),
        eq(locationLogs.locationId, sql`(${selectLocationId})`),
        eq(locationLogs.userId, userId),
      ),
    )
    .returning();

  return results.length > 0;
};
