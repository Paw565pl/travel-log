import { locationLogs, locations } from "@@/layers/location/app/lib/db/schema";
import type { LocationLogEntity } from "@@/layers/location/app/lib/db/schema/location-logs";
import type { LocationLogFormData } from "@@/layers/location/app/schemas/location-log-schema";
import type { SQL } from "bun";
import type { DrizzleError } from "drizzle-orm";
import { sql, and, eq } from "drizzle-orm";
import type { Result } from "neverthrow";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";

type CreateLocationLogQueryError = { code: "LOCATION_DOES_NOT_EXIST" } | { code: "UNKNOWN_ERROR" };

export const createLocationLogByLocationSlugAndUserIdQuery = async (
  locationSlug: string,
  userId: string,
  locationLogFormData: LocationLogFormData,
): Promise<Result<LocationLogEntity, CreateLocationLogQueryError>> => {
  try {
    const selectLocationId = db
      .select({ id: locations.id })
      .from(locations)
      .where(and(eq(locations.slug, locationSlug), eq(locations.userId, userId)));
    const [insertedLocationLog] = await db
      .insert(locationLogs)
      .values({
        ...locationLogFormData,
        startedAt: locationLogFormData.startedAt.toISOString().split("T").at(0)!,
        endedAt: locationLogFormData.endedAt.toISOString().split("T").at(0)!,
        locationId: sql`(${selectLocationId})`,
        userId,
      })
      .returning();
    if (!insertedLocationLog) return err({ code: "UNKNOWN_ERROR" });

    return ok(insertedLocationLog);
  } catch (e) {
    const postgresError = (e as DrizzleError).cause as SQL.PostgresError;

    if (postgresError.errno === "23502" && postgresError.column === locationLogs.locationId.name) {
      return err({ code: "LOCATION_DOES_NOT_EXIST" });
    }
  }

  return err({ code: "UNKNOWN_ERROR" });
};
