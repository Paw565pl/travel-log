import { findLocationWithLogsQuery } from "@@/layers/location/app/lib/db/queries/find-location-with-logs-query";
import { locationSlugParamsSchema } from "@@/layers/location/server/api/locations/[slug]/location-slug-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug } = await getValidatedRouterParams(event, locationSlugParamsSchema.parse);
  const result = await findLocationWithLogsQuery(slug, event.context.session.user.id);

  return result.match(
    (location) => location,
    (error) => {
      if (error.code === "NOT_FOUND") throw createError({ status: 404 });
      else throw createError({ status: 500 });
    },
  );
});
