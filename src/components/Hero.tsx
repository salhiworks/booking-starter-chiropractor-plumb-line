import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { hangingLines, widthInEms } from '../lib/lines';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import type { OpeningInfo } from '../lib/useOpening';
import { useSwing } from '../lib/useSwing';
import { Line } from './Line';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

/**
 * First screen. The headline hangs from the line: first line on its left, second beside it, the last one, the
 * heaviest, underneath. The photograph's right edge is the line itself, and the brass bob really hangs there.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const { rig, handle } = useSwing();
  const title = values['hero.title'].replace(/\*/g, '');
  const lines = hangingLines(title, title.length > 34 ? 5 : 3);
  const ems = lines.map(widthInEms);
  const last = lines.length - 1;
  const size = {
    '--first': ems[0],
    '--next': Math.max(...ems.slice(1, last), 1),
    '--last': ems[last],
    '--widest': Math.max(...ems),
    '--count': lines.length,
  } as CSSProperties;
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const photo = values['hero.photo'];
  const bob = values['hero.bob'];

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" style={size}>
      <div className="hero__hang">
        <h1 id="hero-title" className="hero__title">
          {lines.map((line, i) => (
            <span key={i} className={i === last ? 'hero__line hero__line--last' : i === 0 ? 'hero__line hero__line--first' : 'hero__line'}>
              {line}
              {i < last && ' '}
            </span>
          ))}
        </h1>
        {photo && <Photo image={photo} className="hero__photo" sizes="(max-width: 699px) 92vw, 48vw" priority />}
        <Line className="hero__tail" />
        {bob && (
          <div className="rig" ref={rig}>
            <span className="rig__string" aria-hidden="true" />
            <button type="button" className="rig__bob" aria-label="Nudge the plumb line" {...handle}>
              <Photo image={{ ...bob, alt: '' }} className="rig__photo" sizes="(max-width: 699px) 66px, 140px" priority />
            </button>
          </div>
        )}
      </div>
      <div className="hero__say">
        <Line />
        <p className="hero__intro">{values['hero.intro']}</p>
        <div className="hero__act">
          <a className="go go--big" href="#book" onClick={bookLink(onBook, service?.id)}>
            {values['hero.cta']}
          </a>
          <p className="hero__fact">
            {service ? (
              <>
                <span>{service.name},</span>{' '}
                <span>
                  <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, business?.locale ?? 'en-US')}
                </span>
              </>
            ) : (
              <a href="#services">Visits and prices</a>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
