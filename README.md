# FS93 Shop

Premium full-stack website for FS93, a local iPhone shop selling brand-new iPhones, checked second-hand iPhones, accessories, and iPhone repairs.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite
- Secure custom admin authentication with hashed passwords
- Zod and React Hook Form
- Lucide React icons

## Setup

```bash
npm install
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env` and update values as needed.

```bash
DATABASE_URL="file:./dev.db"
ADMIN_SESSION_SECRET="replace-with-a-long-random-secret"
```

## Admin Login

Route: `/admin/login`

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
npm run lint
npm run build
npm run prisma:migrate -- --name init
npm run prisma:seed
```

## Notes

Product images currently use editable URL fields. Replace the sample image URLs and placeholder contact/location data from the admin settings page before production use.
