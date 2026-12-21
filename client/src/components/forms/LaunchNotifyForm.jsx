import { Check } from 'lucide-react';
import useForm from '../../hooks/useForm.js';
import { rules } from '../../utils/validators.js';
import { subscribeLaunch } from '../../services/formsService.js';
import { useContent } from '../../content/ContentContext.jsx';
import { Honeypot, TextField } from './Field.jsx';
import FormStatus from './FormStatus.jsx';
import SubmitButton from './SubmitButton.jsx';
import cn from '../../utils/cn.js';

const initialValues = { name: '', email: '', interests: [], website: '' };
const schema = { email: [rules.email()], name: [rules.maxLength('Name', 100)] };

export default function LaunchNotifyForm({ dark = true, showInterests = true }) {
  const { experience } = useContent();
  const { values, errors, status, message, handleChange, handleBlur, handleSubmit, setField } = useForm({
    initialValues,
    schema,
    onSubmit: subscribeLaunch,
  });

  const toggle = (value) =>
    setField('interests', values.interests.includes(value) ? values.interests.filter((v) => v !== value) : [...values.interests, value]);

  return (
    <form noValidate onSubmit={handleSubmit} className={cn('relative grid gap-8', dark && 'on-dark')}>
      <Honeypot value={values.website} onChange={handleChange} />
      <div className="grid gap-8 sm:grid-cols-2">
        <TextField label="Name" name="name" autoComplete="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={errors.name} dark={dark} />
        <TextField label="Email" name="email" type="email" required autoComplete="email" inputMode="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} dark={dark} />
      </div>
      {showInterests && (
        <fieldset>
          <legend className={cn('eyebrow mb-4 text-[0.66rem]', dark ? 'text-sand' : 'text-muted-strong')}>
            I’m interested in <span className="ml-1 normal-case tracking-normal opacity-70">(optional)</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {experience.planned.items.map((c) => {
              const on = values.interests.includes(c.value);
              return (
                <button
                  key={c.value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c.value)}
                  className={cn(
                    'inline-flex min-h-11 items-center gap-2 border px-4 py-2 font-ui text-xs font-medium tracking-wide transition-colors duration-300',
                    dark
                      ? on ? 'border-cream bg-cream text-espresso' : 'border-cream/30 text-cream/85 hover:border-cream/70'
                      : on ? 'border-espresso bg-espresso text-cream' : 'border-espresso/25 text-espresso hover:border-espresso'
                  )}
                >
                  {on && <Check aria-hidden="true" className="h-3.5 w-3.5" />}
                  {c.title}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className={cn('max-w-sm text-xs leading-relaxed', dark ? 'text-cream/60' : 'text-muted-strong')}>
          One email when we open. No spam, and you can ask us to remove you at any time.
        </p>
        <SubmitButton status={status}>Notify Me</SubmitButton>
      </div>
      <FormStatus status={status} message={message} dark={dark} />
    </form>
  );
}
