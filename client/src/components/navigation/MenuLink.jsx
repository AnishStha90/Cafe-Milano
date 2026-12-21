import { NavLink } from 'react-router-dom';
import { isExternal, safeHref } from '../../content/utils.js';

/**
 * NavLink that also accepts full https:// links entered in the admin menu editor.
 * `className` and `children` may be functions of `{ isActive }`, as with NavLink.
 */
export default function MenuLink({ to, className, children, end, ...rest }) {
  const target = safeHref(to) || '/';
  if (isExternal(target)) {
    const state = { isActive: false, isPending: false };
    return (
      <a href={target} target="_blank" rel="noopener noreferrer" className={typeof className === 'function' ? className(state) : className} {...rest}>
        {typeof children === 'function' ? children(state) : children}
      </a>
    );
  }
  return (
    <NavLink to={target} end={end ?? target === '/'} className={className} {...rest}>
      {children}
    </NavLink>
  );
}
