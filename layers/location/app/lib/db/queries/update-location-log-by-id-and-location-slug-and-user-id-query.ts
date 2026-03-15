import type { LocationLogFormData } from "@@/layers/location/app/schemas/location-log-schema";

import { and, eq, sql } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";
import { locationLogs, locations } from "@/lib/db/schema";

export const updateLocationLogByIdAndLocationSlugAndUserIdQuery = async (
  locationLogId: string,
  locationSlug: string,
  userId: string,
  locationLogFormData: LocationLogFormData,
) => {
  const selectLocationId = db
    .select({ id: locations.id })
    .from(locations)
    .where(and(eq(locations.slug, locationSlug), eq(locations.userId, userId)))
    .limit(1);
  const [updatedLocationLog] = await db
    .update(locationLogs)
    .set({
      ...locationLogFormData,
      startedAt: toDateString(locationLogFormData.startedAt),
      endedAt: toDateString(locationLogFormData.endedAt),
    })
    .where(
      and(
        eq(locationLogs.id, locationLogId),
        eq(locationLogs.locationId, sql`(${selectLocationId})`),
        eq(locationLogs.userId, userId),
      ),
    )
    .returning();

  if (!updatedLocationLog) return err({ code: "NOT_FOUND" } as const);
  return ok(updatedLocationLog);
};
