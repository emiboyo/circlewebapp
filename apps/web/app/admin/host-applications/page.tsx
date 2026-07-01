import { AdminHostApplicationReview } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../../../components/admin-purpose-shell";

export default function HostApplicationsAdminPage() {
  return <AdminPurposeShell title="Host applications"><AdminHostApplicationReview /></AdminPurposeShell>;
}
