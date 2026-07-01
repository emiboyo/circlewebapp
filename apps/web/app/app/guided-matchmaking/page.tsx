import Link from "next/link";
import { GuidedMatchmakingHero, HowGuidedMatchmakingWorks } from "../../../components/guided-matchmaking";
import { Badge, Card } from "../../../components/ui";

export default function GuidedMatchmakingPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/dashboard" className="text-xl font-bold">Circle</Link><Link href="/app/guided-matchmaking/bookings" className="text-sm font-semibold text-coral">Bookings</Link></div>
        <div className="grid gap-5">
          <GuidedMatchmakingHero />
          <HowGuidedMatchmakingWorks />
          <div className="grid gap-4 md:grid-cols-3">
            {["Human review of values and readiness", "Both people consent before meeting", "No private contact details are revealed"].map((item) => <Card key={item}><Badge tone="success">Safety and consent</Badge><p className="mt-3 font-semibold">{item}</p></Card>)}
          </div>
        </div>
      </div>
    </main>
  );
}
