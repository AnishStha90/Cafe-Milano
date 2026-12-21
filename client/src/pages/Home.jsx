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
import SectionBoundary from '../components/ui/SectionBoundary.jsx';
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
      <SectionBoundary name="Hero"><Hero /></SectionBoundary>
      <SectionBoundary name="Ticker"><Ticker items={tickers.first} /></SectionBoundary>
      <SectionBoundary name="Introduction"><Introduction /></SectionBoundary>
      <SectionBoundary name="CoffeeCollection"><CoffeeCollection /></SectionBoundary>
      <SectionBoundary name="Ticker"><Ticker tone="sand" baseVelocity={1.8} items={tickers.second} /></SectionBoundary>
      <SectionBoundary name="ExperienceTeaser"><ExperienceTeaser /></SectionBoundary>
      <SectionBoundary name="WhyChoose"><WhyChoose /></SectionBoundary>
      <SectionBoundary name="Ticker"><Ticker tone="dark" baseVelocity={-1.6} items={tickers.third} /></SectionBoundary>
      <SectionBoundary name="GalleryPreview"><GalleryPreview /></SectionBoundary>
      <SectionBoundary name="BusinessEnquiry"><BusinessEnquiry id="home-business-enquiry" /></SectionBoundary>
      <SectionBoundary name="FinalCta"><FinalCta /></SectionBoundary>
    </>
  );
}
