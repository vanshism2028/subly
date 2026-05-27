# Subly

A web app for finding and posting short-term apartment subleases — built for the summer housing crunch when people need specific locations, budgets, and roommate setups.

## What it does

- **Browse subleases** at established apartment complexes
- **Filter** by city, max rent, roommate count, availability dates, furnished, private room, and distance from an internship
- **Post a sublease** with apartment name, lease terms, amenities, cover image, and contact info
- **Bookmark listings** and view them on the Saved page
- **Optional accounts** — browse and post without signing in; log in to save your session

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [Prisma](https://www.prisma.io/) + SQLite
- Email/password auth with session cookies

## Getting started

```bash
cp .env.example .env
npm install
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Useful commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run db:setup` | Run migrations and seed sample listings |
| `npm run db:deploy` | Apply migrations in production |
| `npm run db:seed` | Re-seed sample data |
| `npm run build` | Production build |
| `npm run start` | Run production server |

## Environment variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | SQLite connection string, e.g. `file:./dev.db` |
| `AUTH_SECRET` | Random secret for signing session cookies |

Generate a secret:

```bash
openssl rand -base64 32
```

## Deploying

This app uses **SQLite**, which stores data in a file. That works well on a **single server with persistent disk**. It does **not** work well on pure serverless platforms (like default Vercel) because the filesystem is ephemeral.

### Recommended: Railway or Render

These are the simplest options for this stack.

**Railway**

1. Push this repo to GitHub.
2. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo**.
3. Add environment variables:
   - `DATABASE_URL` = `file:/data/dev.db` (or similar path on a mounted volume)
   - `AUTH_SECRET` = output of `openssl rand -base64 32`
4. Add a **volume** mounted at `/data` so the database persists across deploys.
5. Set the **Start Command** (or deploy hook) to:

```bash
npm run db:deploy && npm run db:seed && npm run start
```

Skip `db:seed` after the first deploy if you don't want sample data reset.

**Render**

1. Create a **Web Service** connected to your GitHub repo.
2. Build command: `npm install && npm run build`
3. Start command: `npm run db:deploy && npm run start`
4. Add a **persistent disk** and point `DATABASE_URL` to a path on that disk.
5. Set `AUTH_SECRET` in Render's environment settings.

### Alternative: Fly.io

Fly.io supports persistent volumes, which works with SQLite:

```bash
fly launch
fly volumes create subly_data --size 1
```

Mount the volume and set `DATABASE_URL=file:/data/dev.db`, then deploy.

### If you want Vercel

Vercel is great for Next.js, but you'll need to **switch from SQLite to Postgres** (e.g. [Neon](https://neon.tech) or [Supabase](https://supabase.com)) because serverless functions don't keep a local database file.

High-level steps:

1. Change `provider` in `prisma/schema.prisma` to `postgresql`.
2. Update `DATABASE_URL` to your Postgres connection string.
3. Swap `@prisma/adapter-better-sqlite3` for `@prisma/adapter-pg` in `src/lib/db.ts`.
4. Run `npx prisma migrate dev` against the new database.
5. Deploy to Vercel and add `DATABASE_URL` + `AUTH_SECRET` as env vars.

### Production checklist

- [ ] Set a strong `AUTH_SECRET` (never use the dev default)
- [ ] Run `npm run db:deploy` on each deploy
- [ ] Use persistent storage for SQLite, or migrate to Postgres
- [ ] Only run `db:seed` on first deploy (optional sample data)

## Brand

Subly uses a calm slate-blue palette — **#B4C8E0** and **#527899**.
