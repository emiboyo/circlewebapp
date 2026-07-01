import Link from "next/link";
import { CircleAcademyCategoryCard } from "../../../components/purpose-path";
import { Badge, Button } from "../../../components/ui";

export default function CircleAcademyPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/dashboard" className="text-xl font-bold">Circle Academy</Link><Button href="/app/preferences/faith-friendly" variant="secondary">Preferences</Button></div>
        <Badge tone="success">Circle Academy</Badge>
        <h1 className="mt-3 text-4xl font-bold">Relationships, character, communication and purpose</h1>
        <p className="mb-6 mt-3 max-w-3xl text-ink/70">Faith-friendly references can be added later only for users who explicitly opt in.</p>
        <CircleAcademyCategoryCard />
      </div>
    </main>
  );
}
