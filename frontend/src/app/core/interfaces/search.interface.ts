import { Equipment } from './equipment.interface';
import { Booking } from './booking.interface';

export interface CategoryResult {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export interface SearchResult {
  query: string;
  equipment: Equipment[];
  categories: CategoryResult[];
  bookings: Booking[];
}
