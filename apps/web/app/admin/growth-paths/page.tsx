import { AdminCohortManager, GrowthPathCard, LeadershipStageTimeline } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../../../components/admin-purpose-shell";

export default function AdminGrowthPathsPage() {
  return <AdminPurposeShell title="Growth paths and leadership tracks"><div className="grid gap-5"><GrowthPathCard /><LeadershipStageTimeline /><AdminCohortManager /></div></AdminPurposeShell>;
}
