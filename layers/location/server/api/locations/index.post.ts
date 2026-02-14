import { auth } from "@@/layers/auth/app/lib/auth/auth-config";
import { locations } from "@@/layers/location/app/lib/db/schema";
import { locationSchema } from "@@/layers/location/app/schemas/location-schema";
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
});
