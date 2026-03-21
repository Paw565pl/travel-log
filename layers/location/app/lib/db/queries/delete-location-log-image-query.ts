import { and, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { locationLogImages } from "@/lib/db/schema";

export const deleteLocationLogImageQuery = async (
  id: string,
  locationLogId: string,
  userId: string,
) => {
  const [deletedLocationLogImage] = await db
    .delete(locationLogImages)
    .where(
      and(
        eq(locationLogImages.id, id),
        eq(locationLogImages.locationLogId, locationLogId),
        eq(locationLogImages.userId, userId),
      ),
    )
    .returning();

  return deletedLocationLogImage;
};
