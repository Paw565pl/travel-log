import { locationLogIdParamsSchema } from "@@/layers/location/server/api/locations/[slug]/[logId]/location-log-id-params-schema";
import * as z from "zod";

export const locationLogImageIdParamsSchema = locationLogIdParamsSchema.extend({
  imageId: z.string().trim().min(36).max(36),
});
