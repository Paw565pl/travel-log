import * as z from "zod";

export const locationLogSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required.")
      .max(250, "Name must be at most 250 characters."),
    description: z
      .string()
      .trim()
      .max(500, "Description must be at most 500 characters.")
      .nullable(),
    startedAt: z.coerce.date("Start date is required.") as z.ZodDate,
    endedAt: z.coerce.date("End date is required.") as z.ZodDate,
    lat: z
      .number({ error: "Latitude must be a number." })
      .min(-90, "Latitude must be at least -90.")
      .max(90, "Latitude must be at most 90."),
    long: z
      .number({ error: "Longitude must be a number." })
      .min(-180, "Longitude must be at least -180.")
      .max(180, "Longitude must be at most 180."),
  })
  .refine(({ startedAt, endedAt }) => startedAt < endedAt, {
    error: "Start date must be before end date.",
    path: ["startedAt"],
  })
  .refine(({ startedAt, endedAt }) => endedAt > startedAt, {
    error: "End date must be after start date.",
    path: ["endedAt"],
  });

export type LocationLogFormData = z.infer<typeof locationLogSchema>;
