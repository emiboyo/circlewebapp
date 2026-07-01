import Link from "next/link";
import { CirclePathQuiz } from "../../components/quiz/CirclePathQuiz";

export default function StartPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto mb-8 flex max-w-5xl items-center justify-between">
        <Link href="/" className="text-xl font-bold">Circle</Link>
        <Link href="/login" className="text-sm font-semibold text-coral hover:text-ink">Login</Link>
      </div>
      <CirclePathQuiz />
    </main>
  );
}
