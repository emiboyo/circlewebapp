import Link from "next/link";
import { AdminMatchmakingDashboard } from "../../../components/guided-matchmaking";

export default function AdminMatchmakingPage() {
  return <AdminShell title="Guided matchmaking"><AdminMatchmakingDashboard /></AdminShell>;
}

export function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-linen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between"><Link href="/admin/dashboard" className="text-xl font-bold">Circle Admin</Link><Link href="/admin/matchmakers" className="text-sm font-semibold text-coral">Matchmakers</Link></div>
        <h1 className="mb-6 text-3xl font-bold">{title}</h1>
        {children}
      </div>
    </main>
  );
}
