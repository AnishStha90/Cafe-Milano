import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import SmoothScroll from '../animations/SmoothScroll.jsx';
import TactileButtons from '../animations/TactileButtons.jsx';
import Navbar from '../components/navigation/Navbar.jsx';
import Footer from '../components/navigation/Footer.jsx';
import ScrollManager from './ScrollManager.jsx';
import PageLoader from '../components/ui/PageLoader.jsx';
import SectionBoundary from '../components/ui/SectionBoundary.jsx';
import IntroLoader from '../animations/IntroLoader.jsx';

export default function SiteLayout() {
  const { pathname } = useLocation();
  return (
    <SmoothScroll>
      <MotionConfig reducedMotion="user">
        <IntroLoader />
        <TactileButtons />
        <ScrollManager />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-espresso focus:px-4 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        <SectionBoundary name="Navbar">
          <Navbar />
        </SectionBoundary>
        <main id="main" tabIndex={-1} className="outline-none">
          <Suspense fallback={<PageLoader />}>
            {/* key forces a fresh mount per route so scroll animations re-initialise cleanly */}
            <div key={pathname}>
              <SectionBoundary name="Page" resetKey={pathname}>
                <Outlet />
              </SectionBoundary>
            </div>
          </Suspense>
        </main>
        <SectionBoundary name="Footer">
          <Footer />
        </SectionBoundary>
      </MotionConfig>
    </SmoothScroll>
  );
}
