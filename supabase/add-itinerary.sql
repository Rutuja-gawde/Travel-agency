-- VAIDAHI - adds Itinerary and Price fields to packages. Run ONCE in Supabase > SQL Editor.
-- (Safe to run again.) Packages themselves are added from /admin, not from SQL.
alter table packages add column if not exists itinerary text;
alter table packages add column if not exists price numeric;
