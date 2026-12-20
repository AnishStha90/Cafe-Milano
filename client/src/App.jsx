import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import PageLoader from './components/ui/PageLoader.jsx';

// Secondary pages and the admin area are code-split.
const About = lazy(() => import('./pages/About.jsx'));
const OurCoffee = lazy(() => import('./pages/OurCoffee.jsx'));
const CoffeeDetail = lazy(() => import('./pages/CoffeeDetail.jsx'));
const ExperienceCenter = lazy(() => import('./pages/ExperienceCenter.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const AdminApp = lazy(() => import('./pages/admin/AdminApp.jsx'));

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="our-coffee" element={<OurCoffee />} />
        <Route path="our-coffee/:slug" element={<CoffeeDetail />} />
        <Route path="experience-center" element={<ExperienceCenter />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route
        path="admin/*"
        element={
          <Suspense fallback={<PageLoader />}>
            <AdminApp />
          </Suspense>
        }
      />
    </Routes>
  );
}
