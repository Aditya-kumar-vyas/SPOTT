import { httpApi } from './http';
import { mockApi } from './mock';
import type { SpottApi } from './types';

// The only file that changes when the backend is ready: point EXPO_PUBLIC_API_URL
// at the real API and this swaps every screen from fixtures to live data.
export const api: SpottApi = process.env.EXPO_PUBLIC_API_URL ? httpApi : mockApi;

export type { SpottApi } from './types';
