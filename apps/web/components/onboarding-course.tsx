"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { useState } from "react";
import { Badge, Button, Card, Progress } from "./ui";

const lessons = [
  {
    title: "Start with intention",
    eyebrow: "Step 1",
    icon: HeartHandshake,
    body: "Circle begins with why you are here, what kind of relationship you want, and the pace that feels healthy for you.",
    action: "I want purposeful dating",
    points: ["Long-term clarity", "Mutual respect", "No endless swiping"]
  },
  {
    title: "Build your real profile",
    eyebrow: "Step 2",
    icon: UserRound,
    body: "Your profile should show more than photos. It should help the right person understand your values, season of life, and relational direction.",
    action: "I will build honestly",
    points: ["Photo", "Bio", "Location", "Relationship pace"]
  },
  {
    title: "Reflect before matching",
    eyebrow: "Step 3",
    icon: Sparkles,
    body: "Before Explore opens fully, Circle asks a few reflective questions about readiness, communication, values, and emotional habits.",
    action: "I am ready to reflect",
    points: ["Readiness insight", "Values profile", "Growth stage"]
  },
  {
    title: "Agree to safer connection",
    eyebrow: "Step 4",
    icon: ShieldCheck,
    body: "Everyone deserves a respectful experience. Reporting, blocking, pausing, and account controls are always available.",
    action: "I agree to the standard",
    points: ["Respectful messages", "No pressure", "Safety tools"]
  }
];

export function OnboardingCourse({ displayName }: { displayName: string }) {
  const [index, setIndex] = useState(0);
  const lesson = lessons[index];
  const Icon = lesson.icon;
  const progress = Math.round(((index + 1) / lessons.length) * 100);
  const isLast = index === lessons.length - 1;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <Card className="min-h-[520px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge tone="warning">{lesson.eyebrow}</Badge>
          <span className="text-sm font-semibold text-ink/60">{progress}%</span>
        </div>
        <div className="mt-4">
          <Progress value={progress} />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_180px] md:items-center">
          <div>
            <div className="grid h-14 w-14 place-items-center rounded-full bg-coral/12 text-coral">
              <Icon className="h-7 w-7" />
            </div>
            <p className="mt-8 text-sm font-semibold text-ink/55">Welcome, {displayName}</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-bold leading-tight">{lesson.title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/70">{lesson.body}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {lesson.points.map((point) => <Badge key={point}>{point}</Badge>)}
            </div>
          </div>

          <div className="rounded-lg border border-ink/10 bg-cream p-5">
            <p className="text-sm font-semibold text-ink/60">Course note</p>
            <p className="mt-3 text-sm leading-6 text-ink/70">This is a guided click-through. You can move at your pace and come back to complete details later.</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-ink/15 bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:border-coral disabled:cursor-not-allowed disabled:opacity-40"
            disabled={index === 0}
            onClick={() => setIndex((value) => Math.max(0, value - 1))}
            type="button"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </button>

          {isLast ? (
            <Button href="/app/profile">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Enter Circle
            </Button>
          ) : (
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-black"
              onClick={() => setIndex((value) => Math.min(lessons.length - 1, value + 1))}
              type="button"
            >
              {lesson.action}
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          )}
        </div>
      </Card>

      <Card>
        <h3 className="text-xl font-semibold">Your path in</h3>
        <div className="mt-5 space-y-3">
          {lessons.map((item, itemIndex) => {
            const complete = itemIndex < index;
            const active = itemIndex === index;
            return (
              <button
                className={`w-full rounded-md border px-3 py-3 text-left text-sm transition ${active ? "border-coral bg-coral/8" : "border-ink/10 bg-white hover:border-coral/50"}`}
                key={item.title}
                onClick={() => setIndex(itemIndex)}
                type="button"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{item.title}</span>
                  {complete ? <CheckCircle2 className="h-4 w-4 text-sage" /> : <span className="text-xs text-ink/50">{itemIndex + 1}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
