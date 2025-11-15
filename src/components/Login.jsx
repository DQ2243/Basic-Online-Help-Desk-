import { useState } from 'react';

export default function Login({ onSuccess, onCancel, onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Mock validation (frontend only)
    setTimeout(() => {
      setLoading(false);
      const allowedEmail = 'dawoodqureshi@gmail.com';
      const allowedPassword = 'abcd@1234';
      if (email.trim().toLowerCase() === allowedEmail && password === allowedPassword) {
        onSuccess({ email });
      } else {
        setError('Invalid credentials');
      }
    }, 600);
  }

  return (
    <div className="auth">
      <div className="container auth-center container-sm">
        <div className="login-card p-4">
          <div className="login-header">
            <div className="brand-mark">O</div>
            <div>
              <h2>Sign in to Online Help Desk System</h2>
              <p className="muted">Enter your credentials to continue</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-col">
              <label className="label form-label">Email</label>
              <input className="input form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" />
            </div>
            <div className="form-col">
              <label className="label form-label">Password</label>
              <input className="input form-control" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" />
            </div>

            <div className="helper-row">
              <div className="form-check">
                <input className="form-check-input" id="rememberMe" type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} />
                <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
              </div>
              <button type="button" className="link btn btn-link p-0" onClick={() => onNavigate && onNavigate('forgot')}>Forgot password?</button>
            </div>

            {error && <div className="error">{error}</div>}

            <button className="btn btn-primary full w-100" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign In'}</button>
            {onCancel && <button type="button" className="btn btn-outline-light full w-100" onClick={onCancel}>Back to site</button>}
          </form>
        </div>
      </div>
    </div>
  );
}
