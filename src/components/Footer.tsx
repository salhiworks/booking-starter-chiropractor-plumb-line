import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { NAV } from '../lib/nav';
import { Line } from './Line';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** Where the string stops. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="end">
      <Line className="end__line" />
      {values['footer.tagline'] && <p className="end__tagline">{values['footer.tagline']}</p>}
      <nav className="end__nav" aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
          </li>
        </ul>
      </nav>
      <div className="end__small">
        <p>
          © {YEAR} {name}
        </p>
        <a href="/admin/">Owner login</a>
        <Disclosure values={values} />
      </div>
    </footer>
  );
}
