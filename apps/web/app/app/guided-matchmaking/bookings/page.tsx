import Link from "next/link";
import { BookingStatusCard, CuratedProposalCard } from "../../../../components/guided-matchmaking";
import { Badge, Button } from "../../../../components/ui";

export default function GuidedMatchmakingBookingsPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/guided-matchmaking" className="text-xl font-bold">Circle</Link><Button href="/app/guided-matchmaking/packages">Book package</Button></div>
        <Badge tone="success">Your guided matchmaking</Badge>
        <h1 className="mt-3 text-3xl font-bold">Bookings and proposals</h1>
        <div className="mt-6 grid gap-5"><BookingStatusCard /><CuratedProposalCard /></div>
      </div>
    </main>
  );
}
