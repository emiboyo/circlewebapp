import Link from "next/link";
import { MatchmakingIntakeForm } from "../../../../components/guided-matchmaking";

export default function GuidedMatchmakingIntakePage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/guided-matchmaking" className="text-xl font-bold">Circle</Link><Link href="/app/guided-matchmaking/bookings" className="text-sm font-semibold text-coral">Bookings</Link></div>
        <MatchmakingIntakeForm />
      </div>
    </main>
  );
}
