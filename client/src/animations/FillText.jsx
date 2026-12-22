import { Fragment } from 'react';

/** Paragraph whose words light up one after another as it is scrolled into view (see useReveal). */
export default function FillText({ children, className }) {
  const words = String(children ?? '').split(/\s+/).filter(Boolean);
  return (
    <p data-reveal="fill" className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span data-word>{word}</span>{' '}
        </Fragment>
      ))}
    </p>
  );
}
