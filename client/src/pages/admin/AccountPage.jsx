import { useEffect, useState } from 'react';
import { Trash2, UserPlus } from 'lucide-react';
import api from '../../services/api.js';
import { changePassword } from '../../services/authService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { AButton, AField, Card, Notice, PageTitle, StatusPill, inputClass } from '../../components/admin/ui.jsx';

function PasswordForm() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
  const [state, setState] = useState({ type: '', text: '', errors: {} });
  const submit = async (e) => {
    e.preventDefault();
    try {
      const r = await changePassword(form);
      setState({ type: 'success', text: r.message, errors: {} });
      setForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setState({ type: 'error', text: err.normalised?.message, errors: err.normalised?.fieldErrors || {} });
    }
  };
  return (
    <Card className="p-6">
      <h2 className="font-display text-xl">Change password</h2>
      <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
        <AField label="Current password" error={state.errors.currentPassword}><input type="password" autoComplete="current-password" className={inputClass} value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} /></AField>
        <AField label="New password" error={state.errors.newPassword} hint="At least 10 characters, including a letter and a number."><input type="password" autoComplete="new-password" className={inputClass} value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} /></AField>
        <Notice type={state.type}>{state.text}</Notice>
        <AButton type="submit">Update password</AButton>
      </form>
    </Card>
  );
}

function Team() {
  const { admin } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'editor' });
  const [state, setState] = useState({ type: '', text: '', errors: {} });
  const load = () => api.get('/admin/users').then((r) => setUsers(r.data.items));
  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/users', form);
      setForm({ name: '', email: '', password: '', role: 'editor' });
      setState({ type: 'success', text: 'Team member added.', errors: {} });
      load();
    } catch (err) {
      setState({ type: 'error', text: err.normalised?.message, errors: err.normalised?.fieldErrors || {} });
    }
  };
  const remove = async (u) => {
    if (!window.confirm(`Remove ${u.email}?`)) return;
    await api.delete(`/admin/users/${u.id}`).catch((err) => setState({ type: 'error', text: err.normalised?.message, errors: {} }));
    load();
  };

  return (
    <Card className="p-6">
      <h2 className="font-display text-xl">Team</h2>
      <p className="mt-1 text-sm text-muted-strong">Admins can manage everything. Editors can manage content and enquiry statuses but cannot delete records or export data.</p>
      <ul className="mt-5 divide-y divide-espresso/8 border-y border-espresso/8">
        {users.map((u) => (
          <li key={u.id} className="flex items-center justify-between gap-3 py-3 text-sm">
            <div className="min-w-0"><p className="truncate font-medium">{u.name}</p><p className="truncate text-xs text-muted-strong">{u.email}</p></div>
            <div className="flex items-center gap-2">
              <StatusPill value={u.role} />
              {u.id !== admin.id && <AButton variant="danger" onClick={() => remove(u)} aria-label={`Remove ${u.email}`}><Trash2 className="h-4 w-4" /></AButton>}
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
        <AField label="Name" error={state.errors.name}><input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></AField>
        <AField label="Email" error={state.errors.email}><input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></AField>
        <AField label="Temporary password" error={state.errors.password}><input type="password" autoComplete="new-password" className={inputClass} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></AField>
        <AField label="Role"><select className={inputClass} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="editor">Editor</option><option value="admin">Admin</option></select></AField>
        <div className="sm:col-span-2"><Notice type={state.type}>{state.text}</Notice></div>
        <div className="sm:col-span-2"><AButton type="submit"><UserPlus className="h-4 w-4" aria-hidden="true" /> Add team member</AButton></div>
      </form>
    </Card>
  );
}

export default function AccountPage() {
  const { isAdmin } = useAuth();
  return (
    <>
      <PageTitle title="Account & team" />
      <div className="grid gap-6 lg:grid-cols-2">
        <PasswordForm />
        {isAdmin && <Team />}
      </div>
    </>
  );
}
