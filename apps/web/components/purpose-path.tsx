"use client";

import { BookOpen, CheckCircle2, Compass, HeartHandshake, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { academyCategories, communityGroups, growthAreas, growthProfiles, leadershipStages, serviceChallenges } from "../lib/purpose-path-data";
import { Badge, Button, Card, Progress } from "./ui";

export function GrowthProfileBadge({ profileType = "The Community Builder" }: { profileType?: string }) {
  return <Badge tone="success">{profileType}</Badge>;
}

export function GrowthPathCard() {
  const profile = growthProfiles[6];
  return (
    <Card className="bg-cream">
      <GrowthProfileBadge profileType={profile.type} />
      <h2 className="mt-3 text-2xl font-semibold">Your current growth profile appears to be {profile.type}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-ink/70">{profile.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">{profile.strengths.map((item) => <Badge key={item}>{item}</Badge>)}</div>
    </Card>
  );
}

export function PurposePreferenceForm() {
  const [saved, setSaved] = useState(false);
  const [faithPreference, setFaithPreference] = useState("maybe_later");

  useEffect(() => {
    const savedPreference = localStorage.getItem("circle_faith_friendly_preference");
    if (savedPreference) setFaithPreference(savedPreference);
  }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const growth = form.getAll("growthAreas");
    localStorage.setItem("circle_faith_friendly_preference", faithPreference);
    localStorage.setItem("circle_purpose_preferences", JSON.stringify({ growth, faithPreference }));
    await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/growth-path/preferences`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ growthAreas: growth, faithFriendlyPreference: faithPreference })
    }).catch(() => undefined);
    setSaved(true);
  };

  return (
    <Card>
      <form className="grid gap-5" onSubmit={submit}>
        <div>
          <Badge tone="warning">Purpose preferences</Badge>
          <h2 className="mt-3 text-2xl font-semibold">Beyond relationships, what area of growth matters most to you now?</h2>
        </div>
        <div className="grid gap-2 md:grid-cols-4">
          {growthAreas.map((area) => <label className="rounded-md border border-ink/10 p-3 text-sm font-semibold" key={area}><input className="mr-2" name="growthAreas" type="checkbox" value={area} />{area}</label>)}
        </div>
        <FaithFriendlyOptInCard value={faithPreference} onChange={setFaithPreference} />
        {saved ? <p className="rounded-md bg-sage/10 p-3 text-sm font-semibold text-sage">Preferences saved. You can change them any time.</p> : null}
        <button className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white" type="submit">Save growth preferences</button>
      </form>
    </Card>
  );
}

export function FaithFriendlyOptInCard({ value, onChange }: { value?: string; onChange?: (value: string) => void }) {
  const [internalValue, setInternalValue] = useState(value ?? "maybe_later");
  const selected = value ?? internalValue;
  const choose = (next: string) => {
    setInternalValue(next);
    onChange?.(next);
    localStorage.setItem("circle_faith_friendly_preference", next);
  };

  return (
    <div className="rounded-lg border border-ink/10 bg-cream p-4">
      <ShieldCheck className="h-6 w-6 text-coral" />
      <h3 className="mt-3 text-xl font-semibold">Faith-Friendly Spaces</h3>
      <p className="mt-2 text-sm leading-6 text-ink/70">Circle includes optional faith-friendly spaces for users who want values-led conversations shaped by faith, purpose and community. You can turn this on or off at any time.</p>
      <div className="mt-4 grid gap-2 md:grid-cols-3">
        {[["yes", "Yes, show me faith-friendly spaces"], ["maybe_later", "Maybe later"], ["no", "No, keep my experience general"]].map(([option, label]) => (
          <button className={`rounded-md border px-3 py-3 text-sm font-semibold ${selected === option ? "border-coral bg-white" : "border-ink/10 bg-linen"}`} key={option} onClick={() => choose(option)} type="button">{label}</button>
        ))}
      </div>
    </div>
  );
}

export function CircleAcademyCategoryCard({ faithFriendly = false }: { faithFriendly?: boolean }) {
  const categories = academyCategories.filter((category) => faithFriendly || !category.faithFriendly);
  return <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <Card key={category.title}><BookOpen className="h-6 w-6 text-coral" /><h3 className="mt-3 text-xl font-semibold">{category.title}</h3><ul className="mt-3 space-y-2 text-sm text-ink/70">{category.modules.map((module) => <li key={module}>{module}</li>)}</ul>{category.faithFriendly ? <p className="mt-4 text-xs font-semibold text-coral">Optional faith-friendly content</p> : null}</Card>)}</div>;
}

export function ServiceChallengeCard() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {serviceChallenges.map((challenge) => (
        <Card key={challenge.id}>
          <Badge>{completed[challenge.id] ? "completed" : "not started"}</Badge>
          <h3 className="mt-3 text-xl font-semibold">{challenge.title}</h3>
          <p className="mt-2 text-sm leading-6 text-ink/70">{challenge.description}</p>
          <textarea className="mt-4 min-h-20 w-full rounded-md border border-ink/15 px-3 py-2 text-sm" placeholder="Optional reflection note" />
          <button className="mt-4 inline-flex min-h-10 items-center justify-center rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white" onClick={() => setCompleted((current) => ({ ...current, [challenge.id]: true }))} type="button">Mark complete</button>
        </Card>
      ))}
    </div>
  );
}

export function ServiceChallengeProgress() {
  return <Card><h3 className="text-xl font-semibold">Gentle progress</h3><div className="mt-4"><Progress value={38} /></div><p className="mt-3 text-sm text-ink/70">Track completion, consistency and reflection without turning service into pressure.</p></Card>;
}

export function CommunityGroupCard({ faithFriendly = false }: { faithFriendly?: boolean }) {
  const groups = communityGroups.filter((group) => faithFriendly ? group.isFaithFriendly : !group.isFaithFriendly);
  return <div className="grid gap-4 md:grid-cols-2">{groups.map((group) => <Card key={group.name}><UsersRound className="h-6 w-6 text-coral" /><h3 className="mt-3 text-xl font-semibold">{group.name}</h3><p className="mt-2 text-sm leading-6 text-ink/70">{group.description}</p>{group.partnerName ? <p className="mt-4 rounded-md bg-cream p-3 text-sm text-ink/70">Partner: {group.partnerName}</p> : null}</Card>)}</div>;
}

export function CommunityEventCard({ faithFriendly = false }: { faithFriendly?: boolean }) {
  return <Card><Badge tone={faithFriendly ? "warning" : "success"}>{faithFriendly ? "faith-friendly opt-in" : "community event"}</Badge><h3 className="mt-3 text-xl font-semibold">{faithFriendly ? "Purpose & Leadership Reflection" : "Healthy Communication Circle"}</h3><p className="mt-2 text-sm text-ink/70">{faithFriendly ? "Some faith-friendly events may be hosted in partnership with Zenith Community Church." : "Practice values-led conversation in a respectful group."}</p><div className="mt-5"><Button>Register with consent</Button></div></Card>;
}

export function LeadershipStageTimeline() {
  return <div className="grid gap-3">{leadershipStages.map((stage, index) => <Card key={stage.title}><div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-coral/12 text-sm font-bold text-coral">{index + 1}</span><div><h3 className="text-xl font-semibold">{stage.title}</h3><p className="mt-1 text-sm leading-6 text-ink/70">{stage.description}</p></div></div></Card>)}</div>;
}

export function HostApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/host-application`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(Object.fromEntries(form.entries()))
    }).catch(() => undefined);
    setSubmitted(true);
  };
  return <Card><form className="grid gap-4" onSubmit={submit}><Badge tone="warning">Host application</Badge><h2 className="text-2xl font-semibold">Help others grow.</h2><p className="text-sm leading-6 text-ink/70">Circle invites trusted users to become community hosts, conversation facilitators and growth ambassadors.</p>{["Why would you like to serve as a Circle Host?", "What experience do you have supporting people?", "How would you handle disagreement in a group?"].map((label) => <label className="text-sm font-medium" key={label}>{label}<textarea className="mt-1 min-h-20 w-full rounded-md border border-ink/15 px-3 py-2" name={label} /></label>)}<label className="text-sm"><input required className="mr-2" name="trainingConsent" type="checkbox" />I am open to basic host training.</label><label className="text-sm"><input required className="mr-2" name="standardsAccepted" type="checkbox" />I agree to Circle's community standards and admin review.</label>{submitted ? <p className="rounded-md bg-sage/10 p-3 text-sm font-semibold text-sage">Application submitted for review.</p> : null}<button className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white" type="submit">Apply to Become a Circle Host</button></form></Card>;
}

export function CommunityHostCard() {
  return <Card><Badge tone="success">Community Host</Badge><h3 className="mt-3 text-xl font-semibold">Conversation Facilitator</h3><p className="mt-2 text-sm text-ink/70">Approved hosts support healthy conversations, values-led groups and service challenges.</p></Card>;
}

export function LeadershipCohortCard() {
  return <Card><Compass className="h-6 w-6 text-coral" /><h3 className="mt-3 text-xl font-semibold">General Leadership Cohort</h3><p className="mt-2 text-sm text-ink/70">Cohort membership requires explicit user consent. Faith-friendly cohorts are shown only after opt-in.</p></Card>;
}

export function AdminLeadershipPipelineTable() {
  return <Card><h2 className="text-xl font-semibold">Leadership pipeline</h2><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="border-b border-ink/10 text-ink/60"><tr><th className="py-2">User</th><th>Growth profile</th><th>Leadership</th><th>Faith preference</th><th>Education</th><th>Service</th><th>Host status</th><th>Actions</th></tr></thead><tbody>{["Amara", "Daniel", "Maya"].map((name, index) => <tr className="border-b border-ink/5" key={name}><td className="py-3">{name}</td><td>{growthProfiles[index].type}</td><td>{index === 0 ? "Interested" : "Maybe"}</td><td>{index === 1 ? "General" : "Opted in"}</td><td>{[72, 44, 89][index]}%</td><td>{[3, 1, 6][index]}</td><td>{index === 2 ? "Approved" : "In review"}</td><td><Button variant="secondary">Review</Button></td></tr>)}</tbody></table></div><p className="mt-4 text-sm text-ink/70">Private dating messages and romantic compatibility are not used for leadership decisions.</p></Card>;
}

export function AdminHostApplicationReview() {
  return <Card><Badge tone="warning">Host application</Badge><h2 className="mt-3 text-xl font-semibold">Review application</h2><p className="mt-2 text-sm text-ink/70">Approve, reject, pause, assign host role, and add private admin notes. All decisions should be audit logged.</p><div className="mt-5 flex flex-wrap gap-3"><Button>Approve host</Button><Button variant="secondary">Request more info</Button></div></Card>;
}

export function AdminServiceChallengeEditor() {
  return <Card><Sparkles className="h-6 w-6 text-coral" /><h2 className="mt-3 text-xl font-semibold">Service challenge editor</h2><p className="mt-2 text-sm text-ink/70">Create optional values-led challenges with gentle progress tracking.</p></Card>;
}

export function AdminCommunityEventEditor() {
  return <Card><UsersRound className="h-6 w-6 text-coral" /><h2 className="mt-3 text-xl font-semibold">Community event editor</h2><p className="mt-2 text-sm text-ink/70">Manage general events and opt-in faith-friendly events transparently.</p></Card>;
}

export function AdminCohortManager() {
  return <Card><HeartHandshake className="h-6 w-6 text-coral" /><h2 className="mt-3 text-xl font-semibold">Leadership cohort manager</h2><p className="mt-2 text-sm text-ink/70">Create general, servant leadership, faith-friendly, or Zenith cohorts. Membership requires explicit consent.</p></Card>;
}
