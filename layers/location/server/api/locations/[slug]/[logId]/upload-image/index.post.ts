import { uploadImageSchema } from "@@/layers/location/app/schemas/upload-image-schema";
import { locationLogIdParamsSchema } from "@@/layers/location/server/api/locations/[slug]/[logId]/location-log-id-params-schema";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";

import { serverEnv } from "@/lib/env/server-env";

export default defineAuthenticatedEventHandler(async (event) => {
  const { slug: locationSlug, logId } = await getValidatedRouterParams(
    event,
    locationLogIdParamsSchema.parse,
  );
  const { contentLength, contentType, checksum, fileName } = await readValidatedBody(
    event,
    uploadImageSchema.parse,
  );
  await event.$fetch(`/api/locations/${locationSlug}/${logId}`);

  const splitFileName = fileName.split(".");
  const safeFileName = splitFileName
    .slice(0, -1)
    .join(".")
    .replaceAll(/[^a-zA-Z0-9_-]/g, "_");
  const key = `${event.context.session.user.id}/locationLogs/${logId}/${crypto.randomUUID()}`;

  const { url: presignedUrl, fields } = await createPresignedPost(s3Client, {
    Bucket: serverEnv.S3_BUCKET,
    Key: key,
    Expires: 60 * 10, // 10 minutes
    Fields: {
      "Content-Type": contentType,
      "x-amz-checksum-sha256": checksum,
      "x-amz-meta-user-id": event.context.session.user.id,
      "x-amz-meta-location-log-id": logId,
      "x-amz-meta-file-name": safeFileName,
    },
    Conditions: [
      ["content-length-range", contentLength, contentLength],
      ["eq", "$Content-Type", contentType],
      ["eq", "$x-amz-checksum-sha256", checksum],
      ["eq", "$x-amz-meta-user-id", event.context.session.user.id],
      ["eq", "$x-amz-meta-location-log-id", logId],
      ["eq", "$x-amz-meta-file-name", safeFileName],
    ],
  });

  fields["Content-Type"] = contentType;
  fields["x-amz-checksum-sha256"] = checksum;
  fields["x-amz-meta-user-id"] = event.context.session.user.id;
  fields["x-amz-meta-location-log-id"] = logId;
  fields["x-amz-meta-file-name"] = safeFileName;

  return {
    presignedUrl,
    fields,
    key,
  } as const;
});
