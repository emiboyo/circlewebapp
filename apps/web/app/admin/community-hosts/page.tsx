import { AdminHostApplicationReview, CommunityHostCard } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../../../components/admin-purpose-shell";

export default function CommunityHostsAdminPage() {
  return <AdminPurposeShell title="Community hosts"><div className="grid gap-5 md:grid-cols-2"><CommunityHostCard /><AdminHostApplicationReview /></div></AdminPurposeShell>;
}
