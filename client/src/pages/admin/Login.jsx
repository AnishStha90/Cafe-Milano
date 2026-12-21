import { useCallback, useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, RefreshCw } from 'lucide-react';
import { getCaptcha } from '../../services/authService.js';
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
  const [captcha, setCaptcha] = useState({ token: '', svg: '', loading: true });
  const [answer, setAnswer] = useState('');

  const newCaptcha = useCallback(() => {
    setAnswer('');
    setCaptcha((c) => ({ ...c, loading: true }));
    getCaptcha()
      .then((d) => setCaptcha({ token: d.token, svg: d.svg, loading: false }))
      .catch((err) => {
        setCaptcha({ token: '', svg: '', loading: false });
        setError(err.normalised?.message || 'Could not load the security check.');
      });
  }, []);

  useEffect(() => {
    if (!admin) newCaptcha();
  }, [admin, newCaptcha]);

  if (admin) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login({ ...form, captchaToken: captcha.token, captchaAnswer: answer });
      navigate(location.state?.from || '/admin', { replace: true });
    } catch (err) {
      setError(err.normalised?.message || 'Sign in failed');
      // Every captcha can be used once, so show a fresh one after any failed attempt.
      newCaptcha();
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
          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-strong">Security check</span>
            <div className="flex items-stretch gap-2">
              {captcha.svg ? (
                <div
                  className="h-[62px] w-[182px] shrink-0 overflow-hidden border border-espresso/15 bg-[#f7f1e8]"
                  role="img"
                  aria-label="Security check image. If you cannot read it, choose New image."
                  // The SVG is drawn by our own API (svg-captcha) from random characters, never from user input.
                  dangerouslySetInnerHTML={{ __html: captcha.svg }}
                />
              ) : (
                <div className="grid h-[62px] w-[182px] shrink-0 place-items-center border border-espresso/15 bg-[#f7f1e8] text-xs text-muted">
                  {captcha.loading ? 'Loading…' : 'Unavailable'}
                </div>
              )}
              <button type="button" onClick={newCaptcha} disabled={captcha.loading} className="inline-flex items-center gap-1.5 border border-espresso/15 px-3 text-xs text-muted-strong hover:border-espresso disabled:opacity-50">
                <RefreshCw className={`h-3.5 w-3.5 ${captcha.loading ? 'animate-spin' : ''}`} aria-hidden="true" /> New image
              </button>
            </div>
            <label className="mt-3 block">
              <span className="sr-only">Type the characters shown in the image</span>
              <input
                className={inputClass}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type the characters you see"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={10}
                required
              />
            </label>
            <span className="mt-1 block text-xs text-muted">Not case-sensitive.</span>
          </div>
          <Notice>{error}</Notice>
          <AButton type="submit" variant="red" className="w-full" disabled={busy}>
            <Lock className="h-4 w-4" aria-hidden="true" /> {busy ? 'Signing in…' : 'Sign in'}
          </AButton>
        </form>
      </div>
    </div>
  );
}
