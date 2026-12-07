# Kandetham — Official Landing Website

Standalone Next.js marketing website for Kandetham, an AI-assisted community Lost & Found platform focused on Kerala.

## Run & Operate

- `pnpm --filter @workspace/kandetham run dev` — Next.js website; managed workflow supplies the port
- `pnpm --filter @workspace/kandetham run build` — production website build
- `pnpm --filter @workspace/kandetham run lint` / `run test` / `run typecheck` — website checks
- Website setup, file tree, Resend, APK and Vercel instructions: `artifacts/kandetham/README.md`
- The marketing website needs no database; existing shared API/database/canvas scaffolds are unrelated.

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

- The user explicitly required Next.js App Router; the website artifact uses Next rather than its initial Vite scaffold.
- This is only the marketing website, not a rebuild of the mobile app or its backend.
- Do not claim email delivery or APK downloads work until the configured service/actual file is verified.
- The Next service explicitly owns `/api/contact` so the shared `/api` service does not intercept it.

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
