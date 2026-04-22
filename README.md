# Directus Webapp

Monorepo (Turborepo + pnpm) with a React frontend and a Directus + PostgreSQL backend. Enrollments go through a custom endpoint; everything else uses the default Items API.

## How to run

```bash
pnpm install
docker-compose up -d
```

Build the enrollments extension:

```bash
pnpm --filter enrollments build
```

Start Directus (the extension is mounted automatically via the volume in `docker-compose.yml`):

```bash
docker compose up -d
```

Apply the schema and seed demo data:

```bash
docker compose exec directus npx directus schema apply --yes /directus/snapshots/schema.yaml

pnpm --filter enrollments seed
```

The seed script prints the course ID at the end. Add it to `apps/web/.env.local`:

```env
VITE_DIRECTUS_URL=http://localhost:8055
VITE_DEFAULT_COURSE_ID=<course-id>
```

Then:

```bash
pnpm dev
```

## Other commands

```bash
pnpm build
pnpm lint
pnpm test
pnpm test:e2e
```

## What I would improve

The main thing missing is user authentication. Course data is fetched anonymously and the custom `/enrollments` endpoint requires a Directus user session, so enrollment is not wired to the UI by design. I would add a proper auth flow (login page, `useAuth` hook, token stored in memory), then surface the enroll action in the UI backed by `POST /enrollments` and `GET /enrollments/mine`. On the backend side I would add a unique constraint on `(user_id, course_id)` at the DB level rather than relying only on the application-level check, and add unit tests for the endpoint logic directly.
