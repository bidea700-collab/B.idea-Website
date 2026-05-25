-- B.Idea Supabase schema draft.
-- Review in Supabase SQL Editor before running on a live project.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null default 'editor' check (role in ('admin', 'editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  whatsapp_number text,
  email text,
  company_name text,
  service_required text not null,
  project_location text,
  approximate_size text,
  budget_range text,
  message text not null,
  reference_file_path text,
  lead_status text not null default 'new' check (
    lead_status in ('new', 'contacted', 'quoted', 'converted', 'lost', 'follow-up required')
  ),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  service_required text not null,
  preferred_date date not null,
  preferred_time time not null,
  location text not null,
  message text,
  booking_status text not null default 'pending' check (
    booking_status in ('pending', 'confirmed', 'cancelled', 'completed')
  ),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text not null,
  full_description text not null,
  category text,
  featured_image text,
  faqs jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null,
  client_name text,
  location text,
  short_description text,
  full_description text,
  materials_used text,
  service_type text,
  cover_image text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  completion_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.portfolio_projects(id) on delete cascade,
  media_type text not null check (media_type in ('image', 'video')),
  media_url text not null,
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_business text,
  project_type text,
  rating integer check (rating between 1 and 5),
  testimonial_text text not null,
  image text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  cover_image text,
  author text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  seo_title text,
  seo_description text,
  keywords text[],
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  department text,
  location text,
  job_type text,
  experience_required text,
  salary_range text,
  job_description text not null,
  requirements text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.career_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.careers(id) on delete set null,
  job_title text not null,
  job_slug text not null,
  full_name text not null,
  phone text not null,
  email text not null,
  experience text not null,
  resume_path text,
  portfolio_link text,
  message text,
  application_status text not null default 'new' check (
    application_status in ('new', 'shortlisted', 'interview scheduled', 'rejected', 'hired')
  ),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  business_name text not null default 'B.Idea',
  logo text,
  phone text,
  whatsapp_number text,
  email text,
  address text,
  google_map_link text,
  facebook_link text,
  instagram_link text,
  linkedin_link text,
  youtube_link text,
  footer_text text,
  business_hours text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin_or_editor()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
      and role in ('admin', 'editor')
  );
$$;

alter table public.profiles enable row level security;
alter table public.inquiries enable row level security;
alter table public.bookings enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_media enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.careers enable row level security;
alter table public.career_applications enable row level security;
alter table public.site_settings enable row level security;

grant usage on schema public to anon, authenticated;

grant select on public.services to anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;
grant select on public.portfolio_media to anon, authenticated;
grant select on public.testimonials to anon, authenticated;
grant select on public.blog_posts to anon, authenticated;
grant select on public.careers to anon, authenticated;
grant select on public.site_settings to anon, authenticated;

grant insert on public.inquiries to anon;
grant insert on public.bookings to anon;
grant insert on public.career_applications to anon;

grant all on public.profiles to authenticated;
grant all on public.inquiries to authenticated;
grant all on public.bookings to authenticated;
grant all on public.services to authenticated;
grant all on public.portfolio_projects to authenticated;
grant all on public.portfolio_media to authenticated;
grant all on public.testimonials to authenticated;
grant all on public.blog_posts to authenticated;
grant all on public.careers to authenticated;
grant all on public.career_applications to authenticated;
grant all on public.site_settings to authenticated;

drop policy if exists "Admins can manage profiles" on public.profiles;
drop policy if exists "Public can submit inquiries" on public.inquiries;
drop policy if exists "Admins can manage inquiries" on public.inquiries;
drop policy if exists "Public can submit bookings" on public.bookings;
drop policy if exists "Admins can manage bookings" on public.bookings;
drop policy if exists "Public can read active services" on public.services;
drop policy if exists "Admins can manage services" on public.services;
drop policy if exists "Public can read published portfolio" on public.portfolio_projects;
drop policy if exists "Admins can manage portfolio" on public.portfolio_projects;
drop policy if exists "Public can read published portfolio media" on public.portfolio_media;
drop policy if exists "Admins can manage portfolio media" on public.portfolio_media;
drop policy if exists "Public can read published testimonials" on public.testimonials;
drop policy if exists "Admins can manage testimonials" on public.testimonials;
drop policy if exists "Public can read published blog posts" on public.blog_posts;
drop policy if exists "Admins can manage blog posts" on public.blog_posts;
drop policy if exists "Public can read active careers" on public.careers;
drop policy if exists "Admins can manage careers" on public.careers;
drop policy if exists "Public can submit career applications" on public.career_applications;
drop policy if exists "Admins can manage career applications" on public.career_applications;
drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Admins can manage site settings" on public.site_settings;

create policy "Admins can manage profiles"
on public.profiles for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can submit inquiries"
on public.inquiries for insert
to anon
with check (true);

create policy "Admins can manage inquiries"
on public.inquiries for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can submit bookings"
on public.bookings for insert
to anon
with check (true);

create policy "Admins can manage bookings"
on public.bookings for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can read active services"
on public.services for select
to anon, authenticated
using (is_active = true);

create policy "Admins can manage services"
on public.services for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can read published portfolio"
on public.portfolio_projects for select
to anon, authenticated
using (is_published = true);

create policy "Admins can manage portfolio"
on public.portfolio_projects for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can read published portfolio media"
on public.portfolio_media for select
to anon, authenticated
using (
  exists (
    select 1 from public.portfolio_projects
    where portfolio_projects.id = portfolio_media.project_id
      and portfolio_projects.is_published = true
  )
);

create policy "Admins can manage portfolio media"
on public.portfolio_media for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can read published testimonials"
on public.testimonials for select
to anon, authenticated
using (is_published = true);

create policy "Admins can manage testimonials"
on public.testimonials for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can read published blog posts"
on public.blog_posts for select
to anon, authenticated
using (status = 'published');

create policy "Admins can manage blog posts"
on public.blog_posts for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can read active careers"
on public.careers for select
to anon, authenticated
using (is_active = true);

create policy "Admins can manage careers"
on public.careers for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can submit career applications"
on public.career_applications for insert
to anon
with check (true);

create policy "Admins can manage career applications"
on public.career_applications for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

create policy "Public can read site settings"
on public.site_settings for select
to anon, authenticated
using (true);

create policy "Admins can manage site settings"
on public.site_settings for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());

drop trigger if exists set_profiles_updated_at on public.profiles;
drop trigger if exists set_inquiries_updated_at on public.inquiries;
drop trigger if exists set_bookings_updated_at on public.bookings;
drop trigger if exists set_services_updated_at on public.services;
drop trigger if exists set_portfolio_projects_updated_at on public.portfolio_projects;
drop trigger if exists set_testimonials_updated_at on public.testimonials;
drop trigger if exists set_blog_posts_updated_at on public.blog_posts;
drop trigger if exists set_careers_updated_at on public.careers;
drop trigger if exists set_career_applications_updated_at on public.career_applications;
drop trigger if exists set_site_settings_updated_at on public.site_settings;

create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger set_inquiries_updated_at
before update on public.inquiries
for each row execute function public.set_updated_at();

create trigger set_bookings_updated_at
before update on public.bookings
for each row execute function public.set_updated_at();

create trigger set_services_updated_at
before update on public.services
for each row execute function public.set_updated_at();

create trigger set_portfolio_projects_updated_at
before update on public.portfolio_projects
for each row execute function public.set_updated_at();

create trigger set_testimonials_updated_at
before update on public.testimonials
for each row execute function public.set_updated_at();

create trigger set_blog_posts_updated_at
before update on public.blog_posts
for each row execute function public.set_updated_at();

create trigger set_careers_updated_at
before update on public.careers
for each row execute function public.set_updated_at();

create trigger set_career_applications_updated_at
before update on public.career_applications
for each row execute function public.set_updated_at();

create trigger set_site_settings_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

insert into storage.buckets (id, name, public)
values
  ('portfolio-media', 'portfolio-media', true),
  ('blog-images', 'blog-images', true),
  ('testimonial-images', 'testimonial-images', true),
  ('site-assets', 'site-assets', true),
  ('career-resumes', 'career-resumes', false),
  ('inquiry-references', 'inquiry-references', false)
on conflict (id) do nothing;

drop policy if exists "Public can upload inquiry references" on storage.objects;
drop policy if exists "Public can upload career resumes" on storage.objects;
drop policy if exists "Public can read public site media" on storage.objects;
drop policy if exists "Admins can manage all storage objects" on storage.objects;

create policy "Public can upload inquiry references"
on storage.objects for insert
to anon
with check (bucket_id = 'inquiry-references');

create policy "Public can upload career resumes"
on storage.objects for insert
to anon
with check (bucket_id = 'career-resumes');

create policy "Public can read public site media"
on storage.objects for select
to anon, authenticated
using (bucket_id in ('portfolio-media', 'blog-images', 'testimonial-images', 'site-assets'));

create policy "Admins can manage all storage objects"
on storage.objects for all
to authenticated
using (public.is_admin_or_editor())
with check (public.is_admin_or_editor());
