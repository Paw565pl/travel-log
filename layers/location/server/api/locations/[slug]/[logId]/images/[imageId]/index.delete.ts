import { deleteLocationLogImageQuery } from "@@/layers/location/app/lib/db/queries/delete-location-log-image-query";
import { locationLogImageIdParamsSchema } from "@@/layers/location/server/api/locations/[slug]/[logId]/images/[imageId]/location-log-image-id-params-schema";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";

import { serverEnv } from "@/lib/env/server-env";

export default defineAuthenticatedEventHandler(async (event) => {
  const {
    slug: locationSlug,
    logId,
    imageId,
  } = await getValidatedRouterParams(event, locationLogImageIdParamsSchema.parse);
  await event.$fetch(`/api/locations/${locationSlug}/${logId}`);

  const deletedLocationLogImage = await deleteLocationLogImageQuery(
    imageId,
    logId,
    event.context.session.user.id,
  );
  if (!deletedLocationLogImage) throw createError({ status: 404 });

  const command = new DeleteObjectCommand({
    Bucket: serverEnv.S3_BUCKET,
    Key: deletedLocationLogImage.key,
  });
  await s3Client.send(command);

  setResponseStatus(event, 204);
  return null;
});
