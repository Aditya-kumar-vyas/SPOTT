import type { SpottApi } from '../types';

// Real implementations land here once the Spott backend exists — see client.ts
// for the fetch wrapper and mappers.ts for the DTO→domain mapping layer.
const notImplemented = (): never => {
  throw new Error('Spott HTTP API is not implemented yet');
};

export const httpApi: SpottApi = {
  getActiveCity: notImplemented,
  getExplore: notImplemented,
  getPlace: notImplemented,
  getPlans: notImplemented,
  getRoute: notImplemented,
  listRoutes: notImplemented,
  createSpot: notImplemented,
  confirmVisit: notImplemented,
};
