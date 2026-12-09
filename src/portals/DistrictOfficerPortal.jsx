import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CheckCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  FileText,
  Forward,
  Image as ImageIcon,
  Landmark,
  LayoutDashboard,
  LogOut,
  RotateCcw,
  Send,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  TrendingUp,
  User
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import PortalShell from './PortalShell.jsx';
import { categoryChartData, monthlyTrendData } from '../data.js';

export default function DistrictOfficerPortal({
  te,
  session,
  onLogout,
  go,
  darkMode,
  toggleTheme,
  setLanguage,
  fontScale,
  changeFontScale,
  complaints = [],
  updateByDistrict,
  notifications = [],
  markAllNotificationsRead,
  mandalsList = [],
  departmentsList = [],
  officers = [],
  activityLogs = [],
  onPreviewPhoto,
  resetDemoData,
  notify,
  DistrictEmblem
}) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mandalFilter, setMandalFilter] = useState('All');
  const [drafts, setDrafts] = useState({});

  const forwarded = useMemo(() => complaints.filter((c) => c.forwardedToDistrict), [complaints]);
  const pendingIssues = useMemo(
    () => complaints.filter((c) => ['Pending Mandal Check', 'Forwarded to District', 'Appealed / Reopened'].includes(c.status)),
    [complaints]
  );
  const escalatedIssues = useMemo(
    () => complaints.filter((c) => c.escalated || c.status === 'Appealed / Reopened' || (c.daysOpen || 0) >= 7),
    [complaints]
  );
  const delayedComplaints = useMemo(
    () => complaints.filter((c) => c.status !== 'Resolved' && c.status !== 'Rejected' && (c.daysOpen || 0) >= 5),
    [complaints]
  );
  const resolvedComplaints = useMemo(() => complaints.filter((c) => c.status === 'Resolved'), [complaints]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const sidebarItems = [
    { id: 'dashboard', label: te ? 'డ్యాష్‌బోర్డ్' : 'Dashboard', Icon: LayoutDashboard },
    { id: 'all-mandals', label: te ? 'అన్ని మండలాలు' : 'All Mandals', Icon: Building2, badge: mandalsList.length },
    { id: 'all-complaints', label: te ? 'అన్ని ఫిర్యాదులు' : 'All Complaints', Icon: ClipboardList, badge: complaints.length },
    { id: 'pending-issues', label: te ? 'పెండింగ్ సమస్యలు' : 'Pending Issues', Icon: Clock, badge: pendingIssues.length },
    { id: 'escalated', label: te ? 'ఎస్కలేటెడ్ సమస్యలు' : 'Escalated Issues', Icon: AlertTriangle, badge: escalatedIssues.length },
    { id: 'department-reports', label: te ? 'శాఖల నివేదికలు' : 'Department Reports', Icon: Briefcase },
    { id: 'mandal-performance', label: te ? 'మండల పనితీరు' : 'Mandal Performance', Icon: TrendingUp },
    { id: 'village-development', label: te ? 'గ్రామాభివృద్ధి' : 'Village Development', Icon: Activity },
    { id: 'analytics', label: te ? 'విశ్లేషణ' : 'Analytics', Icon: BarChart3 },
    { id: 'notifications', label: te ? 'నోటిఫికేషన్లు' : 'Notifications', Icon: Bell, badge: unreadCount },
    { id: 'profile', label: te ? 'ప్రొఫైల్' : 'Profile', Icon: User },
    { id: 'logout', label: te ? 'లాగ్ అవుట్' : 'Logout', Icon: LogOut }
  ];

  const mandalSummary = useMemo(() => {
    return mandalsList.map((m) => {
      const list = complaints.filter((c) => c.mandal === m);
      const resolved = list.filter((c) => c.status === 'Resolved').length;
      const escalated = list.filter((c) => c.escalated).length;
      const pending = list.filter((c) => c.status !== 'Resolved' && c.status !== 'Rejected').length;
      const rate = list.length ? Math.round((resolved / list.length) * 100) : 78;
      return {
        mandal: m,
        shortName: m.split(' (')[0],
        total: list.length,
        resolved,
        pending,
        escalated,
        rate
      };
    });
  }, [mandalsList, complaints]);

  const deptSummary = useMemo(() => {
    return departmentsList.map((dept) => {
      const list = complaints.filter((c) => c.assignedDepartment === dept);
      return {
        department: dept,
        total: list.length,
        active: list.filter((c) => ['Department Assigned', 'In Progress', 'Approved', 'Forwarded to District'].includes(c.status)).length,
        resolved: list.filter((c) => c.status === 'Resolved').length,
        rejected: list.filter((c) => c.status === 'Rejected').length
      };
    });
  }, [departmentsList, complaints]);

  const mandalOfficersList = useMemo(
    () => officers.filter((o) => o.role === 'officer'),
    [officers]
  );

  const getDraft = (c) =>
    drafts[c.id] || {
      decision: c.districtDecision || 'Pending',
      department: c.assignedDepartment || '',
      status: c.status || 'Forwarded to District',
      remark: ''
    };

  const setDraftField = (c, field, value) => {
    const cur = getDraft(c);
    setDrafts((prev) => ({ ...prev, [c.id]: { ...cur, [field]: value } }));
  };

  const exportDistrictCsv = (rows = complaints, filename = 'mana-alluri-district-report.csv') => {
    const cols = ['id', 'name', 'village', 'mandal', 'category', 'title', 'assignedDepartment', 'status', 'daysOpen', 'escalated', 'date'];
    const body = [
      cols.join(','),
      ...rows.map((c) => cols.map((k) => `"${String(c[k] ?? '').replaceAll('"', '""')}"`).join(','))
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }));
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    notify?.(`Generated demo report: ${filename}`);
  };

  const generateDemoSummaryTxt = () => {
    const summary = [
      'MANA ALLURI — DISTRICT OFFICER DEMO REPORT',
      `Generated: ${new Date().toLocaleString()}`,
      `Total Mandals Monitored: ${mandalsList.length}`,
      `Total Complaints in Queue: ${complaints.length}`,
      `Forwarded to District: ${forwarded.length}`,
      `Escalated / SLA Watch: ${escalatedIssues.length}`,
      `Resolved: ${resolvedComplaints.length}`,
      '',
      '--- Mandal Breakdown ---',
      ...mandalSummary.map((m) => `${m.shortName}: Total=${m.total}, Pending=${m.pending}, Resolved=${m.resolved}, Escalated=${m.escalated}`)
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([summary], { type: 'text/plain' }));
    a.download = 'mana-alluri-district-summary.txt';
    a.click();
    URL.revokeObjectURL(a.href);
    notify?.('Downloaded District Summary Report (.txt).');
  };

  const renderComplaintActionList = (list, emptyTitle) => {
    const visible = list.filter((c) => (mandalFilter === 'All' ? true : c.mandal === mandalFilter));
    if (visible.length === 0) {
      return (
        <div className="empty-state">
          <ClipboardList size={26} />
          <h3>{emptyTitle}</h3>
          <p>Switch mandal filter or inspect other queues.</p>
        </div>
      );
    }
    return (
      <div className="wf-queue-grid">
        {visible.map((c) => {
          const d = getDraft(c);
          return (
            <div className="wf-card" key={c.id}>
              <div className="wf-card-top">
                <div>
                  <span className="eyebrow">
                    {c.id} · {c.category} · {c.daysOpen || 1} days open
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <div className="pd-head-actions">
                  {c.escalated && <span className="pd-escalate-chip"><AlertTriangle size={12} /> Escalated</span>}
                  <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                </div>
              </div>

              <div className="wf-card-body">
                <button
                  className="wf-photo-box"
                  onClick={() => c.photo && onPreviewPhoto?.({ src: c.photo, title: c.title, caption: `${c.village}, ${c.mandal.split(' (')[0]}` })}
                >
                  {c.photo ? <img src={c.photo} alt={c.title} /> : <><ImageIcon size={22} /><small>No photo</small></>}
                </button>
                <div className="wf-card-details">
                  <p>{c.description}</p>
                  <div className="wf-meta-grid">
                    <span><strong>Village:</strong> {c.village}</span>
                    <span><strong>Mandal:</strong> {c.mandal.split(' (')[0]}</span>
                    <span><strong>Mandal Check:</strong> {c.mandalStatus || 'Pending'} ({c.mandalVerifiedBy || 'Awaiting'})</span>
                    <span><strong>Department:</strong> {c.assignedDepartment || 'Unassigned'}</span>
                  </div>
                  {c.resolutionProof && (
                    <div className="wf-verify-box">
                      <CheckCircle2 size={15} />
                      <div>
                        <strong>Resolution Proof Uploaded</strong>
                        <small>{c.resolutionProof.note} ({c.resolutionProof.uploadedAt})</small>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="wf-district-controls">
                <button
                  className="btn-primary small"
                  onClick={() =>
                    updateByDistrict(c.id, {
                      decision: 'Approved',
                      department: d.department,
                      status: d.department ? 'Department Assigned' : 'Approved',
                      remark: d.remark
                    })
                  }
                >
                  <ThumbsUp size={14} /> Approve
                </button>
                <button
                  className="btn-danger-soft small"
                  onClick={() =>
                    updateByDistrict(c.id, {
                      decision: 'Rejected',
                      department: d.department,
                      status: 'Rejected',
                      remark: d.remark || 'Rejected by District Officer.'
                    })
                  }
                >
                  <ThumbsDown size={14} /> Reject
                </button>
                <select
                  className="mini-select"
                  value={d.department}
                  onChange={(e) => setDraftField(c, 'department', e.target.value)}
                >
                  <option value="">Assign Department...</option>
                  {departmentsList.map((dept) => <option key={dept} value={dept}>{dept}</option>)}
                </select>
                <select
                  className="mini-select"
                  value={d.status}
                  onChange={(e) => setDraftField(c, 'status', e.target.value)}
                >
                  <option value="Forwarded to District">Forwarded to District</option>
                  <option value="Approved">Approved</option>
                  <option value="Department Assigned">Department Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
                <input
                  className="wf-remark-input"
                  value={d.remark}
                  onChange={(e) => setDraftField(c, 'remark', e.target.value)}
                  placeholder="District Officer remarks / directives..."
                />
                <button
                  className="btn-soft small"
                  onClick={() =>
                    updateByDistrict(c.id, {
                      decision: d.status === 'Rejected' ? 'Rejected' : 'Approved',
                      department: d.department,
                      status: d.status,
                      remark: d.remark,
                      escalated: d.status === 'Resolved' ? false : c.escalated
                    })
                  }
                >
                  <Send size={14} /> Update
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <PortalShell
      roleTitle={te ? 'జిల్లా అధికారి పోర్టల్' : 'District Officer Portal'}
      roleSubtitle={session?.office || 'District Collectorate'}
      roleTone="green"
      RoleIcon={Landmark}
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      session={session}
      onLogout={onLogout}
      go={go}
      te={te}
      setLanguage={setLanguage}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
      fontScale={fontScale}
      changeFontScale={changeFontScale}
      notifications={notifications}
      unreadCount={unreadCount}
      markAllNotificationsRead={markAllNotificationsRead}
      DistrictEmblem={DistrictEmblem}
    >
      {/* Header Toolbar */}
      <div className="pd-head">
        <div>
          <span className="eyebrow">LEVEL 3 · DISTRICT MONITORING &amp; ESCALATION CONTROL</span>
          <h1>{sidebarItems.find((s) => s.id === activeTab)?.label || 'District Officer Dashboard'}</h1>
          <p>Monitor all 11 mandals, Mandal Officer verification activity, SLA delays, escalated issues &amp; district analytics.</p>
        </div>
        <div className="pd-head-actions">
          <select className="mini-select" value={mandalFilter} onChange={(e) => setMandalFilter(e.target.value)}>
            <option value="All">All 11 Mandals</option>
            {mandalsList.map((m) => (
              <option key={m} value={m}>{m.split(' (')[0]}</option>
            ))}
          </select>
          <button className="btn-primary small" onClick={() => exportDistrictCsv()}>
            <Download size={14} /> Export CSV
          </button>
          <button className="btn-soft small" onClick={generateDemoSummaryTxt}>
            <FileText size={14} /> Demo Report
          </button>
          <button className="btn-soft small" onClick={resetDemoData}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* DASHBOARD OVERVIEW */}
      {activeTab === 'dashboard' && (
        <div className="pd-stack">
          <section className="pd-kpi-5">
            <div className="pd-kpi-card tone-blue" onClick={() => setActiveTab('all-mandals')}>
              <span className="pd-kpi-icon"><Building2 size={22} /></span>
              <div><small>Total Mandals</small><strong>{mandalsList.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-teal" onClick={() => setActiveTab('all-complaints')}>
              <span className="pd-kpi-icon"><Forward size={22} /></span>
              <div><small>Forwarded to District</small><strong>{forwarded.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-orange" onClick={() => setActiveTab('escalated')}>
              <span className="pd-kpi-icon"><AlertTriangle size={22} /></span>
              <div><small>Escalated / Delayed</small><strong>{escalatedIssues.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-green" onClick={() => setActiveTab('all-complaints')}>
              <span className="pd-kpi-icon"><CheckCircle2 size={22} /></span>
              <div><small>Resolved Issues</small><strong>{resolvedComplaints.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-purple" onClick={() => setActiveTab('mandal-performance')}>
              <span className="pd-kpi-icon"><ShieldCheck size={22} /></span>
              <div><small>Mandal Officers</small><strong>{mandalOfficersList.length}</strong></div>
            </div>
          </section>

          <section className="pd-grid-2">
            {/* Mandal Officer Activity Monitor */}
            <div className="pd-panel">
              <div className="pd-panel-head">
                <h2>Mandal Officer Activity Monitor</h2>
                <button className="card-link" onClick={() => setActiveTab('mandal-performance')}>Performance</button>
              </div>
              <div className="pd-list">
                {mandalOfficersList.map((off) => (
                  <div className="pd-row-card" key={off.id}>
                    <span className="pd-avatar-sm tone-orange"><ShieldCheck size={18} /></span>
                    <div className="pd-row-info">
                      <strong>{off.name}</strong>
                      <small>{off.mandal.split(' (')[0]} · {off.department}</small>
                    </div>
                    <span className="pd-metric-pill">{off.verifiedCount} verified</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delayed & Escalated Watch */}
            <div className="pd-panel">
              <div className="pd-panel-head">
                <h2>Delayed &amp; Escalated Watch ({delayedComplaints.length})</h2>
                <button className="card-link" onClick={() => setActiveTab('escalated')}>Review Queue</button>
              </div>
              <div className="pd-list">
                {delayedComplaints.slice(0, 4).map((c) => (
                  <div className="pd-row-card" key={c.id}>
                    <div className="pd-row-info">
                      <div className="pd-row-top">
                        <strong>{c.title}</strong>
                        <span className="pd-escalate-chip">{c.daysOpen || 5}d open</span>
                      </div>
                      <small>{c.id} · {c.village}, {c.mandal.split(' (')[0]} · {c.status}</small>
                    </div>
                    <button className="btn-soft small" onClick={() => setActiveTab('escalated')}>Act</button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="pd-panel">
            <div className="pd-panel-head">
              <h2>District Review Queue ({forwarded.length} forwarded)</h2>
            </div>
            {renderComplaintActionList(forwarded, 'No forwarded complaints right now')}
          </section>
        </div>
      )}

      {/* ALL MANDALS */}
      {activeTab === 'all-mandals' && (
        <div className="pd-panel">
          <div className="pd-panel-head">
            <h2>All Mandals Overview ({mandalSummary.length})</h2>
          </div>
          <div className="pd-village-grid">
            {mandalSummary.map((m) => (
              <div className="pd-village-card" key={m.mandal}>
                <div className="pd-row-top">
                  <strong>{m.shortName}</strong>
                  <span className="pd-metric-pill">{m.rate}% resolved</span>
                </div>
                <div className="pd-village-metrics">
                  <span>Total: <b>{m.total}</b></span>
                  <span>Pending: <b>{m.pending}</b></span>
                  <span>Escalated: <b>{m.escalated}</b></span>
                </div>
                <button
                  className="btn-soft small"
                  onClick={() => {
                    setMandalFilter(m.mandal);
                    setActiveTab('all-complaints');
                  }}
                >
                  Monitor Village Complaints
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ALL COMPLAINTS / PENDING / ESCALATED */}
      {activeTab === 'all-complaints' && (
        <div className="pd-panel">
          <div className="pd-panel-head"><h2>All Village Complaints ({complaints.length})</h2></div>
          {renderComplaintActionList(complaints, 'No complaints found')}
        </div>
      )}

      {activeTab === 'pending-issues' && (
        <div className="pd-panel">
          <div className="pd-panel-head"><h2>Pending Issues ({pendingIssues.length})</h2></div>
          {renderComplaintActionList(pendingIssues, 'No pending issues')}
        </div>
      )}

      {activeTab === 'escalated' && (
        <div className="pd-stack">
          <div className="pd-panel">
            <div className="pd-panel-head">
              <h2>Escalated &amp; Delayed SLA Issues ({escalatedIssues.length})</h2>
            </div>
            {renderComplaintActionList(escalatedIssues, 'No escalated issues right now')}
          </div>
          <div className="pd-panel">
            <div className="pd-panel-head">
              <h2>Delayed Complaints (&ge; 5 days open)</h2>
            </div>
            {renderComplaintActionList(delayedComplaints, 'No delayed complaints')}
          </div>
        </div>
      )}

      {/* DEPARTMENT REPORTS */}
      {activeTab === 'department-reports' && (
        <div className="pd-panel">
          <div className="pd-panel-head">
            <h2>Department-wise Reports</h2>
            <button className="btn-primary small" onClick={() => exportDistrictCsv(complaints, 'department-wise-report.csv')}>
              <Download size={14} /> Export Dept CSV
            </button>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>DEPARTMENT</th>
                  <th>TOTAL ASSIGNED</th>
                  <th>ACTIVE / IN PROGRESS</th>
                  <th>RESOLVED</th>
                  <th>REJECTED</th>
                </tr>
              </thead>
              <tbody>
                {deptSummary.map((d) => (
                  <tr key={d.department}>
                    <td><strong>{d.department}</strong></td>
                    <td>{d.total}</td>
                    <td>{d.active}</td>
                    <td>{d.resolved}</td>
                    <td>{d.rejected}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MANDAL PERFORMANCE */}
      {activeTab === 'mandal-performance' && (
        <div className="pd-stack">
          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Mandal Performance Scorecard</h2></div>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={270}>
                <BarChart data={mandalSummary}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="shortName" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total" name="Total Complaints" fill="#1565c0" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="resolved" name="Resolved" fill="#1f9d55" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Recent Officer Audit Activity</h2></div>
            <div className="wf-history-list">
              {activityLogs.slice(0, 6).map((log) => (
                <div className="history-log-row" key={log.id}>
                  <i />
                  <div>
                    <strong>{log.actor} ({log.role})</strong>
                    <span>{log.action} · {log.target} · {log.at}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VILLAGE DEVELOPMENT */}
      {activeTab === 'village-development' && (
        <div className="pd-panel">
          <div className="pd-panel-head">
            <h2>Village Development &amp; Sector Progress (Demo Indicators)</h2>
            <button className="btn-soft small" onClick={() => go('development')}>Open Full Development Page</button>
          </div>
          <div className="sector-progress-list">
            {[
              ['Roads & Ghat Bridges', 72, '#1565c0'],
              ['Drinking Water & Borewells', 61, '#0d9488'],
              ['Tribal Welfare & Education', 84, '#1f9d55'],
              ['Primary Healthcare Clinics', 58, '#7b2cbf'],
              ['Rural Electrification', 78, '#ea7317']
            ].map(([name, pct, color]) => (
              <div className="sector-item" key={name}>
                <div className="sector-top"><strong>{name}</strong><span>{pct}%</span></div>
                <div className="progress-track"><i style={{ width: `${pct}%`, background: color }} /></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="pd-grid-2">
          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Category Distribution (Demo)</h2></div>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Tooltip />
                <Pie data={categoryChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="80%">
                  {categoryChartData.map((e) => <Cell key={e.name} fill={e.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Monthly Resolution Trend (Demo)</h2></div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="reported" stroke="#1565c0" fill="#1565c0" fillOpacity={0.14} />
                <Area type="monotone" dataKey="resolved" stroke="#1f9d55" fill="#1f9d55" fillOpacity={0.22} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {activeTab === 'notifications' && (
        <div className="pd-panel">
          <div className="pd-panel-head">
            <h2>District Notifications ({unreadCount} unread)</h2>
            <button className="btn-soft small" onClick={markAllNotificationsRead}><CheckCheck size={14} /> Mark read</button>
          </div>
          <div className="wf-notif-list">
            {notifications.map((n) => (
              <div className={n.read ? 'wf-notif-item' : 'wf-notif-item unread'} key={n.id}>
                <div className="wf-notif-top"><strong>{n.title}</strong><span>{n.time}</span></div>
                <p>{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROFILE */}
      {activeTab === 'profile' && (
        <div className="pd-panel pd-profile-card">
          <div className="pd-profile-head">
            <span className="pd-avatar tone-green"><Landmark size={28} /></span>
            <div>
              <h2>{session?.name || 'District Nodal Officer (Demo)'}</h2>
              <p>{session?.designation || 'District Officer'} · {session?.office || 'Paderu Collectorate'}</p>
            </div>
          </div>
          <div className="pd-meta-4">
            <div><small>EMAIL</small><strong>{session?.email || 'district@manaalluri.demo'}</strong></div>
            <div><small>MOBILE</small><strong>{session?.mobile || '9876543230'}</strong></div>
            <div><small>OFFICE</small><strong>{session?.office || 'Paderu Collectorate'}</strong></div>
            <div><small>JURISDICTION</small><strong>All 11 Mandals</strong></div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
