import { AdminProposalBuilder, CuratedProposalCard } from "../../../../components/guided-matchmaking";
import { AdminShell } from "../../../../components/admin-matchmaking-shell";

export default function AdminProposalsPage() {
  return <AdminShell title="Curated match proposals"><div className="grid gap-5"><AdminProposalBuilder /><CuratedProposalCard /></div></AdminShell>;
}
