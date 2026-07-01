import { AdminServiceChallengeEditor, ServiceChallengeCard } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../leadership-pipeline/page";

export default function AdminServiceChallengesPage() {
  return <AdminPurposeShell title="Service challenges"><div className="grid gap-5"><AdminServiceChallengeEditor /><ServiceChallengeCard /></div></AdminPurposeShell>;
}
