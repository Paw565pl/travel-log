import { createLocationLogImageQuery } from "@@/layers/location/app/lib/db/queries/create-location-log-image-query";
import { HeadObjectCommand } from "@aws-sdk/client-s3";
import * as z from "zod";

import { serverEnv } from "@/lib/env/server-env";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(300),
  logId: z.string().trim().min(36).max(36),
});

const bodySchema = z.object({
  key: z.string().trim().min(36).max(300),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(event, paramsSchema.parse);
  const { key } = await readValidatedBody(event, bodySchema.parse);
  await event.$fetch(`/api/locations/${locationSlug}/${logId}`);

  const command = new HeadObjectCommand({
    Bucket: serverEnv.S3_BUCKET,
    Key: key,
  });
  try {
    await s3Client.send(command);
  } catch (e) {
    const error = e as Error;

    if (error.name === "NotFound") {
      throw createError({
        status: 404,
        message: "Uploaded file does not exist in S3.",
      });
    }
    throw createError({ status: 500, message: "Error checking S3 object." });
  }

  const result = await createLocationLogImageQuery(logId, event.context.session.user.id, key);

  return result.match(
    (locationLogImage) => {
      setResponseStatus(event, 201);
      return locationLogImage;
    },
    (error) => {
      switch (error.code) {
        case "LOCATION_LOG_DOES_NOT_EXIST":
          throw createError({
            status: 404,
            message: "Location log with given id does not exist.",
          });

        case "UNKNOWN_ERROR":
          throw createError({
            status: 500,
          });

        default:
          error satisfies never;
      }

      throw createError({
        status: 500,
      });
    },
  );
});
