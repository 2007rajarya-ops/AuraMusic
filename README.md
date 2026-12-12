# Aura Music

Ad-free personal music player (React + Vite PWA) backed by Supabase (database, auth, storage).

- Supabase project: `aura-music` (ref `bbkzblsteywdfjcgaird`, region ap-south-1) — already set up with tables, RLS and the `audio` / `covers` buckets.
- The first account that signs up becomes the developer/admin (upload page). Close sign-ups afterwards from Upload > Manage library.

## Deploy (Vercel)
1. Push this folder to a GitHub repo (or run `npx vercel` / drag-drop in the Vercel dashboard).
2. Framework preset: Vite. Build command `npm run build`, output `dist`. No environment variables needed (the Supabase URL + publishable key are in `src/lib/supabase.js`).
3. Open the URL, create your account first, then use Upload.

## Run locally
`npm install && npm run dev`
