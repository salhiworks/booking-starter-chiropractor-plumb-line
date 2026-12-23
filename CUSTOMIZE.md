# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this chiropractic practice website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Denver>
Spelling and currency: <e.g. en-US, USD>
What I treat, in plain words: <e.g. backs, necks and hips; runners and people with desks>
Where I am: <e.g. ground floor on Larimer Street, one step up>
What a first visit is like: <e.g. 60 minutes: we talk, you move, we decide together>
My licence line: <e.g. your name, title, licence number and state, exactly as your board wants them shown>
Insurance: <e.g. which plans you bill, or that you give an itemised receipt>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, visit shown under the button
   - Where is it?: heading, neck, shoulders, mid back, low back, hip, knee, when to go elsewhere: heading, when to go elsewhere: straight away, when to go elsewhere: a doctor first
   - The first visit: heading, moments
   - Straight talk: heading, lines
   - Visits and prices: heading, note
   - What to bring: heading, what to bring
   - Questions: heading, questions
   - Booking: heading, text
   - Find us: heading, finding us
   - Footer: last line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- No cure, correction, result, qualification, licence, award, review or number of patients is claimed. Before going live, add your own licence line, your real address, hours and prices, and have a clinician check the “When to go elsewhere” wording.
- Say what happens in a visit, how long it takes and what it costs. Never promise what it will do.
- The part of the body a visitor presses is health information: it stays in the page’s memory and must never reach the booking note, the address bar or any analytics.
- The booking form asks for practical things only and says to leave out anything medical.
- No before and after, no scare statistics, no treatment plans or packages: the booking engine books one visit at a time and takes no payment.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page finds the visit new patients book by its name (Website → First screen → “Visit shown under the button”, “First Visit” by default) and uses it for the main Book buttons, its length, its price and the next free time. In the booking window visits are grouped by words in their names: “first”, “new patient” → New here; “adjust”, “extended”, “follow-up”, “break” → Been before; “desk”, “posture”, “run” → No adjusting. Anything else is listed last under “Also”. “Good for: …” at the end of a description becomes the small line on its tag.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Have a clinician read “When to go elsewhere” (Website → Where is it?) and change the emergency number if you are not in the United States.
- Add your licence line and any notice your state board or advertising rules require. The design leaves these out rather than inventing them.
- Replace “Things we won’t tell you” with lines that are true at your practice, or shorten the list.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
