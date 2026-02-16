import * as z from "zod";

export const locationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(250, "Name must be at most 250 characters."),
  description: z
    .string()
    .trim()
    .max(1000, "Description must be at most 1000 characters.")
    .nullable(),
  lat: z
    .number({ error: "Latitude must be a number." })
    .min(-90, "Latitude must be at least -90.")
    .max(90, "Latitude must be at most 90."),
  long: z
    .number({ error: "Longitude must be a number." })
    .min(-180, "Longitude must be at least -180.")
    .max(180, "Longitude must be at most 180."),
});

export type LocationFormData = z.infer<typeof locationSchema>;
