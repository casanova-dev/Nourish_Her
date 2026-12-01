# Nourish Her

Nourish Her is a frontend-first women's health and wellness companion for guided onboarding, cycle insights, nutrition planning, and supportive care journeys.

## Local development

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm --filter @workspace/nourish-her dev
```

The web app defaults to `http://localhost:3000`. To run the API locally, provision PostgreSQL and set `DATABASE_URL`:

```bash
DATABASE_URL=postgres://... pnpm --filter @workspace/api-server dev
```

The API listens on `PORT` (default `5000`) and exposes its health check at `/api/healthz`.

## Verification and production build

```bash
pnpm run typecheck
pnpm --filter @workspace/nourish-her build
```

The production frontend is emitted to `artifacts/nourish-her/dist/public` and is configured for Vercel in `vercel.json`. Vercel only needs the repository; it will use the frozen lockfile and build the `@workspace/nourish-her` package.

### Environment variables

- `DATABASE_URL` — required only by the API/database runtime.
- `PORT` — optional API or Vite port; defaults to `5000` for the API and `3000` for Vite.
- `BASE_PATH` — optional Vite base path; defaults to `/`.
- `CORS_ORIGIN` — optional comma-separated list of allowed API origins. Omit for permissive development behavior; set this in production.
