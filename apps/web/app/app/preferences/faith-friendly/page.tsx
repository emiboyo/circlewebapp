import Link from "next/link";
import { FaithFriendlyOptInCard } from "../../../../components/purpose-path";
import { Card } from "../../../../components/ui";

export default function FaithFriendlyPreferencePage() {
  return (
    <main className="grid min-h-screen place-items-center bg-linen px-5 py-8">
      <div className="w-full max-w-3xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/settings" className="text-xl font-bold">Circle</Link><Link href="/app/community" className="text-sm font-semibold text-coral">Community</Link></div>
        <Card><h1 className="text-3xl font-bold">Show faith-friendly spaces</h1><p className="mt-2 text-sm text-ink/70">You can change this preference at any time. Choosing no keeps your Circle experience general.</p><div className="mt-5"><FaithFriendlyOptInCard /></div></Card>
      </div>
    </main>
  );
}
