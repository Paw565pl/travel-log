import type { LocationLogImageEntity } from "@@/layers/location/app/lib/db/schema/location-log-images";
import type { SQL } from "bun";
import type { DrizzleError } from "drizzle-orm";
import type { Result } from "neverthrow";

import { locationLogImages } from "@@/layers/location/app/lib/db/schema";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";

type CreateLocationLogImageQueryError =
  | { code: "LOCATION_LOG_DOES_NOT_EXIST" }
  | { code: "UNKNOWN_ERROR" };

export const createLocationLogImageQuery = async (
  locationLogId: string,
  userId: string,
  imageKey: string,
): Promise<Result<LocationLogImageEntity, CreateLocationLogImageQueryError>> => {
  try {
    const [insertedImage] = await db
      .insert(locationLogImages)
      .values({
        locationLogId,
        userId,
        key: imageKey,
      })
      .returning();

    if (!insertedImage) return err({ code: "UNKNOWN_ERROR" });
    return ok(insertedImage);
  } catch (e) {
    const postgresError = (e as DrizzleError).cause as SQL.PostgresError;

    if (
      postgresError.errno === "23502" &&
      postgresError.column === locationLogImages.locationLogId.name
    ) {
      return err({ code: "LOCATION_LOG_DOES_NOT_EXIST" });
    }
  }

  return err({ code: "UNKNOWN_ERROR" });
};
