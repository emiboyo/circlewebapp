import Link from "next/link";
import { GrowthPathCard, PurposePreferenceForm, ServiceChallengeProgress } from "../../../components/purpose-path";
import { Badge, Button, Card } from "../../../components/ui";

export default function GrowthPathPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/dashboard" className="text-xl font-bold">Circle</Link><Button href="/app/purpose-path" variant="secondary">Purpose Path</Button></div>
        <Badge tone="success">My Growth Path</Badge>
        <h1 className="mt-3 text-4xl font-bold">My Growth Path</h1>
        <p className="mb-6 mt-3 max-w-3xl text-ink/70">Circle helps you grow beyond dating - in character, communication, purpose and service. Your relationships are one part of your growth.</p>
        <div className="grid gap-5"><GrowthPathCard /><PurposePreferenceForm /><ServiceChallengeProgress /><Card><h2 className="text-xl font-semibold">Recommended next steps</h2><div className="mt-4 flex flex-wrap gap-3"><Button href="/app/circle-academy">Continue Academy</Button><Button href="/app/service-challenges" variant="secondary">Try a challenge</Button></div></Card></div>
      </div>
    </main>
  );
}
