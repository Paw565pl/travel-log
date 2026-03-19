import {
  MAX_IMAGE_SIZE_IN_BYTES,
  validImageContentTypes,
} from "@@/layers/location/app/constants/image";
import * as z from "zod";

export const uploadImageSchema = z.object({
  contentLength: z.number().min(1).max(MAX_IMAGE_SIZE_IN_BYTES),
  contentType: z.enum(Array.from(validImageContentTypes)),
  checksum: z.string().trim().min(1).max(300),
  fileName: z.string().trim().min(1).max(300),
});

export type UploadImagePayload = z.infer<typeof uploadImageSchema>;
