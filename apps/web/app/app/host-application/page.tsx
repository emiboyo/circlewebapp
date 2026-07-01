import Link from "next/link";
import { HostApplicationForm } from "../../../components/purpose-path";

export default function HostApplicationPage() {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/app/purpose-path" className="text-xl font-bold">Circle</Link><Link href="/app/community" className="text-sm font-semibold text-coral">Community</Link></div>
        <HostApplicationForm />
      </div>
    </main>
  );
}
