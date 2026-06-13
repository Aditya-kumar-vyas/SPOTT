@AGENTS.md
# AGENTS.md — Spott

> The single source of truth for building Spott's UI. Read this before writing any
> screen or component. If a decision isn't covered here, match the nearest pattern
> that *is*, then propose an addition to this file in your PR.

---

## 1. What we're building

Spott is a platform for **discovering, saving, and planning real-world experiences** —
cafes, viewpoints, treks, food spots, hidden gems — scoped to one city at a time.

It is **not** a social network, a review site, or a travel journal. The defensible asset
is the **intent graph**: forward-looking behavior per place.

The core loop every screen serves:

```
add a spot  →  discover it (scoped to a city)  →  plan it (with a date)
              →  confirm it (the day after)     →  routes amplify the whole thing
```

Keep this loop in mind. A feature that doesn't feed it probably doesn't belong in the MVP.

---

## 2. Product → UI invariants (non-negotiable)

These are product rules expressed as UI rules. Treat them like type errors — do not ship code that breaks them.

1. **Planning is the primary verb.** On any place, the primary action is **"Plan it"** (accent/clay, filled). **Collect / Save is always secondary** (ghost / outline). Never make Save the loud button.
2. **Never render a zero.** An intent count of `0` is never shown as "0". Below the visibility threshold, show an invitation instead (e.g. `be the first to plan`). Always route counts through `intentValue()` / `intentEmptyCopy()` (see §7).
3. **"Going this weekend" is the hero metric** and is the only intent number allowed to use the accent color. `planning` and `collected` stay neutral.
4. **No vanity metrics, ever.** No likes, no review stars, no ratings out of 5, no follower/following counts. If you're about to add one, stop.
5. **Photography is the only saturated thing on screen.** All chrome is ink / cream / clay. No decorative gradients, no extra accent colors. Image-darkening overlays for legibility are the only gradients allowed.
6. **Everything is city-scoped.** Surfaces show one active city. There is an active city in app state at all times.
7. **No magic values.** Every color, font, size, radius, and spacing value comes from `src/theme`. No inline hex strings, no raw numbers for spacing/radii in component styles. (Enforced by lint — see §9.)

---

## 3. Tech stack

- **React Native** via **Expo** (managed workflow)
- **expo-router** (file-based routing) — routes live in `src/app`
- **TypeScript**, strict mode
- **Styling:** React Native `StyleSheet` + design tokens imported from `src/theme`. No CSS-in-JS libs required. (Optional, if typed theme props are wanted later: `@shopify/restyle` — but default to plain `StyleSheet` + tokens.)
- **Fonts:** `@expo-google-fonts/*` (see §6)
- **Icons:** `@expo/vector-icons` — use a **single** icon set app-wide: `Feather` (thin, neutral, matches the editorial line weight). Do not mix icon families.

---

## 4. Project structure

```
src/
  app/                      # expo-router routes ONLY. Thin files: layout + data + compose components.
    _layout.tsx             # root: fonts, theme, providers
    (tabs)/
      _layout.tsx           # bottom tab bar (Explore · Routes · + · Plans · You)
      index.tsx             # Explore
      routes.tsx            # Routes list
      plans.tsx             # Plans (+ day-after confirmation)
      profile.tsx           # You
    place/[id].tsx          # Place detail
    add.tsx                 # Add a spot (modal route)
  theme/
    colors.ts
    typography.ts
    spacing.ts
    radius.ts
    index.ts                # re-exports a single `theme` surface
  components/
    primitives/             # Text, Button, Pill, Surface, Divider, Avatar, IconButton
    place/                  # PlaceCard, PlaceHero, IntentStats, GoingRow
    route/                  # RouteCard, RouteStop
    plans/                  # PlanRow, ConfirmationPrompt
    layout/                 # Screen, ScreenHeader, SectionLabel, EmptyState
  lib/
    intent.ts               # intentValue(), intentEmptyCopy() — the "never show a zero" rules
    hooks/                  # useActiveCity, etc.
    api/                    # data fetching (stub now, real later)
  types/                    # shared TS types (Place, Route, Plan, IntentCounts...)
  constants/                # non-theme constants (categories, copy)
  assets/fonts/             # if self-hosting fonts
```

**Rules for this structure**

- **Route files are thin.** A file in `src/app` fetches/derives data and composes components. It should contain almost no raw styling. If a `.tsx` route is over ~120 lines, extract components.
- **Components are presentational + typed.** They take props, read from `theme`, and don't fetch data.
- **One component per file**, named the same as the file (`PlaceCard.tsx` → `export function PlaceCard`).
- **Path alias:** import via `@/` → `src/`. (Set `compilerOptions.paths` in `tsconfig.json`: `"@/*": ["src/*"]`.)

---

## 5. Design system — colors

Pulled directly from the approved mocks. Spott ships a **single dark editorial theme** for the MVP
(a light "atlas" theme is a future layer — do not build it yet).

`src/theme/colors.ts`

```ts
// Raw palette — never import these directly into components. Use `colors` (semantic) below.
const palette = {
  ink:            '#14130F', // app background ("near-black, warm")
  inkRaised:      '#1F1E19', // cards / raised surfaces
  inkSunken:      '#100F0C', // inputs / wells

  cream:          '#F2EEE5', // primary text on dark
  sand:           '#9B958A', // secondary text
  stone:          '#7E786C', // tertiary / muted labels & kickers

  clay:           '#C9663C', // THE accent. actions + live intent only.

  // alphas for borders/tints over ink
  hairline:       'rgba(242,238,229,0.12)',
  hairlineStrong: 'rgba(242,238,229,0.22)',
  clayTint:       'rgba(201,102,60,0.10)',
  clayBorder:     'rgba(201,102,60,0.30)',
  scrim:          'rgba(20,19,15,0.45)', // icon buttons over photos
} as const;

// Semantic tokens — components use ONLY these.
export const colors = {
  background:    palette.ink,
  surface:       palette.inkRaised,
  surfaceSunken: palette.inkSunken,
  surfaceAccent: palette.clayTint,

  textPrimary:   palette.cream,
  textSecondary: palette.sand,
  textMuted:     palette.stone,

  accent:        palette.clay,
  onAccent:      palette.ink,   // text/icons on a clay button

  border:        palette.hairline,
  borderStrong:  palette.hairlineStrong,
  borderAccent:  palette.clayBorder,

  scrim:         palette.scrim,
} as const;

// Muted placeholder/category tints — used as image fallbacks while photos load,
// and as the "no image yet" fill. Photos always win when present.
export const categoryTint = {
  cafe:      '#423229',
  food:      '#4A4035',
  viewpoint: '#3A4038',
  trek:      '#5E6B57',
  nature:    '#4C6B5E',
  heritage:  '#5A5048',
  default:   '#2A2823',
} as const;

export type CategoryKey = keyof typeof categoryTint;
```

**Color usage — do / don't**

| Do | Don't |
|---|---|
| `backgroundColor: colors.surface` | `backgroundColor: '#1F1E19'` |
| Use `colors.accent` for `Plan it`, the active tab, and "going this weekend" | Use accent for decoration, borders, or body text |
| Let images carry color | Add a second accent or any gradient background |
| Use `categoryTint[place.category]` as image fallback | Use bright/saturated fills for chrome |

---

## 6. Design system — typography

Editorial pairing: **serif for emotion, mono for the technical labels, sans for everything functional.**
The mono kicker (tracked, lowercase) is Spott's signature — use it for eyebrows, metadata, timestamps.

- **Display serif:** `Fraunces` (`@expo-google-fonts/fraunces`)
- **Body / UI sans:** `Inter` (`@expo-google-fonts/inter`)
- **Mono labels:** `Space Mono` (`@expo-google-fonts/space-mono`)

Load once in `src/app/_layout.tsx`; block render until ready.

```ts
import { useFonts, Fraunces_400Regular, Fraunces_500Medium } from '@expo-google-fonts/fraunces';
import { Inter_400Regular, Inter_500Medium } from '@expo-google-fonts/inter';
import { SpaceMono_400Regular } from '@expo-google-fonts/space-mono';
// const [loaded] = useFonts({ ... }); if (!loaded) return null;
```

`src/theme/typography.ts`

```ts
import { colors } from './colors';

export const fonts = {
  displayRegular: 'Fraunces_400Regular',
  displayMedium:  'Fraunces_500Medium',
  bodyRegular:    'Inter_400Regular',
  bodyMedium:     'Inter_500Medium',
  mono:           'SpaceMono_400Regular',
} as const;

// Variants are the ONLY way text gets styled. See the <Text> primitive (§7).
export const textVariants = {
  display: { fontFamily: fonts.displayMedium, fontSize: 30, lineHeight: 34, letterSpacing: -0.5, color: colors.textPrimary },
  title:   { fontFamily: fonts.displayMedium, fontSize: 22, lineHeight: 26, letterSpacing: -0.3, color: colors.textPrimary },
  heading: { fontFamily: fonts.displayMedium, fontSize: 17, lineHeight: 21, color: colors.textPrimary },
  stat:    { fontFamily: fonts.displayMedium, fontSize: 24, lineHeight: 26, color: colors.textPrimary }, // big intent numbers

  body:    { fontFamily: fonts.bodyRegular, fontSize: 14,   lineHeight: 22, color: colors.textSecondary },
  bodyHi:  { fontFamily: fonts.bodyRegular, fontSize: 14,   lineHeight: 22, color: colors.textPrimary },
  caption: { fontFamily: fonts.bodyRegular, fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },

  // tracked, lowercase, muted — the signature eyebrow/label
  kicker:  { fontFamily: fonts.mono, fontSize: 11, lineHeight: 14, letterSpacing: 2.5, color: colors.textMuted },
  meta:    { fontFamily: fonts.mono, fontSize: 10, lineHeight: 14, letterSpacing: 1,   color: colors.textSecondary },
} as const;

export type TextVariant = keyof typeof textVariants;
```

**Type rules**

- Place names, screen titles, section openers, and intent numbers → a **serif** variant (`display`/`title`/`heading`/`stat`).
- Eyebrows, categories, timestamps, distances, counts' captions → **`kicker`/`meta`** (mono, tracked).
- Body copy, buttons, inputs → **`body`/`bodyHi`/`caption`** (Inter).
- **Sentence case everywhere.** No Title Case, no ALL CAPS — the tracked mono provides the "label" feel without capitals.
- Never set `fontFamily`/`fontSize` ad hoc in a component. Add a variant here if one is missing.

---

## 7. Design system — spacing, radius, primitives

`src/theme/spacing.ts`

```ts
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;
```

`src/theme/radius.ts`

```ts
export const radius = { sm: 8, md: 12, lg: 14, xl: 18, pill: 999 } as const;
```

Conventions: screen horizontal padding = `spacing.xl` (20). Card radius = `radius.xl` (18).
Inputs/buttons = `radius.lg` (14). Pills/FAB = `radius.pill`. Hairlines are `0.5` width with `colors.border`.

`src/theme/index.ts`

```ts
export { colors, categoryTint, type CategoryKey } from './colors';
export { fonts, textVariants, type TextVariant } from './typography';
export { spacing } from './spacing';
export { radius } from './radius';
```

### Primitive: `Text` (the only text component)

```tsx
import { Text as RNText, type TextProps } from 'react-native';
import { textVariants, type TextVariant } from '@/theme';

type Props = TextProps & { variant?: TextVariant; color?: string };

export function Text({ variant = 'body', color, style, ...rest }: Props) {
  return <RNText {...rest} style={[textVariants[variant], !!color && { color }, style]} />;
}
```

> Components never use the raw RN `Text`. Always `import { Text } from '@/components/primitives'`.

### Primitive: `Button`

```tsx
type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost'; // primary = clay (Plan it). secondary/ghost = outline.
  icon?: string; // Feather glyph name
};
```

- `primary` → `colors.accent` bg, `colors.onAccent` text. **Reserved for the main commitment action** (`Plan it`, `Plan this whole day`, primary CTA).
- `secondary` → transparent bg, `colors.borderStrong` border, `colors.textPrimary` text (this is **Collect / Save**).
- `ghost` → text-only.

### Helper: `intentValue` — the "never show a zero" rule

`src/lib/intent.ts`

```ts
export type IntentKind = 'planning' | 'weekend' | 'collected';

const THRESHOLDS: Record<IntentKind, number> = { planning: 1, weekend: 1, collected: 1 };

/** Returns the display value, or null when the count is below threshold. */
export function intentValue(count: number, kind: IntentKind): string | null {
  return count >= THRESHOLDS[kind] ? String(count) : null;
}

/** Fallback copy when there's nothing real to show. NEVER show "0". */
export function intentEmptyCopy(kind: IntentKind): string {
  return kind === 'planning' ? 'be the first to plan'
    : kind === 'weekend'    ? 'no plans yet this weekend'
    :                         'be the first to collect';
}
```

UI rule: if `intentValue() === null`, render `intentEmptyCopy()` in `meta` style / `colors.accent` — never a `0`.

---

## 8. Component library (built from the approved mocks)

Build these as the reusable vocabulary. Props are contracts — keep them small and typed.

| Component | Where | Notes |
|---|---|---|
| `Screen` | layout | Safe-area + `colors.background` + standard horizontal padding wrapper |
| `ScreenHeader` | layout | City title (serif) + kicker line + trailing avatar/action |
| `SectionLabel` | layout | The mono kicker eyebrow above a list (`most planned this weekend`) |
| `PlaceCard` | place | List row: image fallback (`categoryTint`), serif name, mono category, trailing intent stat |
| `PlaceHero` | place | Full-bleed image + scrim + overlaid kicker/title (detail + featured) |
| `IntentStats` | place | The 3-up row: planning · this weekend (accent) · collected. Uses `stat` variant + `intentValue` |
| `GoingRow` | place | Avatar cluster + "4 people from Pune are going Saturday" |
| `RouteCard` | route | Curated day summary + route-level intent |
| `RouteStop` | route | Numbered node (clay) + thumb + serif name + mono time, with the connector line |
| `PlanRow` | plans | Date chip + thumb + name + meta + overflow |
| `ConfirmationPrompt` | plans | The day-after "Did you make it?" card — Yes / Not yet / dismiss |
| `Pill`, `Avatar`, `Divider`, `IconButton`, `EmptyState` | primitives | EmptyState must be beautiful — illustration/kicker + one action, never a blank screen |

### Example contract: `PlaceCard`

```tsx
type PlaceCardProps = {
  place: { id: string; name: string; category: CategoryKey; subtitle: string; imageUrl?: string };
  intent: { planning: number };
  onPress: () => void;
};
```

Renders: image (or `categoryTint[category]` fallback) · serif `heading` name · `meta` subtitle ·
trailing `stat` number in `colors.accent` with `kicker` caption — **or** `intentEmptyCopy('planning')` when planning is 0.

---

## 9. Code & naming conventions

- **TypeScript strict.** No `any`. Shared shapes (`Place`, `Route`, `Plan`, `IntentCounts`) live in `src/types`.
- **Components:** PascalCase files & exports, named exports (no default exports except expo-router route files, which require default).
- **Hooks:** `useThing` in `src/lib/hooks`.
- **Styles:** `const styles = StyleSheet.create({...})` at the bottom of the file; reference `colors`/`spacing`/`radius` tokens inside.
- **No inline hex / no raw spacing numbers.** Add an ESLint guard:
  ```js
  // .eslintrc — flag raw hex colors in source
  'no-restricted-syntax': ['warn', {
    selector: "Literal[value=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/]",
    message: 'Use semantic tokens from @/theme, not raw hex.',
  }],
  ```
- **Icons:** `Feather` only, sized from a small set (16 / 18 / 21), colored via tokens.
- **Copy lives in `src/constants`** when reused, so tone stays consistent (e.g. `be the first to plan`).

---

## 10. Definition of done (PR checklist)

Before opening a PR, confirm:

- [ ] No raw hex, no magic spacing/radius numbers — everything via `@/theme`.
- [ ] All text uses the `<Text>` primitive with a `variant`.
- [ ] Primary action is `Plan it` (clay); Save/Collect is secondary.
- [ ] No intent count can render as `0` — `intentValue`/`intentEmptyCopy` used.
- [ ] Accent color appears only on actions, the active tab, and "going this weekend".
- [ ] No likes / stars / follower counts introduced.
- [ ] Route file is thin; presentational logic is in `components/`.
- [ ] Empty states are designed, not blank.
- [ ] Screen respects safe areas and uses the `Screen` wrapper.

---

## 11. Commands

```bash
npm install
npx expo start          # dev server
npx expo start --web    # web preview
npm run lint            # eslint (token + a11y guards)
npx tsc --noEmit        # type-check
```

---

## 12. Screen → route map

| Screen (mock) | Route file | Key components |
|---|---|---|
| Explore | `src/app/(tabs)/index.tsx` | `ScreenHeader`, `SectionLabel`, `PlaceHero` (featured), `PlaceCard` |
| Place detail | `src/app/place/[id].tsx` | `PlaceHero`, `IntentStats`, `GoingRow`, sticky `Button` (Plan it) |
| Plans | `src/app/(tabs)/plans.tsx` | `ConfirmationPrompt`, tabs, `PlanRow` |
| Routes | `src/app/(tabs)/routes.tsx` + `route/[id]` | `RouteCard`, `RouteStop` |
| Add a spot | `src/app/add.tsx` (modal) | photo picker, fields, `Button` |
| You | `src/app/(tabs)/profile.tsx` | minimal identity — planned/visited, no followers |

---

*When in doubt: emotion first, location second, photo third — and planning over saving, always.*