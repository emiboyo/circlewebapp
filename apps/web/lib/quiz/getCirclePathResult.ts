export type CirclePathAnswers = Record<string, string>;

export type CirclePathResult = {
  pathKey: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedNextSteps: string[];
  suggestedFeatures: string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
};

const results: Record<string, CirclePathResult> = {
  readiness_builder: {
    pathKey: "readiness_builder",
    title: "Your Circle Path: Readiness Builder",
    subtitle: "Start by understanding yourself and building healthier relationship foundations.",
    description: "You may benefit most from Circle's Readiness Insight, short relationship lessons, reflection prompts and values profile before moving fully into matching.",
    recommendedNextSteps: ["Complete your Readiness Insight", "Build your values profile", "Start the Knowing Yourself module", "Reflect on your relationship patterns", "Unlock intentional matching when you feel ready"],
    suggestedFeatures: ["Readiness Insight", "Values Profile", "Knowing Yourself lessons", "Reflection journal", "Growth progress"],
    primaryCta: { label: "Create Account and Start Readiness", href: "/register?path=readiness_builder" },
    secondaryCta: { label: "Explore how Circle works", href: "/how-it-works" }
  },
  intentional_matcher: {
    pathKey: "intentional_matcher",
    title: "Your Circle Path: Intentional Matcher",
    subtitle: "Meet people through values, clarity and long-term direction.",
    description: "You are ready for a dating experience that goes deeper than swiping. Circle can help you match through values, intention, growth stage, interests and meaningful conversation prompts.",
    recommendedNextSteps: ["Create your profile", "Choose your relationship intention", "Complete your values profile", "Explore compatible profiles", "Start guided conversations after matching"],
    suggestedFeatures: ["Values-based matching", "Relationship intention alignment", "Match explanations", "Guided conversation prompts", "Safety and verification"],
    primaryCta: { label: "Create Account and Start Matching", href: "/register?path=intentional_matcher" },
    secondaryCta: { label: "See pricing", href: "/pricing" }
  },
  communication_grower: {
    pathKey: "communication_grower",
    title: "Your Circle Path: Communication Grower",
    subtitle: "Strengthen clarity, emotional maturity and meaningful conversation.",
    description: "You may benefit most from guided conversation tools, communication lessons, conflict reflections and practical prompts that help relationships move with more clarity and care.",
    recommendedNextSteps: ["Start the Communication module", "Try guided conversation prompts", "Reflect on expectations and boundaries", "Learn conflict repair skills", "Use post-date or relationship reflections"],
    suggestedFeatures: ["Communication lessons", "Guided prompts", "Conflict module", "Reflection tools", "Relationship check-ins"],
    primaryCta: { label: "Create Account and Build Communication", href: "/register?path=communication_grower" }
  },
  relationship_growth: {
    pathKey: "relationship_growth",
    title: "Your Circle Path: Relationship Growth",
    subtitle: "Keep growing together with structure, reflection and guided support.",
    description: "Circle is not only for singles. You can use Circle to strengthen communication, clarify expectations, grow in commitment and build healthier long-term patterns together.",
    recommendedNextSteps: ["Explore relationship growth lessons", "Use shared reflection prompts", "Learn communication and conflict tools", "Track growth milestones", "Explore coaching support when available"],
    suggestedFeatures: ["Relationship education", "Shared reflections", "Commitment lessons", "Conflict and boundaries modules", "Future couples support"],
    primaryCta: { label: "Create Account and Start Growing", href: "/register?path=relationship_growth" }
  },
  guided_support: {
    pathKey: "guided_support",
    title: "Your Circle Path: Guided Support",
    subtitle: "Receive structure, clarity and support for your relationship journey.",
    description: "You may benefit from a more guided experience with relationship education, reflection tools, structured growth plans and future coaching or clarity sessions.",
    recommendedNextSteps: ["Complete your Readiness Insight", "Start a structured education path", "Save reflections in your journal", "Explore future coaching packages", "Use guided support tools"],
    suggestedFeatures: ["Structured education", "Readiness Insight", "Reflection journal", "Coaching support placeholder", "Growth dashboard"],
    primaryCta: { label: "Create Account and Get Guided Support", href: "/register?path=guided_support" }
  },
  foundations: {
    pathKey: "foundations",
    title: "Your Circle Path: Healthy Relationship Foundations",
    subtitle: "Start with clarity, values and practical growth.",
    description: "Circle will help you understand where you are, grow in relationship readiness, and choose the right next step for your relationship journey.",
    recommendedNextSteps: ["Understand where you are", "Build a values profile", "Choose a relationship growth path", "Explore education", "Continue when you feel clear"],
    suggestedFeatures: ["Readiness Insight", "Values Profile", "Relationship education", "Guided prompts", "Growth dashboard"],
    primaryCta: { label: "Create Account and Save My Path", href: "/register?path=foundations" }
  }
};

export function getCirclePathResult(answers: CirclePathAnswers): CirclePathResult {
  const values = Object.values(answers);

  if (["committed_relationship", "married"].includes(answers.stage)) {
    return results.relationship_growth;
  }

  if (values.some((value) => ["coaching_path", "deep", "support", "guidance", "structure"].includes(value))) {
    return results.guided_support;
  }

  if (values.some((value) => ["committed_relationship", "married", "couples_path", "commitment", "long_term"].includes(value))) {
    return results.relationship_growth;
  }

  if (values.some((value) => ["dating_someone", "communication", "shallow_conversations", "conflict", "communication_path"].includes(value))) {
    return results.communication_grower;
  }

  if (values.some((value) => ["single_dating", "meet_people", "shared_values", "trust", "matching_path"].includes(value))) {
    return results.intentional_matcher;
  }

  if (values.some((value) => ["single_preparing", "readiness", "self_understanding", "relationship_habits", "readiness_path"].includes(value))) {
    return results.readiness_builder;
  }

  return results.foundations;
}
