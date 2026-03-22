import { deleteLocationQuery } from "@@/layers/location/app/lib/db/queries/delete-location-query";
import { locationSlugParamsSchema } from "@@/layers/location/server/api/locations/[slug]/location-slug-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug } = await getValidatedRouterParams(event, locationSlugParamsSchema.parse);
  const deleteResult = await deleteLocationQuery(slug, event.context.session.user.id);

  return deleteResult.match(
    async ({ locationLogsImagesKeys }) => {
      await batchDeleteS3Files(locationLogsImagesKeys.map((key) => ({ Key: key })));

      setResponseStatus(event, 204);
      return null;
    },
    (error) => {
      if (error.code === "NOT_FOUND") throw createError({ status: 404 });
      else throw createError({ status: 500 });
    },
  );
});
