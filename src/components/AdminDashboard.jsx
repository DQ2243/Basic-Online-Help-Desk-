import { useMemo, useState } from 'react';

export default function AdminDashboard({ onBackToSite }) {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock state
  const [users] = useState([
    { id: 'U-0001', name: 'dawood qurshi', email: 'dawoodqureshi@gmail.com', role: 'Admin', tickets: 0, lastActive: '—' }
  ]);
  const agents = useMemo(() => users.filter(u => u.role === 'Agent'), [users]);

  const [tickets, setTickets] = useState([]);

  const [settings, setSettings] = useState({
    priorities: ['Low', 'Medium', 'High', 'Urgent'],
    categories: ['IT', 'HR', 'Facilities', 'Procurement'],
    slaHours: 24,
  });

  // Ticket updates
  function updateTicketStatus(id, status) {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  }
  function assignTicket(id, agentName) {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, assignee: agentName } : t));
  }

  // Reports mock
  const [reportRange, setReportRange] = useState('Weekly');
  const reportStats = useMemo(() => {
    // Very basic mock aggregation
    const total = tickets.length;
    const resolved = tickets.filter(t => t.status === 'Resolved').length;
    const open = tickets.filter(t => t.status === 'Open').length;
    const inProgress = tickets.filter(t => t.status === 'In Progress').length;
    return { total, resolved, open, inProgress };
  }, [tickets, reportRange]);

  // Settings edit
  const [newPriority, setNewPriority] = useState('');
  const [newCategory, setNewCategory] = useState('');

  function addPriority(e) {
    e.preventDefault();
    if (!newPriority) return;
    setSettings(s => ({ ...s, priorities: [...s.priorities, newPriority] }));
    setNewPriority('');
  }
  function addCategory(e) {
    e.preventDefault();
    if (!newCategory) return;
    setSettings(s => ({ ...s, categories: [...s.categories, newCategory] }));
    setNewCategory('');
  }

  return (
    <div className="dashboard">
      <div className="dash-header container">
        <div className="dash-brand">Admin Dashboard</div>
        <div className="dash-actions">
          <button className="btn ghost" onClick={onBackToSite}>Back to site</button>
        </div>
      </div>

      <div className="tabs container">
        {['overview','users','tickets','assign','reports','settings'].map(tab => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >{tab[0].toUpperCase() + tab.slice(1)}</button>
        ))}
      </div>

      <div className="container">
        {activeTab === 'overview' && (
          <section className="panel-grid">
            <div className="panel stat-card">
              <div className="stat-value">{tickets.length}</div>
              <div className="stat-label">Total Tickets</div>
            </div>
            <div className="panel stat-card">
              <div className="stat-value">{users.length}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="panel stat-card">
              <div className="stat-value">{agents.length}</div>
              <div className="stat-label">Agents</div>
            </div>
            <div className="panel stat-card">
              <div className="stat-value">{tickets.filter(t=>t.status==='Open').length}</div>
              <div className="stat-label">Open Tickets</div>
            </div>
          </section>
        )}

        {activeTab === 'users' && (
          <section className="panel">
            <h3>Users & Agents</h3>
            <p className="muted" style={{marginTop: 0}}>This demo is read-only: a single admin account is configured.</p>
            <div className="table">
              <div className="t-head">
                <div>ID</div><div>Name</div><div>Email</div><div>Role</div><div>Tickets</div><div>Last Active</div>
              </div>
              {users.map(u => (
                <div className="t-row" key={u.id}>
                  <div>{u.id}</div>
                  <div>{u.name}</div>
                  <div>{u.email}</div>
                  <div><span className={`badge role-${u.role.toLowerCase()}`}>{u.role}</span></div>
                  <div>{u.tickets}</div>
                  <div>{u.lastActive}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'tickets' && (
          <section className="panel">
            <h3>Manage Tickets</h3>
            {tickets.length === 0 ? (
              <div className="muted">No tickets yet. Create or import tickets to manage them here.</div>
            ) : (
              <div className="table">
                <div className="t-head">
                  <div>ID</div><div>Title</div><div>Priority</div><div>Status</div><div>Assignee</div><div>Requester</div><div>Created</div>
                </div>
                {tickets.map(t => (
                  <div className="t-row" key={t.id}>
                    <div>{t.id}</div>
                    <div>{t.title}</div>
                    <div><span className={`badge priority-${t.priority.toLowerCase()}`}>{t.priority}</span></div>
                    <div>
                      <select className="input" value={t.status} onChange={e=>updateTicketStatus(t.id, e.target.value)}>
                        {['Open','In Progress','On Hold','Resolved','Closed'].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>{t.assignee}</div>
                    <div>{t.requester}</div>
                    <div>{t.created}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'assign' && (
          <section className="panel">
            <h3>Assign Tickets</h3>
            {tickets.length === 0 ? (
              <div className="muted">No tickets available to assign.</div>
            ) : (
              <div className="table">
                <div className="t-head">
                  <div>ID</div><div>Title</div><div>Current Assignee</div><div>Assign To</div>
                </div>
                {tickets.map(t => (
                  <div className="t-row" key={t.id}>
                    <div>{t.id}</div>
                    <div>{t.title}</div>
                    <div>{t.assignee}</div>
                    <div>
                      <select className="input" value={t.assignee} onChange={e=>assignTicket(t.id, e.target.value)}>
                        <option>—</option>
                        {agents.map(a => <option key={a.id}>{a.name}</option>)}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'reports' && (
          <section className="panel">
            <div className="panel-header">
              <h3>Reports</h3>
              <select className="input" value={reportRange} onChange={e=>setReportRange(e.target.value)}>
                {['Daily','Weekly','Monthly'].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="panel-grid">
              <div className="panel stat-card"><div className="stat-value">{reportStats.total}</div><div className="stat-label">Total</div></div>
              <div className="panel stat-card"><div className="stat-value">{reportStats.resolved}</div><div className="stat-label">Resolved</div></div>
              <div className="panel stat-card"><div className="stat-value">{reportStats.inProgress}</div><div className="stat-label">In Progress</div></div>
              <div className="panel stat-card"><div className="stat-value">{reportStats.open}</div><div className="stat-label">Open</div></div>
            </div>
          </section>
        )}

        {activeTab === 'settings' && (
          <section className="panel">
            <h3>System Settings</h3>
            <div className="settings-grid">
              <div>
                <h4>Priority levels</h4>
                <form className="form row" onSubmit={addPriority}>
                  <input className="input" placeholder="Add priority (e.g., Critical)" value={newPriority} onChange={e=>setNewPriority(e.target.value)} />
                  <button className="btn" type="submit">Add</button>
                </form>
                <div className="chip-row">
                  {settings.priorities.map(p => <span key={p} className={`chip priority-${p.toLowerCase()}`}>{p}</span>)}
                </div>
              </div>

              <div>
                <h4>Categories</h4>
                <form className="form row" onSubmit={addCategory}>
                  <input className="input" placeholder="Add category" value={newCategory} onChange={e=>setNewCategory(e.target.value)} />
                  <button className="btn" type="submit">Add</button>
                </form>
                <div className="chip-row">
                  {settings.categories.map(c => <span key={c} className="chip">{c}</span>)}
                </div>
              </div>

              <div>
                <h4>SLA (hours)</h4>
                <input type="number" className="input" min={1} value={settings.slaHours} onChange={e=>setSettings(s=>({ ...s, slaHours: Number(e.target.value) }))} />
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function RegisterForm({ onCreate }) {
  const [form, setForm] = useState({ name: '', email: '', role: 'User', password: '', confirm: '' });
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
    const id = 'U-' + Math.floor(1000 + Math.random() * 9000);
    onCreate({ id, name: form.name, email: form.email, role: form.role, tickets: 0, lastActive: '—' });
    setOk('User registered successfully.');
    setForm({ name: '', email: '', role: 'User', password: '', confirm: '' });
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-col">
        <label className="label">Full name</label>
        <input className="input" value={form.name} onChange={e=>setForm(s=>({ ...s, name: e.target.value }))} placeholder="Jane Doe" />
      </div>
      <div className="form-col">
        <label className="label">Email</label>
        <input className="input" type="email" value={form.email} onChange={e=>setForm(s=>({ ...s, email: e.target.value }))} placeholder="jane@company.com" />
      </div>
      <div className="form-row">
        <div className="form-col" style={{minWidth: 160}}>
          <label className="label">Role</label>
          <select className="input" value={form.role} onChange={e=>setForm(s=>({ ...s, role: e.target.value }))}>
            <option>User</option>
            <option>Agent</option>
            <option>Admin</option>
          </select>
        </div>
        <div className="form-col" style={{minWidth: 220}}>
          <label className="label">Password</label>
          <input className="input" type="password" value={form.password} onChange={e=>setForm(s=>({ ...s, password: e.target.value }))} placeholder="••••••••" />
        </div>
        <div className="form-col" style={{minWidth: 220}}>
          <label className="label">Confirm password</label>
          <input className="input" type="password" value={form.confirm} onChange={e=>setForm(s=>({ ...s, confirm: e.target.value }))} placeholder="••••••••" />
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      {ok && <div className="ok">{ok}</div>}
      <div>
        <button className="btn primary" type="submit">Register user</button>
      </div>
    </form>
  );
}
