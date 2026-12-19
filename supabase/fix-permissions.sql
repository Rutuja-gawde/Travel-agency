-- ============================================================
-- VAIDAHI - TABLE PERMISSIONS (safe to run more than once)
-- Fixes: "permission denied for table bookings" on /book and /admin.
-- Newer Supabase projects do not give the website access to new
-- tables automatically, so we grant it here. Privacy is still
-- enforced by the row-level-security policies already created:
-- visitors can only send a booking request and read active
-- packages/approved reviews; only the admin email can read bookings.
-- Supabase > SQL Editor > New query > paste > Run
-- ============================================================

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
