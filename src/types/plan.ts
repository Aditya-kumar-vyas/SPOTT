import type { Place } from './place';

export type PlanStatus = 'upcoming' | 'someday' | 'visited' | 'pendingConfirmation';

export interface Plan {
  id: string;
  place: Place;
  /** ISO date, e.g. "2026-06-14". */
  date: string;
  /** Display time, e.g. "9:00am". */
  time?: string;
  /** Display meta, e.g. "with 4 others", "golden hour". */
  meta?: string;
  status: PlanStatus;
}
