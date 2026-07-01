"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadPhotoSchema = exports.reportSchema = exports.valuesSubmissionSchema = exports.readinessSubmissionSchema = exports.readinessAnswerSchema = exports.profileSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
const constants_1 = require("./constants");
const eighteenYearsAgo = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 18);
    return date;
};
exports.registerSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
    phoneNumber: zod_1.z.string().min(7),
    dateOfBirth: zod_1.z.coerce.date().max(eighteenYearsAgo(), "You must be at least 18 to join Circle."),
    city: zod_1.z.string().min(2),
    country: zod_1.z.string().min(2)
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1)
});
exports.profileSchema = zod_1.z.object({
    displayName: zod_1.z.string().min(2).max(80),
    gender: zod_1.z.string().min(1).optional(),
    bio: zod_1.z.string().max(600).optional(),
    occupation: zod_1.z.string().max(120).optional(),
    education: zod_1.z.string().max(120).optional(),
    city: zod_1.z.string().min(2),
    country: zod_1.z.string().min(2),
    relationshipIntention: zod_1.z.enum(constants_1.relationshipIntentions),
    relationshipPace: zod_1.z.string().min(2),
    interests: zod_1.z.array(zod_1.z.string()).max(20).default([])
});
exports.readinessAnswerSchema = zod_1.z.object({
    questionId: zod_1.z.string(),
    score: zod_1.z.number().int().min(1).max(5)
});
exports.readinessSubmissionSchema = zod_1.z.object({
    answers: zod_1.z.array(exports.readinessAnswerSchema).min(1)
});
exports.valuesSubmissionSchema = zod_1.z.object({
    answers: zod_1.z.array(zod_1.z.object({ questionId: zod_1.z.string(), response: zod_1.z.enum(["AGREE", "NEUTRAL", "DISAGREE"]) })),
    topFive: zod_1.z.array(zod_1.z.string()).min(1).max(5),
    dealBreakers: zod_1.z.array(zod_1.z.string()).max(10),
    relationshipPace: zod_1.z.string().min(2)
});
exports.reportSchema = zod_1.z.object({
    reportedUserId: zod_1.z.string().optional(),
    messageId: zod_1.z.string().optional(),
    reason: zod_1.z.string().min(4),
    details: zod_1.z.string().max(1000).optional()
});
exports.uploadPhotoSchema = zod_1.z.object({
    url: zod_1.z.string().url().or(zod_1.z.string().startsWith("/")).default("/placeholder-profile.jpg")
});
