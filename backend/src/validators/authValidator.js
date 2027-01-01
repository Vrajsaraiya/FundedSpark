import { z } from "zod";

const passwordSchema = z
  .string()
  .min(1)
  .max(72)
  .refine(
    (value) => Buffer.byteLength(value, "utf8") <= 72,
    "Password must not exceed 72 bytes."
  );

export const registerSchema = z.object({
  fullName: z.string().trim().min(2).max(80),

  email: z.string().trim().email().max(254),

  password: passwordSchema.refine(
    (value) => value.length >= 8,
    "Password must contain at least 8 characters."
  ),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(254),

  password: passwordSchema,
});