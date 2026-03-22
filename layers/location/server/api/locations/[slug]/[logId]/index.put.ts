import { updateLocationLogQuery } from "@@/layers/location/app/lib/db/queries/update-location-log-query";
import { locationLogSchema } from "@@/layers/location/app/schemas/location-log-schema";
import { locationLogIdParamsSchema } from "@@/layers/location/server/api/locations/[slug]/[logId]/location-log-id-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(
    event,
    locationLogIdParamsSchema.parse,
  );
  const locationLogFormData = await readValidatedBody(event, locationLogSchema.parse);

  const result = await updateLocationLogQuery(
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
