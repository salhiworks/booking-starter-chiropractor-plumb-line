import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { Line } from './Line';
import { Photo } from './Photo';

/**
 * Six places, at their true height on the standing figure. `y` is a share of her height, `x` a share of the
 * picture's width from the spine (minus is her left): measured on the photograph, so a new figure needs new numbers.
 */
const PLACES = [
  { id: 'neck', label: 'Neck', side: 'l', x: -0.02, y: 0.15 },
  { id: 'shoulders', label: 'Shoulders', side: 'r', x: 0.31, y: 0.217 },
  { id: 'mid', label: 'Mid back', side: 'l', x: -0.03, y: 0.297 },
  { id: 'low', label: 'Low back', side: 'r', x: 0.03, y: 0.404 },
  { id: 'hip', label: 'Hip', side: 'l', x: -0.31, y: 0.508 },
  { id: 'knee', label: 'Knee', side: 'r', x: 0.145, y: 0.716 },
] as const;
type Place = (typeof PLACES)[number]['id'];

/**
 * "Where is it?": the visitor presses a part of the body and reads what a first visit looks at.
 * The answer lives in this component's state and nowhere else: not in the URL, not in the booking note.
 */
export function Where({ values, services, onBook }: { values: SiteValues; services: Resource<Service[]>; onBook: StartBooking }) {
  const [place, setPlace] = useState<Place>('low');
  const chosen = PLACES.find((p) => p.id === place) ?? PLACES[3];
  const [left, right] = values['where.title'].split('|').map((s) => s.trim());
  const first = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const figure = values['where.figure'];
  return (
    <section id="where" className="where" aria-labelledby="where-title">
      <span className="where__thread" aria-hidden="true" />
      <Line />
      <h2 id="where-title" className={`split${right ? '' : ' split--one'}`}>
        <span>{left}</span> {right && <span>{right}</span>}
      </h2>
      <div className="where__body">
        {figure && <Photo image={figure} className="where__figure" sizes="(max-width: 699px) 210px, 320px" />}
        <fieldset className="where__places">
          <legend className="sr-only">Press where it bothers you</legend>
          {PLACES.map((p) => (
            <label key={p.id} className={`place place--${p.side}`} style={{ '--px': Math.abs(p.x), '--py': p.y } as CSSProperties}>
              <input type="radio" name="place" value={p.id} checked={place === p.id} onChange={() => setPlace(p.id)} />
              <span className="place__pin" aria-hidden="true" />
              <span className="place__word">{p.label}</span>
            </label>
          ))}
        </fieldset>
        <div className="where__say" style={{ '--at': chosen.y } as CSSProperties}>
          <div aria-live="polite">
            <h3>{chosen.label}</h3>
            <p>{values[`where.${chosen.id}`]}</p>
          </div>
          <a className="go" href="#book" onClick={bookLink(onBook, first?.id)}>
            {first ? `Book a ${first.name}` : values['hero.cta']}
          </a>
          <p className="where__private">What you press stays on this page. It isn’t saved or sent.</p>
        </div>
        <div className="where__stop">
          <h3>{values['where.stopTitle']}</h3>
          <p>{values['where.stopNow']}</p>
          {values['where.stopDoctor'] && <p>{values['where.stopDoctor']}</p>}
        </div>
      </div>
    </section>
  );
}
