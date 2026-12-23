import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Line } from './Line';
import { Photo } from './Photo';

/** Black: the empty table, its middle on the line, and what nobody here will tell you. */
export function StraightTalk({ values }: { values: SiteValues }) {
  const photo = values['straight.photo'];
  return (
    <section id="straight" className="straight" aria-labelledby="straight-title">
      {photo && (
        <Photo image={photo} className="straight__photo" sizes="(max-width: 699px) 100vw, 130vw" small={{ key: '/photos/table-tall-780.webp', media: '(max-width: 699px)', sizes: '100vw' }} />
      )}
      <Line />
      <div className="straight__say">
        <h2 id="straight-title">
          <Emphasis text={values['straight.title']} />
        </h2>
        <dl>
          {values['straight.lines'].map((l, i) => (
            <div key={i}>
              <dt>{l.said}</dt>
              <dd>{l.instead}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
