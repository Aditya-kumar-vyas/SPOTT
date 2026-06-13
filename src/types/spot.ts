import type { CategoryKey } from '@/theme';

export interface NewSpot {
  name: string;
  category: CategoryKey;
  subtitle: string;
  cityId: string;
  imageUrl?: string;
}
