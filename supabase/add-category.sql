-- VAIDAHI - adds a Category field to packages (run once in Supabase > SQL Editor).
-- Run this BEFORE using the new admin page, otherwise saving a package will fail.
alter table packages add column if not exists category text;
-- Optional: remove the generic starter cards if you ran add-packages.sql and now add real ones:
-- delete from packages where title in ('Pilgrimage Yatra','Family Tour','Weekend Getaway','Outstation Cab');
