import type { SiteValues } from '../lib/content';
import { Clauses } from './Clauses';
import { Line } from './Line';
import { Photo } from './Photo';

/** Questions on the left of the line, answers on its right. Above them one real-looking vertebra: the line goes through it. */
export function Questions({ values }: { values: SiteValues }) {
  const photo = values['questions.photo'];
  return (
    <section id="questions" className="ask" aria-labelledby="questions-title">
      <Line />
      <div className="ask__top">
        {photo && <Photo image={photo} className="ask__photo" sizes="(max-width: 699px) 110vw, 760px" />}
        <h2 id="questions-title">
          <Clauses text={values['questions.title']} />
        </h2>
      </div>
      <dl>
        {values['questions.items'].map((q, i) => (
          <div key={i}>
            <dt>{q.question}</dt>
            <dd>{q.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
