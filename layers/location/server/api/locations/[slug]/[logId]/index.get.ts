import type { LocationLogEntityWithImageUrls } from "@@/layers/location/app/lib/db/schema/location-logs";

import { findLocationLogByIdAndLocationSlugAndUserIdQuery } from "@@/layers/location/app/lib/db/queries/find-location-log-by-id-and-location-slug-and-user-id-query";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import * as z from "zod";

import { serverEnv } from "@/lib/env/server-env";

const paramsSchema = z.object({
  slug: z.string().trim().min(1).max(300),
  logId: z.string().trim().min(36).max(36),
});

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(event, paramsSchema.parse);
  const result = await findLocationLogByIdAndLocationSlugAndUserIdQuery(
    logId,
    locationSlug,
    event.context.session.user.id,
  );

  return result.match(
    async (locationLog) => {
      const commands = locationLog.images.map((image) => {
        const command = new GetObjectCommand({
          Bucket: serverEnv.S3_BUCKET,
          Key: image.key,
        });
        return getSignedUrl(s3Client, command, { expiresIn: 60 * 60 }); // 1h
      });

      const imageUrls = await Promise.all(commands);
      const locationLogWithImageUrls: LocationLogEntityWithImageUrls = {
        ...locationLog,
        imageUrls,
      };

      return locationLogWithImageUrls;
    },
    (error) => {
      if (error.code === "NOT_FOUND") throw createError({ status: 404 });
      else throw createError({ status: 500 });
    },
  );
});
