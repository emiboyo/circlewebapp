import Link from "next/link";
import { SavedCirclePathResult } from "../../components/quiz/SavedCirclePathResult";

export default function PathResultPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto mb-8 flex max-w-5xl items-center justify-between">
        <Link href="/" className="text-xl font-bold">Circle</Link>
        <Link href="/register" className="text-sm font-semibold text-coral hover:text-ink">Create account</Link>
      </div>
      <SavedCirclePathResult />
    </main>
  );
}
