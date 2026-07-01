import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import { readinessQuestions, relationshipIntentions, valuesStatements } from "@circle/shared";

const prisma = new PrismaClient();

const photo = (seed: number) => `https://images.unsplash.com/photo-15${seed}?auto=format&fit=crop&w=900&q=80`;

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 12);

  const plans = [
    { key: "free", name: "Free", priceCents: 0, features: ["Basic profile", "Limited explore", "Chat with matches", "Report and block"] },
    { key: "premium", name: "Premium", priceCents: 1900, features: ["More daily likes", "Advanced filters", "Profile insights", "Guided conversation tools"] },
    { key: "growth", name: "Growth", priceCents: 3900, features: ["Full education library", "Compatibility report", "Monthly workshop placeholder", "Better visibility"] }
  ];

  for (const plan of plans) {
    await prisma.subscriptionPlan.upsert({ where: { key: plan.key }, update: plan, create: plan });
  }

  const freePlan = await prisma.subscriptionPlan.findUniqueOrThrow({ where: { key: "free" } });
  const users = [
    { email: "admin@circle.local", city: "London", country: "United Kingdom", role: "SUPER_ADMIN" as const },
    ...Array.from({ length: 10 }, (_, index) => ({
      email: `user${index + 1}@circle.local`,
      city: ["London", "Manchester", "Bristol", "Leeds", "Birmingham"][index % 5],
      country: "United Kingdom"
    }))
  ];

  for (let index = 0; index < users.length; index += 1) {
    const item = users[index];
    const user = await prisma.user.upsert({
      where: { email: item.email },
      update: {},
      create: {
        email: item.email,
        passwordHash,
        phoneNumber: `+4477009000${index}`,
        dateOfBirth: new Date(1990, index % 12, 12),
        city: item.city,
        country: item.country,
        emailVerified: true,
        phoneVerified: true,
        status: "ACTIVE"
      }
    });

    if ("role" in item) {
      await prisma.adminRole.upsert({
        where: { userId_role: { userId: user.id, role: item.role } },
        update: {},
        create: { userId: user.id, role: item.role }
      });
    }

    const profile = await prisma.profile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        displayName: index === 0 ? "Circle Admin" : `User ${index}`,
        gender: index % 2 === 0 ? "Woman" : "Man",
        bio: "I am here for intentional love, mutual respect, and practical growth.",
        occupation: ["Designer", "Teacher", "Product Manager", "Engineer"][index % 4],
        education: "University",
        relationshipIntention: relationshipIntentions[index % relationshipIntentions.length],
        relationshipPace: index % 2 === 0 ? "Steady and clear" : "Thoughtful and patient",
        verificationStatus: index < 6 ? "APPROVED" : "PENDING",
        growthStage: index % 3 === 0 ? "Growth ready" : "Building foundations",
        privacyConsentAt: new Date(),
        communityStandardsAcceptedAt: new Date(),
        onboardingCompletedAt: new Date(),
        communicationStyle: index % 2 === 0 ? "Reflective" : "Direct and warm",
        lifestyle: index % 2 === 0 ? "Community oriented" : "Calm routines",
        characterTraits: ["consistency", "accountability", "patience"],
        values: ["honesty", "growth", "commitment", "respect"],
        profileCompletionPercentage: 85
      }
    });

    await prisma.profilePhoto.create({
      data: {
        profileId: profile.id,
        url: photo(900000000 + index),
        moderationStatus: "APPROVED",
        isPrimary: true
      }
    }).catch(() => undefined);

    for (const interest of ["cooking", "walking", "books", "family", "service"].slice(0, 3 + (index % 3))) {
      await prisma.userInterest.create({ data: { profileId: profile.id, name: interest } }).catch(() => undefined);
    }

    await prisma.subscription.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, planId: freePlan.id, status: "FREE" }
    });
  }

  for (const [index, prompt] of readinessQuestions.entries()) {
    await prisma.readinessQuestion.create({ data: { prompt, category: ["conflict", "accountability", "self-awareness"][index % 3] } }).catch(() => undefined);
  }

  for (const [index, prompt] of valuesStatements.entries()) {
    await prisma.valuesQuestion.create({ data: { prompt, category: ["honesty", "growth", "family", "responsibility"][index % 4] } }).catch(() => undefined);
  }

  const modules = [
    ["Knowing Yourself", "Clarify your patterns, pace, and hopes."],
    ["Intentional Dating", "Date with purpose, clarity, and respect."],
    ["Character Over Chemistry", "Notice the qualities that sustain trust."]
  ];

  for (let moduleIndex = 0; moduleIndex < modules.length; moduleIndex += 1) {
    const module = await prisma.educationModule.create({
      data: { title: modules[moduleIndex][0], description: modules[moduleIndex][1], order: moduleIndex + 1 }
    }).catch(() => undefined);
    if (module) {
      for (let lessonIndex = 0; lessonIndex < 2; lessonIndex += 1) {
        await prisma.educationLesson.create({
          data: {
            moduleId: module.id,
            title: lessonIndex === 0 ? "A clear foundation" : "Practice for the week",
            content: "Attraction is a starting point, but character is what sustains trust. Look for consistency, honesty, patience, responsibility, and emotional maturity.",
            videoUrl: "https://example.com/video-placeholder",
            quiz: { question: "What sustains trust?", answer: "character" },
            reflectionPrompt: "What is one pattern you are growing in?",
            order: lessonIndex + 1
          }
        });
      }
    }
  }

  const user1 = await prisma.user.findUniqueOrThrow({ where: { email: "user1@circle.local" } });
  const user2 = await prisma.user.findUniqueOrThrow({ where: { email: "user2@circle.local" } });
  await prisma.like.create({ data: { fromUserId: user1.id, toUserId: user2.id } }).catch(() => undefined);
  await prisma.like.create({ data: { fromUserId: user2.id, toUserId: user1.id } }).catch(() => undefined);
  const match = await prisma.match.create({ data: { userAId: user1.id, userBId: user2.id } }).catch(() => undefined);
  if (match) {
    await prisma.matchExplanation.create({
      data: {
        matchId: match.id,
        summary: "You matched because you both value long-term clarity, personal growth, and respectful communication.",
        sharedValues: ["honesty", "growth", "commitment"],
        complementaryStrengths: ["steady pace", "reflective communication"],
        interestOverlap: ["books", "walking"],
        growthStageAlignment: "You are both building healthy relationship foundations.",
        suggestedFirstQuestion: "What does a peaceful relationship look like to you?"
      }
    });
    const conversation = await prisma.conversation.create({ data: { matchId: match.id } });
    await prisma.message.create({ data: { conversationId: conversation.id, senderId: user1.id, body: "Hi, I liked your reflection on consistency." } });
  }

  await prisma.report.create({
    data: {
      reporterId: user1.id,
      reportedUserId: user2.id,
      reason: "Profile review",
      details: "Sample report for moderation workflow."
    }
  }).catch(() => undefined);
}

main().finally(async () => prisma.$disconnect());
