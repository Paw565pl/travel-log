import { deleteLocationLogByIdAndLocationSlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/delete-location-log-by-id-and-location-slug-and-user-id-query";
import { locationLogIdParamsSchema } from "@@/layers/location/server/api/locations/[slug]/[logId]/location-log-id-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(
    event,
    locationLogIdParamsSchema.parse,
  );
  const isDeleted = await deleteLocationLogByIdAndLocationSlugAndUserIdQuery(
    logId,
    locationSlug,
    event.context.session.user.id,
  );

  if (!isDeleted) throw createError({ status: 404 });

  setResponseStatus(event, 204);
  return null;
});
