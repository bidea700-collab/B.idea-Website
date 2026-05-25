# B.Idea Website

Next.js App Router website and lightweight CMS for B.Idea signage, branding, LED screens, portfolio, blogs, careers, inquiries, bookings, and admin management.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

`npm run dev` clears an existing Next dev server for this workspace on port `3000` before starting, which prevents stale local server lock errors.

Useful checks:

```bash
npm run lint
npm run build
npm run verify:supabase
```

## Environment Variables

Create `.env.local` from `.env.example`.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_META_PIXEL_ID=
```

Do not commit `.env.local`; it is ignored by Git.

## Supabase Setup

Run the files in this order from the Supabase SQL Editor:

1. `supabase/schema.sql`
2. `supabase/seed.sql`
3. Create an Auth user in Supabase Authentication.
4. Copy that user ID into `supabase/admin-profile-template.sql`, update the email/name, then run it.

Storage buckets and RLS policies are included in `schema.sql`.

## Admin

Admin login is available at:

```text
/b-admin/login
```

The signed-in user must have a matching active row in `profiles` with role `admin` or `editor`.

## Deployment

Recommended target: Vercel.

1. Set the same environment variables in the hosting dashboard.
2. Set `NEXT_PUBLIC_SITE_URL` to the production domain, for example `https://example.com`.
3. Run `npm run build` locally before deploying.
4. After deploy, verify `/`, `/contact`, `/portfolio`, `/b-admin/login`, `/sitemap.xml`, and `/robots.txt`.

`vercel.json` includes baseline security headers and long-lived caching for static icon/image assets.

## Progress Tracker

Implementation status is tracked in `doc/progress.md`.

Launch verification is tracked in `doc/launch-qa.md`.
