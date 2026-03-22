import { deleteLocationLogQuery } from "@@/layers/location/app/lib/db/queries/delete-location-log-query";
import { locationLogIdParamsSchema } from "@@/layers/location/server/api/locations/[slug]/[logId]/location-log-id-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(
    event,
    locationLogIdParamsSchema.parse,
  );
  const isDeleted = await deleteLocationLogQuery(
    logId,
    locationSlug,
    event.context.session.user.id,
  );

  if (!isDeleted) throw createError({ status: 404 });

  setResponseStatus(event, 204);
  return null;
});
