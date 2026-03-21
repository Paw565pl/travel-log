import { deleteLocationLogImageQuery } from "@@/layers/location/app/lib/db/queries/delete-location-log-image-query";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import * as z from "zod";

import { serverEnv } from "@/lib/env/server-env";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(300),
  logId: z.string().trim().min(36).max(36),
  imageId: z.string().trim().min(36).max(36),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const {
    slug: locationSlug,
    logId,
    imageId,
  } = await getValidatedRouterParams(event, paramsSchema.parse);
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
