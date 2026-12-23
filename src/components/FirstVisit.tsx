import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Clauses } from './Clauses';
import { Line } from './Line';
import { Photo } from './Photo';

interface FirstVisitProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** What happens, in order: five plain words hanging on the left of the line, one very large photograph on its right. */
export function FirstVisit({ values, services, business, onBook }: FirstVisitProps) {
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const photo = values['first.photo'];
  return (
    <section id="first" className="first" aria-labelledby="first-title">
      <Line />
      <div className="first__head">
        <h2 id="first-title">
          <Clauses text={values['first.title']} />
        </h2>
        {service && (
          <p>
            <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
            <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, business?.locale ?? 'en-US')}.{' '}
            <a href="#book" onClick={bookLink(onBook, service.id)}>
              Book a {service.name}
            </a>
          </p>
        )}
      </div>
      {photo && <Photo image={photo} className="first__photo" sizes="(max-width: 699px) 92vw, 62vw" />}
      <ol className="first__moments" role="list">
        {values['first.moments'].map((m, i) => (
          <li key={i}>
            <h3>{m.title}</h3>
            {m.when && <p className="first__when">{m.when}</p>}
            {m.text && <p>{m.text}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
