import { findLocationBySlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/find-location-by-slug-and-user-id-query";
import * as z from "zod";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(250),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug } = await getValidatedRouterParams(event, paramsSchema.parse);
  const result = await findLocationBySlugAndUserIdQuery(slug, event.context.session.user.id);

  return result.match(
    (location) => location,
    (error) => {
      if (error.code === "NOT_FOUND") throw createError({ status: 404 });
      else throw createError({ status: 500 });
    },
  );
});
