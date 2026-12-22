import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import ScrollProgress from '../../animations/ScrollProgress.jsx';
import BrandLogoPopup from './BrandLogoPopup.jsx';
import Button from '../ui/Button.jsx';
import MobileMenu from './MobileMenu.jsx';
import useScrolled from '../../hooks/useScrolled.js';
import { useContent } from '../../content/ContentContext.jsx';
import cn from '../../utils/cn.js';
import MenuLink from './MenuLink.jsx';

// Routes whose hero is a dark full-bleed image: the navbar starts transparent with light text.
const DARK_HERO_ROUTES = ['/', '/about', '/our-coffee', '/experience-center'];

export default function Navbar() {
  const { pathname } = useLocation();
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState(false);
  const { general } = useContent();
  const navigation = general.navigation;
  const businessCta = general.businessCta;
  const overHero = DARK_HERO_ROUTES.includes(pathname) && !scrolled;

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn('fixed inset-x-0 top-0 z-50', overHero ? 'text-cream' : 'text-espresso')}
      >
        {/* The two backgrounds cross-fade, so only opacity changes as the page scrolls. */}
        <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-espresso/70 to-transparent transition-opacity duration-500', !overHero && 'opacity-0')} />
        <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 -z-10 bg-cream/95 shadow-[0_1px_0_rgb(38_24_17/0.08)] backdrop-blur-md transition-opacity duration-300', overHero && 'opacity-0')} />
        <nav aria-label="Main" className="container-editorial flex h-20 items-center justify-between gap-6 lg:h-24">
          <BrandLogoPopup compact={scrolled} className="w-[148px] shrink-0 lg:w-[178px]" />

          <ul className="hidden items-center gap-1 xl:flex">
            {navigation.map((item, idx) => (
              <li key={idx}>
                <MenuLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'group relative inline-flex min-h-11 items-center px-3.5 font-ui text-[0.74rem] font-semibold uppercase tracking-[0.16em] ',
                      isActive ? (overHero ? 'text-white' : 'text-espresso') : overHero ? 'text-cream/80 hover:text-white' : 'text-espresso/70 hover:text-espresso'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-3.5 bottom-2 h-px origin-left bg-milano-red transition-transform duration-500 ease-[var(--ease-editorial)]',
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        )}
                      />
                    </>
                  )}
                </MenuLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden md:block">
              <Button to={businessCta.to} variant="primary" className="min-h-11 px-5 py-3 text-[0.7rem]">
                {businessCta.label}
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center xl:hidden"
            >
              <Menu aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
        </nav>
        <ScrollProgress />
      </header>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
