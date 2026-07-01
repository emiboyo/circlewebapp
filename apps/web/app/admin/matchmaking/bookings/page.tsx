import { BookingStatusCard } from "../../../../components/guided-matchmaking";
import { AdminShell } from "../page";

export default function AdminMatchmakingBookingsPage() {
  return <AdminShell title="Paid matchmaking bookings"><BookingStatusCard /></AdminShell>;
}
