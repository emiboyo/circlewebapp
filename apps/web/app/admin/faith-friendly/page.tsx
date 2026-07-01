import { AdminCommunityEventEditor, CommunityGroupCard, FaithFriendlyOptInCard } from "../../../components/purpose-path";
import { AdminPurposeShell } from "../../../components/admin-purpose-shell";

export default function AdminFaithFriendlyPage() {
  return <AdminPurposeShell title="Faith-friendly spaces"><div className="grid gap-5"><FaithFriendlyOptInCard value="yes" /><CommunityGroupCard faithFriendly /><AdminCommunityEventEditor /></div></AdminPurposeShell>;
}
