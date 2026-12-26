# Chiropractic Practice "Plumb Line" Starter: project rules

A one-page booking website, shipped as **Plumb Chiropractic**, a fictional chiropractic practice on Larimer Street in Denver, Colorado (America/Denver, USD, en-US), for the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md`: the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md`: the full contract. It wins on technical points.
- `DESIGN.md`: the visual system. `PHOTOS.md`: where the pictures come from and their terms.

## The Live Demo layer: leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace: edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser: the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received: we'll check the calendar and confirm the time shortly.",
  confirmed → "… is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'`: never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Prices are formatted by the engine in `business.currency` / `business.locale` (through `src/lib/services.ts`).
  Never hard-code a currency symbol or a locale. A newly connected database starts at USD / en-US.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What a booking is here, and what the engine does not do

**One booking is one visit for one patient with one chiropractor, in one room.** It is confirmed as soon as the emailed code is entered (`autoConfirm: true` in the preset); the owner may switch to requests in the dashboard, and every sentence on the page follows the setting.

- No cure, correction, result, qualification, licence, award, review or number of patients is claimed. Before going live, add your own licence line, your real address, hours and prices, and have a clinician check the “When to go elsewhere” wording.
- Say what happens in a visit, how long it takes and what it costs. Never promise what it will do.
- The part of the body a visitor presses is health information: it stays in the page’s memory and must never reach the booking note, the address bar or any analytics.
- The booking form asks for practical things only and says to leave out anything medical.
- No before and after, no scare statistics, no treatment plans or packages: the booking engine books one visit at a time and takes no payment.

Never fake a feature the engine does not have. A new booking feature needs a new engine version, never custom database code or browser-side logic:

- several chiropractors or rooms
- packages, treatment plans or memberships
- payments or deposits online
- insurance checks or claims
- health questionnaires or uploads
- reminders by text message
- online payments, deposits, invoices or gift cards
- client accounts, uploads, text messages or automatic reminders beyond the engine's own emails
- recurring bookings and packages

**Personal details.** The form asks for a name, an email, a phone number (optional) and an optional note. Never add a field for sensitive details, card numbers or uploads.

## Where things live

| What | Where |
|---|---|
| Engine instance | `src/lib/engine.ts` |
| Sample services, hours, policies (also the dashboard's starter set) | `src/lib/preset.ts` |
| What the owner can edit | `src/content/site.ts` (sections: Brand, First screen, Where is it?, The first visit, Straight talk, Visits and prices, What to bring, Questions, Booking, Find us, Footer, Search engines) |
| The booking window's words, service groups and shape | `src/content/words.ts` |
| Content store, brand colour → CSS variables, its readable tones | `src/lib/content.ts`, `src/lib/accent.ts`, `src/content/palette.ts` |
| Prices, lengths, "Good for:", grouping by name | `src/lib/services.ts` |
| Design tokens (page and booking window) | `src/styles/tokens.css` |
| Page styles / booking styles | `src/styles/base.css`, `site.css` / `booking.css` (it owns `.sheet .rail .parts .part .pick .time .summary .step-title .button .link-button .icon-button .field .notice .done`; the page uses other names) |
| First screen: the headline in hanging lines (it breaks itself and fits each line), the photo beside the line, the plumb bob that swings (src/lib/useSwing.ts), the first Book button with the length and price of a first visit | `src/components/Hero.tsx` (`#top`) |
| The standing figure, six places to press (native radio buttons at their true height) and what a first visit looks at; when to see a doctor or call 911 instead | `src/components/Where.tsx` (`#where`) |
| What happens on a first visit, five words in order, beside one large photograph of hands at work | `src/components/FirstVisit.tsx` (`#first`) |
| Black: the empty table with the line on its middle, and what the practice won’t tell you | `src/components/StraightTalk.tsx` (`#straight`) |
| Every visit as a tag on a string as long as the visit; under 1240 px, or with more than six visits, a list down the line with the same strings beside it | `src/components/Services.tsx` (`#services`) |
| What to bring: old running shoes hanging from the line by their laces | `src/components/Bring.tsx` (`#bring`) |
| Questions on the left of the line, answers on the right, under a vertebra the line passes through | `src/components/Questions.tsx` (`#questions`) |
| The next time that is really free for a first visit, very large; how to book instead when online booking is off | `src/components/Book.tsx` (`#book`) |
| The door on the line, the week’s hours on its left, address, phone and directions | `src/components/Visit.tsx` (`#visit`) |
| The line itself: one stretch in every section, and the small bob that comes down it | `src/components/Line.tsx` (`#top`) |
| Booking window (a modal `<dialog>` at `#book`; Back, Esc and ✕ close it) | `src/App.tsx`, `src/components/booking/` |
| Pictures and their variants | `public/photos/`, `src/content/photoVariants.ts` |
| Content baked into `index.html` at build | `vite.config.ts` |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved `src`/`alt`. Never rename or reuse a field id on a live site: add a new id. `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Services, prices, lengths, hours, address, phone and email are not content:** they come from the engine. Never hard-code one in copy or a component, nor a currency symbol or locale.
- **Every Book button** calls `startBooking()` (App): it opens the window, or, while online booking is off, unconfigured or failing, leads to the `#book` section and its contact details.
- **Pictures:** the bundled ones are AI-made illustrations (`PHOTOS.md`). The footer says so for as long as one of them is still shown (`src/components/parts/Disclosure.tsx`): keep that line. Never present one as the real business, its people or its work.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the `prefers-reduced-motion` path, every text and background pair at 4.5:1. The brand colour is owner-editable: use `--accent` with `--on-accent`, and `--accent-ink` / `--accent-light` for small text.
- Never put `rotate`, `translate` or `scale` in the same CSS rule as `transform`: the minifier drops the first.
- The public site stays one page (sections + booking window); no client-side path routes.

### This design

- The line stands at --x (tokens.css): 38% from 700 px, 8.2% on phones. Every section draws its own stretch with <Line /> in a colour that reads on its ground. Never move it for one section.
- Type and pictures hang from the line. Keep --hang of clear air between it and any text, or the bob that comes down it will touch the words.
- One typeface, two weights. Headings 600 and tight, text 400. No second face, no italics, no small label over a heading.
- Blue is the string, a choice or a button, and one whole section (booking). Nothing else is blue, and brass is only ever the bob.
- Photographs are black and white with hard light from the left. Square corners, no shadows except the bob’s own.
- Cut-outs (bob, figure, shoes, vertebra) have their middle exactly in the middle of the picture, because the line goes through them.
- Six words on the figure sit at measured heights (PLACES in Where.tsx). A new figure needs new numbers.

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5412
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
npm run lint
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11, only with the owner's go-ahead.
