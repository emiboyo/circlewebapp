"use client";

import { MessageCircle, Quote, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge, Button, Card } from "./ui";

const stories = [
  {
    name: "Amara",
    stage: "Preparing for love",
    quote: "Circle helped me slow down and understand what I actually wanted before dating again."
  },
  {
    name: "Daniel",
    stage: "Intentional dating",
    quote: "The values prompts made conversations feel clearer and less surface-level from the beginning."
  },
  {
    name: "Maya",
    stage: "Currently dating",
    quote: "I used the communication reflections to talk about expectations without making it feel heavy."
  },
  {
    name: "Sam and Elise",
    stage: "Committed relationship",
    quote: "Circle gave us a simple rhythm for checking in and growing together, not just solving problems."
  }
];

export function TestimonialsSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="success">Circle stories</Badge>
            <h2 className="mt-4 text-3xl font-bold">Real motivation for every relationship stage</h2>
            <p className="mt-3 max-w-2xl text-ink/70">Short reflections from people using Circle for readiness, dating, communication, and long-term growth.</p>
          </div>
          <Button href="#circle-path-quiz" variant="secondary">Start Your Circle</Button>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <Card key={story.name}>
              <Quote className="h-6 w-6 text-coral" />
              <p className="mt-4 text-sm leading-6 text-ink/75">"{story.quote}"</p>
              <div className="mt-5">
                <p className="font-semibold">{story.name}</p>
                <p className="text-sm text-ink/55">{story.stage}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RegisterTestimonialCard() {
  return (
    <Card className="mb-5 bg-cream">
      <Badge tone="success">Why people start</Badge>
      <p className="mt-3 text-sm leading-6 text-ink/75">"I finally understood what I needed before dating again. The path felt personal, calm, and practical."</p>
      <p className="mt-3 text-sm font-semibold">Amara - Readiness Builder</p>
    </Card>
  );
}

export function DashboardStoriesCard() {
  return (
    <Card className="bg-cream">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone="success">Circle stories</Badge>
          <h2 className="mt-3 text-xl font-semibold">See how others are growing with Circle</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/70">Read quick stories from singles, people dating, and couples using Circle for clarity, communication, and relationship growth.</p>
        </div>
        <Button href="/app/tips" variant="secondary">Read stories</Button>
      </div>
    </Card>
  );
}

export function StoriesPopup({ storageKey = "circle_stories_popup_seen" }: { storageKey?: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const story = stories[index];

  useEffect(() => {
    const dismissed = localStorage.getItem(storageKey);
    if (!dismissed) {
      const timer = window.setTimeout(() => setOpen(true), 900);
      return () => window.clearTimeout(timer);
    }
  }, [storageKey]);

  const dismiss = () => {
    localStorage.setItem(storageKey, "1");
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-black"
        onClick={() => setOpen(true)}
        type="button"
      >
        <MessageCircle className="mr-2 h-4 w-4" />
        Stories
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 w-[calc(100vw-2.5rem)] max-w-sm rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <Badge tone="warning"><Sparkles className="mr-1 h-3 w-3" />Circle story</Badge>
        <button aria-label="Close stories" className="grid h-8 w-8 place-items-center rounded-full text-ink/55 hover:bg-cream hover:text-ink" onClick={dismiss} type="button">
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-4 text-sm leading-6 text-ink/75">"{story.quote}"</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="font-semibold">{story.name}</p>
          <p className="text-xs text-ink/55">{story.stage}</p>
        </div>
        <button className="rounded-md border border-ink/15 px-3 py-2 text-xs font-semibold hover:border-coral" onClick={() => setIndex((value) => (value + 1) % stories.length)} type="button">
          Next
        </button>
      </div>
    </div>
  );
}
