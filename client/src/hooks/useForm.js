import { useCallback, useState } from 'react';
import { validate } from '../utils/validators.js';

/**
 * Small form state machine: idle → submitting → success | error.
 * Merges client-side validation with field errors returned by the API.
 */
export default function useForm({ initialValues, schema, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const setField = useCallback((name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  }, []);

  const handleChange = useCallback((event) => {
    const { name, value, type, checked } = event.target;
    setField(name, type === 'checkbox' ? checked : value);
  }, [setField]);

  const handleBlur = useCallback((event) => {
    const { name } = event.target;
    if (!schema[name]) return;
    setValues((current) => {
      const fieldErrors = validate(current, { [name]: schema[name] });
      setErrors((e) => ({ ...e, [name]: fieldErrors[name] }));
      return current;
    });
  }, [schema]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;
    const clientErrors = validate(values, schema);
    setErrors(clientErrors);
    if (Object.values(clientErrors).some(Boolean)) {
      setStatus('error');
      setMessage('Please check the highlighted fields.');
      const first = event.currentTarget.querySelector('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setStatus('submitting');
    setMessage('');
    try {
      const result = await onSubmit(values);
      setStatus('success');
      setMessage(result?.message || 'Thank you. We have received your message.');
      setValues(initialValues);
    } catch (error) {
      const n = error.normalised || { message: 'Something went wrong. Please try again.' };
      setErrors(n.fieldErrors || {});
      setStatus('error');
      setMessage(n.message);
    }
  };

  const reset = () => {
    setStatus('idle');
    setMessage('');
  };

  return { values, errors, status, message, handleChange, handleBlur, handleSubmit, setField, reset };
}
