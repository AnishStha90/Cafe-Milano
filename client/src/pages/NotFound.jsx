import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-cream px-5 pb-20 pt-36 text-center">
      <Seo title="Page not found" noindex />
      <div>
        <p className="eyebrow text-coffee-brown">Error 404</p>
        <h1 className="display-lg mt-6 text-espresso">
          This cup is <span className="italic-accent text-coffee-brown">empty.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted-strong">The page you are looking for has moved or no longer exists.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/">Back to Home</Button>
          <Button to="/our-coffee" variant="outline-dark">Our Coffee</Button>
        </div>
      </div>
    </section>
  );
}
