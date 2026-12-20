import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SmoothScroll from '../animations/SmoothScroll.jsx';
import Navbar from '../components/navigation/Navbar.jsx';
import Footer from '../components/navigation/Footer.jsx';
import ScrollManager from './ScrollManager.jsx';
import PageLoader from '../components/ui/PageLoader.jsx';
import IntroLoader from '../animations/IntroLoader.jsx';
import CursorFollower from '../components/ui/CursorFollower.jsx';

export default function SiteLayout() {
  const { pathname } = useLocation();
  return (
    <SmoothScroll>
      <IntroLoader />
      <CursorFollower />
      <ScrollManager />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-espresso focus:px-4 focus:py-3 focus:text-cream">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageLoader />}>
          {/* key forces a fresh mount per route so scroll animations re-initialise cleanly */}
          <div key={pathname}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
