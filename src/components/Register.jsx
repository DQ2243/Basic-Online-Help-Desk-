import { useState } from 'react';

export default function Register({ onBack }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');

  function submit(e) {
    e.preventDefault();
    setError('');
    setOk('');
    if (!form.name || !form.email || !form.password) {
      setError('Please fill all required fields.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setOk('Account created. You can now sign in.');
  }

  return (
    <div className="auth">
      <div className="container auth-center container-sm">
        <div className="login-card p-4">
          <div className="login-header">
            <div className="brand-mark">O</div>
            <div>
              <h2>Create your account</h2>
              <p className="muted">Register to access Online Help Desk System</p>
            </div>
          </div>

          <form className="form" onSubmit={submit}>
            <div className="form-col">
              <label className="label form-label">Full name</label>
              <input className="input form-control" value={form.name} onChange={e=>setForm(s=>({ ...s, name: e.target.value }))} placeholder="Jane Doe" />
            </div>
            <div className="form-col">
              <label className="label form-label">Email</label>
              <input className="input form-control" type="email" value={form.email} onChange={e=>setForm(s=>({ ...s, email: e.target.value }))} placeholder="you@company.com" />
            </div>
            <div className="form-row">
              <div className="form-col" style={{minWidth: 220}}>
                <label className="label form-label">Password</label>
                <input className="input form-control" type="password" value={form.password} onChange={e=>setForm(s=>({ ...s, password: e.target.value }))} placeholder="••••••••" />
              </div>
              <div className="form-col" style={{minWidth: 220}}>
                <label className="label form-label">Confirm password</label>
                <input className="input form-control" type="password" value={form.confirm} onChange={e=>setForm(s=>({ ...s, confirm: e.target.value }))} placeholder="••••••••" />
              </div>
            </div>

            {error && <div className="error">{error}</div>}
            {ok && <div className="ok">{ok}</div>}

            <button className="btn btn-primary full w-100" type="submit">Create account</button>
            <button type="button" className="btn btn-outline-light full w-100" onClick={onBack}>Back to login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
