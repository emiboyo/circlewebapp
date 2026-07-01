import Link from "next/link";
import { CircleAcademyCategoryCard, CommunityEventCard, CommunityGroupCard, FaithFriendlyOptInCard } from "../../../../components/purpose-path";
import { Badge } from "../../../../components/ui";

export default function FaithFriendlyCommunityPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/community" className="text-xl font-bold">Circle Community</Link><Link href="/app/preferences/faith-friendly" className="text-sm font-semibold text-coral">Preference settings</Link></div>
        <Badge tone="warning">Optional faith-friendly spaces</Badge>
        <h1 className="mt-3 text-4xl font-bold">Faith-Friendly Spaces</h1>
        <p className="mb-6 mt-3 max-w-3xl text-ink/70">Circle includes optional faith-friendly spaces for users who want values-led conversations shaped by faith, purpose and community. Some faith-friendly events may be hosted in partnership with Zenith Community Church.</p>
        <div className="grid gap-5"><FaithFriendlyOptInCard /><CommunityGroupCard faithFriendly /><CommunityEventCard faithFriendly /><CircleAcademyCategoryCard faithFriendly /></div>
      </div>
    </main>
  );
}
