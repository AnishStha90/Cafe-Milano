import SplitWords from '../../animations/SplitWords.jsx';
import cn from '../../utils/cn.js';

export function Eyebrow({ children, className, dark = false, as: Tag = 'p' }) {
  return (
    <Tag className={cn('eyebrow flex items-center gap-3', dark ? 'text-sand' : 'text-coffee-brown', className)}>
      <span aria-hidden="true" className="inline-block h-px w-8 bg-milano-red" />
      {children}
    </Tag>
  );
}

/** `reveal={false}` when a parent scene animates the heading itself. */
export default function SectionHeading({ id, eyebrow, title, as = 'h2', size = 'display-lg', dark = false, className, titleClassName, align = 'left', reveal = true, children }) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <div data-reveal={reveal ? 'up' : undefined} className={cn('mb-6', align === 'center' && 'flex justify-center')}>
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        </div>
      )}
      <SplitWords
        as={as}
        id={id}
        parts={title}
        data-reveal={reveal ? 'words' : undefined}
        className={cn(size, dark ? 'text-cream' : 'text-espresso', titleClassName)}
        accentClassName={cn('italic-accent', dark ? 'text-sand' : 'text-milano-red')}
      />
      {children}
    </div>
  );
}
