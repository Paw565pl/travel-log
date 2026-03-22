import { and, eq } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";
import { locationLogImages, locationLogs, locations } from "@/lib/db/schema";

export const deleteLocationLogQuery = async (
  locationLogId: string,
  locationSlug: string,
  userId: string,
) => {
  try {
    const locationLogImagesKeys = await db.transaction(async (tx) => {
      const [selectLocationResult] = await tx
        .select({ id: locations.id })
        .from(locations)
        .where(and(eq(locations.slug, locationSlug), eq(locations.userId, userId)))
        .limit(1);
      const locationId = selectLocationResult?.id;
      if (!locationId) return tx.rollback();

      const deletedLocationLogImagesKeys = await tx
        .delete(locationLogImages)
        .where(
          and(
            eq(locationLogImages.locationLogId, locationLogId),
            eq(locationLogImages.userId, userId),
          ),
        )
        .returning({ key: locationLogImages.key });
      if (deletedLocationLogImagesKeys.length === 0) return tx.rollback();

      const [deletedLocationLog] = await tx
        .delete(locationLogs)
        .where(
          and(
            eq(locationLogs.id, locationLogId),
            eq(locationLogs.locationId, locationId),
            eq(locationLogs.userId, userId),
          ),
        )
        .returning();
      if (!deletedLocationLog) return tx.rollback();

      return deletedLocationLogImagesKeys.map(({ key }) => key);
    });

    return ok({ locationLogImagesKeys });
  } catch {
    return err({ code: "NOT_FOUND" } as const);
  }
};
