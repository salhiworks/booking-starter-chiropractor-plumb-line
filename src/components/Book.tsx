import type { CSSProperties } from 'react';
import { formatClockTime, todayInTimeZone } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import { widthInEms } from '../lib/lines';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Line } from './Line';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

const day = (date: string, locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));

/**
 * #book: the next time that is really free for a first visit, as large as it fits, the day on the left of the line
 * and the hour on its right. Every Book button lands here while online booking is off, and then it says how instead.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const open = ready && business.status === 'ready' ? business.data : null;
  const first = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const next = useNextTime(open, first);
  const last = open ? lastStep(open.policies.autoConfirm) : null;

  let when: { day: string; date: string; time: string } | null = null;
  if (open && next) {
    const today = next.date === todayInTimeZone(open.timezone);
    when = {
      day: today ? 'Today' : day(next.date, open.locale, { weekday: 'short' }),
      date: day(next.date, open.locale, { weekday: 'long', month: 'long', day: 'numeric' }),
      time: formatClockTime(next.slot.time, open.locale),
    };
  }

  return (
    <section id="book" className="next" aria-labelledby="book-title">
      <Line />
      <div className={`next__in${when ? '' : ' next__in--quiet'}`}>
        <h2 id="book-title">{when || !ready ? <Emphasis text={values['book.title']} /> : 'Pick a day. The calendar shows what’s free.'}</h2>
        {when && (
          <p className="next__when" style={{ '--day': widthInEms(when.day), '--time': widthInEms(when.time) } as CSSProperties}>
            <span className="sr-only">
              {when.date}, {when.time}
            </span>
            <span aria-hidden="true">{when.day}</span>
            <span aria-hidden="true">{when.time}</span>
          </p>
        )}
        {when && (
          <p className="next__date" aria-hidden="true">
            {when.date}
          </p>
        )}
        {ready ? (
          <div className="next__say">
            {when && values['book.intro'] && <p>{values['book.intro']}</p>}
            <p className="next__go">
              <a className="go go--big go--turned" href="#book" onClick={bookLink(onBook, first?.id)}>
                {first ? `Book a ${first.name}` : values['hero.cta']}
              </a>
              {first && (
                <a className="next__all" href="#book" onClick={bookLink(onBook)}>
                  Book another visit
                </a>
              )}
            </p>
            {last && <p className="next__last">{last.text}</p>}
          </div>
        ) : (
          <div className="next__say">
            <BookingFallback business={business} services={services} onRetry={onRetry} />
          </div>
        )}
      </div>
    </section>
  );
}
