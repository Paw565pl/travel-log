import { createLocationLogByLocationSlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/create-location-log-by-location-slug-and-user-id-query";
import { locationLogSchema } from "@@/layers/location/app/schemas/location-log-schema";
import { locationSlugParamsSchema } from "@@/layers/location/server/api/locations/[slug]/location-slug-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug } = await getValidatedRouterParams(
    event,
    locationSlugParamsSchema.parse,
  );
  const locationLogFormData = await readValidatedBody(event, locationLogSchema.parse);

  const result = await createLocationLogByLocationSlugAndUserIdQuery(
    locationSlug,
    event.context.session.user.id,
    locationLogFormData,
  );

  return result.match(
    (locationLog) => {
      setResponseStatus(event, 201);
      return locationLog;
    },
    (error) => {
      switch (error.code) {
        case "LOCATION_DOES_NOT_EXIST":
          throw createError({
            status: 404,
            message: "Location with given slug does not exist.",
          });

        case "UNKNOWN_ERROR":
          break;

        default:
          error satisfies never;
      }

      throw createError({
        status: 500,
      });
    },
  );
});
