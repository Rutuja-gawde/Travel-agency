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
