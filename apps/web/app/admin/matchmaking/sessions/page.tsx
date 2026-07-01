import { GuidedSessionRoom } from "../../../../components/guided-matchmaking";
import { AdminShell } from "../../../../components/admin-matchmaking-shell";

export default function AdminSessionsPage() {
  return <AdminShell title="Live matchmaking sessions"><GuidedSessionRoom /></AdminShell>;
}
