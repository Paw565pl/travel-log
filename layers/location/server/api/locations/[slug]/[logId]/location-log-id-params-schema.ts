import { locationSlugParamsSchema } from "@@/layers/location/server/api/locations/[slug]/location-slug-params-schema";
import * as z from "zod";

export const locationLogIdParamsSchema = locationSlugParamsSchema.extend({
  logId: z.string().trim().min(36).max(36),
});
