export const pricingPageData = {
  seo: {
    title: "Circle Pricing | Free, Premium and Growth Plans",
    description:
      "Choose the Circle plan that fits your relationship journey. Safety tools are always free, with optional upgrades for deeper education, insights and guided support."
  },
  hero: {
    badge: "Pricing",
    title: "Start free. Grow when you are ready.",
    subtitle:
      "Circle keeps the essentials accessible while offering optional upgrades for deeper learning, profile insight and guided relationship growth.",
    primaryCta: {
      label: "Join Circle",
      href: "/register"
    },
    secondaryCta: {
      label: "Compare plans",
      href: "#plans"
    }
  },
  plans: [
    {
      key: "free",
      name: "Free",
      eyebrow: "Start with the foundations",
      price: "GBP 0",
      cadence: "forever",
      description:
        "Create your profile, complete the core journey and connect safely with mutual matches.",
      cta: {
        label: "Start free",
        href: "/register?plan=free"
      },
      features: [
        "Basic profile",
        "Limited explore",
        "Limited education",
        "Limited likes",
        "Basic matching",
        "Chat with matches",
        "Report and block"
      ]
    },
    {
      key: "premium",
      name: "Premium",
      eyebrow: "More clarity while dating",
      price: "GBP 19",
      cadence: "per month",
      description:
        "For people who want more visibility, guided conversation tools and better profile feedback.",
      cta: {
        label: "Choose Premium",
        href: "/register?plan=premium"
      },
      featured: true,
      features: [
        "More daily likes",
        "See who liked you",
        "Advanced filters",
        "More education content",
        "Guided conversation tools",
        "Profile insights"
      ]
    },
    {
      key: "growth",
      name: "Growth",
      eyebrow: "Deeper learning and support",
      price: "GBP 39",
      cadence: "per month",
      description:
        "For users who want the full education library, deeper compatibility insight and growth support.",
      cta: {
        label: "Choose Growth",
        href: "/register?plan=growth"
      },
      features: [
        "Full education library",
        "Advanced compatibility report",
        "Monthly group workshop placeholder",
        "Better matching visibility",
        "Learning recommendations",
        "Growth Ready path"
      ]
    }
  ],
  guarantees: [
    "Report, block and delete account are always free.",
    "Safety tools are never premium-only.",
    "No public character scores or cold compatibility numbers.",
    "Mock checkout is used locally when Stripe keys are absent."
  ],
  comparisonRows: [
    ["Basic profile", "Included", "Included", "Included"],
    ["Limited explore", "Included", "Included", "Included"],
    ["Chat with matches", "Included", "Included", "Included"],
    ["Report and block", "Included", "Included", "Included"],
    ["More daily likes", "Limited", "Included", "Included"],
    ["See who liked you", "-", "Included", "Included"],
    ["Advanced filters", "-", "Included", "Included"],
    ["Full education library", "-", "Partial", "Included"],
    ["Advanced compatibility report", "-", "-", "Included"],
    ["Monthly workshop placeholder", "-", "-", "Included"]
  ],
  stripe: {
    eyebrow: "Stripe-ready checkout",
    title: "Built for real subscriptions, calm enough for local development.",
    body:
      "Circle is structured for Stripe checkout and webhooks in production. In local development, checkout can safely run in mock mode when Stripe keys are not configured."
  },
  faqs: [
    {
      question: "Can I use Circle for free?",
      answer:
        "Yes. The Free plan includes a basic profile, limited explore, basic matching, chat with matches and all safety tools."
    },
    {
      question: "Are safety features paid?",
      answer:
        "No. Reporting, blocking, unmatching, pausing your profile and account deletion should never depend on a paid plan."
    },
    {
      question: "Do I need Premium to have meaningful matches?",
      answer:
        "No. Circle is designed so values-led matching works from the Free plan. Paid plans add more insight, visibility and guided tools."
    },
    {
      question: "Does checkout require Stripe keys locally?",
      answer:
        "No. The backend is structured for Stripe, but local development can use mock checkout mode until real keys are added."
    }
  ]
};
