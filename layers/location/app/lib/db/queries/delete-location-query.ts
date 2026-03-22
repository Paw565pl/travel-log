import { locationLogImages, locationLogs, locations } from "@@/layers/location/app/lib/db/schema";
import { and, eq, inArray, sql } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";

export const deleteLocationQuery = async (slug: string, userId: string) => {
  try {
    const locationLogsImagesKeys = await db.transaction(async (tx) => {
      const selectLocationLogsIds = tx
        .select({ id: locationLogs.id })
        .from(locationLogs)
        .innerJoin(locations, eq(locationLogs.locationId, locations.id))
        .where(and(eq(locations.slug, slug), eq(locations.userId, userId)));

      const deletedLocationLogsImagesKeys = await tx
        .delete(locationLogImages)
        .where(
          and(
            inArray(locationLogImages.locationLogId, sql`(${selectLocationLogsIds})`),
            eq(locationLogImages.userId, userId),
          ),
        )
        .returning({ key: locationLogImages.key });
      if (deletedLocationLogsImagesKeys.length === 0) return tx.rollback();

      const deletedLocations = await tx
        .delete(locations)
        .where(and(eq(locations.slug, slug), eq(locations.userId, userId)))
        .returning({ id: locations.id });
      if (deletedLocations.length === 0) return tx.rollback();

      return deletedLocationLogsImagesKeys.map(({ key }) => key);
    });

    return ok({ locationLogsImagesKeys });
  } catch {
    return err({ code: "NOT_FOUND" } as const);
  }
};
