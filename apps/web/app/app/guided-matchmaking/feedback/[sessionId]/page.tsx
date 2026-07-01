import Link from "next/link";
import { PostSessionFeedbackForm } from "../../../../../components/guided-matchmaking";

export default function GuidedMatchmakingFeedbackPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/guided-matchmaking/bookings" className="text-xl font-bold">Circle</Link><Link href="/app/safety" className="text-sm font-semibold text-coral">Safety</Link></div>
        <PostSessionFeedbackForm />
      </div>
    </main>
  );
}
