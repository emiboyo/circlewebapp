import { AdminCohortManager, LeadershipCohortCard } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../../../components/admin-purpose-shell";

export default function LeadershipCohortsAdminPage() {
  return <AdminPurposeShell title="Leadership cohorts"><div className="grid gap-5 md:grid-cols-2"><AdminCohortManager /><LeadershipCohortCard /></div></AdminPurposeShell>;
}
