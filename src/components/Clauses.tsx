import { Fragment } from 'react';
import { Emphasis } from './Emphasis';

/** A heading that breaks after its comma first, so each half stays together: "The longer the string, / the longer the visit." */
export function Clauses({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=,)\s+/).map((part, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="clause">
            <Emphasis text={part} />
          </span>
        </Fragment>
      ))}
    </>
  );
}
