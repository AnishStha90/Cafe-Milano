import Seo from '../components/ui/Seo.jsx';
import Hero from '../components/sections/home/Hero.jsx';
import Introduction from '../components/sections/home/Introduction.jsx';
import CoffeeCollection from '../components/sections/home/CoffeeCollection.jsx';
import ExperienceTeaser from '../components/sections/home/ExperienceTeaser.jsx';
import WhyChoose from '../components/sections/home/WhyChoose.jsx';
import GalleryPreview from '../components/sections/home/GalleryPreview.jsx';
import BusinessEnquiry from '../components/sections/BusinessEnquiry.jsx';
import FinalCta from '../components/sections/FinalCta.jsx';
import { site } from '../config/site.js';

export default function Home() {
  return (
    <>
      <Seo
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: site.name,
          url: `${site.url}/`,
          description: site.description,
        }}
      />
      <Hero />
      <Introduction />
      <CoffeeCollection />
      <ExperienceTeaser />
      <WhyChoose />
      <GalleryPreview />
      <BusinessEnquiry id="home-business-enquiry" />
      <FinalCta />
    </>
  );
}
