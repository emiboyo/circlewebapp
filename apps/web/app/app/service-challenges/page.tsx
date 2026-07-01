import Link from "next/link";
import { ServiceChallengeCard, ServiceChallengeProgress } from "../../../components/purpose-path";
import { Badge } from "../../../components/ui";

export default function ServiceChallengesPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/dashboard" className="text-xl font-bold">Circle</Link><Link href="/app/community" className="text-sm font-semibold text-coral">Community</Link></div>
        <Badge tone="warning">Service Challenges</Badge>
        <h1 className="mt-3 text-4xl font-bold">Optional service and growth challenges</h1>
        <p className="mb-6 mt-3 max-w-3xl text-ink/70">Practical, values-led challenges with gentle reflection. No pressure, no manipulation.</p>
        <div className="grid gap-5"><ServiceChallengeProgress /><ServiceChallengeCard /></div>
      </div>
    </main>
  );
}
