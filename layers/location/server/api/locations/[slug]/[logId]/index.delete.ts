import { deleteLocationLogByIdAndLocationSlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/delete-location-log-by-id-and-location-slug-and-user-id-query";
import * as z from "zod";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(300),
  logId: z.string().trim().min(1).max(300),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(event, paramsSchema.parse);
  const isDeleted = await deleteLocationLogByIdAndLocationSlugAndUserIdQuery(
    logId,
    locationSlug,
    event.context.session.user.id,
  );

  if (!isDeleted) throw createError({ status: 404 });

  setResponseStatus(event, 204);
  return null;
});
