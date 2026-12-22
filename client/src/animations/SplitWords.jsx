import { Fragment } from 'react';
import cn from '../utils/cn.js';
import { parseTitle } from '../content/utils.js';

/**
 * Renders headline parts as individually masked words for word-by-word reveals.
 * `parts` accepts a string with *accent* markers, or an array of strings and `{ text, accent }` objects
 * (accent → italic serif highlight).
 * Screen readers get the full sentence once via aria-label.
 */
export default function SplitWords({ parts, as: Tag = 'h2', className, accentClassName = 'italic-accent', lineBreakAfterFirst = false, ...rest }) {
  const list = parseTitle(parts);
  const label = list.map((p) => (typeof p === 'string' ? p : p.text)).join(' ');

  return (
    <Tag className={className} aria-label={label} {...rest}>
      {list.map((part, i) => {
        const text = typeof part === 'string' ? part : part.text;
        const accent = typeof part === 'object' && part.accent;
        return (
          <Fragment key={i}>
            <span aria-hidden="true" className={cn(accent && accentClassName)}>
              {text.split(' ').map((word, j, arr) => (
                <Fragment key={j}>
                  <span className="inline-block overflow-hidden px-[0.12em] pb-[0.08em] align-bottom -mx-[0.12em] -mb-[0.08em]">
                    <span className="word-inner inline-block will-change-transform">{word}</span>
                  </span>
                  {j < arr.length - 1 && ' '}
                </Fragment>
              ))}
            </span>
            {i < list.length - 1 && (lineBreakAfterFirst && i === 0 ? <br /> : ' ')}
          </Fragment>
        );
      })}
    </Tag>
  );
}
