import { Fragment, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ChevronRight, Lightbulb, Search } from 'lucide-react';
import { Card, PageTitle, inputClass } from '../../components/admin/ui.jsx';
import { ARTICLES, HELP_CATEGORIES, findArticle } from './help/articles.js';
import { listImageSlots } from '../../content/schema.js';
import { IMAGE_SIZES } from '../../content/imageSizes.js';

/** Renders **bold** inside help text. */
function Rich({ text }) {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part, i) => (part.startsWith('**') ? <strong key={i} className="font-semibold text-espresso">{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>));
}

function SizeTable() {
  const rows = [
    ...listImageSlots().map((s) => ({ where: `${s.page} → ${s.group}`, what: s.label, size: s.size })),
    { where: 'Products', what: 'Product photo', size: IMAGE_SIZES.product },
    { where: 'Gallery', what: 'Portrait image', size: IMAGE_SIZES.galleryPortrait },
    { where: 'Gallery', what: 'Landscape image', size: IMAGE_SIZES.galleryLandscape },
    { where: 'Gallery', what: 'Square image', size: IMAGE_SIZES.gallerySquare },
  ];
  return (
    <div className="my-5 overflow-x-auto border border-espresso/10">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-[#f4efe6] text-xs uppercase tracking-wider text-muted-strong">
          <tr>
            <th className="px-3 py-2 font-semibold">Where</th>
            <th className="px-3 py-2 font-semibold">Image</th>
            <th className="px-3 py-2 font-semibold">Best size (px)</th>
            <th className="px-3 py-2 font-semibold">Shape</th>
            <th className="px-3 py-2 font-semibold">Aim for</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-espresso/10">
              <td className="px-3 py-2 text-muted-strong">{r.where}</td>
              <td className="px-3 py-2">{r.what}</td>
              <td className="whitespace-nowrap px-3 py-2 font-medium">{r.size.width} × {r.size.height}</td>
              <td className="px-3 py-2 text-muted-strong">{r.size.shape}</td>
              <td className="whitespace-nowrap px-3 py-2 text-muted-strong">under {r.size.maxKb} KB</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ block }) {
  const [type, a, b] = block;
  switch (type) {
    case 'h':
      return <h2 className="mt-8 font-display text-xl text-espresso">{a}</h2>;
    case 'p':
      return <p className="mt-3 leading-relaxed text-espresso/85"><Rich text={a} /></p>;
    case 'ul':
      return <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-espresso/85">{a.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul>;
    case 'ol':
      return <ol className="mt-3 list-decimal space-y-1.5 pl-5 leading-relaxed text-espresso/85">{a.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ol>;
    case 'tip':
      return <p className="mt-4 flex gap-2 border-l-2 border-coffee-green bg-coffee-green/5 px-3 py-2 text-sm"><Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-coffee-green-deep" aria-hidden="true" /><span><Rich text={a} /></span></p>;
    case 'warn':
      return <p className="mt-4 flex gap-2 border-l-2 border-milano-red bg-milano-red/5 px-3 py-2 text-sm"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-milano-red-deep" aria-hidden="true" /><span><Rich text={a} /></span></p>;
    case 'sizes':
      return <SizeTable />;
    case 'link':
      return <Link to={b} className="mt-6 inline-flex min-h-10 items-center gap-2 bg-espresso px-4 text-sm text-cream hover:bg-coffee-brown">{a} <ChevronRight className="h-4 w-4" aria-hidden="true" /></Link>;
    default:
      return null;
  }
}

const articleText = (a) => [a.title, a.summary, ...a.body.flatMap((b) => (Array.isArray(b[1]) ? b[1] : [b[1] || '']))].join(' ').toLowerCase();

export function HelpIndex() {
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    return ARTICLES.filter((a) => {
      const text = articleText(a);
      return words.every((w) => text.includes(w));
    });
  }, [q]);

  const card = (a) => (
    <Link key={a.slug} to={`/admin/help/${a.slug}`} className="group flex items-center justify-between gap-4 border-t border-espresso/10 py-3 first:border-t-0">
      <span>
        <span className="block font-medium text-espresso group-hover:text-coffee-brown">{a.title}</span>
        <span className="block text-sm text-muted-strong">{a.summary}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
    </Link>
  );

  return (
    <>
      <PageTitle title="Help center" description="Step-by-step guides for running the Cafe Milano website." />
      <label className="relative mb-8 block max-w-xl">
        <span className="sr-only">Search the help center</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input className={`${inputClass} pl-9`} placeholder="Search, e.g. “map”, “logo size”, “password”" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>

      {results ? (
        <Card className="px-5 py-2">
          {results.length ? results.map(card) : <p className="py-4 text-sm text-muted-strong">No guides match “{q}”. Try a shorter word.</p>}
        </Card>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {HELP_CATEGORIES.map((c) => (
            <Card key={c.key} className="px-5 py-4">
              <h2 className="mb-2 font-display text-lg text-espresso">{c.title}</h2>
              {ARTICLES.filter((a) => a.category === c.key).map(card)}
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

export default function HelpArticle() {
  const { slug } = useParams();
  const article = findArticle(slug);
  if (!article) return <Navigate to="/admin/help" replace />;
  const related = ARTICLES.filter((a) => a.category === article.category && a.slug !== article.slug);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <article className="lg:col-span-8">
        <Link to="/admin/help" className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted-strong hover:text-espresso">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Help center
        </Link>
        <h1 className="font-display text-3xl text-espresso md:text-4xl">{article.title}</h1>
        <p className="mt-2 text-muted-strong">{article.summary}</p>
        <Card className="mt-6 p-6 md:p-8">
          {article.body.map((b, i) => <Block key={i} block={b} />)}
        </Card>
      </article>
      {related.length > 0 && (
        <aside className="lg:col-span-4 lg:pt-24">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-strong">Related guides</h2>
          <Card className="px-5 py-2">
            {related.map((a) => (
              <Link key={a.slug} to={`/admin/help/${a.slug}`} className="block border-t border-espresso/10 py-3 text-sm text-espresso first:border-t-0 hover:text-coffee-brown">{a.title}</Link>
            ))}
          </Card>
        </aside>
      )}
    </div>
  );
}
