import { AdminShell } from "../../../components/admin-matchmaking-shell";
import { AdminMatchmakingDashboard } from "../../../components/guided-matchmaking";

export default function AdminMatchmakingPage() {
  return <AdminShell title="Guided matchmaking"><AdminMatchmakingDashboard /></AdminShell>;
}
