# Vaidahi Tours & Travels - Next.js website

## Run on your computer
1. Install Node.js (LTS) from nodejs.org.
2. In VS Code: File > Open Folder > this folder. Open the terminal (Ctrl+`).
3. `npm install`
4. `npm run dev` then open http://localhost:3000

The site works without any setup (packages show "coming soon", booking says it is not set up).

## Quick setup (recommended): online booking in 5 steps
1. supabase.com > New project (free).
2. SQL Editor > open `supabase/setup-all.sql`, replace `owner@example.com` with the owner's email, paste everything, Run.
3. Authentication > Users > Add user (owner's email + strong password, auto-confirm). Authentication > Sign In / Providers > turn OFF "Allow new users to sign up".
4. Project Settings > API: copy Project URL and `anon` key into `.env.local` (copy of `.env.example`); on Vercel add the same variables and redeploy.
5. Test: send a request on /book, then sign in at /admin > Bookings.

(The sections below explain each file separately. You do NOT need to run the four SQL files one by one if you used `setup-all.sql`.)

## Turn on packages + booking requests (Supabase, free)
1. Create a project at supabase.com.
2. SQL Editor > paste `supabase/schema.sql` > Run.
3. Project Settings > API: copy the Project URL and the `anon` public key.
4. Copy `.env.example` to `.env.local` and paste both values. Restart `npm run dev`.
5. Table Editor > `packages` > Insert row (title, duration, description...). It appears on the site.
6. Booking requests appear in the `bookings` table.

## Turn on the admin panel (/admin)
1. Supabase > Authentication > Users > Add user: the owner's email + a strong password (tick auto-confirm).
2. Supabase > Authentication > Sign In / Providers: turn OFF "Allow new users to sign up".
3. Open `supabase/admin.sql`, replace `owner@example.com` with the owner's email, then run it in the SQL Editor.
4. Visit http://localhost:3000/admin and sign in. Add packages (with photos) and manage booking requests.
Changes show on the public site within about a minute.

## Turn on the chat assistant (free)
1. Go to https://aistudio.google.com and sign in with a Google account.
2. Click "Get API key" > "Create API key" and copy it.
3. Put it in `.env.local` as `GEMINI_API_KEY=...` (no quotes), then stop and restart `npm run dev`.
4. On Vercel: Project > Settings > Environment Variables > add `GEMINI_API_KEY`, then redeploy.
Free-tier limits apply (see AI Studio > Rate limits). If the limit is reached (or no key is set), the bot automatically switches to built-in answers from `lib/faq.js`, so it never goes silent.
Edit what the bot knows in `lib/knowledge.js`.

## Advance payments by UPI (free, no gateway fees)
1. Put the owner's UPI ID in `lib/site.js` (`upiId`).
2. Supabase SQL Editor: run `supabase/payments.sql` once.
3. In /admin > Bookings: set a booking to "confirmed", type the advance amount, tap "Send UPI payment details" (opens WhatsApp).
4. When the money arrives in the UPI app or bank, check it, then set the booking to "advance paid".

## Customer reviews
1. Supabase SQL Editor: run `supabase/reviews.sql` once (after the other SQL files).
2. After a trip: /admin > Bookings > set status to "completed" > "Create review link" > "Send review link on WhatsApp".
3. The customer rates the trip on a private page and can add up to 3 photos (resized automatically, 3 MB limit). Approved reviews and their photos appear on the Reviews page, the home page and the Gallery.
4. Their review waits in /admin > Reviews until you tap "Approve and publish".
Only completed bookings can be reviewed, one review per booking. Set `NEXT_PUBLIC_SITE_URL` to the real site address after launch so the links are correct.

## Publish
Push to GitHub, import the repo at vercel.com, add the same env variables there, deploy, then connect your domain.

## Edit
- Business details: `lib/site.js`   - Colours: top of `app/globals.css`   - Menu: `components/Header.js`
- Page text: `app/<page>/page.js`

## Not built yet (next phases)
fleet, FAQ, map, gallery from database.
