"use client";

import { CalendarClock, CheckCircle2, CreditCard, HeartHandshake, ShieldCheck, UserCheck, Video } from "lucide-react";
import { useState } from "react";
import { guidedMatchmakingPackages, matchmakingSteps, sampleBookings, sampleProposal, sampleSession } from "../lib/guided-matchmaking-data";
import { Badge, Button, Card, Progress } from "./ui";

export function GuidedMatchmakingHero() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="bg-cream">
        <Badge tone="success">Premium human-led introductions</Badge>
        <h2 className="mt-4 text-4xl font-bold leading-tight">Meet through values, clarity and human guidance.</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/72">Circle's guided matchmaking sessions help you meet compatible people through a thoughtful, values-led process moderated by a real person.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/app/guided-matchmaking/packages">Book a Guided Session</Button>
          <Button href="/app/guided-matchmaking/bookings" variant="secondary">View bookings</Button>
        </div>
        <p className="mt-5 text-sm text-ink/60">Guided sessions support intentional introductions but do not guarantee a relationship outcome.</p>
      </Card>
      <Card>
        <HeartHandshake className="h-7 w-7 text-coral" />
        <h3 className="mt-3 text-xl font-semibold">You do not just get more swipes.</h3>
        <p className="mt-2 text-sm leading-6 text-ink/70">You get a values-led introduction reviewed by a real person, with consent before any live session.</p>
      </Card>
    </div>
  );
}

export function HowGuidedMatchmakingWorks() {
  return (
    <Card>
      <h3 className="text-2xl font-semibold">How it works</h3>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {matchmakingSteps.map((step, index) => (
          <div className="flex gap-3 rounded-md border border-ink/10 p-3" key={step}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-coral/12 text-sm font-bold text-coral">{index + 1}</span>
            <p className="text-sm font-semibold leading-6">{step}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function PackageCard({ pkg }: { pkg: typeof guidedMatchmakingPackages[number] }) {
  const checkout = async () => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/guided-matchmaking/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ packageKey: pkg.key })
    }).catch(() => undefined);
    window.location.href = "/app/guided-matchmaking/intake";
  };

  return (
    <Card>
      <Badge tone={pkg.key === "deep" ? "success" : "neutral"}>{pkg.numberOfProposals} proposal{pkg.numberOfProposals > 1 ? "s" : ""}</Badge>
      <h3 className="mt-3 text-xl font-semibold">{pkg.name}</h3>
      <p className="mt-2 text-3xl font-bold">GBP {pkg.price}</p>
      <p className="mt-2 text-sm leading-6 text-ink/70">{pkg.description}</p>
      <ul className="mt-4 space-y-2 text-sm text-ink/70">{pkg.features.map((feature) => <li className="flex gap-2" key={feature}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />{feature}</li>)}</ul>
      <button className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-black" onClick={checkout} type="button">
        <CreditCard className="mr-2 h-4 w-4" />
        Choose package
      </button>
    </Card>
  );
}

export function MatchmakingPackages() {
  return <div className="grid gap-4 lg:grid-cols-3">{guidedMatchmakingPackages.map((pkg) => <PackageCard key={pkg.key} pkg={pkg} />)}</div>;
}

export function MatchmakingIntakeForm() {
  const [saved, setSaved] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());
    await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/guided-matchmaking/intake`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body)
    }).catch(() => undefined);
    setSaved(true);
  };

  return (
    <Card>
      <form className="grid gap-5" onSubmit={submit}>
        <div><Badge tone="warning">Matchmaking intake</Badge><h2 className="mt-3 text-2xl font-semibold">Help your matchmaker understand your journey</h2></div>
        <Select name="relationshipStage" label="Relationship stage" options={["Single and preparing", "Single and ready to date", "Currently dating but open to clarity", "Previously paused dating and returning"]} />
        <Select name="relationshipIntention" label="Relationship intention" options={["Intentional long-term partnership", "Life partnership and family-oriented", "Purposeful dating with growth", "Structured exploration"]} />
        <CheckboxGroup name="mostImportantValues" label="What matters most" options={["Faith/spiritual openness", "Family", "Emotional maturity", "Communication", "Financial responsibility", "Shared purpose", "Long-term vision", "Service/community", "Lifestyle alignment"]} />
        <Textarea name="nonNegotiables" label="Non-negotiables" />
        <CheckboxGroup name="preferredPartnerQualities" label="Preferred partner qualities" options={["honesty", "consistency", "patience", "ambition", "kindness", "humility", "emotional maturity", "family-oriented", "faith-friendly", "growth-minded"]} />
        <Select name="comfortLevel" label="Comfort level" options={["I am happy to meet in a moderated live session", "I want to review match details first", "I prefer slower introductions", "I need guidance before meeting"]} />
        <div className="grid gap-4 md:grid-cols-3">
          <Input name="preferredDays" label="Preferred days" />
          <Input name="timeWindows" label="Preferred time windows" />
          <Input name="timezone" label="Timezone" />
        </div>
        <div className="rounded-md bg-cream p-4 text-sm text-ink/75">
          <label className="flex gap-2"><input required name="consentAccepted" type="checkbox" />I understand this is not a guarantee of a relationship, I consent to Circle reviewing my profile and values, and both people must consent before a session is confirmed.</label>
        </div>
        {saved ? <p className="rounded-md bg-sage/10 p-3 text-sm font-semibold text-sage">Intake saved. A Circle matchmaker can now review your booking.</p> : null}
        <button className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white" type="submit">Submit intake</button>
      </form>
    </Card>
  );
}

export function BookingStatusCard() {
  return <div className="grid gap-4">{sampleBookings.map((booking) => <Card key={booking.id}><div className="flex flex-wrap items-start justify-between gap-3"><div><Badge tone="success">{booking.paymentStatus}</Badge><h3 className="mt-3 text-xl font-semibold">{booking.packageName}</h3><p className="mt-2 text-sm text-ink/70">Status: {booking.status.replaceAll("_", " ").toLowerCase()} · Matchmaker: {booking.matchmaker}</p></div><Button href="/app/guided-matchmaking/session/session-1" variant="secondary">Open session</Button></div></Card>)}</div>;
}

export function CuratedProposalCard() {
  return (
    <Card>
      <Badge tone="warning">{sampleProposal.status.replaceAll("_", " ").toLowerCase()}</Badge>
      <h3 className="mt-3 text-xl font-semibold">{sampleProposal.title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink/70">{sampleProposal.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">{sampleProposal.sharedValues.map((value) => <Badge key={value}>{value}</Badge>)}</div>
      <p className="mt-4 rounded-md bg-cream p-3 text-sm text-ink/70">{sampleProposal.note}</p>
      <div className="mt-5 flex flex-wrap gap-3"><Button>Accept introduction</Button><Button variant="secondary">Decline respectfully</Button></div>
    </Card>
  );
}

export function GuidedSessionRoom() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <Card className="min-h-[420px]">
        <Badge tone="success">{sampleSession.status.toLowerCase()}</Badge>
        <h2 className="mt-3 text-2xl font-semibold">{sampleSession.title}</h2>
        <p className="mt-2 text-sm text-ink/70">{sampleSession.scheduledAt} · Matchmaker: {sampleSession.matchmaker}</p>
        <div className="mt-6 grid min-h-56 place-items-center rounded-lg bg-ink text-center text-white">
          <div><Video className="mx-auto h-10 w-10 text-coral" /><p className="mt-3 font-semibold">Video room placeholder</p><p className="mt-2 text-sm text-white/70">Provider can later be Daily, Twilio, Agora, Whereby, or Zoom.</p></div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3"><Button href={sampleSession.videoRoomUrl}>Join session</Button><Button href="/app/safety" variant="secondary">Report issue</Button></div>
      </Card>
      <Card><h3 className="text-xl font-semibold">Session guidelines</h3><div className="mt-4 space-y-2">{sampleSession.guidelines.map((item) => <p className="flex gap-2 text-sm text-ink/70" key={item}><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sage" />{item}</p>)}</div><p className="mt-5 rounded-md bg-cream p-3 text-sm text-ink/70">Chat stays disabled unless enabled by the matchmaker.</p></Card>
    </div>
  );
}

export function PostSessionFeedbackForm() {
  return (
    <Card>
      <Badge tone="warning">Private feedback</Badge>
      <h2 className="mt-3 text-2xl font-semibold">How did the session feel?</h2>
      <form className="mt-5 grid gap-4">
        {["Did you feel respected?", "Did the conversation feel comfortable?", "Did your values seem aligned?", "Would you like another guided match?"].map((label) => <Select key={label} label={label} name={label} options={["Yes", "I am unsure", "No"]} />)}
        <Select label="Would you like to continue the conversation?" name="wantsToContinue" options={["Yes, I would like to continue", "I am unsure", "No, I would prefer to close respectfully"]} />
        <Textarea name="concernNote" label="Any concern you want Circle to know?" />
        <Button>Submit private feedback</Button>
      </form>
    </Card>
  );
}

export function MatchmakerCandidateCard() {
  return (
    <Card>
      <Badge tone="success">Suggested candidate</Badge>
      <h3 className="mt-3 text-xl font-semibold">Daniel, 34</h3>
      <p className="mt-2 text-sm text-ink/70">Compatibility summary: shared values in growth, family and respectful communication.</p>
      <div className="mt-4 flex flex-wrap gap-2"><Badge>growth</Badge><Badge>family</Badge><Badge>communication</Badge></div>
      <p className="mt-4 text-sm text-ink/70">Potential concern: prefers slower introductions. Suggested angle: clarity around pace and expectations.</p>
    </Card>
  );
}

export function AdminMatchmakingDashboard() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {["New paid bookings", "Pending intakes", "Waiting for consent", "Upcoming sessions", "Needs review", "Revenue"].map((label, index) => <Card key={label}><p className="text-sm text-ink/60">{label}</p><p className="mt-2 text-3xl font-bold">{[4, 7, 3, 2, 5, "GBP 436"][index]}</p></Card>)}
      <Card className="lg:col-span-2"><h2 className="text-xl font-semibold">Session to chat unlock</h2><div className="mt-4"><Progress value={42} /></div><p className="mt-3 text-sm text-ink/70">Only unlock chat when both people privately choose to continue.</p></Card>
      <Card><UserCheck className="h-6 w-6 text-coral" /><h2 className="mt-3 text-xl font-semibold">Safety posture</h2><p className="mt-2 text-sm text-ink/70">Private notes are never shown to users. Declines are neutral and respectful.</p></Card>
    </div>
  );
}

export function AdminProposalBuilder() {
  return <Card><Badge tone="warning">Proposal builder</Badge><h2 className="mt-3 text-xl font-semibold">Create a curated match proposal</h2><p className="mt-2 text-sm text-ink/70">Compare intake, values, readiness, education progress, and safety status before sending to both users for consent.</p><div className="mt-5 grid gap-4 md:grid-cols-2"><MatchmakerCandidateCard /><MatchmakerCandidateCard /></div><div className="mt-5"><Button>Send proposal for consent</Button></div></Card>;
}

function Input({ label, name }: { label: string; name: string }) {
  return <label className="text-sm font-medium">{label}<input className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" name={name} /></label>;
}

function Textarea({ label, name }: { label: string; name: string }) {
  return <label className="text-sm font-medium">{label}<textarea className="mt-1 min-h-24 w-full rounded-md border border-ink/15 px-3 py-2" name={name} /></label>;
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return <label className="text-sm font-medium">{label}<select className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" name={name}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
}

function CheckboxGroup({ label, name, options }: { label: string; name: string; options: string[] }) {
  return <fieldset><legend className="text-sm font-medium">{label}</legend><div className="mt-2 grid gap-2 md:grid-cols-3">{options.map((option) => <label className="flex gap-2 rounded-md border border-ink/10 p-2 text-sm" key={option}><input name={name} type="checkbox" value={option} />{option}</label>)}</div></fieldset>;
}
