import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel, splitDescription } from '../lib/services';
import { Clauses } from './Clauses';
import { Line } from './Line';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** Six fit side by side, two left of the line and four right. More than that hang one under the other, as on phones. */
const SIDE_BY_SIDE = 6;

/** The engine's services as tags on strings: the string is as long as the visit. Prices and lengths come from the engine. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? ordered(services.data) : [];
  return (
    <section id="services" className={`tags${list.length > SIDE_BY_SIDE ? ' tags--long' : ''}`} aria-labelledby="services-title">
      <div className="tags__beam">
        <Line />
        {values['services.note'] && <p>{values['services.note']}</p>}
        <h2 id="services-title">
          <Clauses text={values['services.title']} />
        </h2>
      </div>
      <div className="tags__wall">
        <Line />
        {services.status === 'loading' && (
          <div className="tags__wait" aria-busy="true">
            <span className="skeleton skeleton--block" />
          </div>
        )}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <div className="tags__wait">
            <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
              <p>We couldn’t load the visits just now.</p>
            </Notice>
          </div>
        )}
        {list.length > 0 && (
          <ul role="list" className="tags__list">
            {list.map((s) => {
              const { lead, goodFor } = splitDescription(s.description);
              return (
                <li key={s.id} className="tag" style={{ '--min': Math.min(120, Math.max(10, s.durationMinutes)) } as CSSProperties}>
                  <span className="tag__string" aria-hidden="true" />
                  <div className="tag__card">
                    <h3>{s.name}</h3>
                    <p className="tag__lead">{lead}</p>
                    {goodFor && (
                      <p className="tag__for">
                        <span className="sr-only">Good for: </span>
                        {goodFor}
                      </p>
                    )}
                    <p className="tag__price">
                      <strong>{priceLabel(s, locale)}</strong>
                      <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                      <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                    </p>
                    <a className="tag__book" href="#book" onClick={bookLink(onBook, s.id)}>
                      Book<span className="sr-only"> {s.name}</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
