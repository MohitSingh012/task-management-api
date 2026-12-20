import { z } from "zod";

export const registerSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(50),

  email: z.string()
    .trim()
    .email("Invalid email address")
    .transform((email) => email.toLowerCase()),

  password: z.string()
    .min(8, "Password must contain at least 8 characters")
    .max(72, "Password cannot exceed 72 characters")
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string()
    .trim()
    .email("Invalid email address")
    .transform((email) => email.toLowerCase()),

  password: z.string()
    .min(1, "Password is required")
    .max(72, "Invalid password")
});

export type LoginInput = z.infer<typeof loginSchema>;