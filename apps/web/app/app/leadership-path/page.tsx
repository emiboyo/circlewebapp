import Link from "next/link";
import { LeadershipCohortCard, LeadershipStageTimeline } from "../../../components/purpose-path";
import { Badge, Button } from "../../../components/ui";

export default function LeadershipPathPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/purpose-path" className="text-xl font-bold">Circle</Link><Button href="/app/host-application">Apply to host</Button></div>
        <Badge tone="success">Leadership Growth</Badge>
        <h1 className="mt-3 text-4xl font-bold">Leadership Growth</h1>
        <p className="mb-6 mt-3 max-w-3xl text-ink/70">Healthy leadership starts with character, consistency and service. Cohorts require explicit consent.</p>
        <div className="grid gap-5"><LeadershipStageTimeline /><LeadershipCohortCard /></div>
      </div>
    </main>
  );
}
