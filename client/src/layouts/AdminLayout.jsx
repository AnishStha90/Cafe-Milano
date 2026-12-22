import { useState } from 'react';
import { NavLink, Outlet, Link, useMatch } from 'react-router-dom';
import { Bell, Building2, FileText, HelpCircle, Image, Inbox, LayoutDashboard, LogOut, Mail, Menu, Package, UserCog, X, ExternalLink } from 'lucide-react';
import Logo from '../components/ui/Logo.jsx';
import Seo from '../components/ui/Seo.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import cn from '../utils/cn.js';

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { group: 'Enquiries' },
  { to: '/admin/contact-enquiries', label: 'Contact', icon: Inbox },
  { to: '/admin/business-enquiries', label: 'Business', icon: Building2 },
  { group: 'Subscriptions' },
  { to: '/admin/newsletter-subscribers', label: 'Newsletter', icon: Mail },
  { to: '/admin/launch-notifications', label: 'Launch list', icon: Bell },
  { group: 'Content' },
  { to: '/admin/content', label: 'Website content', icon: FileText },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/gallery', label: 'Gallery', icon: Image },
  { group: 'Settings' },
  { to: '/admin/account', label: 'Account & team', icon: UserCog },
  { to: '/admin/help', label: 'Help center', icon: HelpCircle },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const wide = useMatch('/admin/content/:section'); // the editor needs room for its live preview

  const nav = (
    <nav aria-label="Admin" className="flex flex-1 flex-col gap-1 px-3 py-6">
      {NAV.map((item, i) =>
        item.group ? (
          <p key={i} className="eyebrow mt-5 px-3 pb-1 text-[0.58rem] text-sand/60">{item.group}</p>
        ) : (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              cn('flex min-h-10 items-center gap-3 px-3 text-sm transition-colors', isActive ? 'bg-cream/10 text-white' : 'text-cream/65 hover:bg-cream/5 hover:text-cream')
            }
          >
            <item.icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            {item.label}
          </NavLink>
        )
      )}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#f4efe6] font-sans text-espresso">
      <Seo title="Admin" noindex />
      <aside className={cn('fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-espresso text-cream transition-transform lg:translate-x-0', open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex items-center justify-between border-b border-cream/10 p-5">
          <div className="bg-cream px-3 py-2"><Logo className="w-[120px]" link={false} /></div>
          <button type="button" className="grid h-10 w-10 place-items-center lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
        </div>
        {nav}
        <div className="border-t border-cream/10 p-4 text-sm">
          <p className="truncate text-cream">{admin?.name}</p>
          <p className="truncate text-xs text-cream/55">{admin?.email} · {admin?.role}</p>
          <div className="mt-4 flex gap-2">
            <Link to="/" className="inline-flex min-h-9 flex-1 items-center justify-center gap-2 border border-cream/15 text-xs text-cream/80 hover:border-cream/40">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Site
            </Link>
            <button type="button" onClick={logout} className="inline-flex min-h-9 flex-1 items-center justify-center gap-2 border border-cream/15 text-xs text-cream/80 hover:border-milano-red hover:text-white">
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-espresso/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-espresso/10 bg-[#f4efe6]/95 px-5 backdrop-blur lg:hidden">
          <button type="button" onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
          <span className="font-display text-lg">Cafe Milano Admin</span>
        </header>
        <main className={cn('mx-auto px-5 py-8 lg:px-10 lg:py-12', wide ? 'max-w-[1760px]' : 'max-w-7xl')}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
