import type { Place } from './place';

export interface RouteStop {
  id: string;
  order: number;
  place: Place;
  time: string;
  meta: string;
}

export interface Route {
  id: string;
  name: string;
  cityId: string;
  stops: RouteStop[];
  /** "38 planning this weekend" */
  thisWeekend: number;
  /** "~9 hrs" */
  duration: string;
}
