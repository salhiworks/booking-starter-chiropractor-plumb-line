import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to show them in your colour.';
const CUT_OUT = 'A cut-out (transparent background) with its middle exactly in the middle of the picture: the line runs through it.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header, beside the line.', default: 'Plumb Chiropractic', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The string, the buttons and the booking section. One strong colour. Text on it is chosen for you.', default: '#2340ff' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The first thing visitors see: your headline hanging from the line, and the plumb bob.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Three or four short words look best. The last line is always the biggest.', default: 'Stand a little easier.', maxLength: 80, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'A one-room chiropractic practice on Larimer Street. One chiropractor, one table, and a price you know before you lie down.', maxLength: 170 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a visit', maxLength: 20, required: true },
        { type: 'text', id: 'hero.service', label: 'Visit shown under the button', help: 'The exact name of the visit new patients book. Its length and price are added from your Services page.', default: 'First Visit', maxLength: 60 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Photo beside the line',
          help: 'An upright photo of a back, lit from the left, with its right side falling into shadow.',
          default: { src: '/photos/back-800.webp', alt: 'A man in a thin grey T-shirt seen from behind, his spine and shoulder blades picked out by light from the left', width: 800, height: 1000 },
          aspectRatio: 0.8,
        },
        {
          type: 'image',
          id: 'hero.bob',
          label: 'Plumb bob',
          help: CUT_OUT,
          default: { src: '/photos/bob-400.webp', alt: '', width: 400, height: 1314 },
        },
      ],
    },
    {
      id: 'where',
      label: 'Where is it?',
      description: 'The standing figure and six places to press. What a visitor presses is never saved or sent.',
      fields: [
        { type: 'text', id: 'where.title', label: 'Heading', help: 'Two parts, separated by a | (it hangs on both sides of the line).', default: 'Where | is it?', maxLength: 40, required: true },
        { type: 'longText', id: 'where.neck', label: 'Neck', default: 'We watch you turn your head, look up and look down. Then your shoulders, because the two rarely act alone.', maxLength: 220 },
        { type: 'longText', id: 'where.shoulders', label: 'Shoulders', default: 'Arms up, arms behind you, a push against our hands. We look at the shoulder blades from behind while you do it.', maxLength: 220 },
        { type: 'longText', id: 'where.mid', label: 'Mid back', default: 'You sit and turn, left then right. We feel how the ribs and the joints between your shoulder blades move with you.', maxLength: 220 },
        { type: 'longText', id: 'where.low', label: 'Low back', default: 'You bend, lean and stand on one leg. We check hips and legs too, because a low back seldom works by itself.', maxLength: 220 },
        { type: 'longText', id: 'where.hip', label: 'Hip', default: 'You walk to the door and back, then lie down while we move each leg for you and compare the two sides.', maxLength: 220 },
        { type: 'longText', id: 'where.knee', label: 'Knee', default: 'A few slow squats and a step down. We look at the ankle below and the hip above before we settle on the knee.', maxLength: 220 },
        { type: 'text', id: 'where.stopTitle', label: 'When to go elsewhere: heading', default: 'Some things aren’t for us.', maxLength: 60, required: true },
        { type: 'longText', id: 'where.stopNow', label: 'When to go elsewhere: straight away', help: 'Have a clinician check this wording before you publish.', default: 'Call 911 or go to an emergency department for pain after a bad fall or a crash, new weakness in an arm or a leg, numbness between the legs, or sudden trouble with your bladder or bowels.', maxLength: 300, required: true },
        { type: 'longText', id: 'where.stopDoctor', label: 'When to go elsewhere: a doctor first', default: 'See a doctor first if there’s a fever, weight loss you can’t explain, or pain that wakes you every night.', maxLength: 240 },
        {
          type: 'image',
          id: 'where.figure',
          label: 'Standing figure',
          help: `A person standing straight, from behind, whole body. ${CUT_OUT}`,
          default: { src: '/photos/figure-540.webp', alt: 'A woman in a dark top and shorts standing straight, seen from behind', width: 540, height: 1757 },
        },
      ],
    },
    {
      id: 'first',
      label: 'The first visit',
      description: 'What happens, in order. Its length and price are added from your Services page.',
      fields: [
        { type: 'text', id: 'first.title', label: 'Heading', help: EMPHASIS, default: 'The first visit, start to finish.', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'first.moments',
          label: 'Moments',
          help: 'In order. One or two words each, and roughly when it happens.',
          itemLabel: 'Moment',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 18, required: true },
            { type: 'text', id: 'when', label: 'When', default: '', maxLength: 32 },
            { type: 'text', id: 'text', label: 'Text', default: '', maxLength: 150 },
          ],
          default: [
            { title: 'Talk', when: 'The first 15 minutes', text: 'What it stops you doing, and what you’d like back.' },
            { title: 'Move', when: 'About 15 minutes', text: 'Bend, turn, squat, walk. You stay dressed.' },
            { title: 'Decide', when: 'About 10 minutes', text: 'What we found, what we’d do, what could go wrong. You say yes or no.' },
            { title: 'Hands on', when: 'About 15 minutes', text: 'Only if you said yes. You can stop it at any point.' },
            { title: 'Stand up', when: 'The last few minutes', text: 'We check the same movements again, and you leave with one thing to do at home.' },
          ],
        },
        {
          type: 'image',
          id: 'first.photo',
          label: 'Photo of hands at work',
          help: 'Upright. Hands on a clothed back, dark behind.',
          default: { src: '/photos/hands-800.webp', alt: 'Two hands on the shoulder and shoulder blade of a woman in a grey T-shirt', width: 800, height: 1000 },
          aspectRatio: 0.8,
        },
      ],
    },
    {
      id: 'straight',
      label: 'Straight talk',
      description: 'The black section with your treatment table: things you will not tell a patient, and what you say instead.',
      fields: [
        { type: 'text', id: 'straight.title', label: 'Heading', help: EMPHASIS, default: 'Things we won’t tell you.', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'straight.lines',
          label: 'Lines',
          help: 'Only what is true at your practice.',
          itemLabel: 'Line',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'said', label: 'What you won’t say', default: '', maxLength: 60, required: true },
            { type: 'longText', id: 'instead', label: 'What you say instead', default: '', maxLength: 220, required: true },
          ],
          default: [
            { said: '“Your spine is out.”', instead: 'Joints get stiff and sore. They don’t slip out and wait for somebody to push them back.' },
            { said: '“Hear that? It’s back in.”', instead: 'The click is gas in the joint fluid. A visit without one counts just as much.' },
            { said: '“This will cure it.”', instead: 'Nobody can promise that. We tell you what we found, what we’d try, and when to try something else.' },
            { said: '“See you three times a week.”', instead: 'We don’t sell plans. After each visit we say whether another makes sense. Sometimes it doesn’t.' },
          ],
        },
        {
          type: 'image',
          id: 'straight.photo',
          label: 'Photo of your table',
          help: 'Wide and dark. The table seen from its end, its middle a little left of centre (38% across), plain dark wall on the right.',
          default: { src: '/photos/table-1440.webp', alt: 'A treatment table seen from its head end in a dark room, a strip of white paper running down its middle', width: 1440, height: 1013 },
          aspectRatio: 1.42,
        },
      ],
    },
    {
      id: 'services',
      label: 'Visits and prices',
      description: 'The heading above your visits. The visits themselves are on the Services page of the dashboard: a longer visit hangs on a longer string.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'The longer the string, the longer the visit.', maxLength: 70, required: true },
        { type: 'text', id: 'services.note', label: 'Note', default: 'You pay at the practice, after the visit. No plans, nothing to sign up for.', maxLength: 130 },
      ],
    },
    {
      id: 'bring',
      label: 'What to bring',
      fields: [
        { type: 'text', id: 'bring.title', label: 'Heading', help: EMPHASIS, default: 'Bring the old pair.', maxLength: 40, required: true },
        {
          type: 'list',
          id: 'bring.items',
          label: 'What to bring',
          itemLabel: 'Thing',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'for', label: 'For which visit', default: '', maxLength: 40, required: true },
            { type: 'text', id: 'text', label: 'Text', default: '', maxLength: 170, required: true },
          ],
          default: [
            { for: 'For running', text: 'The shoes with the most miles on them. The heels say more than you’d think.' },
            { for: 'For desks', text: 'Three photos on your phone: your desk from the side, the view from your chair, and you sitting in it.' },
            { for: 'For a first visit', text: 'Scans or letters, if you have them. Bring them with you, don’t send them.' },
            { for: 'For all of them', text: 'Something you can bend in. There’s no gown.' },
          ],
        },
        {
          type: 'image',
          id: 'bring.photo',
          label: 'Hanging shoes',
          help: `Something hanging from its own cord. ${CUT_OUT}`,
          default: { src: '/photos/shoes-700.webp', alt: 'A pair of worn-out running shoes hanging by their tied laces, one sole rubbed smooth at the heel', width: 700, height: 1570 },
        },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Ask it now, not on the table.', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 320, required: true },
          ],
          default: [
            { question: 'Does it hurt?', answer: 'Mostly it feels like firm pressure and a quick stretch. Some people feel sore the next day, a bit like after a new workout. Tell us and we’ll go lighter.' },
            { question: 'Is it safe?', answer: 'Every treatment has some risk, and neck adjustments have their own. We go through it with you first, and there are gentler ways to do most things. You decide.' },
            { question: 'Do I need a referral?', answer: 'Not to book here. Your insurer may want one, so ask them before you come.' },
            { question: 'Do you take insurance?', answer: 'Call or email before you book and we’ll tell you where we stand with your plan.' },
            { question: 'Do I have to undress?', answer: 'No. A T-shirt and anything you can bend in will do. Belts and full pockets come off.' },
            { question: 'Should I explain the problem in the booking?', answer: 'No, please keep it out of the form. We’d rather hear it from you in the room.' },
            { question: 'What if I can’t make it?', answer: 'Call or email as soon as you know, so somebody else can have the table.' },
          ],
        },
        {
          type: 'image',
          id: 'questions.photo',
          label: 'Vertebra',
          help: CUT_OUT,
          default: { src: '/photos/vertebra-1100.webp', alt: 'One human lumbar vertebra seen from above, the line passing through its opening', width: 1100, height: 1074 },
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: 'The next free time stands under it. Also the title of the booking window.', default: 'Your time on the table', maxLength: 40, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'That’s the next free first visit. If it doesn’t suit you, the calendar shows everything else.', maxLength: 200 },
      ],
    },
    {
      id: 'visit',
      label: 'Find us',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'The black door on Larimer.', maxLength: 50, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Ground floor, one step up. If the step is a problem, call before you book and we’ll work it out with you. Bikes can lean on the wall.', maxLength: 320 },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photo of your door',
          help: 'Wide, with your door at the left edge.',
          default: { src: '/photos/door-1100.webp', alt: 'A black door standing open in an old brick wall, a bench, a pair of work boots and a bicycle beside it', width: 1100, height: 773 },
          aspectRatio: 1.42,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Last line', help: 'The string stops beside it.', default: 'End of the line.', maxLength: 40 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Plumb Chiropractic · Chiropractor in Denver', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A one-room chiropractic practice on Larimer Street, Denver. See what happens in a visit, how long it takes and what it costs, and book a time.', maxLength: 170, required: true },
      ],
    },
  ],
});
