import Seo from '../components/ui/Seo.jsx';
import Hero from '../components/sections/home/Hero.jsx';
import Introduction from '../components/sections/home/Introduction.jsx';
import CoffeeCollection from '../components/sections/home/CoffeeCollection.jsx';
import ExperienceTeaser from '../components/sections/home/ExperienceTeaser.jsx';
import WhyChoose from '../components/sections/home/WhyChoose.jsx';
import GalleryPreview from '../components/sections/home/GalleryPreview.jsx';
import BusinessEnquiry from '../components/sections/BusinessEnquiry.jsx';
import FinalCta from '../components/sections/FinalCta.jsx';
import Ticker from '../components/ui/Ticker.jsx';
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
      <Ticker items={['100% Nepalese Coffee', 'Espresso', 'Carefully Selected', 'Experience Center', 'Wholesale', 'Crafted With Care']} />
      <Introduction />
      <CoffeeCollection />
      <Ticker tone="sand" baseVelocity={1.8} items={['Coming Soon', 'Experience Center', 'Taste', 'Brew', 'Learn', 'Gather']} />
      <ExperienceTeaser />
      <WhyChoose />
      <Ticker tone="dark" baseVelocity={-1.6} items={['Discover', 'Cafe Milano', 'Espresso', 'Crafted With Care', 'Share a Cup', '100% Nepalese Coffee']} />
      <GalleryPreview />
      <BusinessEnquiry id="home-business-enquiry" />
      <FinalCta />
    </>
  );
}
