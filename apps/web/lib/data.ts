import { readinessQuestions, relationshipIntentions, valuesStatements } from "@circle/shared";

export const nav = [
  ["About", "/about"],
  ["How it works", "/how-it-works"],
  ["Safety", "/safety"],
  ["Pricing", "/pricing"]
] as const;

export const journey = ["Readiness", "Education", "Values", "Matching", "Guidance"];

export const plans = [
  { name: "Free", price: "0", features: ["Basic profile", "Limited explore", "Chat with matches", "Report and block"] },
  { name: "Premium", price: "19", features: ["More daily likes", "See who liked you", "Advanced filters", "Profile insights"] },
  { name: "Growth", price: "39", features: ["Full education library", "Compatibility report", "Workshop placeholder", "Better visibility"] }
];

export const profile = {
  name: "Amara",
  age: 31,
  city: "London",
  intention: relationshipIntentions[0],
  stage: "Growth ready",
  values: ["honesty", "growth", "commitment"],
  interests: ["books", "walking", "cooking"],
  photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
};

export const candidates = [
  { name: "Daniel", age: 34, city: "Bristol", intention: relationshipIntentions[0], shared: ["growth", "respect"], interests: ["walking", "family"], stage: "Building foundations" },
  { name: "Maya", age: 29, city: "Manchester", intention: relationshipIntentions[2], shared: ["honesty", "commitment"], interests: ["books", "service"], stage: "Growth ready" },
  { name: "Sam", age: 36, city: "Leeds", intention: relationshipIntentions[1], shared: ["family", "responsibility"], interests: ["cooking", "community"], stage: "Partnership focused" }
];

export const educationModules = [
  { title: "Knowing Yourself", lessons: ["A clear foundation", "Patterns and pace"], percent: 100 },
  { title: "Intentional Dating", lessons: ["Clarity before chemistry", "Mutual respect"], percent: 50 },
  { title: "Character Over Chemistry", lessons: ["What sustains trust", "Consistency in practice"], percent: 25 }
];

export const adminPages = ["dashboard", "users", "verifications", "profiles", "photos", "reports", "moderation", "education", "questions", "subscriptions", "payments", "analytics", "quiz-results", "audit-logs"];

export const appSections = ["dashboard", "onboarding", "verification", "profile", "intention", "readiness", "values", "education", "circle-academy", "growth-path", "purpose-path", "service-challenges", "community", "leadership-path", "tips", "guided-matchmaking", "explore", "matches", "chat", "subscription", "safety", "settings"] as const;
export { readinessQuestions, valuesStatements };
