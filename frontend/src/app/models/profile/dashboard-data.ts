import { TopEvent } from '../event/top-event';
import { SeatWarning } from './seat-warning';

export interface DashboardData {
  totalUsers: number;
  totalEvents: number;
  totalBookings: number;
  totalRevenue: number;
  topEvents: TopEvent[];

  seatWarnings: SeatWarning[];
}
