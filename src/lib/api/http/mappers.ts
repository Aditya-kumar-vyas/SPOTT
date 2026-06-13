import type { CategoryKey } from '@/theme';
import type { City, IntentCounts, Place, PlaceDetail, Plan, Route, RouteStop } from '@/types';

// Raw shapes expected from the future backend. Components never see these —
// every response is mapped to a domain type below before it leaves this layer.

export interface CityDto {
  id: string;
  name: string;
  kicker: string;
}

export interface IntentCountsDto {
  planning: number;
  this_weekend: number;
  collected: number;
}

export interface PlaceDto {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  image_url?: string | null;
  intent: IntentCountsDto;
  going_day?: string | null;
}

export interface PlaceDetailDto extends PlaceDto {
  description: string;
  best_time: string;
  price_for_two?: string | null;
  going?: { count: number; from_city: string; day: string } | null;
  route_ids: string[];
}

export interface RouteStopDto {
  id: string;
  order: number;
  place: PlaceDto;
  time: string;
  meta: string;
}

export interface RouteDto {
  id: string;
  name: string;
  city_id: string;
  this_weekend: number;
  duration: string;
  stops: RouteStopDto[];
}

export interface PlanDto {
  id: string;
  place: PlaceDto;
  date: string;
  time?: string | null;
  meta?: string | null;
  status: Plan['status'];
}

export function toCity(dto: CityDto): City {
  return { id: dto.id, name: dto.name, kicker: dto.kicker };
}

export function toIntentCounts(dto: IntentCountsDto): IntentCounts {
  return { planning: dto.planning, thisWeekend: dto.this_weekend, collected: dto.collected };
}

export function toPlace(dto: PlaceDto): Place {
  return {
    id: dto.id,
    name: dto.name,
    category: dto.category as CategoryKey,
    subtitle: dto.subtitle,
    imageUrl: dto.image_url ?? undefined,
    intent: toIntentCounts(dto.intent),
    goingDay: dto.going_day ?? undefined,
  };
}

export function toPlaceDetail(dto: PlaceDetailDto): PlaceDetail {
  return {
    ...toPlace(dto),
    description: dto.description,
    bestTime: dto.best_time,
    priceForTwo: dto.price_for_two ?? undefined,
    going: dto.going
      ? { count: dto.going.count, fromCity: dto.going.from_city, day: dto.going.day }
      : undefined,
    routeIds: dto.route_ids,
  };
}

export function toRouteStop(dto: RouteStopDto): RouteStop {
  return { id: dto.id, order: dto.order, place: toPlace(dto.place), time: dto.time, meta: dto.meta };
}

export function toRoute(dto: RouteDto): Route {
  return {
    id: dto.id,
    name: dto.name,
    cityId: dto.city_id,
    thisWeekend: dto.this_weekend,
    duration: dto.duration,
    stops: dto.stops.map(toRouteStop),
  };
}

export function toPlan(dto: PlanDto): Plan {
  return {
    id: dto.id,
    place: toPlace(dto.place),
    date: dto.date,
    time: dto.time ?? undefined,
    meta: dto.meta ?? undefined,
    status: dto.status,
  };
}
