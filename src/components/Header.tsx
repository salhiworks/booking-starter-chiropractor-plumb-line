import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/** The name hangs on the left of the line, the page's sections on the right, Book at the far end. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader(24);
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  return (
    <header className={`bar${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="bar__name" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`} onClick={() => setOpen(false)}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="bar__nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a
        className="go bar__book"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        {values['hero.cta']}
      </a>
      <button type="button" className="bar__toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span className="bar__lines" aria-hidden="true" />
        <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
      </button>
      <nav id="phone-menu" className="menu" aria-label="All sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
