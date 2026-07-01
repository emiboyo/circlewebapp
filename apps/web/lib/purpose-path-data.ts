export const growthAreas = [
  "Emotional maturity",
  "Communication",
  "Family and relationships",
  "Purpose and direction",
  "Leadership",
  "Serving others",
  "Community impact",
  "Spiritual openness"
] as const;

export const growthProfiles = [
  { type: "The Peacemaker", summary: "Strong in calm communication, reconciliation and emotional wisdom.", strengths: ["calm communication", "reconciliation", "emotional wisdom"] },
  { type: "The Builder", summary: "Strong in structure, consistency and practical responsibility.", strengths: ["structure", "consistency", "responsibility"] },
  { type: "The Encourager", summary: "Strong in support, kindness and helping others keep going.", strengths: ["support", "kindness", "encouragement"] },
  { type: "The Communicator", summary: "Strong in expression, listening and meaningful conversation.", strengths: ["listening", "expression", "questions"] },
  { type: "The Servant Leader", summary: "Strong in humility, service and care for others.", strengths: ["humility", "service", "care"] },
  { type: "The Vision Carrier", summary: "Strong in purpose, direction and future-focused thinking.", strengths: ["purpose", "direction", "vision"] },
  { type: "The Community Builder", summary: "Strong in connection, inclusion and bringing people together.", strengths: ["connection", "inclusion", "community"] },
  { type: "The Faith-Friendly Explorer", summary: "Open to spiritual growth, values-led conversations and faith-friendly community.", strengths: ["openness", "values", "community"] }
];

export const academyCategories = [
  { title: "Relationship Foundations", modules: ["Dating with clarity", "Building trust through consistency", "Understanding your relationship patterns"] },
  { title: "Emotional Maturity", modules: ["Responding instead of reacting", "Taking responsibility", "Growing through feedback"] },
  { title: "Communication", modules: ["Listening well", "Saying the truth kindly", "Asking better questions"] },
  { title: "Conflict and Forgiveness", modules: ["Repair after disagreement", "Apologising well", "Avoiding silent treatment"] },
  { title: "Boundaries", modules: ["Honouring limits", "Clear expectations", "Healthy pace"] },
  { title: "Character Over Chemistry", modules: ["Consistency", "Integrity", "Trust over time"] },
  { title: "Purpose and Direction", modules: ["Clarifying your values", "Living with intention", "Building a meaningful life"] },
  { title: "Servant Leadership", modules: ["Leading through service", "Humility and responsibility", "Helping others grow"] },
  { title: "Community Impact", modules: ["Showing up consistently", "Encouraging others", "Building healthy spaces"] },
  { title: "Family and Legacy", modules: ["Future conversations", "Healthy family rhythms", "Long-term foundations"] },
  { title: "Faith-Friendly Conversations", faithFriendly: true, modules: ["Values and purpose", "Serving with humility", "Building a life of meaning", "Faith and healthy relationships"] }
];

export const serviceChallenges = [
  { id: "encourage", title: "Encourage Someone", description: "Send a thoughtful message to someone who may need encouragement.", category: "encouragement" },
  { id: "peace", title: "Resolve Peacefully", description: "Reflect on one situation where you can respond with patience instead of reaction.", category: "emotional maturity" },
  { id: "community", title: "Serve Your Community", description: "Give one hour this week to helping your local community, family or someone in need.", category: "service" },
  { id: "mentor", title: "Mentor or Support Someone", description: "Offer guidance, listening or support to someone who is growing.", category: "support" },
  { id: "gratitude", title: "Practice Gratitude", description: "Write down three people or moments you are grateful for and why.", category: "reflection" },
  { id: "conversation", title: "Have a Meaningful Conversation", description: "Ask someone a thoughtful question and listen without rushing to respond.", category: "communication" },
  { id: "consistency", title: "Build Consistency", description: "Choose one small commitment and complete it for seven days.", category: "character" }
];

export const communityGroups = [
  { name: "Communication Circle", description: "Practice clearer, kinder and more meaningful conversations.", category: "general" },
  { name: "Purpose and Direction", description: "Explore values, direction and healthy life rhythms.", category: "general" },
  { name: "Service Challenge Group", description: "Encourage one another through practical service and reflection.", category: "general" },
  { name: "Faith-Friendly Conversations", description: "Optional values-led conversations shaped by faith, purpose and community.", category: "faith-friendly", isFaithFriendly: true, partnerName: "Circle" },
  { name: "Zenith Community Events", description: "Some faith-friendly events may be hosted in partnership with Zenith Community Church.", category: "faith-friendly", isFaithFriendly: true, partnerName: "Zenith Community Church" }
];

export const leadershipStages = [
  { title: "Growth Participant", description: "You are building your foundation through reflection, learning and values." },
  { title: "Consistent Grower", description: "You are showing consistency in learning, reflection and service." },
  { title: "Community Contributor", description: "You are beginning to support others through encouragement, service or community participation." },
  { title: "Circle Host", description: "You are ready to help facilitate healthy conversations and values-led community spaces." },
  { title: "Leadership Cohort", description: "You may be invited into a structured leadership growth pathway based on your interest, consistency and consent." }
];
