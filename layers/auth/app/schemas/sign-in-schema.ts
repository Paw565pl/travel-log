import * as z from "zod";

export const signInSchema = z.object({
  email: z
    .email({ error: "Email is invalid." })
    .trim()
    .max(128, "Email must be at most 128 characters."),
  password: z
    .string()
    .trim()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password must be at most 128 characters.")
    .refine((value) => /[a-z]+/.test(value), "Password must contain at least one lowercase letter.")
    .refine((value) => /[A-Z]+/.test(value), "Password must contain at least one uppercase letter.")
    .refine((value) => /[0-9]+/.test(value), "Password must contain at least one digit.")
    .refine(
      (value) => /[^a-zA-Z0-9\s]+/.test(value),
      "Password must contain at least one special character.",
    ),
});
