import { locations } from "@@/layers/location/app/lib/db/schema";
import { locationsIndexes } from "@@/layers/location/app/lib/db/schema/locations";
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import type { SQL } from "bun";
import type { DrizzleError } from "drizzle-orm";
import { customAlphabet } from "nanoid";
import { errAsync, okAsync } from "neverthrow";
import slug from "slug";

import { db } from "@/lib/db";

class LocationRepository {
  private static readonly SLUG_RETRIES = 10;
  private static readonly nanoId = customAlphabet("1234567890abcdefghijklmnopqrstuvwxyz", 5);

  public async create(userId: string, locationFormData: LocationFormData) {
    const baseSlug = slug(locationFormData.name);

    for (let i = 0; i < LocationRepository.SLUG_RETRIES; i++) {
      try {
        const slugNanoId = LocationRepository.nanoId();
        const currentSlug = i === 0 ? baseSlug : `${baseSlug}-${slugNanoId}`;

        const [insertedLocation] = await db
          .insert(locations)
          .values({
            ...locationFormData,
            slug: currentSlug,
            userId,
          })
          .returning();

        return okAsync(insertedLocation!);
      } catch (e) {
        const postgresError = (e as DrizzleError).cause as SQL.PostgresError;

        if (postgresError.errno === "23505") {
          if (postgresError.constraint === locationsIndexes.uniqueSlug) {
            if (i < LocationRepository.SLUG_RETRIES - 1) continue;
            return errAsync({ code: "NAME_ALREADY_EXISTS" } as const);
          }

          if (postgresError.constraint === locationsIndexes.uniqueNamePerUser) {
            return errAsync({ code: "NAME_ALREADY_EXISTS_FOR_USER" } as const);
          }
        }
      }
    }

    return errAsync({ code: "UNKNOWN_ERROR" } as const);
  }
}

export const locationRepository = new LocationRepository();
