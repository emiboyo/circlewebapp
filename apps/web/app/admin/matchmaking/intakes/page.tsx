import { AdminShell } from "../../../../components/admin-matchmaking-shell";
import { Badge, Card } from "../../../../components/ui";

export default function AdminMatchmakingIntakesPage() {
  return <AdminShell title="Matchmaking intakes"><div className="grid gap-4"><Card><Badge tone="warning">Pending review</Badge><h2 className="mt-3 text-xl font-semibold">Deep Compatibility Review intake</h2><p className="mt-2 text-sm text-ink/70">Review relationship stage, intention, values, non-negotiables, comfort level and consent.</p></Card></div></AdminShell>;
}
