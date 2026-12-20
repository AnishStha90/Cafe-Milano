import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import BrandIcon from '../ui/BrandIcons.jsx';
import { TextLink } from '../ui/Button.jsx';
import NewsletterForm from '../forms/NewsletterForm.jsx';
import { businessCta, navigation, placeholderText, site } from '../../config/site.js';

function ContactLine({ icon: Icon, label, value, href }) {
  return (
    <li className="flex items-start gap-3">
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sand/70" />
      <span>
        <span className="sr-only">{label}: </span>
        {value ? (
          href ? <a href={href} className="text-cream/85 hover:text-white">{value}</a> : <span className="text-cream/85">{value}</span>
        ) : (
          <span className="text-cream/50">{label} — {placeholderText.toLowerCase()}</span>
        )}
      </span>
    </li>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const { contact } = site;

  return (
    <footer className="grain relative overflow-hidden bg-espresso text-cream">
      <div className="container-editorial grid gap-14 pb-12 pt-20 md:pt-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="inline-block bg-cream px-5 py-4">
            <Logo className="w-[190px]" />
          </div>
          <p className="mt-8 max-w-sm text-[0.95rem] leading-relaxed text-cream/70">
            Cafe Milano brings carefully selected coffee and exceptional coffee experiences closer to Nepal.
          </p>
          <div className="mt-10 max-w-sm">
            <NewsletterForm />
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5 lg:col-start-5">
          <div>
            <h2 className="eyebrow mb-6 text-sand">Explore</h2>
            <ul className="space-y-3 text-[0.95rem]">
              {navigation.map((item) => (
                <li key={item.to}><Link to={item.to} className="text-cream/75 transition-colors hover:text-white">{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-6 text-sand">Coffee</h2>
            <ul className="space-y-3 text-[0.95rem]">
              <li><Link to="/our-coffee" className="text-cream/75 hover:text-white">Our Coffee</Link></li>
              <li><Link to="/our-coffee#collection" className="text-cream/75 hover:text-white">The Collection</Link></li>
              <li><Link to="/experience-center" className="text-cream/75 hover:text-white">Experience Center</Link></li>
              <li><Link to="/experience-center#notify" className="text-cream/75 hover:text-white">Launch Updates</Link></li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="eyebrow mb-6 text-sand">Business</h2>
            <p className="mb-5 text-[0.95rem] leading-relaxed text-cream/70">Wholesale, distribution and partnership enquiries are welcome.</p>
            <TextLink to={businessCta.to} dark>Enquire</TextLink>
          </div>
        </nav>

        <div className="lg:col-span-3 lg:col-start-10">
          <h2 className="eyebrow mb-6 text-sand">Contact</h2>
          <ul className="space-y-4 text-[0.92rem]">
            <ContactLine icon={MapPin} label="Address" value={contact.address || null} />
            <ContactLine icon={Mail} label="Email" value={contact.email} href={contact.email ? `mailto:${contact.email}` : undefined} />
            <ContactLine icon={Phone} label="Phone" value={contact.phone} href={contact.phone ? `tel:${contact.phone.replace(/\s/g, '')}` : undefined} />
          </ul>
          <ul className="mt-8 flex gap-2" aria-label="Social media">
            {site.social.map((s) => (
              <li key={s.label}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center border border-cream/20 transition-colors hover:border-milano-red hover:text-white">
                    <BrandIcon name={s.icon} />
                  </a>
                ) : (
                  <span title={`${s.label} — link coming soon`} className="grid h-10 w-10 place-items-center border border-cream/10 text-cream/40">
                    <BrandIcon name={s.icon} />
                    <span className="sr-only">{s.label} (coming soon)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-editorial">
        <div className="flex flex-col gap-4 border-t border-cream/10 py-8 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Cafe Milano. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-coffee-green" />
            {site.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
