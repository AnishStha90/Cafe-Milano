import { useEffect } from 'react';
import useForm from '../../hooks/useForm.js';
import { rules } from '../../utils/validators.js';
import { submitBusinessEnquiry } from '../../services/formsService.js';
import { useContent } from '../../content/ContentContext.jsx';
import { BUSINESS_TYPES } from '../../content/constants.js';
import { Honeypot, SelectField, TextArea, TextField } from './Field.jsx';
import FormStatus from './FormStatus.jsx';
import SubmitButton from './SubmitButton.jsx';
import cn from '../../utils/cn.js';

const initialValues = { fullName: '', companyName: '', email: '', phone: '', enquiryType: '', message: '', website: '' };
const schema = {
  fullName: [rules.required('Full name'), rules.minLength('Full name', 2), rules.maxLength('Full name', 100)],
  companyName: [rules.maxLength('Company name', 150)],
  email: [rules.email()],
  phone: [rules.phone()],
  enquiryType: [rules.required('Enquiry type')],
  message: [rules.required('Message'), rules.minLength('Message', 10), rules.maxLength('Message', 3000)],
};

export default function BusinessEnquiryForm({ dark = false, presetType, className }) {
  const { business } = useContent();
  const options = BUSINESS_TYPES.map((value) => ({ value, label: business.categories[value]?.label || value }));
  const { values, errors, status, message, handleChange, handleBlur, handleSubmit, setField } = useForm({
    initialValues,
    schema,
    onSubmit: submitBusinessEnquiry,
  });

  useEffect(() => {
    if (presetType) setField('enquiryType', presetType);
  }, [presetType, setField]);

  const field = (name) => ({ name, value: values[name], onChange: handleChange, onBlur: handleBlur, error: errors[name], dark });

  return (
    <form noValidate onSubmit={handleSubmit} className={cn('relative grid gap-x-8 gap-y-8 sm:grid-cols-2', dark && 'on-dark', className)}>
      <Honeypot value={values.website} onChange={handleChange} />
      <TextField label="Full name" required autoComplete="name" {...field('fullName')} />
      <TextField label="Company name" autoComplete="organization" {...field('companyName')} />
      <TextField label="Email" type="email" required autoComplete="email" inputMode="email" {...field('email')} />
      <TextField label="Phone" type="tel" autoComplete="tel" inputMode="tel" {...field('phone')} />
      <SelectField label="Enquiry type" required options={options} className="sm:col-span-2" {...field('enquiryType')} />
      <TextArea label="Message" required className="sm:col-span-2" placeholder="Tell us a little about your business and what you are looking for." {...field('message')} />
      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className={cn('max-w-sm text-xs leading-relaxed', dark ? 'text-cream/60' : 'text-muted-strong')}>
          We use your details only to respond to this enquiry.
        </p>
        <SubmitButton status={status}>Send Enquiry</SubmitButton>
      </div>
      <FormStatus status={status} message={message} dark={dark} className="sm:col-span-2" />
    </form>
  );
}
