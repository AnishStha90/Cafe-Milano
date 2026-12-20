import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock } from 'lucide-react';
import Logo from '../../components/ui/Logo.jsx';
import Seo from '../../components/ui/Seo.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { AButton, Notice, inputClass } from '../../components/admin/ui.jsx';

export default function Login() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (admin) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(form);
      navigate(location.state?.from || '/admin', { replace: true });
    } catch (err) {
      setError(err.normalised?.message || 'Sign in failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-espresso px-5 py-16">
      <Seo title="Admin sign in" noindex />
      <div className="w-full max-w-md bg-cream p-8 sm:p-10">
        <Logo className="mx-auto w-[180px]" />
        <h1 className="mt-8 text-center font-display text-2xl text-espresso">Admin sign in</h1>
        <p className="mt-2 text-center text-sm text-muted-strong">Manage enquiries, subscriptions and website content.</p>
        <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-strong">Email</span>
            <input type="email" autoComplete="username" required className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-strong">Password</span>
            <span className="relative block">
              <input type={show ? 'text' : 'password'} autoComplete="current-password" required className={`${inputClass} pr-11`} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-muted-strong">
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </span>
          </label>
          <Notice>{error}</Notice>
          <AButton type="submit" variant="red" className="w-full" disabled={busy}>
            <Lock className="h-4 w-4" aria-hidden="true" /> {busy ? 'Signing in…' : 'Sign in'}
          </AButton>
        </form>
      </div>
    </div>
  );
}
