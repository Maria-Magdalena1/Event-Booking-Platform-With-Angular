import { BookingStatus } from './booking-status';
import { EventName } from '../event/event-name';

export interface Booking {
  id: string;
  event: EventName;
  bookedOn: string;
  seatsBooked: number;
  status: BookingStatus;
}
