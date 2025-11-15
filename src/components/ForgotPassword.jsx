import { useState } from 'react';

export default function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  }

  return (
    <div className="auth">
      <div className="container auth-center container-sm">
        <div className="login-card p-4">
          <div className="login-header">
            <div className="brand-mark">O</div>
            <div>
              <h2>Forgot password</h2>
              <p className="muted">Enter your email to receive a reset link</p>
            </div>
          </div>

          {sent ? (
            <div className="ok">If an account exists for {email}, a reset link has been sent.</div>
          ) : (
            <form className="form" onSubmit={submit}>
              <div className="form-col">
                <label className="label form-label">Email</label>
                <input className="input form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" />
              </div>
              <button className="btn btn-primary full w-100" type="submit">Send reset link</button>
            </form>
          )}

          <button className="btn btn-outline-light full w-100" onClick={onBack}>Back to login</button>
        </div>
      </div>
    </div>
  );
}
