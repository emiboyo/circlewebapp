import { GuidedSessionRoom } from "../../../../components/guided-matchmaking";
import { AdminShell } from "../page";

export default function AdminSessionsPage() {
  return <AdminShell title="Live matchmaking sessions"><GuidedSessionRoom /></AdminShell>;
}
