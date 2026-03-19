import { updateLocationLogByIdAndLocationSlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/update-location-log-by-id-and-location-slug-and-user-id-query";
import { locationLogSchema } from "@@/layers/location/app/schemas/location-log-schema";
import * as z from "zod";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(300),
  logId: z.string().trim().min(36).max(36),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(event, paramsSchema.parse);
  const locationLogFormData = await readValidatedBody(event, locationLogSchema.parse);

  const result = await updateLocationLogByIdAndLocationSlugAndUserIdQuery(
    logId,
    locationSlug,
    event.context.session.user.id,
    locationLogFormData,
  );

  return result.match(
    (locationLog) => locationLog,
    (error) => {
      if (error.code === "NOT_FOUND") throw createError({ status: 404 });
      else throw createError({ status: 500 });
    },
  );
});
