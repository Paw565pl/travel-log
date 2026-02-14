import { auth } from "@@/layers/auth/app/lib/auth/auth-config";
import { locations } from "@@/layers/location/app/lib/db/schema";
import { locationsIndexes } from "@@/layers/location/app/lib/db/schema/locations";
import { locationSchema } from "@@/layers/location/app/schemas/location-schema";
import type { SQL } from "bun";
import type { DrizzleError } from "drizzle-orm";
import slug from "slug";

import { db } from "@/lib/db";

export default defineEventHandler(async (event) => {
  const session = await auth.api.getSession({
    headers: event.headers,
  });
  if (!session) return createError({ status: 401 });

  const result = await readValidatedBody(event, (body) => locationSchema.safeParse(body));
  if (!result.success) {
    return createError({
      status: 400,
      message: "Validation failed.",
      data: result.error.issues,
    });
  }

  try {
    const locationSlug = slug(result.data.name);
    const insertedLocation = await db
      .insert(locations)
      .values({
        ...result.data,
        userId: session.user.id,
        slug: locationSlug,
      })
      .returning();

    setResponseStatus(event, 201);
    return insertedLocation;
  } catch (e) {
    const postgresError = (e as DrizzleError).cause as SQL.PostgresError;

    if (postgresError.errno === "23505") {
      if (postgresError.constraint === locationsIndexes.uniqueSlug) {
        return createError({
          status: 409,
          message: "Location with given name already exists.",
        });
      }

      if (postgresError.constraint === locationsIndexes.uniqueNamePerUser) {
        return createError({
          status: 409,
          message: "You have already added location with given name.",
        });
      }
    }

    return createError({
      status: 500,
    });
  }
});
