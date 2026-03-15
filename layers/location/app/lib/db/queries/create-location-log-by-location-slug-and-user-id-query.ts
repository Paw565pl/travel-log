import type { LocationLogEntity } from "@@/layers/location/app/lib/db/schema/location-logs";
import type { LocationLogFormData } from "@@/layers/location/app/schemas/location-log-schema";
import type { SQL } from "bun";
import type { DrizzleError } from "drizzle-orm";
import type { Result } from "neverthrow";

import { locationLogs, locations } from "@@/layers/location/app/lib/db/schema";
import { sql, and, eq } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";

type CreateLocationLogQueryError = { code: "LOCATION_DOES_NOT_EXIST" } | { code: "UNKNOWN_ERROR" };

const toDateString = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const createLocationLogByLocationSlugAndUserIdQuery = async (
  locationSlug: string,
  userId: string,
  locationLogFormData: LocationLogFormData,
): Promise<Result<LocationLogEntity, CreateLocationLogQueryError>> => {
  try {
    const selectLocationId = db
      .select({ id: locations.id })
      .from(locations)
      .where(and(eq(locations.slug, locationSlug), eq(locations.userId, userId)))
      .limit(1);
    const [insertedLocationLog] = await db
      .insert(locationLogs)
      .values({
        ...locationLogFormData,
        startedAt: toDateString(locationLogFormData.startedAt),
        endedAt: toDateString(locationLogFormData.endedAt),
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
