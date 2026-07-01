import Link from "next/link";
import { GuidedSessionRoom } from "../../../../../components/guided-matchmaking";

export default function GuidedMatchmakingSessionPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/guided-matchmaking/bookings" className="text-xl font-bold">Circle</Link><Link href="/app/guided-matchmaking/feedback/session-1" className="text-sm font-semibold text-coral">Feedback</Link></div>
        <GuidedSessionRoom />
      </div>
    </main>
  );
}
