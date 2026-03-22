import { deleteLocationLogQuery } from "@@/layers/location/app/lib/db/queries/delete-location-log-query";
import { locationLogIdParamsSchema } from "@@/layers/location/server/api/locations/[slug]/[logId]/location-log-id-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(
    event,
    locationLogIdParamsSchema.parse,
  );
  const deleteResult = await deleteLocationLogQuery(
    logId,
    locationSlug,
    event.context.session.user.id,
  );

  return deleteResult.match(
    async ({ locationLogImagesKeys }) => {
      await batchDeleteS3Files(locationLogImagesKeys.map((key) => ({ Key: key })));

      setResponseStatus(event, 204);
      return null;
    },
    (error) => {
      if (error.code === "NOT_FOUND") throw createError({ status: 404 });
      else throw createError({ status: 500 });
    },
  );
});
