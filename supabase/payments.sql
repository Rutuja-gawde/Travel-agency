-- Run once in Supabase SQL Editor (adds the advance amount to bookings)
alter table bookings add column if not exists advance_amount integer;
