import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import cn from '../../utils/cn.js';
import { isExternal, safeHref } from '../../content/utils.js';
import SmartLink from './SmartLink.jsx';

const base =
  'group relative inline-flex min-h-12 items-center whitespace-nowrap justify-center gap-3 overflow-hidden px-7 py-3.5 font-ui text-[0.8rem] font-semibold uppercase tracking-[0.16em] focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60';

const variants = {
  // Red is reserved for primary actions.
  primary: 'bg-milano-red text-white',
  dark: 'bg-espresso text-cream',
  light: 'bg-cream text-espresso',
  'outline-light': 'border border-cream/40 text-cream',
  'outline-dark': 'border border-espresso/30 text-espresso',
};

// Fill that slides up on hover. Text colours stay readable on both, so nothing but the fill moves.
const fills = {
  primary: 'bg-milano-red-deep',
  dark: 'bg-coffee-brown',
  light: 'bg-sand',
  'outline-light': 'bg-cream/20',
  'outline-dark': 'bg-espresso/10',
};

export default function Button({ to, href, variant = 'primary', icon = true, className, children, ...rest }) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-y-100',
          fills[variant]
        )}
      />
      <span data-tactile-label className="relative inline-block">{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          className="relative h-4 w-4 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
        />
      )}
    </>
  );
  // Lift, press and label movement: animations/TactileButtons.jsx
  const tactile = { 'data-tactile': '' };
  const classes = cn(base, variants[variant], className);

  if (to) {
    const target = safeHref(to) || '/';
    if (isExternal(target)) {
      const newTab = /^https?:/i.test(target);
      return <a href={target} className={classes} {...tactile} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>{content}</a>;
    }
    return <Link to={target} className={classes} {...tactile} {...rest}>{content}</Link>;
  }
  if (href) return <a href={href} className={classes} {...tactile} {...rest}>{content}</a>;
  return <button className={classes} type="button" {...tactile} {...rest}>{content}</button>;
}

/** Understated editorial text link with an animated underline. */
export function TextLink({ to, children, className, dark = false }) {
  return (
    <SmartLink
      to={to}
      className={cn(
        'group inline-flex items-center gap-2 font-ui text-[0.78rem] font-semibold uppercase tracking-[0.18em]',
        dark ? 'text-cream' : 'text-espresso',
        className
      )}
    >
      <span className="relative pb-1">
        {children}
        <span className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-100 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-0" />
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-milano-red transition-transform delay-150 duration-500 group-hover:scale-x-100" />
      </span>
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
    </SmartLink>
  );
}
