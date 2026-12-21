import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import SplitWords from '../animations/SplitWords.jsx';
import { useContent } from '../content/ContentContext.jsx';

export default function NotFound() {
  const { notFound: t } = useContent();
  return (
    <section className="grid min-h-[80vh] place-items-center bg-cream px-5 pb-20 pt-36 text-center">
      <Seo title="Page not found" noindex />
      <div>
        <p className="eyebrow text-coffee-brown">{t.eyebrow}</p>
        <SplitWords as="h1" parts={t.title} className="display-lg mt-6 text-espresso" accentClassName="italic-accent text-coffee-brown" />
        <p className="mx-auto mt-6 max-w-md text-muted-strong">{t.text}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to={t.primary.to}>{t.primary.label}</Button>
          <Button to={t.secondary.to} variant="outline-dark">{t.secondary.label}</Button>
        </div>
      </div>
    </section>
  );
}
