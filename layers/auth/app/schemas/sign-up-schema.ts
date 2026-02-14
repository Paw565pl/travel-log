import * as z from "zod";

const passwordValidationIssueDetails = {
  lowercaseRequired: "lowercaseRequired",
  uppercaseRequired: "uppercaseRequired",
  digitRequired: "digitRequired",
  specialRequired: "specialRequired",
} as const;

export interface PasswordValidationIssue {
  code: "too_small" | "too_long" | "custom";
  message: string;
  params?: {
    details?: keyof typeof passwordValidationIssueDetails;
  };
}

export const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required.")
      .max(128, "Name must be at most 128 characters."),
    email: z
      .email({ error: "Email is invalid." })
      .trim()
      .max(128, "Email must be at most 128 characters."),
    password: z
      .string()
      .trim()
      .min(8, "Password must be at least 8 characters.")
      .max(128, "Password must be at most 128 characters.")
      .refine((value) => /[a-z]+/.test(value), {
        error: "Password must contain at least one lowercase letter.",
        params: { details: passwordValidationIssueDetails.lowercaseRequired },
      })
      .refine((value) => /[A-Z]+/.test(value), {
        error: "Password must contain at least one uppercase letter.",
        params: { details: passwordValidationIssueDetails.uppercaseRequired },
      })
      .refine((value) => /[0-9]+/.test(value), {
        error: "Password must contain at least one digit.",
        params: { details: passwordValidationIssueDetails.digitRequired },
      })
      .refine((value) => /[^a-zA-Z0-9\s]+/.test(value), {
        error: "Password must contain at least one special character.",
        params: { details: passwordValidationIssueDetails.specialRequired },
      }),
    confirmPassword: z.string().trim(),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    error: "Passwords do not match.",
    path: ["confirmPassword"],
  });
