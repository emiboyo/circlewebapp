import Link from "next/link";
import { CommunityEventCard, CommunityGroupCard } from "../../../components/purpose-path";
import { Badge, Button } from "../../../components/ui";

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/dashboard" className="text-xl font-bold">Circle Community</Link><Button href="/app/community/faith-friendly" variant="secondary">Faith-Friendly Spaces</Button></div>
        <Badge tone="success">Community</Badge>
        <h1 className="mt-3 text-4xl font-bold">Values-led community spaces</h1>
        <p className="mb-6 mt-3 max-w-3xl text-ink/70">General Circle groups are available to everyone. Faith-friendly groups are opt-in only.</p>
        <div className="grid gap-5"><CommunityGroupCard /><CommunityEventCard /></div>
      </div>
    </main>
  );
}
