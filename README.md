# Chiropractic Practice Booking Website: "Plumb Line" Starter

A finished booking website for a one-room practice with one chiropractor, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Plumb Chiropractic**, a fictional chiropractic practice on Larimer Street in Denver, Colorado (America/Denver, USD, en-US).

A straight-talking website for a chiropractor, built on one vertical line. The line runs from the top of the page to the footer, a third of the way across, and everything hangs from it: the headline, the photographs, the prices, the hours. On the first screen it is a real blue string with a brass plumb bob at its end, and it swings when you push it.

- **First screen**: “Stand a little easier.” hanging on both sides of the line, a black-and-white back in raking light whose edge is the line itself, and a brass plumb bob you can push, drag or press.
- **The line**: a small brass bob comes down it as you scroll, so it always shows how far down the page you are, and it stops where the line stops, in the footer.
- **Where is it?**: a standing figure with six words at their true height. Pressing one says what a first visit looks at there. Nothing pressed is saved, sent or written into the booking.
- **Visits and prices**: each visit is a tag on a string, and the string is as long as the visit. Lengths and prices come from the dashboard.
- **Straight talk**: four things the practice won’t tell you, beside its own empty table.
- **The next free time** for a first visit, as large as it fits, straight from the calendar.
- **Online booking**: One booking is one visit for one patient with one chiropractor, in one room. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: visits, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Stone, black, chalk and one electric blue, the colour of a chalk line. One typeface, Epilogue, very large and tight or small and plain. Black-and-white photographs with hard light from the left; the brass bob is the only thing on the page with a colour of its own.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** No cure, correction, result, qualification, licence, award, review or number of patients is claimed. Before going live, add your own licence line, your real address, hours and prices, and have a clinician check the “When to go elsewhere” wording.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Visit | 60 min | 20 min | $110 |
| Adjustment | 20 min | 0 min | $60 |
| Extended Session | 40 min | 0 min | $95 |
| Follow-up After a Break | 30 min | 10 min | $75 |
| Desk & Posture Session | 45 min | 15 min | $90 |
| Runner’s Check | 40 min | 20 min | $95 |

Hours: Monday 07:00–15:00 · Tuesday 11:00–19:00 · Wednesday 07:00–15:00 · Thursday 11:00–19:00 · Friday 07:00–13:00 · Saturday 08:00–13:00. Times every 20 minutes, 2 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5412
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
