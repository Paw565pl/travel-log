import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import type { SQL } from "bun";
import type { Result } from "neverthrow";

import { locations } from "@@/layers/location/app/lib/db/schema";
import {
  locationsIndexes,
  type LocationEntity,
} from "@@/layers/location/app/lib/db/schema/locations";
import { nanoId } from "@@/layers/location/app/utils/nano-id";
import { and, type DrizzleError, eq } from "drizzle-orm";
import { err, ok } from "neverthrow";
import slugify from "slug";

import { db } from "@/lib/db";

type UpdateLocationQueryError =
  | { code: "NOT_FOUND" }
  | { code: "NAME_ALREADY_EXISTS" }
  | { code: "NAME_ALREADY_EXISTS_FOR_USER" }
  | { code: "UNKNOWN_ERROR" };

const SLUG_RETRIES = 5;

export const updateLocationQuery = async (
  slug: string,
  userId: string,
  locationFormData: LocationFormData,
): Promise<Result<LocationEntity, UpdateLocationQueryError>> => {
  const baseSlug = slugify(locationFormData.name);

  for (let i = 0; i < SLUG_RETRIES; i++) {
    try {
      const slugNanoId = nanoId();
      const currentSlug = i === 0 ? baseSlug : `${baseSlug}-${slugNanoId}`;

      const [updatedLocation] = await db
        .update(locations)
        .set({
          ...locationFormData,
          slug: currentSlug,
        })
        .where(and(eq(locations.slug, slug), eq(locations.userId, userId)))
        .returning();
      if (!updatedLocation) return err({ code: "NOT_FOUND" });

      return ok(updatedLocation);
    } catch (e) {
      const postgresError = (e as DrizzleError).cause as SQL.PostgresError;

      if (postgresError.errno === "23505") {
        if (postgresError.constraint === locationsIndexes.uniqueSlug) {
          if (i < SLUG_RETRIES - 1) continue;
          return err({ code: "NAME_ALREADY_EXISTS" });
        }

        if (postgresError.constraint === locationsIndexes.uniqueNamePerUser) {
          return err({ code: "NAME_ALREADY_EXISTS_FOR_USER" });
        }
      }
    }
  }

  return err({ code: "UNKNOWN_ERROR" });
};
