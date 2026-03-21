import { deleteLocationBySlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/delete-location-by-slug-and-user-id-query";
import { locationSlugParamsSchema } from "@@/layers/location/server/api/locations/[slug]/location-slug-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug } = await getValidatedRouterParams(event, locationSlugParamsSchema.parse);
  const isDeleted = await deleteLocationBySlugAndUserIdQuery(slug, event.context.session.user.id);

  if (!isDeleted) throw createError({ status: 404 });

  setResponseStatus(event, 204);
  return null;
});
