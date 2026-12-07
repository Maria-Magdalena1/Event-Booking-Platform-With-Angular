import { Event } from './event';

export interface HomeEvent extends Event {
  location: string;
  startDate: string;
}
