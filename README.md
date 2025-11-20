# AI Agency Landing

Next.js 16 + App Router project with a Better Auth + Drizzle/SQLite backend used for the AI Agency dashboard and marketing site.

## Prerequisites

- Node.js 20+ and npm 10+
- SQLite (handled locally via `better-sqlite3`, no separate service required)

## Installation

```bash
git clone <repo-url>
cd ai-agency-landing
npm install
```

## Environment variables

Create `.env.local` in the project root (Next.js loads it automatically) and provide the following values:

| Variable | Required | Description | Default |
| --- | --- | --- | --- |
| `BETTER_AUTH_URL` | No | Public URL Better Auth uses for callbacks | `http://localhost:3000` |
| `NEXT_PUBLIC_SITE_URL` | No | Public origin used by the frontend when `BETTER_AUTH_URL` is absent | `http://localhost:3000` |
| `BETTER_AUTH_SECRET` | **Yes in production** | Secret used to sign sessions/tokens | `dev-secret-placeholder` (unsafe for prod) |
| `SIGNUP_ENABLED` | No | Set to `true` to allow self-serve signups in auth UI | `false` |

> **Note:** always set a strong `BETTER_AUTH_SECRET` before deploying.

## Database & migrations

The project stores data in `db/sqlite.db` using Drizzle ORM.

- Generate SQL migrations after editing `db/schema.ts`:

  ```bash
  npm run db:generate
  ```

- Apply migrations (creates the SQLite file if it does not exist):

  ```bash
  npm run db:migrate
  ```

## Running locally

```bash
npm run dev
# visit http://localhost:3000
```

## Production build & quality checks

```bash
npm run lint   # ESLint (Next.js config)
npm run build  # Next.js production build
npm run start  # serve .next output
```
