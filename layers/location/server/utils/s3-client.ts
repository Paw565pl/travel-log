import { CreateBucketCommand, S3Client } from "@aws-sdk/client-s3";

import { serverEnv } from "@/lib/env/server-env";

export const s3Client = new S3Client({
  region: serverEnv.S3_REGION,
  endpoint: serverEnv.S3_URL,
  forcePathStyle: true,
  credentials: {
    accessKeyId: serverEnv.S3_ACCESS_KEY,
    secretAccessKey: serverEnv.S3_ACCESS_SECRET,
  },
});

// init bucket
(async () => {
  await s3Client.send(
    new CreateBucketCommand({
      Bucket: serverEnv.S3_BUCKET,
    }),
  );
})();
