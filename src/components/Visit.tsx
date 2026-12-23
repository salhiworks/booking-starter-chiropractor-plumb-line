import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Line } from './Line';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** The door on the line, the street to its right; the week's hours on its left. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="find" aria-labelledby="visit-title">
      <Line />
      <h2 id="visit-title">
        <Emphasis text={values['visit.title']} />
      </h2>
      {photo && <Photo image={photo} className="find__photo" sizes="(max-width: 699px) 92vw, 62vw" />}
      <div className="find__hours">
        <h3>Opening hours</h3>
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
      </div>
      <div className="find__contact">
        <Contact business={business} />
        {values['visit.note'] && <p className="find__note">{values['visit.note']}</p>}
      </div>
    </section>
  );
}
