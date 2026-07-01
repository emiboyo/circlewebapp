import { AdminProposalBuilder } from "../../../../../components/guided-matchmaking";
import { AdminShell } from "../../page";

export default function AdminCandidatesPage() {
  return <AdminShell title="Suggested compatible candidates"><AdminProposalBuilder /></AdminShell>;
}
