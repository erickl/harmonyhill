# harmonyhill

Public website for Harmony Hill (villas, activities, blog, booking), plus Firebase backend functions.
Turborepo monorepo using npm workspaces. Firebase project: `harmonyhill-1`.

## Layout
- `apps/web` — Next.js 16 / React 19 site (TypeScript, App Router, CSS Modules, MDX blog in `content/blog`). Deployed by Vercel on push to `main`. It does not depend on the shared `@harmonyhill/*` packages.
- `functions/` — Firebase Cloud Functions (plain JS, ES modules, Node 22).
- `packages/utils` (`@harmonyhill/utils`) and `packages/database` (`@harmonyhill/database`) — shared TS packages used by functions.
- `packages/eslint-config`, `packages/typescript-config` — shared tooling config.
- Bookings are handled by Sirvoy (embedded script, see `SirvoyBooking.tsx`). Use a plain `<a>` rather than Next `<Link>` to reach the booking page, otherwise the Sirvoy script won't load.

## Commands (run from repo root)
- `npm run dev` — all apps via turbo (`turbo dev --filter=web` for just the site)
- `npm run emulators` — Firebase emulators with `./emulator-data`
- `npm run build`, `npm run lint`, `npm run check-types`, `npm run format`
- `npm run deploy:functions` — builds and packs shared packages, then deploys functions

## Branches
- `main` is the live public website: a push to `main` deploys it via Vercel. Never commit to or merge into `main` unless explicitly asked.
- Do all work on `dev`.

## Notes
- Functions consume shared packages as packed tarballs (`harmonyhill-utils.tgz`, `harmonyhill-database.tgz`), so rebuild and repack after changing `packages/*`.
- Secrets live in Google Secret Manager (project `harmonyhill-1`). Never commit secrets or `env.local` values.
- Ask before deploying anything (Firebase functions, or anything that would reach `main`/Vercel).
