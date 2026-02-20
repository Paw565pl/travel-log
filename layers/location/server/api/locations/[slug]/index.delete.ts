import { deleteLocationBySlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/delete-location-by-slug-and-user-id-query";
import * as z from "zod";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(250),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug } = await getValidatedRouterParams(event, paramsSchema.parse);
  const isDeleted = await deleteLocationBySlugAndUserIdQuery(slug, event.context.session.user.id);

  if (!isDeleted) throw createError({ status: 404 });

  setResponseStatus(event, 204);
  return null;
});
