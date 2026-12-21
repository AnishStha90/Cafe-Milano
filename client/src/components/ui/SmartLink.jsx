import { Link } from 'react-router-dom';
import { isExternal, safeHref } from '../../content/utils.js';

/** A link that accepts admin-edited targets: site paths use the router, full URLs open normally. */
export default function SmartLink({ to, children, ...rest }) {
  const target = safeHref(to) || '/';
  if (isExternal(target)) {
    const newTab = /^https?:/i.test(target);
    return (
      <a href={target} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={target} {...rest}>
      {children}
    </Link>
  );
}
