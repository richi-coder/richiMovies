# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start dev server (port 3000)
- `npm run build` — Production build
- `npm run lint` — ESLint with next/core-web-vitals
- `npm run e2e` — Open Cypress test runner (requires dev server running)

## Architecture

Next.js 13 App Router project (JavaScript/JSX, no TypeScript) — a movie/TV discovery app that proxies TMDB API requests through Next.js API routes.

### Routing & Pages

All routes use the App Router under `src/app/`:
- `/` — Landing page
- `/productions` — Browse movies/series with category carousels
- `/productions/[productionType]/[productionID]` — Detail page (productionType is `movie` or `tv`)
- `/productions/[productionType]/[productionID]/streaming` — Trailer player (react-youtube)
- `/search` — Client-side search with session storage caching
- `/admin` — ISR revalidation panel

### API Layer

API routes (`src/app/api/`) act as a proxy to TMDB, attaching the Bearer token server-side:
- `/api/search` — Multi-search
- `/api/suggestions` — Trending content
- `/api/productions` — Discover by media type
- `/api/revalidate` — On-demand ISR via `revalidatePath()`

The service layer (`src/services/`) separates server-side fetching (`fetchData.js`, `BackgroundService.js`, `OnDemandService.js`) from client-side fetching (`ClientService.js`). Server-side services use `next: { revalidate }` options for ISR caching.

### State Management

- React Context (`src/app/productions/TopContext.jsx`) — cycles through top movies on a 10-second timer for the background carousel
- Custom hook `useSearching` (`src/app/search/hooks/useSearching.jsx`) — manages search state machine (LOADING, FOUND, NOT_FOUND, IDLING)
- Session storage (`src/utils/sessionsStorage.js`) — caches search results to avoid redundant API calls

### Styling

Tailwind CSS with custom animations defined in `tailwind.config.js` (fade-up, fade-down, slide-up-fade, slide-down-fade). Dark theme throughout.

### Path Aliases

`@/*` maps to `./src/*` (configured in jsconfig.json/tsconfig.json).

### Environment Variables

- `ACCESS_TOKEN` — TMDB Bearer token (used by all server-side API calls)
- `API_KEY` — TMDB API key (legacy, being phased out in favor of ACCESS_TOKEN)
- `REVALIDATION_SECRET` — Secret for authenticating revalidation requests
- `NEXT_PUBLIC_REVALIDATION_SECRET` — Client-side revalidation secret (used by admin panel)
