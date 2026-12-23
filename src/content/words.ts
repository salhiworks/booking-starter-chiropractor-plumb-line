/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the practice',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the chiropractor',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the practice',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the practice’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'visit',
  bookings: 'visits',
  aBooking: 'a visit',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Visit', title: 'Choose your visit' },
    time: { label: 'Day and time', title: 'Pick a day and time' },
    details: { label: 'You', title: 'Tell us who’s coming' },
  },

  /** The booking summary. */
  lengthLabel: 'In the room',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the practice, after the visit',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. You hear the full one before we begin',
  freeNote: 'Nothing to pay',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'The person who will be on the table.',
  phoneHint: 'Only if we need to reach you about this visit.',
  notesLabel: 'Anything practical',
  notesHint: 'Parking, a step at the door, who’s coming with you. Please leave out anything medical. We’ll ask about that in the room.',

  /** Buttons. */
  confirmButton: 'Book this visit',
  requestButton: 'Send my request',
  againButton: 'Book another visit',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the practice looks at the calendar',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the practice',
} as const;

/**
 * What to know or bring, shown once the booking is made, by the service's name. Practical only: never a
 * promised result, never a request for medical details. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/run/i.test(serviceName)) return 'Bring the shoes you run in, the older the better, and shorts.';
  if (/desk|posture/i.test(serviceName)) return 'Have three photos of your desk on your phone: from the side, from your chair, and with you sitting at it.';
  if (/first|break/i.test(serviceName)) return 'Wear something you can bend in. If you have scans or letters, bring them with you instead of sending them.';
  return 'Wear something you can bend in. Five minutes early is plenty.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'new', label: 'New here', test: /first|new patient|initial|consult/i },
  { id: 'back', label: 'Been before', test: /adjust|extended|follow|break|return|maintenance/i },
  { id: 'one', label: 'No adjusting', test: /desk|posture|run|check|gait/i },
];
export const OTHER_GROUP = 'Also';

/** From 900 px the booking comes in from the right; the summary hangs from the same black line as the page. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'side',
  picker: 'rows',
};
