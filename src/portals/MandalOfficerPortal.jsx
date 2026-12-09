import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Briefcase,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  FilePlus2,
  Filter,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MapPin,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  User,
  XCircle
} from 'lucide-react';
import PortalShell from './PortalShell.jsx';

export default function MandalOfficerPortal({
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
  verifyByMandal,
  updateByMandal,
  notifications = [],
  markAllNotificationsRead,
  mandalsList = [],
  departmentsList = [],
  categoriesList = [],
  onPreviewPhoto,
  resetDemoData,
  notify,
  DistrictEmblem
}) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMandal, setSelectedMandal] = useState(session?.mandal || 'All Mandals');
  const [villageSearch, setVillageSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [drafts, setDrafts] = useState({});
  const [rejectErrors, setRejectErrors] = useState({});
  const [historyModalItem, setHistoryModalItem] = useState(null);

  const mandalComplaints = useMemo(() => {
    return complaints.filter((c) => (selectedMandal === 'All Mandals' ? true : c.mandal === selectedMandal));
  }, [complaints, selectedMandal]);

  const counts = useMemo(() => {
    const newList = mandalComplaints.filter((c) => c.mandalStatus === 'Pending' || !c.mandalStatus);
    const pendingList = mandalComplaints.filter((c) => ['Pending Mandal Check', 'Appealed / Reopened'].includes(c.status));
    const inProgressList = mandalComplaints.filter((c) => ['Forwarded to District', 'Approved', 'Department Assigned', 'In Progress'].includes(c.status));
    const resolvedList = mandalComplaints.filter((c) => c.status === 'Resolved');
    const rejectedList = mandalComplaints.filter((c) => c.status === 'Rejected');
    return {
      all: mandalComplaints.length,
      newCount: newList.length,
      pending: pendingList.length,
      inProgress: inProgressList.length,
      resolved: resolvedList.length,
      rejected: rejectedList.length
    };
  }, [mandalComplaints]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const sidebarItems = [
    { id: 'dashboard', label: te ? 'డ్యాష్‌బోర్డ్' : 'Dashboard', Icon: LayoutDashboard },
    { id: 'new', label: te ? 'కొత్త ఫిర్యాదులు' : 'New Complaints', Icon: FilePlus2, badge: counts.newCount },
    { id: 'all', label: te ? 'అన్ని ఫిర్యాదులు' : 'All Complaints', Icon: ClipboardList, badge: counts.all },
    { id: 'village-issues', label: te ? 'గ్రామాల వారీ సమస్యలు' : 'Village-wise Issues', Icon: MapPin },
    { id: 'pending', label: te ? 'పెండింగ్ ఫిర్యాదులు' : 'Pending Complaints', Icon: Clock, badge: counts.pending },
    { id: 'in-progress', label: te ? 'పురోగతిలో ఉన్నవి' : 'In Progress', Icon: Send, badge: counts.inProgress },
    { id: 'resolved', label: te ? 'పరిష్కరించినవి' : 'Resolved', Icon: CheckCircle2 },
    { id: 'rejected', label: te ? 'తిరస్కరించినవి' : 'Rejected', Icon: XCircle },
    { id: 'department', label: te ? 'శాఖ కేటాయింపు' : 'Department Assignment', Icon: Briefcase },
    { id: 'reports', label: te ? 'నివేదికలు' : 'Reports', Icon: BarChart3 },
    { id: 'profile', label: te ? 'ప్రొఫైల్' : 'Profile', Icon: User },
    { id: 'logout', label: te ? 'లాగ్ అవుట్' : 'Logout', Icon: LogOut }
  ];

  const getDraft = (c) =>
    drafts[c.id] || {
      remark: c.mandalRemarks || '',
      rejectionReason: '',
      department: c.assignedDepartment || '',
      status: c.status || 'Pending Mandal Check',
      resolutionPhoto: c.resolutionProof?.photo || ''
    };

  const setDraftField = (c, field, value) => {
    const cur = getDraft(c);
    setDrafts((prev) => ({ ...prev, [c.id]: { ...cur, [field]: value } }));
    if (field === 'rejectionReason' && value.trim()) {
      setRejectErrors((prev) => ({ ...prev, [c.id]: '' }));
    }
  };

  const handleReject = (c) => {
    const d = getDraft(c);
    if (!d.rejectionReason.trim()) {
      setRejectErrors((prev) => ({ ...prev, [c.id]: 'Rejection reason is mandatory before rejecting a complaint.' }));
      notify?.('Rejection reason is mandatory.');
      return;
    }
    verifyByMandal(c.id, false, d.rejectionReason.trim());
  };

  const handleAcceptVerify = (c) => {
    const d = getDraft(c);
    verifyByMandal(c.id, true, d.remark || 'Verified genuine on Mandal field inspection.');
  };

  const handleStatusAndProofSave = (c) => {
    const d = getDraft(c);
    if (d.status === 'Rejected' && !d.rejectionReason.trim() && !c.rejectionReason) {
      setRejectErrors((prev) => ({ ...prev, [c.id]: 'Rejection reason is mandatory when setting status to Rejected.' }));
      return;
    }
    updateByMandal(c.id, {
      status: d.status,
      department: d.department,
      remark: d.status === 'Rejected' ? (d.rejectionReason || c.rejectionReason) : d.remark,
      resolutionPhoto: d.resolutionPhoto
    });
  };

  const exportCsv = () => {
    const cols = ['id', 'name', 'village', 'mandal', 'category', 'title', 'assignedDepartment', 'status', 'mandalStatus', 'date'];
    const body = [
      cols.join(','),
      ...mandalComplaints.map((c) => cols.map((k) => `"${String(c[k] || '').replaceAll('"', '""')}"`).join(','))
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }));
    a.download = 'mana-alluri-mandal-complaints.csv';
    a.click();
    URL.revokeObjectURL(a.href);
    notify?.('Exported Mandal complaints CSV.');
  };

  const filteredByTab = useMemo(() => {
    let base = mandalComplaints;
    if (activeTab === 'new') base = mandalComplaints.filter((c) => c.mandalStatus === 'Pending' || !c.mandalStatus);
    else if (activeTab === 'pending') base = mandalComplaints.filter((c) => ['Pending Mandal Check', 'Appealed / Reopened'].includes(c.status));
    else if (activeTab === 'in-progress') base = mandalComplaints.filter((c) => ['Forwarded to District', 'Approved', 'Department Assigned', 'In Progress'].includes(c.status));
    else if (activeTab === 'resolved') base = mandalComplaints.filter((c) => c.status === 'Resolved');
    else if (activeTab === 'rejected') base = mandalComplaints.filter((c) => c.status === 'Rejected');
    else if (activeTab === 'department') base = mandalComplaints.filter((c) => c.status !== 'Rejected');

    return base.filter((c) => {
      const q = villageSearch.trim().toLowerCase();
      const matchVillage = !q || `${c.village} ${c.id} ${c.title} ${c.name}`.toLowerCase().includes(q);
      const matchCat = categoryFilter === 'All' || c.category === categoryFilter;
      return matchVillage && matchCat;
    });
  }, [mandalComplaints, activeTab, villageSearch, categoryFilter]);

  const villageGrouping = useMemo(() => {
    const map = {};
    mandalComplaints.forEach((c) => {
      if (!map[c.village]) map[c.village] = { village: c.village, mandal: c.mandal, total: 0, pending: 0, resolved: 0 };
      map[c.village].total += 1;
      if (c.status === 'Resolved') map[c.village].resolved += 1;
      else if (c.status !== 'Rejected') map[c.village].pending += 1;
    });
    return Object.values(map);
  }, [mandalComplaints]);

  const isQueueView = ['dashboard', 'new', 'all', 'pending', 'in-progress', 'resolved', 'rejected', 'department'].includes(activeTab);

  return (
    <PortalShell
      roleTitle={te ? 'మండల అధికారి పోర్టల్' : 'Mandal Officer Portal'}
      roleSubtitle={selectedMandal === 'All Mandals' ? 'All Mandals View' : selectedMandal.split(' (')[0]}
      roleTone="orange"
      RoleIcon={ShieldCheck}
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
      {/* Top Toolbar */}
      <div className="pd-head">
        <div>
          <span className="eyebrow">LEVEL 2 · MANDAL OFFICER VERIFICATION &amp; FIELD ACTION</span>
          <h1>{sidebarItems.find((s) => s.id === activeTab)?.label || 'Mandal Officer Dashboard'}</h1>
          <p>Verify village complaints, enforce mandatory rejection reasons, assign departments &amp; upload resolution photos.</p>
        </div>
        <div className="pd-head-actions">
          <select
            className="mini-select"
            value={selectedMandal}
            onChange={(e) => setSelectedMandal(e.target.value)}
            aria-label="Filter assigned mandal"
          >
            <option value="All Mandals">All Mandals (Demo View)</option>
            {mandalsList.map((m) => (
              <option key={m} value={m}>{m.split(' (')[0]}</option>
            ))}
          </select>
          <button className="btn-soft small" onClick={exportCsv}>
            <Download size={14} /> Export CSV
          </button>
          <button className="btn-soft small" onClick={resetDemoData}>
            <RotateCcw size={14} /> Reset Demo
          </button>
        </div>
      </div>

      {/* KPI Strip on Dashboard */}
      {activeTab === 'dashboard' && (
        <section className="pd-kpi-5">
          <div className="pd-kpi-card tone-blue" onClick={() => setActiveTab('all')}>
            <span className="pd-kpi-icon"><ClipboardList size={22} /></span>
            <div><small>Mandal Complaints</small><strong>{counts.all}</strong></div>
          </div>
          <div className="pd-kpi-card tone-orange" onClick={() => setActiveTab('new')}>
            <span className="pd-kpi-icon"><Clock size={22} /></span>
            <div><small>New / Unverified</small><strong>{counts.newCount}</strong></div>
          </div>
          <div className="pd-kpi-card tone-teal" onClick={() => setActiveTab('in-progress')}>
            <span className="pd-kpi-icon"><Send size={22} /></span>
            <div><small>Active / Forwarded</small><strong>{counts.inProgress}</strong></div>
          </div>
          <div className="pd-kpi-card tone-green" onClick={() => setActiveTab('resolved')}>
            <span className="pd-kpi-icon"><CheckCircle2 size={22} /></span>
            <div><small>Resolved</small><strong>{counts.resolved}</strong></div>
          </div>
          <div className="pd-kpi-card tone-crimson" onClick={() => setActiveTab('rejected')}>
            <span className="pd-kpi-icon"><XCircle size={22} /></span>
            <div><small>Rejected</small><strong>{counts.rejected}</strong></div>
          </div>
        </section>
      )}

      {/* VILLAGE-WISE ISSUES */}
      {activeTab === 'village-issues' && (
        <section className="pd-panel">
          <div className="pd-panel-head">
            <h2>Village-wise Issues Breakdown ({villageGrouping.length} villages)</h2>
          </div>
          <div className="pd-village-grid">
            {villageGrouping.map((v) => (
              <div className="pd-village-card" key={v.village}>
                <div className="pd-row-top">
                  <strong>{v.village}</strong>
                  <span className="eyebrow">{v.mandal.split(' (')[0]}</span>
                </div>
                <div className="pd-village-metrics">
                  <span>Total: <b>{v.total}</b></span>
                  <span>Pending: <b>{v.pending}</b></span>
                  <span>Resolved: <b>{v.resolved}</b></span>
                </div>
                <button
                  className="btn-soft small"
                  onClick={() => {
                    setVillageSearch(v.village);
                    setActiveTab('all');
                  }}
                >
                  Filter Village Complaints
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* REPORTS TAB */}
      {activeTab === 'reports' && (
        <section className="pd-stack">
          <div className="pd-panel">
            <div className="pd-panel-head">
              <h2>Mandal Summary Report</h2>
              <button className="btn-primary small" onClick={exportCsv}><Download size={14} /> Download CSV Report</button>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>VILLAGE</th>
                    <th>CATEGORY</th>
                    <th>DEPARTMENT</th>
                    <th>STATUS</th>
                    <th>DAYS OPEN</th>
                  </tr>
                </thead>
                <tbody>
                  {mandalComplaints.map((c) => (
                    <tr key={c.id}>
                      <td><strong>{c.id}</strong></td>
                      <td>{c.village}</td>
                      <td>{c.category}</td>
                      <td>{c.assignedDepartment || 'Unassigned'}</td>
                      <td><span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span></td>
                      <td>{c.daysOpen || 1} days</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="pd-panel pd-profile-card">
          <div className="pd-profile-head">
            <span className="pd-avatar tone-orange"><ShieldCheck size={28} /></span>
            <div>
              <h2>{session?.name || 'Mandal Officer (Demo)'}</h2>
              <p>{session?.designation || 'Mandal Officer'} · {selectedMandal.split(' (')[0]}</p>
            </div>
          </div>
          <div className="pd-meta-4">
            <div><small>EMAIL</small><strong>{session?.email || 'mandal@manaalluri.demo'}</strong></div>
            <div><small>MOBILE</small><strong>{session?.mobile || '9876543220'}</strong></div>
            <div><small>ASSIGNED MANDAL</small><strong>{session?.mandal?.split(' (')[0] || 'Paderu'}</strong></div>
            <div><small>DEPARTMENT</small><strong>{session?.department || 'Roads & Infrastructure'}</strong></div>
          </div>
        </div>
      )}

      {/* COMPLAINT QUEUE & CONTROLS */}
      {isQueueView && (
        <section className="pd-panel">
          <div className="pd-filter-bar">
            <div className="pd-search-inline">
              <Search size={16} />
              <input
                value={villageSearch}
                onChange={(e) => setVillageSearch(e.target.value)}
                placeholder="Search by village name, complaint ID, or citizen..."
              />
            </div>
            <div className="pd-filter-right">
              <Filter size={15} />
              <select className="mini-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="All">All Problem Categories</option>
                {categoriesList.map((cat) => (
                  <option key={cat.id} value={cat.en}>{cat.en}</option>
                ))}
              </select>
              <span className="muted">{filteredByTab.length} complaints</span>
            </div>
          </div>

          {filteredByTab.length === 0 ? (
            <div className="empty-state">
              <ClipboardList size={26} />
              <h3>No complaints match this filter</h3>
              <p>Try clearing your village search or switching mandal / category filters.</p>
            </div>
          ) : (
            <div className="wf-queue-grid">
              {filteredByTab.map((c) => {
                const d = getDraft(c);
                const err = rejectErrors[c.id];
                return (
                  <div className="wf-card" key={c.id}>
                    <div className="wf-card-top">
                      <div>
                        <span className="eyebrow">{c.id} · {c.category} · Priority: {c.priority}</span>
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
                          <span><strong>Citizen:</strong> {c.name} ({c.mobile})</span>
                          <span><strong>Village:</strong> {c.village}</span>
                          <span><strong>Mandal:</strong> {c.mandal.split(' (')[0]}</span>
                          <span><strong>Department:</strong> {c.assignedDepartment || 'Unassigned'}</span>
                        </div>
                        {c.rejectionReason && (
                          <div className="pd-reject-inline-box">
                            <strong>Rejection Reason:</strong> {c.rejectionReason}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Officer Action Controls */}
                    <div className="pd-officer-controls">
                      <div className="pd-officer-inputs">
                        <input
                          className="wf-remark-input"
                          value={d.remark}
                          onChange={(e) => setDraftField(c, 'remark', e.target.value)}
                          placeholder="Add officer verification remarks..."
                        />
                        <input
                          className="wf-remark-input"
                          value={d.rejectionReason}
                          onChange={(e) => setDraftField(c, 'rejectionReason', e.target.value)}
                          placeholder="Mandatory rejection reason (required if rejecting)..."
                        />
                      </div>
                      {err && <small className="field-error">{err}</small>}

                      <div className="pd-officer-assign-row">
                        <select
                          className="mini-select"
                          value={d.department}
                          onChange={(e) => setDraftField(c, 'department', e.target.value)}
                          aria-label="Assign department"
                        >
                          <option value="">Assign Department...</option>
                          {departmentsList.map((dept) => <option key={dept} value={dept}>{dept}</option>)}
                        </select>

                        <select
                          className="mini-select"
                          value={d.status}
                          onChange={(e) => setDraftField(c, 'status', e.target.value)}
                          aria-label="Update status"
                        >
                          <option value="Pending Mandal Check">Pending Mandal Check</option>
                          <option value="Forwarded to District">Forwarded to District</option>
                          <option value="Department Assigned">Department Assigned</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Rejected">Rejected</option>
                        </select>

                        <label className="pd-upload-pill">
                          <Camera size={14} />
                          <span>{d.resolutionPhoto ? 'Proof Photo Ready' : 'Upload Resolution Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) {
                                const r = new FileReader();
                                r.onload = () => setDraftField(c, 'resolutionPhoto', r.result);
                                r.readAsDataURL(f);
                              }
                            }}
                          />
                        </label>
                        {!d.resolutionPhoto && (
                          <button
                            type="button"
                            className="btn-soft small"
                            onClick={() => setDraftField(c, 'resolutionPhoto', '/images/hero-banner.jpg')}
                          >
                            Attach Sample Proof
                          </button>
                        )}
                      </div>

                      <div className="pd-officer-btns">
                        <button type="button" className="btn-primary small" onClick={() => handleAcceptVerify(c)}>
                          <ThumbsUp size={14} /> Verify &amp; Accept
                        </button>
                        <button type="button" className="btn-danger-soft small" onClick={() => handleReject(c)}>
                          <ThumbsDown size={14} /> Reject (Reason Mandatory)
                        </button>
                        <button type="button" className="btn-soft small" onClick={() => handleStatusAndProofSave(c)}>
                          <Send size={14} /> Save Dept / Status / Proof
                        </button>
                        <button type="button" className="btn-soft small" onClick={() => setHistoryModalItem(c)}>
                          <History size={14} /> View History
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* History Modal */}
      {historyModalItem && (
        <div className="photo-modal" onClick={() => setHistoryModalItem(null)} role="dialog" aria-label="Complaint history">
          <div className="photo-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="photo-modal-head">
              <strong>History · {historyModalItem.id}</strong>
              <button onClick={() => setHistoryModalItem(null)}>✕</button>
            </div>
            <p><strong>{historyModalItem.title}</strong> — {historyModalItem.village}, {historyModalItem.mandal.split(' (')[0]}</p>
            <div className="wf-history-list">
              {(historyModalItem.timeline || []).map((ev, i) => (
                <div className="wf-history-step" key={i}>
                  <span className="wf-history-dot"><CheckCircle2 size={13} /></span>
                  <div>
                    <strong>{ev.stage}</strong>
                    <small>{ev.by} · {ev.at}</small>
                    {ev.note && <p>{ev.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
