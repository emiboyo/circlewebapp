import { AdminProposalBuilder } from "../../../../../components/guided-matchmaking";
import { AdminShell } from "../../../../../components/admin-matchmaking-shell";

export default function AdminCandidatesPage() {
  return <AdminShell title="Suggested compatible candidates"><AdminProposalBuilder /></AdminShell>;
}
