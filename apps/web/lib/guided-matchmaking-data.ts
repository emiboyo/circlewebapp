export const guidedMatchmakingPackages = [
  {
    key: "starter",
    name: "Starter Curated Introduction",
    price: "29",
    description: "A focused values-led review and one curated introduction proposal.",
    features: ["Profile and values review", "One curated match proposal", "Moderated introduction if both people consent"],
    numberOfProposals: 1
  },
  {
    key: "deep",
    name: "Deep Compatibility Review",
    price: "59",
    description: "A deeper review of readiness, values, intention, and guided preparation.",
    features: ["Profile, values and readiness review", "Two curated match proposals", "Guided preparation notes", "One moderated introduction session"],
    numberOfProposals: 2
  },
  {
    key: "premium",
    name: "Premium Matchmaking Support",
    price: "149",
    description: "Priority human review with deeper intake support and reflection after the session.",
    features: ["Deeper intake review", "Up to three curated match proposals", "Priority review", "Moderated introduction session", "Post-session reflection support"],
    numberOfProposals: 3
  }
] as const;

export const matchmakingSteps = [
  "Choose a guided matchmaking package",
  "Complete your relationship intake",
  "A Circle matchmaker reviews your values and intentions",
  "We suggest a curated introduction",
  "Both people consent before meeting",
  "Join a moderated live session",
  "Decide privately if you want to continue"
];

export const sampleBookings = [
  { id: "gm-booking-1", packageName: "Deep Compatibility Review", status: "INTAKE_REVIEW", paymentStatus: "PAID", matchmaker: "Nadia Cole" },
  { id: "gm-booking-2", packageName: "Starter Curated Introduction", status: "WAITING_FOR_CONSENT", paymentStatus: "PAID", matchmaker: "Unassigned" }
];

export const sampleProposal = {
  id: "proposal-1",
  status: "WAITING_FOR_CONSENT",
  title: "Curated introduction proposal",
  summary: "You both value long-term clarity, emotional maturity, and steady communication.",
  sharedValues: ["honesty", "growth", "family", "communication"],
  note: "Contact details stay private unless both people consent and Circle unlocks the next step."
};

export const sampleSession = {
  id: "session-1",
  title: "Guided introduction with Nadia",
  scheduledAt: "Thursday, 7:00 PM",
  participants: ["You", "Curated match"],
  matchmaker: "Nadia Cole",
  videoRoomUrl: "https://whereby.com/circle-guided-demo",
  status: "SCHEDULED",
  guidelines: ["Keep contact details private", "Let the matchmaker guide the opening", "Speak with respect and clarity", "Use report if anything feels unsafe"]
};
