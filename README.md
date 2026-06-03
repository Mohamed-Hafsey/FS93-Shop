# FS93 Shop

Premium full-stack website for FS93, a local iPhone shop selling brand-new iPhones, checked second-hand iPhones, accessories, and iPhone repairs.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Secure custom admin authentication with hashed passwords
- Zod and React Hook Form
- Lucide React icons

## Database Setup

This project uses Prisma with PostgreSQL. It does not use SQLite or local database files.

The Prisma datasource is:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

For local development, choose one option:

1. Use a real cloud PostgreSQL URL from Supabase, Neon, Prisma Postgres, Vercel Postgres, or another Vercel-compatible provider.
2. Run PostgreSQL locally with Docker or a local PostgreSQL install.

The public website has fallback data, so it can still load if the database is unavailable. Admin pages show a friendly database unavailable message instead of crashing. To save products, settings, repair requests, or inquiries, you still need a working PostgreSQL database.

## Environment Variables

Copy `.env.example` to `.env` and update values:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
ADMIN_SESSION_SECRET="replace-with-secure-random-secret"
```

`ADMIN_SESSION_SECRET` should be a long random value. Do not commit `.env`.

## Local Docker PostgreSQL

A simple Docker setup is included.

```bash
docker compose up -d
```

Then use this local `.env`:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fs93_shop?schema=public"
ADMIN_SESSION_SECRET="fs93-local-development-secret"
```

Create the database tables and seed sample data:

```bash
npm run prisma:migrate -- --name init
npm run prisma:seed
```

## Run Locally

```bash
npm install
npx prisma generate
npm run dev
```

Open `http://localhost:3000`. If port 3000 is busy, Next.js will choose the next available port.

If PostgreSQL is not running, the public pages still render fallback content. Start Docker PostgreSQL or set a real cloud `DATABASE_URL` when you want live database data.

## Vercel Deployment

1. Push the project to GitHub, GitLab, or Bitbucket.
2. Create a Vercel project and import the repository.
3. Add these environment variables in Vercel Project Settings:
   - `DATABASE_URL`
   - `ADMIN_SESSION_SECRET`
4. Use a PostgreSQL connection string from Neon, Supabase, Prisma Postgres, Vercel Postgres, or another Vercel-compatible PostgreSQL provider.
5. Run production migrations:

```bash
npx prisma migrate deploy
```

Vercel will run `npm install`, which triggers `postinstall` and generates the Prisma client.

## Admin Login

Route: `/admin/login`

After seeding:

- Email: `admin@fs93.local`
- Password: `FS93admin123!`

## Main Pages

- `/`
- `/products`
- `/products/[id]`
- `/second-hand`
- `/repairs`
- `/about`
- `/contact`
- `/faq`

## Admin Pages

- `/admin`
- `/admin/products`
- `/admin/second-hand`
- `/admin/repairs`
- `/admin/inquiries`
- `/admin/settings`

## Useful Commands

```bash
npm run dev
npm run start
npm run lint
npm run build
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run db:studio
```

## Notes

Product images currently use editable URL fields. Replace the sample image URLs and placeholder contact/location data from the admin settings page before production use.
