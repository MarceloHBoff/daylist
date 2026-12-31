# Daylist

Personal planner: tickets, goals, achievements, shopping and calendar events. Next.js 16, React 19, TypeScript, Tailwind 3, React Query, Supabase, NextAuth (Google).

## Git

- Always work and commit directly on `main`. Never create branches or pull requests.
- Commit and push only when the user asks. Use the `commit` skill.
- `.env` is tracked by git and holds real secrets. Never stage it, commit it or print its values.

## Commands

- `yarn dev`: dev server on port 3410
- `yarn lint`, `npx tsc --noEmit`, `yarn test`: run all three after changing code
- `npx prettier --write <files>`: format the files you changed
- `yarn build`: run it when routes are added or removed

If `tsc` reports missing routes inside `.next/`, those are stale generated types, not errors in `src/`.

## Structure

- `src/app/(pages)`: routes, which only render a screen from `src/screens`
- `src/components/<Name>/index.tsx`: one component per folder
- `src/hooks`: React Query hooks, and view preferences kept in localStorage
- `src/pages/api`: API routes; mutations go through `apiPost` in `src/lib/api.ts`
- `src/models`: shared types
- `src/utils/mcp.ts`: tools of the MCP server at `/api/mcp`
- `supabase/migrations`: SQL migrations

## Conventions

- Do not add comments to the code.
- UI text and commit messages are in English. Reply to the user in the language they write in.
- Every API route calls `auth(req, res)` and filters by `userId`; the Supabase secret key bypasses row level security.
- Dates use São Paulo time through `src/utils/timezone.ts`.
- Reuse the shared components (`ActionsMenu`, `AddButton`, `ModalContent`, `PageHeader`, `Form`) before creating new ones.
- The app is used on mobile too: opening the keyboard fires `resize` and `scroll`, so do not close inputs or popovers with a text field on those events.

## Colors

- Sky: app default
- Purple: goals
- Amber: achievements
- Violet: events
- Green: completed
- Red: destructive actions

## Domain

- A goal is done when it has tickets and all of them are done. This is computed, not stored.
- An achievement is a goal with `isAchievement = true`. The type is set on creation, by the tab it was created in.

## Database changes

- Create `supabase/migrations/<YYYYMMDDHHMMSS>_<name>.sql`. Never edit an existing migration.
- Migrations are run by hand in the Supabase SQL Editor. Do not run them yourself; tell the user which one to run, and to run it before deploying code that depends on it.
- Ask before writing a migration that deletes data.
