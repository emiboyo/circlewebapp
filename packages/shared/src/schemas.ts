import { z } from "zod";
import { relationshipIntentions } from "./constants";

const eighteenYearsAgo = () => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 18);
  return date;
};

export const registerSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Z]/, "Password needs at least one uppercase letter.")
    .regex(/[0-9]/, "Password needs at least one number."),
  phoneNumber: z.string().min(7, "Enter a valid phone number."),
  dateOfBirth: z.coerce.date().max(eighteenYearsAgo(), "You must be at least 18 to join Circle."),
  city: z.string().min(2, "Enter your city."),
  country: z.string().min(2, "Enter your country.")
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const profileSchema = z.object({
  displayName: z.string().min(2).max(80),
  gender: z.string().min(1).optional(),
  bio: z.string().max(600).optional(),
  occupation: z.string().max(120).optional(),
  education: z.string().max(120).optional(),
  city: z.string().min(2),
  country: z.string().min(2),
  relationshipIntention: z.enum(relationshipIntentions),
  relationshipPace: z.string().min(2),
  interests: z.array(z.string()).max(20).default([])
});

export const readinessAnswerSchema = z.object({
  questionId: z.string(),
  score: z.number().int().min(1).max(5)
});

export const readinessSubmissionSchema = z.object({
  answers: z.array(readinessAnswerSchema).min(1)
});

export const valuesSubmissionSchema = z.object({
  answers: z.array(z.object({ questionId: z.string(), response: z.enum(["AGREE", "NEUTRAL", "DISAGREE"]) })),
  topFive: z.array(z.string()).min(1).max(5),
  dealBreakers: z.array(z.string()).max(10),
  relationshipPace: z.string().min(2)
});

export const reportSchema = z.object({
  reportedUserId: z.string().optional(),
  messageId: z.string().optional(),
  reason: z.string().min(4),
  details: z.string().max(1000).optional()
});

export const uploadPhotoSchema = z.object({
  url: z.string().url().or(z.string().startsWith("/")).default("/placeholder-profile.jpg")
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
