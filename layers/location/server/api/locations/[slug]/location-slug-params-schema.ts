import * as z from "zod";

export const locationSlugParamsSchema = z.object({
  slug: z.string().trim().min(1).max(300),
});
