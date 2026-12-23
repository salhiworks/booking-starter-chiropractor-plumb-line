# Design: Plumb Line

**The idea.** A plumb line shows what is upright without arguing about it. One vertical line runs down the whole page at 38% of its width, and everything hangs from it, on its left or on its right: the headline, the photographs, the price tags, the week's hours. At the top it is a real string with a brass bob; in the footer it stops.

**Who it is for.** People with desks, runners and people who work with their hands. The voice is somebody who has worked in the room: short, concrete, never mysterious. It says what happens, how long it takes, what it costs, and when to go to a doctor instead. It never says what a visit will do for you.

## Colour

| Name | Value | Where |
|---|---|---|
| Stone | `#d8d7d2` | The ground: first screen, "Where is it?", prices, the scrolled header |
| Chalk | `#f3f2ef` | The first visit, what to bring, find us, the tags, the booking window |
| Black | `#111111` | Type, the line on pale ground; the straight-talk, questions and footer sections |
| Electric blue | `#2340ff` | The string, a choice, a button, and one whole section: the next free time. The owner's accent |
| Brass | photographed | The bob, and nothing else |

Words nobody has pressed yet are `#72716b` (large type only). Small text is `#53524d` on stone and `#b5b4ae` on black.

## Type

Epilogue, one variable file. 600 with tight tracking (-0.045 to -0.06em) for anything you look at; 400 for anything you read. Headings run from 1.5rem to a fifth of the screen. The headline breaks itself into hanging lines and each line is set as large as its side of the line allows, so the last one is the heaviest, like the bob (`src/lib/lines.ts`). There are no labels over headings, no capitals, no italics.

## Composition

- `--x` is the line: 38% from 700 px, 8.2% (about 32 px) on phones. Each section draws its own stretch with `<Line />`, in black, grey or white, so it always reads.
- Two alignments only: the line, and 57 to 62% for text that needs air beside the line.
- Photographs touch the line or are cut through by it. The back, the hands and the door have their edge on it; the figure, the table, the shoes and the vertebra have their middle on it. On phones the same pictures are cropped by the left edge of the screen, so the line still goes through their middle.
- Price tags stand side by side from 1240 px. Below that, or with more than six visits, they hang one under the other down the line, each with its string beside it.
- Every section has its own shape: headline and photo; a standing figure with words at body height; five words beside one very large photograph; text over a dark room; tags at different heights; shoes from top to bottom; a bone, then two columns; one line of type across the screen; a street.

## Signature

The string and its bob (`src/lib/useSwing.ts`). It has just been let down when the page opens and settles in about two seconds. Press it, drag it aside, or use Enter and the arrow keys: it is a damped pendulum that swings for about ten seconds and always comes to rest exactly vertical. A smaller bob then comes down the line with the scroll (`Rider` in `src/components/Line.tsx`), in front of the photographs, behind the price tags and the vertebra, and stops at "End of the line."

Quiet movement elsewhere: the explanation moves to the height of the word you press; a price tag sways once when you point at it.

With reduced motion the string hangs still, the small bob is not shown and nothing sways. Nothing on the page waits for a scroll to appear.

## Never

- Move the line for one section, or let text come closer to it than `--hang`.
- Colour a photograph, or give the brass a second object.
- Add rounded corners, cards in a row, icons, labels over headings, or sections that fade in.
- Show a spine that looks like an X-ray or a cartoon skeleton. The vertebra is the only bone, and any replacement must be anatomically right: body, pedicles, opening, two transverse processes, facets, one spinous process.
- Write what somebody pressed in "Where is it?" into the booking note, the address or a tracker.
- Promise a cure, a correction or a number of visits. No before and after.

## Review rounds

**Round 1** (1440, 390, 768, 1280, 360). The first screen and the photographs held. Wrong: text touching the line, because a list reset removed the padding; the small bob crossing the words on a price tag; the line vanishing over dark clothes; the explanation far from the word it belongs to; a hard edge under the treatment table. Changed: the line inverts over the figure, the bob passes behind tags, shoes and bone, the explanation stands level with the pressed word, the table's floor runs out into black.

**Round 2** (full page at 1440 and 390, tablet, 1110, 1920, the figure, the menu, the booking window). Wrong: words cut off at the left and an email address over its neighbour on tablets; straight talk printed on the table; "Adjustmen/t" broken on a narrow tag; headings that broke in the wrong place; the string's own shadow looked like dirt; a swing that took twenty seconds to end; "The table is next free" as the title of every booking step. Changed: tags side by side only from 1240 px, a tablet layout for straight talk, headings that break after their comma, no string shadow, a swing of about ten seconds, "Your time on the table".

**Round 3** (full page again, eight visits with long names, an edited headline, booking switched off, reduced motion, a short phone with the demo bar). Wrong: on a very busy computer the bob could be thrown far out by a late first frame; black and blue-on-blue text when booking is off; a headline with an "m" a little too wide. All three corrected.
