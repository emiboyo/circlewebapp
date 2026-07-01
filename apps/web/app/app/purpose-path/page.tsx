import Link from "next/link";
import { CommunityHostCard, GrowthPathCard, LeadershipStageTimeline } from "../../../components/purpose-path";
import { Badge, Button, Card } from "../../../components/ui";

export default function PurposePathPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/dashboard" className="text-xl font-bold">Circle</Link><Button href="/app/host-application">Apply to host</Button></div>
        <Badge tone="warning">Purpose Path</Badge>
        <h1 className="mt-3 text-4xl font-bold">Purpose Path</h1>
        <p className="mb-6 mt-3 max-w-3xl text-ink/70">Discover your strengths, grow in service and build a life that brings value to others.</p>
        <div className="grid gap-5"><GrowthPathCard /><Card><h2 className="text-xl font-semibold">Relationship Growth to Character Formation to Service to Community to Leadership</h2><p className="mt-2 text-sm text-ink/70">Circle discovers and develops values-led community leaders. Zenith-specific pathways only begin after clear user consent.</p></Card><LeadershipStageTimeline /><CommunityHostCard /></div>
      </div>
    </main>
  );
}
