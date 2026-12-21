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
import { useContent } from '../content/ContentContext.jsx';
import { siteUrl } from '../config/site.js';

export default function Home() {
  const { general, home } = useContent();
  const { tickers } = home;
  return (
    <>
      <Seo
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: general.siteName,
          url: `${siteUrl}/`,
          description: general.seoDescription,
        }}
      />
      <Hero />
      <Ticker items={tickers.first} />
      <Introduction />
      <CoffeeCollection />
      <Ticker tone="sand" baseVelocity={1.8} items={tickers.second} />
      <ExperienceTeaser />
      <WhyChoose />
      <Ticker tone="dark" baseVelocity={-1.6} items={tickers.third} />
      <GalleryPreview />
      <BusinessEnquiry id="home-business-enquiry" />
      <FinalCta />
    </>
  );
}
