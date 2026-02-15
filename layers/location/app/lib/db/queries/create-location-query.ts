import { locations } from "@@/layers/location/app/lib/db/schema";
import {
  locationsIndexes,
  type LocationEntity,
} from "@@/layers/location/app/lib/db/schema/locations";
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import type { SQL } from "bun";
import type { DrizzleError } from "drizzle-orm";
import { customAlphabet } from "nanoid";
import type { Result } from "neverthrow";
import { err, ok } from "neverthrow";
import slug from "slug";

import { db } from "@/lib/db";

type CreateLocationQueryError =
  | { code: "NAME_ALREADY_EXISTS" }
  | { code: "NAME_ALREADY_EXISTS_FOR_USER" }
  | { code: "UNKNOWN_ERROR" };

const SLUG_RETRIES = 10;
const nanoId = customAlphabet("1234567890abcdefghijklmnopqrstuvwxyz", 5);

export const createLocationQuery = async (
  userId: string,
  locationFormData: LocationFormData,
): Promise<Result<LocationEntity, CreateLocationQueryError>> => {
  const baseSlug = slug(locationFormData.name);

  for (let i = 0; i < SLUG_RETRIES; i++) {
    try {
      const slugNanoId = nanoId();
      const currentSlug = i === 0 ? baseSlug : `${baseSlug}-${slugNanoId}`;

      const [insertedLocation] = await db
        .insert(locations)
        .values({
          ...locationFormData,
          slug: currentSlug,
          userId,
        })
        .returning();
      if (!insertedLocation) return err({ code: "UNKNOWN_ERROR" });

      return ok(insertedLocation);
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
