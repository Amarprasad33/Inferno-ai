import { z } from "zod";

export const signupFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().email({ message: "Enter a valid email address" }),
  password: z.string().min(8, "Use at least 8 characters"),
});

export type SignupSchemaType = z.infer<typeof signupFormSchema>;

// Signing in only needs a password: length rules belong to sign-up, and repeating them here
// would reject accounts created before a rule changed.
export const signinFormSchema = z.object({
  email: z.string().email({ message: "Enter a valid email address" }),
  password: z.string().min(1, "Enter your password"),
});

export type SigninSchemaType = z.infer<typeof signinFormSchema>;
