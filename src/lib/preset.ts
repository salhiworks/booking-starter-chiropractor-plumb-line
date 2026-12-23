import type { Preset } from '@profitstudio/booking-engine';

/**
 * Plumb Chiropractic's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows,
 * and the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one visit for one patient with one chiropractor, in one room at one address. Its length
 * is the time in the room; the buffer after it is for notes and for changing the table.
 * WHAT A PRICE IS HERE: the price of that visit, paid at the practice. Never online, no plans, no series.
 * Descriptions say what a visit COVERS. They never promise a result and never ask for medical details.
 */
export const sitePreset = {
  id: 'chiropractor',
  label: 'Chiropractic Practice',
  terminology: { customer: 'patient', customers: 'patients', booking: 'visit', bookings: 'visits' },
  previewBusiness: {
    name: 'Sample Chiropractic Practice',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(303) 555-0171', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 20,
    minNoticeMinutes: 120,
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Early for tradespeople, two late evenings for people with desks, and a Saturday morning.
  workingHours: [
    { weekday: 1, start: '07:00', end: '15:00' },
    { weekday: 2, start: '11:00', end: '19:00' },
    { weekday: 3, start: '07:00', end: '15:00' },
    { weekday: 4, start: '11:00', end: '19:00' },
    { weekday: 5, start: '07:00', end: '13:00' },
    { weekday: 6, start: '08:00', end: '13:00' },
  ],
  services: [
    {
      name: 'First Visit',
      description: 'We talk, you move, we look. Treatment only if we both think it makes sense. Good for: anyone new here',
      durationMinutes: 60,
      bufferAfterMinutes: 20,
      priceCents: 11000,
      priceFrom: false,
    },
    {
      name: 'Adjustment',
      description: 'The short one. How you’ve been, what still sticks, hands on. Good for: people we’ve seen before',
      durationMinutes: 20,
      bufferAfterMinutes: 0,
      priceCents: 6000,
      priceFrom: false,
    },
    {
      name: 'Extended Session',
      description: 'The same, with time for two places instead of one. Good for: people we’ve seen before',
      durationMinutes: 40,
      bufferAfterMinutes: 0,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'Follow-up After a Break',
      description: 'Been a while? We look again before we touch anything. Good for: six months or more since your last visit',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 7500,
      priceFrom: false,
    },
    {
      name: 'Desk & Posture Session',
      description: 'Your chair, your screen, how you sit at three in the afternoon. No adjusting. Good for: anyone with a desk',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 9000,
      priceFrom: false,
    },
    {
      name: 'Runner’s Check',
      description: 'You walk, you jog, we look at hips, knees, feet and shoes. No adjusting. Good for: anyone who runs',
      durationMinutes: 40,
      bufferAfterMinutes: 20,
      priceCents: 9500,
      priceFrom: false,
    },
  ],
} satisfies Preset;
