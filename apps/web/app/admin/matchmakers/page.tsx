import { AdminShell } from "../../../components/admin-matchmaking-shell";
import { Badge, Card } from "../../../components/ui";

export default function MatchmakersPage() {
  return (
    <AdminShell title="Human matchmakers">
      <div className="grid gap-4 md:grid-cols-3">
        {["Nadia Cole", "Marcus Reed", "Aisha Grant"].map((name) => <Card key={name}><Badge tone="success">Active</Badge><h2 className="mt-3 text-xl font-semibold">{name}</h2><p className="mt-2 text-sm text-ink/70">Relationship guide · values-led introductions · English</p></Card>)}
      </div>
    </AdminShell>
  );
}
