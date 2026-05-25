# Supabase Setup

This folder contains the local draft for the B.Idea Supabase backend.

## Files

- `schema.sql`: table structure, RLS policies, storage buckets, and storage policies.
- `seed.sql`: starter services, portfolio projects, blog post, career, and site settings.
- `admin-profile-template.sql`: profile row template for granting `/b-admin` access to a Supabase Auth user.
- `live-fix-grants-storage.sql`: targeted fix for missing REST table grants or storage buckets on a live Supabase project.

## Local Env

Add the real values in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The public forms already use these values and submit to:

- `inquiries`
- `bookings`
- `career_applications`

File uploads target:

- `inquiry-references`
- `career-resumes`

## Before Running SQL

Review `schema.sql` inside the Supabase SQL Editor before executing it. The file is additive and avoids drops, but policies and triggers should still be checked against the actual Supabase project state.

## After Running SQL

1. Run `schema.sql`.
2. Confirm tables are visible in Supabase Table Editor.
3. Run `seed.sql` for starter content.
4. Create an Auth user in Supabase Authentication.
5. Copy that Auth user ID into `admin-profile-template.sql`, set the email, then run it.

## Verification

After `.env.local` has the project URL and anon key, run:

```bash
npm run verify:supabase
```

The script checks table visibility, public read policies, storage buckets, URL format, and anon key project alignment without printing the anon key.

If it reports `permission denied for table ...` or `Bucket not found`, run `live-fix-grants-storage.sql` in the Supabase SQL Editor, then run the verification command again.
