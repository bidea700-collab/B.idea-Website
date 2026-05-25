-- Create the matching admin/editor profile after creating a Supabase Auth user.
-- Replace the placeholders before running.

insert into public.profiles (
  id,
  full_name,
  email,
  role,
  is_active
)
values (
  'd530d681-1e9a-40df-b9de-2944b4ffa3e3',
  'B.Idea Admin',
  'admin@example.com',
  'admin',
  true
)
on conflict (id) do update set
  full_name = excluded.full_name,
  email = excluded.email,
  role = excluded.role,
  is_active = excluded.is_active,
  updated_at = now();
