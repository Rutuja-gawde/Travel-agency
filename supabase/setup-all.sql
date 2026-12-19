-- ============================================================
-- VAIDAHI - ONE-TIME DATABASE SETUP (run once, in one go)
-- Supabase > SQL Editor > New query > paste ALL of this > Run
--
-- BEFORE YOU RUN: search this file for  owner@example.com
-- and replace it with the owner's real email (the same email
-- you create under Authentication > Users). Only that one place.
-- ============================================================


-- ------------------------------------------------------------
-- 1) Tables, packages and bookings  (from schema.sql)
-- ------------------------------------------------------------
-- Run this once in Supabase: SQL Editor > New query > paste > Run

create table packages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  emoji text default '🚐',
  image_url text,
  duration text,
  description text,
  price_note text,          -- optional text like "Price on request" (only real prices)
  active boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  status text not null default 'pending',   -- pending > confirmed > advance_paid > completed / cancelled
  customer_name text not null,
  phone text not null,
  email text,
  package_title text,
  pickup text,
  travel_date date,
  travellers int,
  notes text
);

alter table packages enable row level security;
alter table bookings enable row level security;

-- Visitors can read active packages and send booking requests. Nothing else.
create policy "public reads active packages" on packages for select using (active);
create policy "public sends booking requests" on bookings for insert with check (status = 'pending');
-- Bookings are private: the owner views them in the Supabase Table Editor until the admin panel is built.

-- ------------------------------------------------------------
-- 2) Admin login and package photos  (from admin.sql)
-- ------------------------------------------------------------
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

-- ------------------------------------------------------------
-- 3) Advance payments  (from payments.sql)
-- ------------------------------------------------------------
-- Run once in Supabase SQL Editor (adds the advance amount to bookings)
alter table bookings add column if not exists advance_amount integer;

-- ------------------------------------------------------------
-- 4) Customer reviews  (from reviews.sql)
-- ------------------------------------------------------------
-- Run in Supabase SQL Editor AFTER schema.sql, admin.sql and payments.sql. Safe to run again.

alter table bookings add column if not exists review_token uuid unique;

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  booking_id uuid unique references bookings(id) on delete set null,
  customer_name text not null,
  trip text,
  rating int not null check (rating between 1 and 5),
  comment text not null,
  approved boolean not null default false
);
alter table reviews add column if not exists photos text[] not null default '{}';
alter table reviews enable row level security;

drop policy if exists "public reads approved reviews" on reviews;
drop policy if exists "admins manage reviews" on reviews;
create policy "public reads approved reviews" on reviews for select using (approved);
create policy "admins manage reviews" on reviews for all using (public.is_admin()) with check (public.is_admin());

create or replace function public.review_info(t uuid)
returns table(customer_name text, package_title text, already boolean)
language sql security definer set search_path = public as $$
  select b.customer_name, b.package_title, exists (select 1 from reviews r where r.booking_id = b.id)
  from bookings b where b.review_token = t and b.status = 'completed';
$$;

drop function if exists public.submit_review(uuid, int, text);
create or replace function public.submit_review(t uuid, stars int, txt text, pics text[] default '{}')
returns boolean language plpgsql security definer set search_path = public as $$
declare b bookings%rowtype;
begin
  select * into b from bookings where review_token = t and status = 'completed';
  if not found then return false; end if;
  if stars < 1 or stars > 5 or length(trim(txt)) < 5 or length(txt) > 800 then return false; end if;
  pics := coalesce(pics, '{}');
  if array_length(pics, 1) > 3 then return false; end if;
  if exists (select 1 from unnest(pics) p where p not like t::text || '/%') then return false; end if;
  insert into reviews (booking_id, customer_name, trip, rating, comment, photos)
  values (b.id,
    split_part(trim(b.customer_name), ' ', 1) || coalesce(' ' || left(nullif(split_part(trim(b.customer_name), ' ', 2), ''), 1) || '.', ''),
    b.package_title, stars, trim(txt), pics)
  on conflict (booking_id) do nothing;
  return true;
end; $$;

grant execute on function public.review_info(uuid) to anon, authenticated;
grant execute on function public.submit_review(uuid, int, text, text[]) to anon, authenticated;

-- Photo storage: only holders of a valid, unused review link can upload (max 3 MB, images only)
create or replace function public.valid_review_token(t text) returns boolean
language sql security definer set search_path = public as $$
  select exists (select 1 from bookings b where b.review_token::text = t and b.status = 'completed'
                 and not exists (select 1 from reviews r where r.booking_id = b.id));
$$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('review-photos', 'review-photos', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set file_size_limit = 3145728, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "anyone views review photos" on storage.objects;
drop policy if exists "valid review links upload photos" on storage.objects;
drop policy if exists "admins delete review photos" on storage.objects;
create policy "anyone views review photos" on storage.objects for select using (bucket_id = 'review-photos');
create policy "valid review links upload photos" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'review-photos' and public.valid_review_token((storage.foldername(name))[1]));
create policy "admins delete review photos" on storage.objects for delete using (bucket_id = 'review-photos' and public.is_admin());

-- ------------------------------------------------------------
-- 5) Permissions  (from fix-permissions.sql)
-- ------------------------------------------------------------
grant usage on schema public to anon, authenticated;

-- packages: everyone can read (RLS shows only active ones); admin edits
grant select on public.packages to anon, authenticated;
grant insert, update, delete on public.packages to authenticated;

-- bookings: visitors may only INSERT a pending request; admin reads/updates
grant insert on public.bookings to anon, authenticated;
grant select, update on public.bookings to authenticated;

-- reviews: everyone reads approved ones (RLS); admin manages
grant select on public.reviews to anon, authenticated;
grant insert, update, delete on public.reviews to authenticated;

-- helper functions used by the policies and the review page
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.valid_review_token(text) to anon, authenticated;
grant execute on function public.review_info(uuid) to anon, authenticated;
grant execute on function public.submit_review(uuid, int, text, text[]) to anon, authenticated;
