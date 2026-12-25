# trackdash

trackdash is a Spotify analytics dashboard with an iOS 26 Liquid Glass interface. It shows the artists, tracks, and playlists you actually return to, wrapped in translucent surfaces that pick up color from real album artwork.

It is built on the current TanStack Start stack and replaces the old Next.js dashboard. Every interactive component comes from [ui-sdk](https://ui-sdk.dev); the glass look is hand-built CSS over those behaviors.

## Features

- **Overview** — glass hero with your profile, follower/following/playlist counts, top genre, and a ten-row preview of top artists and tracks.
- **Top artists** — 2/3/4/5/6-column circular grid with rank badges, follower counts, and external Spotify links. Switch between all time, 6 months, and 4 weeks.
- **Artist detail** — large portrait, genres, follower/popularity stats, Spotify link, and top tracks.
- **Top tracks** — a 50-row glass list with rank, cover, artist/album, duration, and track detail links.
- **Track detail** — cover hero, linked artists, popularity/duration/tempo/loudness/key/time-signature tiles, and a hand-built SVG radar of Spotify audio features.
- **Playlists** — covers and owner metadata with infinite “Load more” pagination.
- **Playlist detail** — sanitized description, track count, followers, owner, and a paginated 50-per-page track list.
- **Recently played** — your last 50 plays, grouped by day in your local timezone after hydration.
- **Profile & settings** — account summary, top genres, appearance controls, and sign-out.
- **Now playing** — a glass pill with interpolated playback progress, album art, and track links.
- **Liquid Glass shell** — floating glass header on desktop, floating glass tab bar on mobile, ambient artwork backdrop, specular highlights, and springy press feedback.
- **Theme** — Light / Auto / Dark, persisted under the existing `theme` key. Auto is the default.
- **Accessibility fallbacks** — reduced transparency, increased contrast, reduced motion, no-backdrop-filter, and safe-area support.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TanStack Start 1.170 |
| Routing | TanStack Router 1.172 (file-based) |
| Data | TanStack Query 5.108 + `react-router-ssr-query` |
| Components | `@ui-sdk/react` + `@ui-sdk/core` |
| Styling | Tailwind CSS 4.3 + hand-authored glass CSS |
| Auth | Better Auth with the Spotify social provider |
| Validation | Zod 4 |
| HTTP | ky 2 |
| Icons | lucide-react |
| Tooling | Vite 8, Vitest 5, Biome 2.6, TypeScript 5.9 |

TypeScript is pinned to 5.9 because `vite-tsconfig-paths`’ `tsconfck` dependency only declares `typescript@^5`. Everything else tracks the latest compatible release.

## Setup

Requirements: Node 22+ and pnpm 10+.

```bash
pnpm install
```

Create a `.env` file in the project root (never commit it):

```dotenv
BETTER_AUTH_URL=http://127.0.0.1:3000
BETTER_AUTH_SECRET=<a long random secret>
SPOTIFY_CLIENT_ID=<your Spotify app client id>
SPOTIFY_CLIENT_SECRET=<your Spotify app client secret>
```

In the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard), add this exact redirect URI to your app:

```text
http://127.0.0.1:3000/api/auth/callback/spotify
```

Then start the app:

```bash
pnpm dev
```

Open <http://127.0.0.1:3000> and continue with Spotify.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `BETTER_AUTH_URL` | Base URL Better Auth uses for callbacks |
| `BETTER_AUTH_SECRET` | Signing secret for sessions and OAuth cookies |
| `SPOTIFY_CLIENT_ID` | Spotify app client id |
| `SPOTIFY_CLIENT_SECRET` | Spotify app client secret |

The requested scopes are read-only: profile email, top listening, followed artists, recently played, private playlist reading, and currently playing.

## Scripts

```bash
pnpm dev          # Vite dev server on port 3000
pnpm build        # production build (Vite 8 + Nitro)
pnpm preview      # preview the production build
pnpm typecheck    # tsc --noEmit
pnpm test         # Vitest unit + SSR smoke tests
pnpm check        # Biome lint + format
pnpm format       # Biome formatter
pnpm lint         # Biome linter
```

## Architecture

```text
src/
  components/          Visual system, shell, shared cards and rows
    brand/             Hand-authored trackdash and Spotify marks
    charts/            SVG audio-features radar
    ui/                Styled ui-sdk wrappers (one per entry)
  hooks/               useHydrated, useSpecularHighlight
  lib/
    auth/              Better Auth server/client and session fns
    spotify/           Spotify client, server fns, query options
    format.ts          Duration, number, date, image helpers
    theme.ts           Theme store + useTheme
  routes/              TanStack file routes
  types/spotify.ts     Zod schemas and inferred API types
  styles.css           Liquid Glass tokens, recipes, and fallbacks
```

### Data flow

- Spotify calls live only in `src/lib/spotify/spotify.server.ts` behind a ky client. An authorized middleware resolves the current Better Auth Spotify access token on every request.
- `spotify.functions.ts` wraps the client in typed TanStack Start server functions with Zod validators.
- `queries.ts` defines stable query keys and options. Route loaders call `context.queryClient.ensureQueryData(...)`, so SSR hydrates a warm cache and back navigation is instant.
- Paginated pages use `useInfiniteQuery`. The first page is fetched in the loader and passed as `initialData`; “Load more” returns `fetchNextPage()` from a ui-sdk Button so the pending state is real.
- Now playing is client-only (`enabled: hydrated`) and polls every 30 seconds while the tab is visible.

### Server functions

All Spotify pages call server functions, never the Spotify API from the browser. Errors stay readable: a `SpotifyApiError` carries the status and Spotify’s message, and an expired token produces a “Reconnect Spotify” glass state instead of a stack trace.

### Spotify API limitations

Spotify stopped sharing audio features for apps created after **27 November 2024**. `getAudioFeatures` treats `403` and `404` as “unavailable” and returns `null`, so the track page still shows popularity, duration, and cover art while omitting tempo, loudness, key, time signature, and the radar chart. There is no workaround that does not require a legacy app.

Spotify’s `/me/player/currently-playing` endpoint returns `204 No Content` when nothing is playing; the now-playing pill simply hides.

## Liquid Glass design system

Everything starts in `src/styles.css`:

- **Tokens** for background, foreground, muted, border, accent (Spotify green), destructive (iOS red), glass fill/stroke/highlight/shadow, ambient colors, `--radius-glass`, and `--radius-pill`, mapped into Tailwind with `@theme inline`.
- **Recipes**: `glass`, `glass-chrome`, `glass-subtle`, `glass-interactive`, and `glass-specular`. Specular highlights read `--spec-x` / `--spec-y` from a rAF-throttled pointer hook on fine pointers.
- **Concentric radii**: 28px page panels, 32px heroes, 20px rows, 24px covers, full circles for artists, and pill controls.
- **Fallbacks**: near-opaque fills without `backdrop-filter`, no blur under `prefers-reduced-transparency`, stronger borders under `prefers-contrast`, and no lift/scale/shimmer under `prefers-reduced-motion`.
- **One grain layer** from an inline SVG turbulence texture at 3.5% opacity.
- **Ambient backdrop** uses up to three blurred, saturated artwork layers over a brand gradient with a scrim, then crossfades when the images change.

## ui-sdk rule

Interactive behavior comes from ui-sdk, not hand-rolled ARIA. Components are imported from their individual entries (`@ui-sdk/react/button`, `@ui-sdk/react/menu`, and so on). The wrappers in `src/components/ui` only add `className` and the glass variants this app uses. There are no legacy headless-UI or `class-variance-authority` dependencies.

Before adding a component, read `node_modules/@ui-sdk/react/docs/llms.txt`. To build something new, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` beside it.

### SSR

ui-sdk parts render server-safe markup. `src/components/ui/ui-ssr.test.tsx` renders Button, a Button-as-link, a Menu trigger, and a SegmentedControl with `renderToString`. Menu content itself is a portal and only exists on the client.

## Notes

- `src/routeTree.gen.ts` is generated by the router plugin. Do not edit it by hand.
- There is no playback control; track state is display only.
- No database is required. Better Auth runs statelessly with signed cookies.
