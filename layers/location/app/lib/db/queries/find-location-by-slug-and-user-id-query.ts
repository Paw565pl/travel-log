import type { LocationEntityWithLogs } from "@@/layers/location/app/lib/db/schema/locations";

import { locationLogs, locations } from "@@/layers/location/app/lib/db/schema";
import { and, desc, eq, asc } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";

export const findLocationBySlugAndUserIdQuery = async (slug: string, userId: string) => {
  const results = await db
    .select()
    .from(locations)
    .where(and(eq(locations.slug, slug), eq(locations.userId, userId)))
    .leftJoin(locationLogs, eq(locationLogs.locationId, locations.id))
    .orderBy(desc(locationLogs.createdAt), asc(locationLogs.id));

  const location = results.at(0)?.locations;
  if (!location) return err({ code: "NOT_FOUND" } as const);

  const locationWithLogs: LocationEntityWithLogs = {
    ...location,
    logs: results.map((r) => r.location_logs).filter((l) => l !== null),
  };

  return ok(locationWithLogs);
};
