"use client";

import Link from "next/link";
import { CheckCircle2, RotateCcw } from "lucide-react";
import type { CirclePathResult as CirclePathResultType } from "../../lib/quiz/getCirclePathResult";
import { StoriesPopup } from "../testimonials";
import { Badge, Button, Card, Progress } from "../ui";

export function CirclePathResult({ result, onRestart }: { result: CirclePathResultType; onRestart?: () => void }) {
  const ctaHref = `${result.primaryCta.href}${result.primaryCta.href.includes("?") ? "&" : "?"}saveCirclePath=1`;

  const handleSignupClick = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/analytics/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name: "quiz_signup_clicked", metadata: { result: result.pathKey } })
    }).catch(() => undefined);
  };

  return (
    <>
      <Card className="mx-auto w-full max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge tone="success">Based on your answers, we recommend:</Badge>
          <span className="text-sm font-semibold text-ink/60">Complete</span>
        </div>
        <div className="mt-4">
          <Progress value={100} />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <h2 className="text-3xl font-bold leading-tight">{result.title}</h2>
            <p className="mt-3 text-lg font-semibold text-coral">{result.subtitle}</p>
            <p className="mt-4 leading-7 text-ink/72">{result.description}</p>
            <p className="mt-5 rounded-md bg-cream p-4 text-sm font-semibold text-ink/75">Create a free account to save your Circle Path and continue your journey.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-black"
                href={ctaHref}
                onClick={handleSignupClick}
              >
                {result.primaryCta.label}
              </Link>
              {result.secondaryCta ? <Button href={result.secondaryCta.href} variant="secondary">{result.secondaryCta.label}</Button> : null}
              {onRestart ? (
                <button className="inline-flex min-h-11 items-center justify-center rounded-md border border-ink/15 bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:border-coral" onClick={onRestart} type="button">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Restart quiz
                </button>
              ) : null}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-lg border border-ink/10 bg-cream p-4">
              <h3 className="font-semibold">Recommended next steps</h3>
              <div className="mt-3 space-y-2">
                {result.recommendedNextSteps.map((step) => (
                  <p className="flex gap-2 text-sm text-ink/72" key={step}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />{step}</p>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-ink/10 bg-white p-4">
              <h3 className="font-semibold">Suggested features</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.suggestedFeatures.map((feature) => <Badge key={feature}>{feature}</Badge>)}
              </div>
            </div>
          </div>
        </div>
      </Card>
      <StoriesPopup storageKey="circle_result_stories_popup_seen" />
    </>
  );
}
