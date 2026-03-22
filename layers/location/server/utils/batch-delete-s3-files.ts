import type { ObjectIdentifier } from "@aws-sdk/client-s3";

import { DeleteObjectsCommand } from "@aws-sdk/client-s3";
import { chunk } from "es-toolkit/array";

import { serverEnv } from "@/lib/env/server-env";

export const batchDeleteS3Files = async (objects: ObjectIdentifier[]) => {
  const chunks = chunk(objects, 1000);

  for (const chunk of chunks) {
    const command = new DeleteObjectsCommand({
      Bucket: serverEnv.S3_BUCKET,
      Delete: {
        Objects: chunk,
      },
    });
    await s3Client.send(command);
  }
};
