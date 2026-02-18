import * as z from "zod";

export const searchLocationSchema = z.object({
  query: z
    .string()
    .trim()
    .min(1, "Search term cannot be empty.")
    .max(250, "Search term must be at most 250 characters."),
});
