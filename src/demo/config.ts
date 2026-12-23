import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'chiropractor-plumb-line',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@plumbchiro.example',
  referencePrefix: 'PC',
  sampleNotes: [
    'Coming straight from a job site. Is there somewhere to leave work boots?',
    'My brother is driving me and will wait outside.',
    'Is there bike parking on Larimer?',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Dana Whitlock', email: 'dana.whitlock@example.com', phone: '(303) 555-0112' },
    { name: 'Marcus Oyelaran', email: 'marcus.oyelaran@example.com', phone: '(303) 555-0127' },
    { name: 'Ruth Castellanos', email: 'ruth.castellanos@example.com', phone: '(720) 555-0134' },
    { name: 'Tom Brannigan', email: 'tom.brannigan@example.com', phone: '(303) 555-0141' },
    { name: 'Ivy Nakamura', email: 'ivy.nakamura@example.com', phone: '(720) 555-0156' },
    { name: 'Paul Sorensen', email: 'paul.sorensen@example.com', phone: '(303) 555-0163' },
    { name: 'Leila Haddad', email: 'leila.haddad@example.com', phone: '(303) 555-0175' },
    { name: 'Gus Petrakis', email: 'gus.petrakis@example.com', phone: '(720) 555-0182' },
    { name: 'Noor Rahimi', email: 'noor.rahimi@example.com', phone: '(303) 555-0190' },
    { name: 'Annie Kowalczyk', email: 'annie.kowalczyk@example.com', phone: '(720) 555-0198' },
  ],
};
