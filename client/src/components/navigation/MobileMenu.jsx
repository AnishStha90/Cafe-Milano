import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import Button from '../ui/Button.jsx';
import BrandIcon from '../ui/BrandIcons.jsx';
import { useContent } from '../../content/ContentContext.jsx';
import { socialLinks } from '../../content/utils.js';
import { ease } from '../../animations/variants.js';
import cn from '../../utils/cn.js';
import MenuLink from './MenuLink.jsx';

export default function MobileMenu({ onClose }) {
  const panelRef = useRef(null);
  const { general, contact } = useContent();
  const { navigation, businessCta } = general;

  // Lock scroll, close on Escape, keep focus inside the dialog.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const panel = panelRef.current;
    panel?.querySelector('button')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel) {
        const focusables = panel.querySelectorAll('a, button');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="grain fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-espresso text-cream"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.7, ease } }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.5, ease } }}
    >
      <div className="container-editorial flex h-20 shrink-0 items-center justify-between">
        <Logo className="w-[140px]" />
        <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center">
          <X aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-editorial flex flex-1 flex-col justify-center py-8">
        <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } }}>
          {navigation.map((item, i) => (
            <motion.li key={i} variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }} className="border-b border-cream/10">
              <MenuLink
                to={item.to}
                onClick={onClose}
                className={({ isActive }) => cn('flex items-baseline gap-4 py-4 font-display text-[2rem] leading-none sm:text-5xl', isActive ? 'text-white' : 'text-cream/75')}
              >
                {({ isActive }) => (
                  <>
                    <span className={cn('font-ui text-xs tracking-widest', isActive ? 'text-milano-red' : 'text-sand/60')}>0{i + 1}</span>
                    <span className={cn(isActive && 'italic-accent')}>{item.label}</span>
                  </>
                )}
              </MenuLink>
            </motion.li>
          ))}
        </motion.ul>
      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.6, duration: 0.6 } }}
        className="container-editorial flex flex-col gap-6 pb-10 sm:flex-row sm:items-center sm:justify-between"
      >
        <Button to={businessCta.to} onClick={onClose} className="w-full sm:w-auto">{businessCta.label}</Button>
        <ul className="flex gap-2" aria-label="Social media">
          {socialLinks(contact).map((s) => (
            <li key={s.label}>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center border border-cream/20 hover:border-cream">
                  <BrandIcon name={s.icon} />
                </a>
              ) : (
                <span title={`${s.label} — link coming soon`} className="grid h-11 w-11 place-items-center border border-cream/10 text-cream/40">
                  <BrandIcon name={s.icon} />
                  <span className="sr-only">{s.label} (coming soon)</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
