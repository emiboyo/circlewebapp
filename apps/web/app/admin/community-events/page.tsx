import { AdminCommunityEventEditor, CommunityEventCard } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../../../components/admin-purpose-shell";

export default function CommunityEventsAdminPage() {
  return <AdminPurposeShell title="Community events"><div className="grid gap-5 md:grid-cols-2"><AdminCommunityEventEditor /><CommunityEventCard /><CommunityEventCard faithFriendly /></div></AdminPurposeShell>;
}
