import type { City, PlaceDetail, Plan, Route } from '@/types';

export const FIXTURE_CITY_ID = 'pune';

export const fixtureCity: City = {
  id: FIXTURE_CITY_ID,
  name: 'Pune',
  kicker: 'this week · 214 spots mapped',
};

// --- Places -----------------------------------------------------------------

export const theSlowRoom: PlaceDetail = {
  id: 'the-slow-room',
  name: 'The Slow Room',
  category: 'cafe',
  subtitle: 'koregaon park',
  intent: { planning: 29, thisWeekend: 6, collected: 324 },
  goingDay: 'Saturday',
  description:
    'A quiet corner for slow mornings — pour-overs, batch brew, and a window seat that holds the early light.',
  bestTime: 'Before 10am',
  priceForTwo: '₹400 / two',
  going: { count: 4, fromCity: 'Pune', day: 'Saturday' },
  routeIds: ['monsoon-saturday', 'heritage-trail'],
};

export const rajmachiSunrise: PlaceDetail = {
  id: 'rajmachi-sunrise',
  name: 'Rajmachi Sunrise',
  category: 'trek',
  subtitle: '42 km out',
  intent: { planning: 64, thisWeekend: 18, collected: 156 },
  goingDay: 'Saturday',
  description:
    'A pre-dawn climb through monsoon-green hills to a fort that watches the sun break over two valleys.',
  bestTime: 'Start before 5am',
  going: { count: 18, fromCity: 'Pune', day: 'Saturday' },
  routeIds: [],
};

export const bundGardenSteps: PlaceDetail = {
  id: 'bund-garden-steps',
  name: 'Bund Garden Steps',
  category: 'viewpoint',
  subtitle: 'riverside',
  intent: { planning: 11, thisWeekend: 0, collected: 58 },
  description:
    'Wide stone steps down to the river — quiet benches, fishing boats, and the best light an hour before sunset.',
  bestTime: 'Evening',
  routeIds: ['heritage-trail'],
};

export const kasbaPethThali: PlaceDetail = {
  id: 'kasba-peth-thali',
  name: 'Kasba Peth Thali',
  category: 'food',
  subtitle: 'just added',
  intent: { planning: 0, thisWeekend: 0, collected: 0 },
  description:
    'A no-menu thali joint in the old city — whatever is fresh that morning, unlimited refills.',
  bestTime: 'Lunch',
  routeIds: [],
};

export const secretWaterfall: PlaceDetail = {
  id: 'secret-waterfall',
  name: 'Secret Waterfall',
  category: 'nature',
  subtitle: 'monsoon only',
  intent: { planning: 22, thisWeekend: 14, collected: 47 },
  description: 'A short, slippery walk to a curtain of water that only runs in the monsoon.',
  bestTime: 'Morning',
  routeIds: ['monsoon-saturday'],
};

export const mountainChaiPoint: PlaceDetail = {
  id: 'mountain-chai-point',
  name: 'Mountain Chai Point',
  category: 'food',
  subtitle: 'roadside',
  intent: { planning: 9, thisWeekend: 7, collected: 33 },
  description: 'A roadside stall with the best cutting chai on the ghat, fogged-up windows included.',
  bestTime: 'Mid-morning',
  routeIds: ['monsoon-saturday'],
};

export const localThaliHouse: PlaceDetail = {
  id: 'local-thali-house',
  name: 'Local Thali House',
  category: 'food',
  subtitle: 'unlimited',
  intent: { planning: 16, thisWeekend: 10, collected: 71 },
  description: 'Family-run thali house — unlimited refills, low tables, and no menu to read.',
  bestTime: 'Lunch',
  routeIds: ['monsoon-saturday'],
};

export const sunsetRidge: PlaceDetail = {
  id: 'sunset-ridge',
  name: 'Sunset Ridge',
  category: 'viewpoint',
  subtitle: 'golden hour',
  intent: { planning: 27, thisWeekend: 13, collected: 89 },
  description: 'A ridge-top clearing that catches the last light over the valley — best at golden hour.',
  bestTime: 'Golden hour',
  routeIds: ['monsoon-saturday'],
};

export const fixturePlaceDetails: Record<string, PlaceDetail> = {
  [theSlowRoom.id]: theSlowRoom,
  [rajmachiSunrise.id]: rajmachiSunrise,
  [bundGardenSteps.id]: bundGardenSteps,
  [kasbaPethThali.id]: kasbaPethThali,
  [secretWaterfall.id]: secretWaterfall,
  [mountainChaiPoint.id]: mountainChaiPoint,
  [localThaliHouse.id]: localThaliHouse,
  [sunsetRidge.id]: sunsetRidge,
};

// --- Explore -----------------------------------------------------------------

export const fixtureExplore = {
  featured: rajmachiSunrise,
  planning: [theSlowRoom, bundGardenSteps, kasbaPethThali],
};

// --- Routes --------------------------------------------------------------------

export const fixtureRoutes: Record<string, Route> = {
  'monsoon-saturday': {
    id: 'monsoon-saturday',
    name: 'Monsoon Saturday',
    cityId: FIXTURE_CITY_ID,
    thisWeekend: 38,
    duration: '~9 hrs',
    stops: [
      { id: 'monsoon-saturday-1', order: 1, place: secretWaterfall, time: '8:00am', meta: '25 min walk' },
      { id: 'monsoon-saturday-2', order: 2, place: mountainChaiPoint, time: '10:30am', meta: 'roadside' },
      { id: 'monsoon-saturday-3', order: 3, place: localThaliHouse, time: '1:00pm', meta: 'unlimited' },
      { id: 'monsoon-saturday-4', order: 4, place: sunsetRidge, time: '5:00pm', meta: 'golden hour' },
    ],
  },
  'heritage-trail': {
    id: 'heritage-trail',
    name: 'Old Pune Heritage Trail',
    cityId: FIXTURE_CITY_ID,
    thisWeekend: 12,
    duration: '~5 hrs',
    stops: [
      { id: 'heritage-trail-1', order: 1, place: theSlowRoom, time: '9:00am', meta: 'starting point' },
      { id: 'heritage-trail-2', order: 2, place: bundGardenSteps, time: '12:00pm', meta: 'riverside' },
    ],
  },
};

// --- Plans -----------------------------------------------------------------

export const fixturePlans: {
  pendingConfirmation?: Plan;
  weekend: Plan[];
  someday: Plan[];
  visited: Plan[];
} = {
  pendingConfirmation: {
    id: 'plan-rajmachi',
    place: rajmachiSunrise,
    date: '2026-06-07',
    status: 'pendingConfirmation',
  },
  weekend: [
    {
      id: 'plan-slow-room',
      place: theSlowRoom,
      date: '2026-06-14',
      time: '9:00am',
      meta: 'with 4 others',
      status: 'upcoming',
    },
    {
      id: 'plan-sunset-ridge',
      place: sunsetRidge,
      date: '2026-06-15',
      time: '5:00pm',
      meta: 'golden hour',
      status: 'upcoming',
    },
  ],
  someday: [],
  visited: [],
};
