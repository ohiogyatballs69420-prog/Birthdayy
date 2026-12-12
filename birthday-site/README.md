# Birthday Website

Static site (HTML/CSS/JS, no build step) + Supabase for real auth, database and image storage.

## Security model (honest version)
GitHub Pages is static hosting, so it cannot authenticate anyone. A hidden `/admin.html` URL or a JS password is NOT security.
Here, security is enforced by Supabase **Row Level Security**: everyone can read, but only your logged-in admin email can write to the database or upload files.
The anon key in `js/config.js` is meant to be public; the service_role key must NEVER be committed.

## Setup
1. Create a free project at supabase.com.
2. SQL Editor: paste `supabase/schema.sql`, replace `YOU@EXAMPLE.COM` with your email, run.
3. Authentication > Users > **Add user** (your email + a strong password, tick auto-confirm).
4. Authentication > Sign In / Providers > Email: **turn OFF "Allow new users to sign up"**.
5. Project Settings > API: copy the Project URL and `anon` key into `js/config.js`.
6. Push this folder to a GitHub repo > Settings > Pages > deploy from `main` / root.

## Easiest way: fill in the content file
Open `js/content.js` in any text editor (or GitHub's pencil icon) and replace the placeholder text.
Drop your photos into `images/` named `01.jpg` ... `20.jpg`, plus `hero.jpg`, `about.jpg`, `final.jpg` (and an mp3 if you like, then set `music:"images/song.mp3"`).
This works even without Supabase. Supabase is only needed for the private admin page.

## Editing with the admin page
Open `https://<you>.github.io/<repo>/admin.html`, log in, edit anything, **Preview draft**, then **Publish**.
Drafts autosave in your browser until published. Photos and music upload to Supabase Storage.

## Notes
- Placeholder text lives in `js/content.js`. Anything published from the admin page overrides it.
- Music only starts after the visitor taps "Enter" (browser autoplay rules).
- Use compressed photos (~300-500 KB each) for fast loading.
