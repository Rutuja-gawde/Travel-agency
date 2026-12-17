-- Run AFTER schema.sql. Replace owner@example.com with the owner's real email first.

create table admins (email text primary key);
alter table admins enable row level security;   -- no policies = nobody can read it directly

insert into admins (email) values ('owner@example.com');

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public as $$
  select exists (select 1 from admins where email = auth.jwt() ->> 'email');
$$;

-- Admins can do everything with packages and see/update bookings
create policy "admins manage packages" on packages for all using (public.is_admin()) with check (public.is_admin());
create policy "admins read bookings"   on bookings for select using (public.is_admin());
create policy "admins update bookings" on bookings for update using (public.is_admin()) with check (public.is_admin());

-- Photo storage for packages
insert into storage.buckets (id, name, public) values ('package-images', 'package-images', true) on conflict do nothing;
create policy "anyone views package images"  on storage.objects for select using (bucket_id = 'package-images');
create policy "admins upload package images" on storage.objects for insert with check (bucket_id = 'package-images' and public.is_admin());
create policy "admins change package images" on storage.objects for update using (bucket_id = 'package-images' and public.is_admin());
create policy "admins delete package images" on storage.objects for delete using (bucket_id = 'package-images' and public.is_admin());
