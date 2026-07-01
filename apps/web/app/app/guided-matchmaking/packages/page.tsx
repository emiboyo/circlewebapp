import Link from "next/link";
import { MatchmakingPackages } from "../../../../components/guided-matchmaking";
import { Badge } from "../../../../components/ui";

export default function GuidedMatchmakingPackagesPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/guided-matchmaking" className="text-xl font-bold">Circle</Link><Link href="/app/guided-matchmaking/bookings" className="text-sm font-semibold text-coral">My bookings</Link></div>
        <Badge tone="warning">Packages</Badge>
        <h1 className="mt-3 text-3xl font-bold">Choose a guided matchmaking package</h1>
        <p className="mb-6 mt-2 text-ink/70">If Stripe keys are missing, Circle uses mock checkout for local development.</p>
        <MatchmakingPackages />
      </div>
    </main>
  );
}
