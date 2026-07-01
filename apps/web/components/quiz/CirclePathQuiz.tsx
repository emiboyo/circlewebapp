"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, Compass, Heart, HeartHandshake, Home, MessageCircle, RotateCcw, ShieldCheck, Sparkles, Sprout, UsersRound } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getCirclePathResult, type CirclePathAnswers } from "../../lib/quiz/getCirclePathResult";
import { Badge, Progress } from "../ui";
import { CirclePathResult } from "./CirclePathResult";

type QuizOption = {
  title: string;
  value: string;
  subtitle?: string;
  Icon: typeof Heart;
};

type QuizQuestion = {
  id: string;
  title: string;
  options: QuizOption[];
};

const questions: QuizQuestion[] = [
  {
    id: "stage",
    title: "How would you describe where you are right now?",
    options: [
      { title: "I am single and preparing", value: "single_preparing", subtitle: "I want to grow before dating seriously.", Icon: Sprout },
      { title: "I am single and open to dating", value: "single_dating", subtitle: "I want intentional connection, not endless swiping.", Icon: Compass },
      { title: "I am currently dating someone", value: "dating_someone", subtitle: "I want clarity, communication and healthy direction.", Icon: MessageCircle },
      { title: "I am in a committed relationship", value: "committed_relationship", subtitle: "I want us to keep growing together.", Icon: Home },
      { title: "I am married", value: "married", subtitle: "I want to keep building a healthy, lasting relationship.", Icon: HeartHandshake }
    ]
  },
  {
    id: "goal",
    title: "What are you hoping Circle helps you with most?",
    options: [
      { title: "Understand myself better", value: "self_understanding", Icon: Sparkles },
      { title: "Build healthier relationship habits", value: "relationship_habits", Icon: HeartHandshake },
      { title: "Meet compatible people", value: "meet_people", Icon: UsersRound },
      { title: "Improve communication", value: "communication", Icon: MessageCircle },
      { title: "Prepare for commitment", value: "commitment", Icon: Heart },
      { title: "Get relationship guidance", value: "guidance", Icon: Compass }
    ]
  },
  {
    id: "value",
    title: "What feels most important to you in a relationship?",
    options: [
      { title: "Trust and consistency", value: "trust", Icon: ShieldCheck },
      { title: "Emotional maturity", value: "maturity", Icon: Sparkles },
      { title: "Shared values", value: "shared_values", Icon: HeartHandshake },
      { title: "Clear communication", value: "communication", Icon: MessageCircle },
      { title: "Long-term vision", value: "long_term", Icon: Compass },
      { title: "Respect and kindness", value: "respect", Icon: Heart }
    ]
  },
  {
    id: "challenge",
    title: "What is your biggest relationship challenge right now?",
    options: [
      { title: "I am not sure if I am ready", value: "readiness", Icon: Sprout },
      { title: "I meet people with different intentions", value: "mismatched_intentions", Icon: Compass },
      { title: "Conversations do not go deep", value: "shallow_conversations", Icon: MessageCircle },
      { title: "I struggle with conflict or communication", value: "conflict", Icon: HeartHandshake },
      { title: "I want to grow but need structure", value: "structure", Icon: Sparkles },
      { title: "I want support beyond dating", value: "support", Icon: UsersRound }
    ]
  },
  {
    id: "experience",
    title: "What kind of experience do you want first?",
    options: [
      { title: "Relationship readiness", value: "readiness_path", Icon: Sprout },
      { title: "Relationship education", value: "education_path", Icon: Sparkles },
      { title: "Intentional matching", value: "matching_path", Icon: UsersRound },
      { title: "Guided communication", value: "communication_path", Icon: MessageCircle },
      { title: "Couples growth", value: "couples_path", Icon: Heart },
      { title: "Coaching or support", value: "coaching_path", Icon: Compass }
    ]
  },
  {
    id: "time",
    title: "How much time can you give to growth each week?",
    options: [
      { title: "5 minutes a day", value: "light", Icon: Sprout },
      { title: "A few short lessons weekly", value: "steady", Icon: Sparkles },
      { title: "I want a structured programme", value: "structured", Icon: Compass },
      { title: "I want deep support", value: "deep", Icon: HeartHandshake }
    ]
  },
  {
    id: "personalise",
    title: "Would you like Circle to personalise your journey?",
    options: [
      { title: "Yes, create my Circle Path", value: "yes", Icon: HeartHandshake },
      { title: "I want to explore first", value: "explore_first", Icon: Compass }
    ]
  }
];

const relationshipGrowthQuestions: Record<string, QuizQuestion> = {
  goal: {
    id: "goal",
    title: "What are you hoping Circle helps your relationship with most?",
    options: [
      { title: "Improve communication", value: "communication", Icon: MessageCircle },
      { title: "Build healthier relationship habits", value: "relationship_habits", Icon: HeartHandshake },
      { title: "Grow together with more structure", value: "structure", Icon: Sparkles },
      { title: "Strengthen trust and consistency", value: "trust", Icon: ShieldCheck },
      { title: "Prepare for the next season together", value: "long_term", Icon: Compass },
      { title: "Get relationship guidance", value: "guidance", Icon: Heart }
    ]
  },
  challenge: {
    id: "challenge",
    title: "What feels most challenging in your relationship right now?",
    options: [
      { title: "We want better communication", value: "communication_path", Icon: MessageCircle },
      { title: "Conflict needs more care", value: "conflict", Icon: HeartHandshake },
      { title: "We need healthier rhythms", value: "relationship_habits", Icon: Sparkles },
      { title: "We want to keep growing", value: "couples_path", Icon: Heart },
      { title: "We need more structure", value: "structure", Icon: Compass },
      { title: "We want support beyond dating", value: "support", Icon: UsersRound }
    ]
  },
  experience: {
    id: "experience",
    title: "What kind of relationship growth experience do you want first?",
    options: [
      { title: "Couples growth", value: "couples_path", Icon: Heart },
      { title: "Guided communication", value: "communication_path", Icon: MessageCircle },
      { title: "Relationship education", value: "education_path", Icon: Sparkles },
      { title: "Conflict and repair tools", value: "conflict", Icon: HeartHandshake },
      { title: "Shared reflection prompts", value: "shared_reflection", Icon: ShieldCheck },
      { title: "Coaching or support", value: "coaching_path", Icon: Compass }
    ]
  }
};

function trackQuizEvent(name: string, metadata?: Record<string, unknown>) {
  fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/analytics/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ name, metadata })
  }).catch(() => undefined);
}

export function CirclePathQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<CirclePathAnswers>({});
  const [resultVisible, setResultVisible] = useState(false);
  const relationshipGrowthStage = ["committed_relationship", "married"].includes(answers.stage);
  const baseQuestion = questions[step];
  const question = relationshipGrowthStage && relationshipGrowthQuestions[baseQuestion.id] ? relationshipGrowthQuestions[baseQuestion.id] : baseQuestion;
  const progress = Math.round(((resultVisible ? questions.length : step) / questions.length) * 100);
  const result = useMemo(() => getCirclePathResult(answers), [answers]);

  useEffect(() => {
    trackQuizEvent("quiz_started");
  }, []);

  const selectAnswer = (value: string) => {
    const nextAnswers = { ...answers, [question.id]: value };
    trackQuizEvent("quiz_step_completed", { step: question.id, value });
    setAnswers(nextAnswers);

    if (step === questions.length - 1) {
      const nextResult = getCirclePathResult(nextAnswers);
      localStorage.setItem("circle_path_quiz", JSON.stringify(nextAnswers));
      localStorage.setItem("circle_path_result", JSON.stringify(nextResult));
      trackQuizEvent("quiz_completed", { result: nextResult.pathKey });
      trackQuizEvent("quiz_result_viewed", { result: nextResult.pathKey });
      setResultVisible(true);
      return;
    }

    setStep((valueIndex) => valueIndex + 1);
  };

  const restart = () => {
    localStorage.removeItem("circle_path_quiz");
    localStorage.removeItem("circle_path_result");
    trackQuizEvent("quiz_restarted");
    setAnswers({});
    setStep(0);
    setResultVisible(false);
  };

  if (resultVisible) return <CirclePathResult result={result} onRestart={restart} />;

  return (
    <section className="mx-auto w-full max-w-5xl rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-8" id="circle-path-quiz">
      <div className="mx-auto max-w-2xl text-center">
        <Badge tone="warning">Start Your Circle</Badge>
        <p className="mt-3 text-sm font-semibold text-ink/55">Answer a few questions to personalise your relationship journey.</p>
        <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">{question.title}</h2>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex justify-between text-xs font-semibold text-ink/55">
          <span>Step {step + 1} of {questions.length}</span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} />
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {question.options.map((option) => {
          const { title, value, Icon } = option;
          const subtitle = "subtitle" in option ? option.subtitle : undefined;
          return (
          <button
            className="group flex min-h-36 flex-col justify-between rounded-lg border border-ink/10 bg-cream/60 p-4 text-left transition hover:-translate-y-0.5 hover:border-coral hover:bg-white hover:shadow-soft"
            key={value}
            onClick={() => selectAnswer(value)}
            type="button"
          >
            <span>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-coral shadow-soft"><Icon className="h-6 w-6" /></span>
              <span className="mt-4 block text-lg font-semibold">{title}</span>
              {subtitle ? <span className="mt-2 block text-sm leading-6 text-ink/62">{subtitle}</span> : null}
            </span>
            <span className="mt-5 flex items-center justify-between rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white">
              Choose
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <button
          className="inline-flex min-h-10 items-center justify-center rounded-md border border-ink/15 bg-white px-4 py-2 font-semibold text-ink transition hover:border-coral disabled:cursor-not-allowed disabled:opacity-40"
          disabled={step === 0}
          onClick={() => setStep((value) => Math.max(0, value - 1))}
          type="button"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </button>
        <button className="inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 font-semibold text-ink/65 transition hover:text-coral" onClick={restart} type="button">
          <RotateCcw className="mr-2 h-4 w-4" />
          Restart
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-ink/55">
        By continuing, you agree to Circle's <Link className="font-semibold text-coral" href="/terms">Terms</Link> and <Link className="font-semibold text-coral" href="/privacy">Privacy Policy</Link>.
      </p>
    </section>
  );
}
