import { AdminServiceChallengeEditor, ServiceChallengeCard } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../../../components/admin-purpose-shell";

export default function AdminServiceChallengesPage() {
  return <AdminPurposeShell title="Service challenges"><div className="grid gap-5"><AdminServiceChallengeEditor /><ServiceChallengeCard /></div></AdminPurposeShell>;
}
