import { locations } from "@@/layers/location/app/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { err, ok } from "neverthrow";

import { db } from "@/lib/db";

export const findLocationBySlugAndUserIdQuery = async (slug: string, userId: string) => {
  const [location] = await db
    .select()
    .from(locations)
    .where(and(eq(locations.slug, slug), eq(locations.userId, userId)))
    .limit(1);

  if (location) return ok(location);
  else return err({ code: "NOT_FOUND" } as const);
};
