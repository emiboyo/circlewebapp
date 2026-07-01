import { BookingStatusCard } from "../../../../components/guided-matchmaking";
import { AdminShell } from "../../../../components/admin-matchmaking-shell";

export default function AdminMatchmakingBookingsPage() {
  return <AdminShell title="Paid matchmaking bookings"><BookingStatusCard /></AdminShell>;
}
