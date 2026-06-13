export type IntentKind = 'planning' | 'weekend' | 'collected';

const THRESHOLDS: Record<IntentKind, number> = { planning: 1, weekend: 1, collected: 1 };

/** Returns the display value, or null when the count is below threshold. */
export function intentValue(count: number, kind: IntentKind): string | null {
  return count >= THRESHOLDS[kind] ? String(count) : null;
}

/** Fallback copy when there's nothing real to show. NEVER show "0". */
export function intentEmptyCopy(kind: IntentKind): string {
  return kind === 'planning'
    ? 'be the first to plan'
    : kind === 'weekend'
      ? 'no plans yet this weekend'
      : 'be the first to collect';
}
