import { updateLocationQuery } from "@@/layers/location/app/lib/db/queries/update-location-query";
import { locationSchema } from "@@/layers/location/app/schemas/location-schema";
import { locationSlugParamsSchema } from "@@/layers/location/server/api/locations/[slug]/location-slug-params-schema";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug } = await getValidatedRouterParams(event, locationSlugParamsSchema.parse);
  const locationFormData = await readValidatedBody(event, locationSchema.parse);

  const result = await updateLocationQuery(slug, event.context.session.user.id, locationFormData);

  return result.match(
    (location) => location,
    (error) => {
      switch (error.code) {
        case "NAME_ALREADY_EXISTS":
          throw createError({
            status: 409,
            message: "Location with given name already exists.",
          });
        case "NAME_ALREADY_EXISTS_FOR_USER":
          throw createError({
            status: 409,
            message: "You have already added location with given name.",
          });
        case "NOT_FOUND":
          throw createError({
            status: 404,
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
