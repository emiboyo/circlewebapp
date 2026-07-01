import Link from "next/link";
import { AdminLeadershipPipelineTable } from "../../../components/purpose-path";

export default function LeadershipPipelinePage() {
  return <AdminPurposeShell title="Leadership pipeline"><AdminLeadershipPipelineTable /></AdminPurposeShell>;
}

export function AdminPurposeShell({ title, children }: { title: string; children: React.ReactNode }) {
  return <main className="min-h-screen bg-linen px-5 py-8"><div className="mx-auto max-w-6xl"><div className="mb-6 flex items-center justify-between"><Link href="/admin/dashboard" className="text-xl font-bold">Circle Admin</Link><Link href="/admin/community-events" className="text-sm font-semibold text-coral">Community events</Link></div><h1 className="mb-6 text-3xl font-bold">{title}</h1>{children}</div></main>;
}
