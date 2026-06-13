import type { NewSpot, Place } from '@/types';

import type { SpottApi } from '../types';
import {
  fixtureCity,
  fixtureExplore,
  fixturePlaceDetails,
  fixturePlans,
  fixtureRoutes,
} from './fixtures';

const DELAY_MS = 400;

function delay<T>(value: T, ms = DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const mockApi: SpottApi = {
  async getActiveCity() {
    return delay(fixtureCity);
  },

  async getExplore(_cityId) {
    return delay(fixtureExplore);
  },

  async getPlace(id) {
    const place = fixturePlaceDetails[id];
    if (!place) throw new Error(`Place not found: ${id}`);
    return delay(place);
  },

  async getPlans() {
    return delay(fixturePlans);
  },

  async getRoute(id) {
    const route = fixtureRoutes[id];
    if (!route) throw new Error(`Route not found: ${id}`);
    return delay(route);
  },

  async listRoutes(_cityId) {
    return delay(Object.values(fixtureRoutes));
  },

  async createSpot(input: NewSpot) {
    const place: Place = {
      id: `spot-${Date.now()}`,
      name: input.name,
      category: input.category,
      subtitle: input.subtitle,
      imageUrl: input.imageUrl,
      intent: { planning: 0, thisWeekend: 0, collected: 0 },
    };
    return delay(place);
  },

  async confirmVisit(_planId, _didGo) {
    return delay(undefined);
  },
};
