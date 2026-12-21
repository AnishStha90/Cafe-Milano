import { ArrowRight, LoaderCircle } from 'lucide-react';
import useForm from '../../hooks/useForm.js';
import { rules } from '../../utils/validators.js';
import { subscribeNewsletter } from '../../services/formsService.js';
import { Honeypot } from './Field.jsx';
import FormStatus from './FormStatus.jsx';

const schema = { email: [rules.email()] };

export default function NewsletterForm({ label = 'Newsletter' }) {
  const { values, errors, status, message, handleChange, handleSubmit } = useForm({
    initialValues: { email: '', website: '', source: 'footer' },
    schema,
    onSubmit: subscribeNewsletter,
  });
  const busy = status === 'submitting';

  return (
    <form noValidate onSubmit={handleSubmit} className="relative">
      <Honeypot value={values.website} onChange={handleChange} />
      <label htmlFor="newsletter-email" className="eyebrow mb-3 block text-[0.66rem] text-sand">{label}</label>
      <div className="flex items-end border-b border-cream/25 focus-within:border-milano-red">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Your email address"
          value={values.email}
          onChange={handleChange}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'newsletter-error' : undefined}
          className="min-w-0 flex-1 bg-transparent py-3 text-cream placeholder:text-cream/45 focus:outline-none"
        />
        <button type="submit" disabled={busy} aria-label="Subscribe to the newsletter" className="grid h-11 w-11 place-items-center text-cream transition-colors hover:text-milano-red">
          {busy ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> : <ArrowRight className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
      {errors.email && <p id="newsletter-error" role="alert" className="mt-2 text-sm text-[#ff8a7a]">{errors.email}</p>}
      {status === 'success' && <FormStatus status={status} message={message} dark className="mt-4" />}
      {status === 'error' && !errors.email && <FormStatus status={status} message={message} dark className="mt-4" />}
    </form>
  );
}
