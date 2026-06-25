# Super App

A multi-feature React dashboard built for the Mark Anthony Ventures frontend assignment.
Registration → category onboarding → personalized dashboard (weather, news, timer, notes,
profile) → category-based movie discovery with detail modals.

## Tech Stack

- React 18 + Vite
- React Router DOM v6 (with route guards — Dashboard/Movies are inaccessible until
  registration + category selection are complete)
- Zustand for global state (user, categories, notes)
- Tailwind CSS for styling (no component libraries — every UI element is hand-built)
- Axios for API calls

## Project Structure

```
src/
├── components/   # Reusable UI: forms, cards, widgets, modal, navbar
├── pages/        # Route-level views: Register, Categories, Dashboard, Movies
├── services/      # apiServices.js — all external API calls live here
├── store/        # useStore.js — Zustand global store
├── routes/       # ProtectedRoute.jsx — route guards
├── App.jsx
└── main.jsx
```

## Getting Started

```bash
npm install
cp .env.example .env   # then fill in your own API keys (see below)
npm run dev
```

## API Keys You'll Need

| Variable | Where to get it |
|---|---|
| `VITE_WEATHERAPI_KEY` | https://www.weatherapi.com/signup.aspx — free tier, key activates instantly, no waiting period |
| `VITE_NEWS_API_KEY` | https://gnews.io — free tier works directly from the browser. **NewsAPI.org's free tier blocks requests from deployed domains (CORS/`developer` plan restriction)**, so this project uses GNews instead, which has the same idea (top headlines) and works fine for a deployed demo |
| `VITE_OMDB_API_KEY` | https://www.omdbapi.com/apikey.aspx — free tier; you'll get a confirmation email, click the link to activate (Yahoo/Outlook/Hotmail addresses can see delays up to an hour per OMDB's own notice — use Gmail if you can) |

All three go in a `.env` file at the project root (never commit this — it's gitignored).
On Vercel/Netlify, add the same three keys under your project's Environment Variables
settings before deploying.

## Build & Deploy

```bash
npm run build      # outputs to dist/
npm run preview     # sanity-check the production build locally
```

Deploy `dist/` (or connect the repo directly) to Vercel or Netlify. For Vite projects on
Vercel: Framework Preset → Vite, Build Command → `npm run build`, Output Directory → `dist`.

## Feature Notes / Design Decisions

- **Persistence**: registration data and selected categories are saved to `localStorage`
  in addition to Zustand state, so refreshing the dashboard doesn't bounce you back to
  the registration screen. Notes persistence (the explicit spec requirement) works the
  same way.
- **Route protection**: `/dashboard` and `/movies` redirect to `/` or `/categories` if
  the user hasn't completed the prior steps.
- **Weather**: tries browser geolocation first, falls back to Bengaluru if location is
  denied or unavailable.
- **News**: auto-rotates every 2 seconds via `setInterval`, with cleanup on unmount to
  avoid memory leaks.
- **No UI libraries**: every component (form fields, cards, modal, timer) is built from
  scratch and styled with Tailwind utility classes only.

## What's Left for You to Do

1. Get the three API keys above and drop them into `.env`.
2. Run `npm run dev` and click through all four screens once to sanity-check.
3. Push to a public GitHub repo (this README is meant to live in it).
4. Deploy to Vercel or Netlify and add the env vars there too.
5. Record a 3–5 min walkthrough (Loom/Drive/YouTube unlisted) covering: the four screens,
   how state flows through Zustand, and one or two code highlights (e.g. the route guards
   or the News auto-rotation cleanup).
6. Submit GitHub link + deployed link + recording link via the submission form.
