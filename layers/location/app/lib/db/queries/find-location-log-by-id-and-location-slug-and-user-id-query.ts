import { and, eq } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";
import { locationLogs } from "~/lib/db/schema";

export const findLocationLogByIdAndLocationSlugAndUserIdQuery = async (
  locationLogId: string,
  locationSlug: string,
  userId: string,
) => {
  const [locationLog] = await db
    .select()
    .from(locationLogs)
    .where(
      and(
        eq(locationLogs.id, locationLogId),
        eq(locationLogs.locationId, locationSlug),
        eq(locationLogs.userId, userId),
      ),
    )
    .limit(1);

  if (!locationLog) return err({ code: "NOT_FOUND" } as const);
  return ok(locationLog);
};
