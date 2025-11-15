import { useState } from 'react';
import './App.css';
import AdminDashboard from './components/AdminDashboard.jsx';
import Login from './components/Login.jsx';
import ForgotPassword from './components/ForgotPassword.jsx';
import Register from './components/Register.jsx';
import NotFound from './components/NotFound.jsx';

function App() {
  const [view, setView] = useState('site');
  const [isAuthed, setIsAuthed] = useState(false);
  const [authRoute, setAuthRoute] = useState('login'); // 'login' | 'forgot' | 'register'

  return (
    <>
      <header className="site-header">
        <nav className="navbar navbar-expand-md navbar-dark container">
          <a className="navbar-brand brand" href="#">Online Help Desk System</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav me-auto mb-2 mb-md-0">
              {view === 'site' && (
                <>
                  <li className="nav-item"><a className="nav-link" href="#features">Features</a></li>
                  <li className="nav-item"><a className="nav-link" href="#how-it-works">How it works</a></li>
                  <li className="nav-item"><a className="nav-link" href="#faq">FAQ</a></li>
                  <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
                </>
              )}
            </ul>
            <div className="d-flex">
              <button className="btn btn-outline-light btn-sm" onClick={() => setView(v => v === 'admin' ? 'site' : 'admin')}>
                {view === 'admin' ? 'Back to Site' : 'Login'}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {view === '404' ? (
        <NotFound onBack={() => setView('site')} />
      ) : view === 'admin' ? (
        isAuthed ? (
          <AdminDashboard onBackToSite={() => setView('site')} />
        ) : (
          authRoute === 'login' ? (
            <Login
              onSuccess={() => setIsAuthed(true)}
              onCancel={() => setView('site')}
              onNavigate={(route) => setAuthRoute(route)}
            />
          ) : authRoute === 'forgot' ? (
            <ForgotPassword onBack={() => setAuthRoute('login')} />
          ) : (
            <Register onBack={() => setAuthRoute('login')} />
          )
        )
      ) : (
        <>
          <main>
            <section className="hero">
              <div className="container hero-inner">
                <div className="hero-copy">
                  <h1>Resolve tickets faster with a modern online help desk</h1>
                  <p>
                    Track, prioritize, and resolve requests in one place. Our Ticket Management System
                    streamlines support for IT, HR, Facilities, and more so your team can focus on what matters.
                  </p>
                  <div className="hero-actions d-flex gap-2 flex-wrap">
                    <a href="#get-started" className="btn btn-primary">Get Started</a>
                    <a href="#features" className="btn btn-outline-light">See Features</a>
                  </div>
                </div>
                <div className="hero-card">
                  <div className="stat">
                    <div className="stat-value">35%</div>
                    <div className="stat-label">Faster response</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">99.9%</div>
                    <div className="stat-label">Uptime</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">24/7</div>
                    <div className="stat-label">Self-service</div>
                  </div>
                </div>
              </div>
            </section>

            <section id="features" className="section">
              <div className="container">
                <h2 className="section-title">Everything you need for world-class support</h2>
                <div className="features-grid">
                  <div className="feature">
                    <div className="feature-icon">🎫</div>
                    <h3>Smart ticketing</h3>
                    <p>Auto-assign, set SLAs, and escalate based on priority and team workload.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">📚</div>
                    <h3>Knowledge base</h3>
                    <p>Enable self-service with articles, FAQs, and step-by-step guides.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">📈</div>
                    <h3>Analytics</h3>
                    <p>Monitor response times, CSAT, and team performance with live dashboards.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">🤝</div>
                    <h3>Collaboration</h3>
                    <p>Internal notes, @mentions, and assignment rules keep everyone aligned.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">🔔</div>
                    <h3>Notifications</h3>
                    <p>Email alerts and reminders so nothing slips through the cracks.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">🔒</div>
                    <h3>Secure</h3>
                    <p>Role-based access and audit trails to keep data protected.</p>
                  </div>
                </div>
              </div>
            </section>

            <section id="how-it-works" className="section alt">
              <div className="container">
                <h2 className="section-title">How it works</h2>
                <ol className="steps">
                  <li>
                    <span className="step-number">1</span>
                    Users submit a ticket via portal or email.
                  </li>
                  <li>
                    <span className="step-number">2</span>
                    Triage and auto-assignment routes tickets to the right team.
                  </li>
                  <li>
                    <span className="step-number">3</span>
                    Agents collaborate, resolve, and keep the requester informed.
                  </li>
                  <li>
                    <span className="step-number">4</span>
                    Measure performance and improve with insights.
                  </li>
                </ol>
              </div>
            </section>

            <section id="faq" className="section">
              <div className="container">
                <h2 className="section-title">Frequently asked questions</h2>
                <div className="faq">
                  <details>
                    <summary>Can I customize fields and workflows?</summary>
                    <p>Yes. You can tailor forms, statuses, and SLAs to match your process.</p>
                  </details>
                  <details>
                    <summary>Does it support email-to-ticket?</summary>
                    <p>Yes. Incoming emails are automatically converted into tickets.</p>
                  </details>
                  <details>
                    <summary>Is there a knowledge base?</summary>
                    <p>Yes. Create articles and surface them automatically for common issues.</p>
                  </details>
                </div>
              </div>
            </section>

            <section id="get-started" className="cta">
              <div className="container cta-inner">
                <h2>Ready to modernize your help desk?</h2>
                <p>Start tracking and resolving requests with clarity and speed.</p>
                <a href="#" className="btn btn-primary">Create your first ticket</a>
              </div>
            </section>
          </main>

          <footer id="contact" className="site-footer">
            <div className="container footer-inner">
              <div>Online Help Desk System</div>
              <div className="footer-links">
                <a href="#features">Features</a>
                <a href="#how-it-works">How it works</a>
                <a href="#faq">FAQ</a>
              </div>
              <div className="copyright"> {new Date().getFullYear()} Online Help Desk System. All rights reserved.</div>
            </div>
          </footer>
        </>
      )}
    </>
  );
}

export default App;
