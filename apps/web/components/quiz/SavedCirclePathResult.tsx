"use client";

import { useEffect, useState } from "react";
import type { CirclePathResult as CirclePathResultType } from "../../lib/quiz/getCirclePathResult";
import { Button, Card } from "../ui";
import { CirclePathResult } from "./CirclePathResult";

export function SavedCirclePathResult() {
  const [result, setResult] = useState<CirclePathResultType | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("circle_path_result");
    if (!saved) return;
    try {
      setResult(JSON.parse(saved));
    } catch {
      setResult(null);
    }
  }, []);

  if (result) return <CirclePathResult result={result} />;

  return (
    <Card className="mx-auto max-w-xl text-center">
      <h1 className="text-3xl font-bold">No Circle Path saved yet</h1>
      <p className="mt-3 text-ink/70">Answer a few questions to personalise your relationship journey.</p>
      <div className="mt-6"><Button href="/start">Start Your Circle</Button></div>
    </Card>
  );
}
