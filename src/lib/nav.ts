/** The page's sections, in order: the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#where', label: 'Where is it?' },
  { href: '#first', label: 'First visit' },
  { href: '#services', label: 'Visits and prices' },
  { href: '#straight', label: 'Straight talk', header: false },
  { href: '#bring', label: 'What to bring', header: false },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Find us' },
];
