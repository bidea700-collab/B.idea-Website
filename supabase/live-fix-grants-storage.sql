-- B.Idea live Supabase fix.
-- Run this once if REST checks show "permission denied for table ..."
-- or storage checks show "Bucket not found".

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

insert into storage.buckets (id, name, public)
values
  ('portfolio-media', 'portfolio-media', true),
  ('blog-images', 'blog-images', true),
  ('testimonial-images', 'testimonial-images', true),
  ('site-assets', 'site-assets', true),
  ('career-resumes', 'career-resumes', false),
  ('inquiry-references', 'inquiry-references', false)
on conflict (id) do update
set public = excluded.public;

drop policy if exists "Public can upload inquiry references" on storage.objects;
drop policy if exists "Public can upload career resumes" on storage.objects;
drop policy if exists "Public can read public site media" on storage.objects;
drop policy if exists "Admins can manage all storage objects" on storage.objects;

do $$
begin
  create policy "Public can upload inquiry references"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'inquiry-references');
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  create policy "Public can upload career resumes"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'career-resumes');
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  create policy "Public can read public site media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('portfolio-media', 'blog-images', 'testimonial-images', 'site-assets'));
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  create policy "Admins can manage all storage objects"
  on storage.objects for all
  to authenticated
  using (public.is_admin_or_editor())
  with check (public.is_admin_or_editor());
exception
  when duplicate_object then null;
end;
$$;
