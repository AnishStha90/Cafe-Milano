import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Building2, Image, Inbox, Mail, Package } from 'lucide-react';
import { getStats } from '../../services/adminService.js';
import { Card, Notice, PageTitle, Spinner, StatusPill } from '../../components/admin/ui.jsx';
import { formatDate, titleCase } from '../../utils/format.js';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getStats().then(setData).catch((e) => setError(e.normalised?.message));
  }, []);

  if (error) return <Notice>{error}</Notice>;
  if (!data) return <Spinner />;
  const { stats, recent } = data;

  const tiles = [
    { label: 'Contact enquiries', value: stats.contactEnquiries.total, sub: `${stats.contactEnquiries.new} new`, to: '/admin/contact-enquiries', icon: Inbox },
    { label: 'Business enquiries', value: stats.businessEnquiries.total, sub: `${stats.businessEnquiries.new} new`, to: '/admin/business-enquiries', icon: Building2 },
    { label: 'Newsletter subscribers', value: stats.newsletterSubscribers, sub: 'Active', to: '/admin/newsletter-subscribers', icon: Mail },
    { label: 'Launch notifications', value: stats.launchNotifications, sub: 'Experience Center', to: '/admin/launch-notifications', icon: Bell },
    { label: 'Products', value: stats.products, sub: 'Coffee collection', to: '/admin/products', icon: Package },
    { label: 'Gallery images', value: stats.gallery, sub: 'Published & drafts', to: '/admin/gallery', icon: Image },
  ];

  return (
    <>
      <PageTitle title="Overview" description="A snapshot of enquiries, subscriptions and website content." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.label} to={t.to} className="group">
            <Card className="flex items-start justify-between p-6 transition-colors group-hover:border-espresso/30">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-strong">{t.label}</p>
                <p className="mt-3 font-display text-4xl">{t.value}</p>
                <p className="mt-1 text-sm text-muted-strong">{t.sub}</p>
              </div>
              <t.icon aria-hidden="true" className="h-5 w-5 text-coffee-brown" strokeWidth={1.5} />
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {[
          { title: 'Latest business enquiries', items: recent.business, to: '/admin/business-enquiries', name: (i) => i.fullName, meta: (i) => titleCase(i.enquiryType) },
          { title: 'Latest contact enquiries', items: recent.contact, to: '/admin/contact-enquiries', name: (i) => i.name, meta: (i) => i.subject || i.email },
        ].map((block) => (
          <Card key={block.title}>
            <div className="flex items-center justify-between border-b border-espresso/10 px-5 py-4">
              <h2 className="font-display text-lg">{block.title}</h2>
              <Link to={block.to} className="text-sm text-coffee-brown hover:underline">View all</Link>
            </div>
            {block.items.length === 0 ? (
              <p className="px-5 py-8 text-sm text-muted-strong">Nothing yet.</p>
            ) : (
              <ul className="divide-y divide-espresso/8">
                {block.items.map((i) => (
                  <li key={i.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{block.name(i)}</p>
                      <p className="truncate text-xs text-muted-strong">{block.meta(i)} · {formatDate(i.createdAt)}</p>
                    </div>
                    <StatusPill value={i.status} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
