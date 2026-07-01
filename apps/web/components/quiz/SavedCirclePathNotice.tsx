"use client";

import { useEffect, useState } from "react";
import type { CirclePathResult } from "../../lib/quiz/getCirclePathResult";
import { Badge, Card } from "../ui";

export function SavedCirclePathNotice({ compact = false }: { compact?: boolean }) {
  const [result, setResult] = useState<CirclePathResult | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("circle_path_result");
    if (!saved) return;
    try {
      setResult(JSON.parse(saved));
    } catch {
      setResult(null);
    }
  }, []);

  if (!result) return null;

  if (compact) {
    return (
      <div className="mb-4 rounded-md bg-cream p-3 text-sm text-ink/75">
        <span className="font-semibold">Your Circle Path will be saved when you create your account:</span> {result.title.replace("Your Circle Path: ", "")}
      </div>
    );
  }

  return (
    <Card className="bg-cream">
      <Badge tone="success">Saved Circle Path</Badge>
      <h2 className="mt-3 text-xl font-semibold">{result.title}</h2>
      <p className="mt-2 text-sm leading-6 text-ink/70">{result.subtitle}</p>
    </Card>
  );
}
