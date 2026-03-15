import { findLocationLogByIdAndLocationSlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/find-location-log-by-id-and-location-slug-and-user-id-query";
import * as z from "zod";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(300),
  locationLogId: z.string().trim().min(1).max(300),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, locationLogId } = await getValidatedRouterParams(
    event,
    paramsSchema.parse,
  );
  const result = await findLocationLogByIdAndLocationSlugAndUserIdQuery(
    locationLogId,
    locationSlug,
    event.context.session.user.id,
  );

  return result.match(
    (locationLog) => locationLog,
    (error) => {
      if (error.code === "NOT_FOUND") throw createError({ status: 404 });
      else throw createError({ status: 500 });
    },
  );
});
