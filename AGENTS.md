# TrackDash - Agent Guide

## Project Overview

TrackDash is a Spotify analytics dashboard built with TanStack Start. It provides users with insights into their top artists, tracks, and listening habits through the Spotify Web API.

## Tech Stack

| Category               | Technology                                          |
| ---------------------- | --------------------------------------------------- |
| **Framework**          | TanStack Start (React meta-framework)               |
| **UI Library**         | React 19                                            |
| **Router**             | TanStack Router (file-based routing)                |
| **Data Fetching**      | TanStack Query + TanStack Router loaders            |
| **Styling**            | Tailwind CSS v4                                     |
| **UI Components**      | Base UI (Radix) + custom shadcn/ui-style components |
| **Auth**               | Better Auth with Spotify OAuth                      |
| **HTTP Client**        | ky                                                  |
| **Icons**              | Lucide React                                        |
| **Build Tool**         | Vite                                                |
| **Package Manager**    | pnpm                                                |
| **Linting/Formatting** | Biome                                               |
| **Testing**            | Vitest                                              |
| **Environment**        | T3 Env (@t3-oss/env-core)                           |

## Project Structure

```
/Users/alexanderknipfer/Projects/trackdash/
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # Reusable UI components (Button, Card, etc.)
│   │   └── *.tsx            # Feature components (AvatarDropdown, ThemeToggle)
│   ├── routes/              # File-based routes (TanStack Router)
│   │   ├── __root.tsx       # Root layout with HTML shell
│   │   ├── _protected.tsx   # Protected route layout wrapper
│   │   ├── _protected.dashboard.tsx  # Dashboard page
│   │   ├── index.tsx        # Landing/login page
│   │   └── api/auth/$.ts    # Better Auth API handler
│   ├── lib/                 # Utilities and core logic
│   │   ├── auth/            # Authentication logic
│   │   │   ├── auth.server.ts    # Better Auth server config
│   │   │   ├── auth-client.ts    # Better Auth client
│   │   │   └── auth.functions.ts # Server functions for auth
│   │   ├── spotify/         # Spotify API integration
│   │   │   ├── spotify.server.ts    # Spotify API client
│   │   │   └── spotify.functions.ts # Server functions
│   │   ├── middleware.ts    # Server function middleware
│   │   └── utils.ts         # Utility functions (cn, etc.)
│   ├── env/                 # Environment configuration
│   │   ├── env.client.ts    # Client-side env vars (VITE_*)
│   │   └── env.server.ts    # Server-side env vars
│   ├── types/               # TypeScript type definitions
│   │   └── spotify.ts       # Spotify API types
│   ├── styles.css           # Global styles with Tailwind
│   ├── router.tsx           # Router configuration
│   └── routeTree.gen.ts     # Auto-generated route tree (DO NOT EDIT)
├── public/                  # Static assets
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── biome.json               # Biome linting/formatting config
├── components.json          # shadcn/ui configuration
└── package.json             # Dependencies and scripts
```

## Naming Conventions

### Files

- **Routes**: Use TanStack Router conventions
  - `__root.tsx` - Root layout
  - `_protected.tsx` - Layout prefix with underscore
  - `_protected.dashboard.tsx` - Route with layout prefix
  - `$.ts` - Catch-all route segments
- **Components**: PascalCase (e.g., `Button.tsx`, `AvatarDropdown.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`, `auth.server.ts`)
- **Server Files**: Use `.server.ts` suffix for server-only code
- **Functions**: Use `.functions.ts` for server function definitions

### Imports

- Use `#/*` alias for all source imports (configured in `package.json` and `tsconfig.json`)
- Use `@/*` alias for shadcn/ui components (maps to `#/*`)

```typescript
// Preferred
import { Button } from "#/components/ui/button";
import { cn } from "#/lib/utils";
import type { SpotifyTrack } from "#/types/spotify";

// For shadcn/ui internal references (legacy support)
import { cn } from "@/lib/utils";
```

## Component Patterns

### UI Components

Based on shadcn/ui + Base UI patterns:

```typescript
import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '#/lib/utils';

const buttonVariants = cva(
  // Base styles
  "inline-flex items-center justify-center...",
  {
    variants: {
      variant: { default: '...', outline: '...' },
      size: { default: '...', sm: '...' }
    },
    defaultVariants: { variant: 'default', size: 'default' }
  }
);

function Button({ className, variant, size, ...props }: Props) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
```

### Route Components

```typescript
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_protected/dashboard")({
  loader: async () => getTopStats(),
  component: RouteComponent,
});

function RouteComponent() {
  const data = Route.useLoaderData();
  // ...
}
```

## Server Functions Pattern

### Creating Server Functions

```typescript
import { createServerFn } from "@tanstack/react-start";
import { createMiddleware } from "@tanstack/react-start";

// Middleware
export const authorizeMiddleware = createMiddleware({
  type: "function",
}).server(async ({ next }) => {
  const session = await ensureSession();
  return next({ context: { session } });
});

// Server function with middleware
export const getTopStats = createServerFn({ method: "GET" })
  .middleware([authorizeMiddleware, spotifyClientMiddleware])
  .handler(async ({ context }) => {
    const data = await context.spotifyClient.getUsersTopTracks();
    return data;
  });
```

### Calling Server Functions

```typescript
// In loader
loader: async () => getTopStats();

// In component
const data = Route.useLoaderData();
```

## Environment Variables

### Client-Side (VITE\_\*)

Located in `src/env/env.client.ts`:

```typescript
export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_APP_TITLE: z.string().min(1).optional(),
  },
  runtimeEnv: import.meta.env,
});
```

### Server-Side

Located in `src/env/env.server.ts`:

```typescript
export const env = createEnv({
  server: {
    SPOTIFY_CLIENT_ID: z.string().min(1),
    SPOTIFY_CLIENT_SECRET: z.string().min(1),
  },
  runtimeEnv: process.env,
});
```

## Scripts

```bash
# Development
pnpm dev              # Start dev server on port 3000

# Building
pnpm build            # Build for production
pnpm preview          # Preview production build

# Testing
pnpm test             # Run Vitest

# Code Quality
pnpm lint             # Run Biome linter
pnpm format           # Run Biome formatter
pnpm check            # Run Biome check (lint + format)
```

## Key Dependencies

### Core

- `@tanstack/react-start` - Meta-framework
- `@tanstack/react-router` - File-based routing
- `@tanstack/react-query` - Data fetching
- `react` / `react-dom` ^19.2.0

### UI

- `@base-ui/react` - Headless UI components
- `tailwindcss` ^4.1.18 - CSS framework (v4 syntax)
- `class-variance-authority` - Component variants
- `clsx` + `tailwind-merge` - Conditional classes
- `lucide-react` - Icons

### Auth & API

- `better-auth` - Authentication
- `ky` - HTTP client
- `zod` - Schema validation

### Dev Tools

- `@biomejs/biome` - Linting/formatting
- `vitest` - Testing
- `typescript` ^5.7.2

## Tailwind CSS v4 Configuration

Uses the new Tailwind v4 CSS-based configuration:

```css
/* src/styles.css */
@import "tailwindcss";
@plugin '@tailwindcss/typography';
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(0.9797 0.0026 286.3509);
  /* ... CSS variables for theming */
}

@theme inline {
  --font-sans: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --color-background: var(--background);
  /* ... theme mappings */
}
```

## Authentication Flow

1. **Setup**: Better Auth with Spotify OAuth provider
2. **Login**: `authClient.signIn.social({ provider: 'spotify' })`
3. **Session**: Retrieved via `getSession()` server function
4. **Protection**: Routes use `beforeLoad` to check session
5. **API**: `/api/auth/$` catch-all route handles auth requests

### Protected Routes

```typescript
export const Route = createFileRoute("/_protected")({
  beforeLoad: async ({ location }) => {
    const session = await getSession();
    if (!session) {
      throw redirect({ to: "/", search: { redirect: location.href } });
    }
    return { user: session.user };
  },
});
```

## Common Patterns

### Conditional Classes

```typescript
import { cn } from '#/lib/utils';

className={cn(
  "base-classes",
  variant === 'primary' && "primary-classes",
  isActive && "active-classes",
  className
)}
```

### Loading Data

```typescript
// Route with loader
export const Route = createFileRoute("/dashboard")({
  loader: async () => {
    const data = await fetchData();
    return data;
  },
  component: Dashboard,
});

// Access in component
const data = Route.useLoaderData();
```

### Server-Side Spotify API

```typescript
// Create authorized client
const client = await createSpotifyApiClient();
const tracks = await client.getUsersTopTracks({ limit: 10 });
```

## Testing

Uses Vitest with jsdom for unit testing:

```bash
pnpm test
```

Test files should be placed alongside components or in a `__tests__` directory.

## Important Files to Ignore

- `src/routeTree.gen.ts` - Auto-generated by TanStack Router
- `src/styles.css` - Contains generated Tailwind content (formatting skipped)
- `.tanstack/` - Build cache
- `.nitro/` - Nitro build output

## Development Tips

1. **Route changes**: The router auto-generates `routeTree.gen.ts` when routes change
2. **Server functions**: Must use `.server.ts` or be in server context
3. **Environment**: Always use T3 Env for type-safe env vars
4. **Components**: Use `cn()` for conditional class merging
5. **Icons**: Use Lucide React icons exclusively
6. **Styling**: Use Tailwind v4 CSS variable theming

## External Integrations

### Spotify Web API

- OAuth scopes: `user-read-email`, `user-top-read`, `user-follow-read`, `user-read-recently-played`, `playlist-read-private`, `user-read-currently-playing`
- Access tokens managed by Better Auth
- API client in `src/lib/spotify/spotify.server.ts`
