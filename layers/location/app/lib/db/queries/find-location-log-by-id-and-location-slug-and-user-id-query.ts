import { and, eq, sql } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";
import { locationLogs, locations } from "@/lib/db/schema";

export const findLocationLogByIdAndLocationSlugAndUserIdQuery = async (
  locationLogId: string,
  locationSlug: string,
  userId: string,
) => {
  const selectLocationId = db
    .select({ id: locations.id })
    .from(locations)
    .where(and(eq(locations.slug, locationSlug), eq(locations.userId, userId)))
    .limit(1);
  const [locationLog] = await db
    .select()
    .from(locationLogs)
    .where(
      and(
        eq(locationLogs.id, locationLogId),
        eq(locationLogs.locationId, sql`(${selectLocationId})`),
        eq(locationLogs.userId, userId),
      ),
    )
    .limit(1);

  if (!locationLog) return err({ code: "NOT_FOUND" } as const);
  return ok(locationLog);
};
