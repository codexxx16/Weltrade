import { z } from "zod";

export const emailSchema = z
  .string()
  .min(1, "Enter your email address")
  .email("That email address looks incomplete");

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Too long — 72 characters max");

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  remember: z.boolean().default(true),
});

export const reentrySchema = z.object({ password: passwordSchema });

export const registerStepOneSchema = z
  .object({
    firstName: z.string().min(2, "Enter your first name"),
    lastName: z.string().min(2, "Enter your last name"),
    email: emailSchema,
    country: z.string().min(2, "Select your country of residence"),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Repeat your password"),
    age: z.literal(true, { errorMap: () => ({ message: "You must be 18 or older" }) }),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter all 6 digits"),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type ReentryValues = z.infer<typeof reentrySchema>;
export type RegisterValues = z.infer<typeof registerStepOneSchema>;
export type OtpValues = z.infer<typeof otpSchema>;

export function passwordStrength(pw: string): { score: number; label: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ["Too short", "Weak", "Fair", "Good", "Strong", "Excellent"] as const;
  return { score: Math.min(score, 5), label: labels[Math.min(score, 5)] ?? "Weak" };
}
