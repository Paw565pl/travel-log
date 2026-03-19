import type { LocationLogEntityWithImages } from "@@/layers/location/app/lib/db/schema/location-logs";

import { and, asc, desc, eq, sql } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";
import { locationLogImages, locationLogs, locations } from "@/lib/db/schema";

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
  const results = await db
    .select()
    .from(locationLogs)
    .where(
      and(
        eq(locationLogs.id, locationLogId),
        eq(locationLogs.locationId, sql`(${selectLocationId})`),
        eq(locationLogs.userId, userId),
      ),
    )
    .leftJoin(locationLogImages, eq(locationLogImages.locationLogId, locationLogs.id))
    .orderBy(desc(locationLogImages.createdAt), asc(locationLogImages.id));

  const locationLog = results.at(0)?.location_logs;
  if (!locationLog) return err({ code: "NOT_FOUND" } as const);

  const locationLogWithImages: LocationLogEntityWithImages = {
    ...locationLog,
    images: results.map((r) => r.location_log_images).filter((i) => i !== null),
  };

  return ok(locationLogWithImages);
};
