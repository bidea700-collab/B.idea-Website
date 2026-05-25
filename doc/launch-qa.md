# B.Idea Launch QA Checklist

Use this checklist before production launch and after every major content or Supabase change.

## Environment

- [ ] `.env.local` has the correct Supabase URL and anon key.
- [ ] `NEXT_PUBLIC_SITE_URL` is set to the final production domain in hosting.
- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER` is set without spaces or special characters.
- [ ] Optional analytics IDs are set only when GA4 or Meta Pixel are ready.

## Supabase

- [ ] Run `supabase/schema.sql` on a fresh project, or run `supabase/live-fix-grants-storage.sql` if grants/buckets are missing.
- [ ] Run `supabase/seed.sql` for starter content.
- [ ] Create a Supabase Auth user.
- [ ] Run `supabase/admin-profile-template.sql` with that Auth user ID.
- [ ] Run `npm run verify:supabase` and confirm public reads and buckets pass.

## Public Website

- [ ] Home page loads and primary CTA links work.
- [ ] About, Services, Portfolio, Pricing, Blog, Careers, and Contact pages load.
- [ ] Each service detail page loads and has an inquiry CTA.
- [ ] Each portfolio detail page loads and gallery media renders if media exists.
- [ ] Blog detail pages load with metadata, content, related services, and CTA.
- [ ] Career detail pages load with application form.
- [ ] Header, mobile menu, footer, and WhatsApp floating button work on mobile.

## Forms

- [ ] Inquiry form validates required fields.
- [ ] Inquiry form inserts into `inquiries`.
- [ ] Inquiry reference file uploads to `inquiry-references`.
- [ ] Booking form inserts into `bookings`.
- [ ] Career application form inserts into `career_applications`.
- [ ] Career resume uploads to `career-resumes`.
- [ ] Success and error messages are readable on mobile.

## Admin

- [ ] `/b-admin/login` authenticates with Supabase Auth.
- [ ] Non-admin users are blocked by profile role checks.
- [ ] Dashboard counts and recent lists load.
- [ ] Inquiries, bookings, and applications can update status and notes.
- [ ] Private inquiry references and resumes open through signed URLs.
- [ ] Services, portfolio, portfolio media, blogs, testimonials, jobs, and settings can be created and edited.
- [ ] Publishing/active flags affect the public website.

## SEO And Analytics

- [ ] `/sitemap.xml` loads.
- [ ] `/robots.txt` loads.
- [ ] Main pages have unique titles and descriptions.
- [ ] LocalBusiness and WebSite JSON-LD are present.
- [ ] GA4/Meta scripts load only when IDs are configured.
- [ ] CTA, form submission, contact link, service view, blog view, and portfolio view events fire.

## Netlify Deployment

- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] Repository is imported into Netlify.
- [ ] Build command is `npm run build`.
- [ ] Publish directory is `.next`.
- [ ] Netlify environment variables match `.env.example`.
- [ ] `NETLIFY_NEXT_SKEW_PROTECTION=true` is set.
- [ ] Production domain loads over HTTPS.
- [ ] Custom domain redirects are correct.
- [ ] Google Search Console is connected and sitemap submitted.
