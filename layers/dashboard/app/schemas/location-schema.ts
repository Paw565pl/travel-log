import * as z from "zod";

export const locationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(250, "Name must be at most 250 characters."),
  description: z.string().trim().max(5000, "Description must be at most 250 characters."),
  lat: z
    .string()
    .trim()
    .refine((value) => !Number.isNaN(value), "Latitude must be a number.")
    .refine((value) => Number(value) >= -90, "Latitude must be at least -90.")
    .refine((value) => Number(value) <= 90, "Latitude must be at most 90.")
    .transform(Number),
  long: z
    .string()
    .trim()
    .refine((value) => !Number.isNaN(value), "Longitude must be a number.")
    .refine((value) => Number(value) >= -180, "Longitude must be at least -180.")
    .refine((value) => Number(value) <= 180, "Longitude must be at most 180.")
    .transform(Number),
});
