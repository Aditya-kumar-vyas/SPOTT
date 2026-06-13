import type { CategoryKey } from '@/theme';

export interface IntentCounts {
  planning: number;
  thisWeekend: number;
  collected: number;
}

export interface Place {
  id: string;
  name: string;
  category: CategoryKey;
  subtitle: string;
  imageUrl?: string;
  intent: IntentCounts;
  /** Day label paired with intent.thisWeekend for the hero metric, e.g. "Saturday" in "18 going Saturday". */
  goingDay?: string;
}

export interface GoingInfo {
  count: number;
  fromCity: string;
  day: string;
}

export interface PlaceDetail extends Place {
  description: string;
  bestTime: string;
  priceForTwo?: string;
  going?: GoingInfo;
  routeIds: string[];
}
