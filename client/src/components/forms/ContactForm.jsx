import useForm from '../../hooks/useForm.js';
import { rules } from '../../utils/validators.js';
import { submitContact } from '../../services/formsService.js';
import { Honeypot, TextArea, TextField } from './Field.jsx';
import FormStatus from './FormStatus.jsx';
import SubmitButton from './SubmitButton.jsx';

const initialValues = { name: '', email: '', phone: '', subject: '', message: '', website: '' };
const schema = {
  name: [rules.required('Name'), rules.minLength('Name', 2), rules.maxLength('Name', 100)],
  email: [rules.email()],
  phone: [rules.phone()],
  subject: [rules.maxLength('Subject', 150)],
  message: [rules.required('Message'), rules.minLength('Message', 10), rules.maxLength('Message', 3000)],
};

export default function ContactForm() {
  const { values, errors, status, message, handleChange, handleBlur, handleSubmit } = useForm({ initialValues, schema, onSubmit: submitContact });
  const field = (name) => ({ name, value: values[name], onChange: handleChange, onBlur: handleBlur, error: errors[name] });

  return (
    <form noValidate onSubmit={handleSubmit} className="relative grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <Honeypot value={values.website} onChange={handleChange} />
      <TextField label="Name" required autoComplete="name" {...field('name')} />
      <TextField label="Email" type="email" required autoComplete="email" inputMode="email" {...field('email')} />
      <TextField label="Phone" type="tel" autoComplete="tel" inputMode="tel" {...field('phone')} />
      <TextField label="Subject" {...field('subject')} />
      <TextArea label="Message" required className="sm:col-span-2" {...field('message')} />
      <div className="sm:col-span-2">
        <SubmitButton status={status} variant="dark">Send Message</SubmitButton>
      </div>
      <FormStatus status={status} message={message} className="sm:col-span-2" />
    </form>
  );
}
