import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Line } from './Line';
import { Photo } from './Photo';

/** What to bring: an old pair of running shoes, hanging from the line by their own laces. */
export function Bring({ values }: { values: SiteValues }) {
  const photo = values['bring.photo'];
  return (
    <section id="bring" className="bring" aria-labelledby="bring-title">
      <Line />
      {photo && <Photo image={photo} className="bring__photo" sizes="(max-width: 699px) 300px, 480px" />}
      <div className="bring__say">
        <h2 id="bring-title">
          <Emphasis text={values['bring.title']} />
        </h2>
        <dl>
          {values['bring.items'].map((b, i) => (
            <div key={i}>
              <dt>{b.for}</dt>
              <dd>{b.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
