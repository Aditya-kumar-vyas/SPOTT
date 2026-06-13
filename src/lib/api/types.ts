import type { City, NewSpot, Place, PlaceDetail, Plan, Route } from '@/types';

/**
 * One typed contract for the Spott data layer. Every method maps 1:1 to a future
 * REST endpoint (noted per method). Components and hooks depend only on this
 * interface — see src/lib/api/index.ts for the active implementation.
 */
export interface SpottApi {
  /** GET /cities/active */
  getActiveCity(): Promise<City>;

  /** GET /cities/:id/explore */
  getExplore(cityId: string): Promise<{ featured: Place; planning: Place[] }>;

  /** GET /places/:id */
  getPlace(id: string): Promise<PlaceDetail>;

  /** GET /plans */
  getPlans(): Promise<{
    pendingConfirmation?: Plan;
    weekend: Plan[];
    someday: Plan[];
    visited: Plan[];
  }>;

  /** GET /routes/:id */
  getRoute(id: string): Promise<Route>;

  /** GET /cities/:id/routes */
  listRoutes(cityId: string): Promise<Route[]>;

  /** POST /spots */
  createSpot(input: NewSpot): Promise<Place>;

  /** POST /plans/:id/confirm */
  confirmVisit(planId: string, didGo: boolean): Promise<void>;
}
