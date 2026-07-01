import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { MessageCircle, Shield, UserRound, GraduationCap } from "lucide-react";
import { AppMenu } from "../../../components/app-menu";
import { OnboardingCourse } from "../../../components/onboarding-course";
import { SavedCirclePathNotice } from "../../../components/quiz/SavedCirclePathNotice";
import { DashboardStoriesCard } from "../../../components/testimonials";
import { TipsHub } from "../../../components/tips-hub";
import { Badge, Button, Card, ChatBubble, ConversationPromptCard, EducationLessonCard, MatchExplanationCard, ProfileCard, Progress, ReadinessResultCard, ValuesQuestionCard } from "../../../components/ui";
import { appSections, candidates, educationModules, profile, readinessQuestions, valuesStatements } from "../../../lib/data";

type CurrentUser = {
  email: string;
  displayName: string;
};

const titles: Record<string, string> = {
  dashboard: "Dashboard",
  onboarding: "Onboarding",
  verification: "Verification",
  profile: "Profile",
  intention: "Relationship intention",
  readiness: "Readiness Insight",
  values: "Values profile",
  education: "Education",
  "circle-academy": "Circle Academy",
  "growth-path": "My Growth Path",
  "purpose-path": "Purpose Path",
  "service-challenges": "Service Challenges",
  community: "Community",
  "leadership-path": "Leadership Growth",
  tips: "Daily tips",
  "guided-matchmaking": "Guided matchmaking",
  explore: "Explore",
  matches: "Matches",
  chat: "Chat",
  subscription: "Subscription",
  safety: "Safety",
  settings: "Settings"
};

function getCurrentUser(): CurrentUser | null {
  const token = cookies().get("circle_token")?.value;
  if (!token) return null;

  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8"));
    if (typeof payload.email !== "string") return null;
    const nameFromEmail = payload.email.split("@")[0].replace(/[._-]+/g, " ").trim();
    const displayName = nameFromEmail ? nameFromEmail.replace(/\b\w/g, (letter: string) => letter.toUpperCase()) : "Your";
    return { email: payload.email, displayName };
  } catch {
    return null;
  }
}

export default function AppSection({ params }: { params: { section: string } }) {
  if (!appSections.includes(params.section as any)) notFound();
  const currentUser = getCurrentUser();
  const menuItems = [
    { label: "Circle", href: "/" },
    ...appSections.map((section) => ({
      label: titles[section] ?? section,
      href: `/app/${section}`,
      active: section === params.section
    }))
  ];

  return (
    <main className="min-h-screen bg-cream/25">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="text-xl font-bold text-ink">Circle</Link>
          <AppMenu items={menuItems} />
        </div>
      </header>
      <section className="mx-auto max-w-7xl p-5 md:p-8">
        <div className="mb-6">
          <Badge>{currentUser ? currentUser.email : "User app"}</Badge>
          <h1 className="mt-2 text-3xl font-bold">{params.section === "profile" && currentUser ? `${currentUser.displayName}'s profile` : titles[params.section]}</h1>
        </div>
        {renderSection(params.section, currentUser)}
      </section>
    </main>
  );
}

function renderSection(section: string, currentUser: CurrentUser | null) {
  if (section === "dashboard") {
    return <div className="grid gap-5"><SavedCirclePathNotice /><DashboardStoriesCard /><div className="grid gap-5 lg:grid-cols-3"><Card className="lg:col-span-2"><h2 className="text-xl font-semibold">Foundation progress</h2><div className="mt-5 space-y-4">{["Onboarding", "Verification started", "Education", "Messaging unlock"].map((label, index) => <div key={label}><div className="mb-2 flex justify-between text-sm"><span>{label}</span><span>{[88, 100, 50, 50][index]}%</span></div><Progress value={[88, 100, 50, 50][index]} /></div>)}</div></Card><Card><GraduationCap className="h-6 w-6 text-coral" /><h2 className="mt-3 text-xl font-semibold">Next lesson</h2><p className="mt-2 text-sm text-ink/70">Character Over Chemistry: What sustains trust.</p><div className="mt-5"><Button href="/app/education">Continue</Button></div></Card></div></div>;
  }
  if (section === "onboarding") {
    return <OnboardingCourse displayName={currentUser?.displayName ?? "there"} />;
  }
  if (section === "profile") {
    const displayName = currentUser?.displayName ?? profile.name;
    return <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]"><Card><div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between"><div><Badge tone="warning">Profile in progress</Badge><h2 className="mt-3 text-2xl font-semibold">{displayName}</h2><p className="mt-1 text-ink/70">{currentUser?.email ?? "Complete your account details"} - {profile.intention}</p><p className="mt-4 text-ink/70">Your account is signed in as {currentUser?.email ?? "this user"}. Complete onboarding to add your bio, city, values, interests, relationship pace, and education badges.</p><div className="mt-4 flex flex-wrap gap-2">{profile.values.concat(profile.interests).map((item) => <Badge key={item}>{item}</Badge>)}</div></div><div className="shrink-0 self-center sm:self-start"><img className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-soft ring-1 ring-ink/10 sm:h-40 sm:w-40" src={profile.photo} alt={`${displayName} profile picture`} /></div></div><div className="mt-6 flex flex-wrap gap-3"><Button href="/app/onboarding">Complete onboarding</Button><Button href="/app/settings" variant="secondary">Edit settings</Button></div></Card><Card><h3 className="text-xl font-semibold">Profile checklist</h3><div className="mt-4 space-y-3 text-sm text-ink/70">{["Add profile photo", "Write your bio", "Confirm location", "Choose relationship pace"].map((item, index) => <div className="flex items-center justify-between rounded-md border border-ink/10 px-3 py-2" key={item}><span>{item}</span><Badge tone={index === 0 ? "success" : "warning"}>{index === 0 ? "Started" : "Next"}</Badge></div>)}</div></Card></div>;
  }
  if (section === "readiness") {
    return <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]"><Card><h2 className="text-xl font-semibold">Readiness Insight</h2><div className="mt-4 space-y-3">{readinessQuestions.map((question) => <label className="block rounded-md border border-ink/10 p-3 text-sm" key={question}>{question}<input className="mt-3 w-full" type="range" min="1" max="5" /></label>)}</div></Card><ReadinessResultCard /></div>;
  }
  if (section === "values") {
    return <div className="grid gap-4">{valuesStatements.map((statement) => <ValuesQuestionCard key={statement} statement={statement} />)}<Card><h2 className="font-semibold">Top 5 non-negotiables and deal-breakers</h2><p className="mt-2 text-sm text-ink/70">MVP controls for priorities, deal-breakers, and preferred relationship pace.</p></Card></div>;
  }
  if (section === "education") {
    return <div className="grid gap-4 md:grid-cols-3">{educationModules.map((module) => <EducationLessonCard key={module.title} title={module.title} percent={module.percent} />)}</div>;
  }
  if (section === "tips") {
    return <TipsHub displayName={currentUser?.displayName ?? "Circle member"} />;
  }
  if (section === "explore") {
    return <div className="grid gap-5"><Card><Badge tone="success">Explore unlocked</Badge><p className="mt-3 text-sm text-ink/70">Explore requires onboarding, intention, and Readiness Insight. Full explore opens at 30% education completion.</p></Card><div className="grid gap-4 lg:grid-cols-3">{candidates.map((candidate) => <ProfileCard key={candidate.name} person={candidate} />)}</div></div>;
  }
  if (section === "matches") {
    return <div className="grid gap-5 lg:grid-cols-2"><MatchExplanationCard /><Card><h2 className="text-xl font-semibold">Active matches</h2><p className="mt-2 text-sm text-ink/70">Only mutual likes create matches. Passed, blocked, suspended, and incomplete profiles are excluded.</p></Card></div>;
  }
  if (section === "chat") {
    return <div className="grid gap-5 lg:grid-cols-[320px_1fr]"><Card><h2 className="font-semibold">Conversations</h2><p className="mt-3 text-sm">Amara</p></Card><Card><Badge>Values discussion</Badge><div className="mt-4 space-y-3"><ChatBubble>Hi, I liked your reflection on consistency.</ChatBubble><ChatBubble mine>Thank you. What does loyalty mean in daily life for you?</ChatBubble></div><div className="mt-5"><ConversationPromptCard prompt="What are you currently growing in?" /></div><div className="mt-5 flex gap-2"><Button><MessageCircle className="mr-2 h-4 w-4" />Send</Button><Button variant="secondary">Closure</Button></div></Card></div>;
  }
  if (section === "subscription") {
    return <div className="grid gap-4 md:grid-cols-3">{["Free", "Premium", "Growth"].map((plan) => <Card key={plan}><h2 className="text-xl font-semibold">{plan}</h2><p className="mt-2 text-sm text-ink/70">Stripe-ready checkout uses mock mode when local keys are absent.</p><div className="mt-5"><Button>{plan === "Free" ? "Current plan" : "Choose plan"}</Button></div></Card>)}</div>;
  }
  if (section === "safety") {
    return <div className="grid gap-4 md:grid-cols-2"><Card><Shield className="h-6 w-6 text-sage" /><h2 className="mt-3 text-xl font-semibold">Safety tools</h2><p className="mt-2 text-sm text-ink/70">Report, block, unmatch, hide profile, pause profile, and delete account are always available.</p></Card><Card><h2 className="text-xl font-semibold">Date tips</h2><p className="mt-2 text-sm text-ink/70">Meet in public first, tell a trusted person your plan, and keep your pace mutual.</p></Card></div>;
  }
  if (section === "verification") {
    return <Card><Badge tone="warning">Pending</Badge><h2 className="mt-3 text-xl font-semibold">Verification should feel safe, not invasive.</h2><p className="mt-2 text-sm text-ink/70">Email, phone, and selfie placeholders are ready for manual admin review.</p></Card>;
  }
  if (section === "intention") {
    return <div className="grid gap-4 md:grid-cols-2">{["Intentional long-term partnership", "Life partnership and family-oriented", "Purposeful dating with growth", "Structured exploration"].map((item) => <Card key={item}><UserRound className="h-5 w-5 text-coral" /><h2 className="mt-3 font-semibold">{item}</h2></Card>)}</div>;
  }
  return <Card><h2 className="text-xl font-semibold">{section}</h2><p className="mt-2 text-sm text-ink/70">Settings and local placeholders for this MVP route.</p></Card>;
}
