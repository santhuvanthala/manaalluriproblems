import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Check,
  CheckCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MapPin,
  Plus,
  PlusCircle,
  RotateCcw,
  Search,
  Send,
  User,
  XCircle
} from 'lucide-react';
import PortalShell from './PortalShell.jsx';
import { formatNow } from '../store/usePortalStore.js';

export default function CitizenPortal({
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
  addCitizenComplaint,
  appealComplaint,
  notifications = [],
  markAllNotificationsRead,
  mandalsList = [],
  villagesDir = [],
  categoriesList = [],
  onPreviewPhoto,
  notify,
  DistrictEmblem,
  initialTrackId = ''
}) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [trackIdInput, setTrackIdInput] = useState(initialTrackId || '');
  const [trackedItem, setTrackedItem] = useState(() =>
    initialTrackId
      ? complaints.find((c) => c.id.toLowerCase() === initialTrackId.toLowerCase()) || null
      : complaints[0] || null
  );
  const [appealTargetId, setAppealTargetId] = useState('');
  const [appealText, setAppealText] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Complaint registration form state
  const [form, setForm] = useState({
    name: session?.name?.replace(' (Demo)', '') || '',
    mobile: session?.mobile || '',
    mandal: session?.mandal || mandalsList[0] || '',
    village: session?.village || villagesDir[0]?.name || 'Sample village A',
    category: categoriesList[0]?.en || 'Roads and Bridges',
    title: '',
    description: '',
    priority: 'Medium',
    locationText: ''
  });
  const [photo, setPhoto] = useState('');
  const [coords, setCoords] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [submittedCard, setSubmittedCard] = useState(null);

  const myComplaints = useMemo(() => {
    if (!session) return complaints;
    const baseName = (session.name || '').toLowerCase().replace(' (demo)', '');
    const mine = complaints.filter(
      (c) =>
        c.reportedById === session.id ||
        (baseName && c.name?.toLowerCase() === baseName) ||
        (session.mobile && c.mobile === session.mobile)
    );
    return mine.length ? mine : complaints;
  }, [complaints, session]);

  const counts = useMemo(() => {
    const total = myComplaints.length;
    const pending = myComplaints.filter((c) =>
      ['Pending Mandal Check', 'Forwarded to District', 'Appealed / Reopened'].includes(c.status)
    ).length;
    const inProgress = myComplaints.filter((c) =>
      ['Approved', 'Department Assigned', 'In Progress'].includes(c.status)
    ).length;
    const resolved = myComplaints.filter((c) => c.status === 'Resolved').length;
    const rejected = myComplaints.filter((c) => c.status === 'Rejected').length;
    return { total, pending, inProgress, resolved, rejected };
  }, [myComplaints]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const sidebarItems = [
    { id: 'dashboard', label: te ? 'డ్యాష్‌బోర్డ్' : 'Dashboard', Icon: LayoutDashboard },
    { id: 'register-complaint', label: te ? 'ఫిర్యాదు నమోదు' : 'Register Complaint', Icon: PlusCircle },
    { id: 'my-complaints', label: te ? 'నా ఫిర్యాదులు' : 'My Complaints', Icon: ClipboardList, badge: myComplaints.length },
    { id: 'track-complaint', label: te ? 'ఫిర్యాదు ట్రాక్' : 'Track Complaint', Icon: Search },
    { id: 'history', label: te ? 'ఫిర్యాదుల చరిత్ర' : 'Complaint History', Icon: History },
    { id: 'notifications', label: te ? 'నోటిఫికేషన్లు' : 'Notifications', Icon: Bell, badge: unreadCount },
    { id: 'profile', label: te ? 'ప్రొఫైల్' : 'Profile', Icon: User },
    { id: 'logout', label: te ? 'లాగ్ అవుట్' : 'Logout', Icon: LogOut }
  ];

  const mandalVillages = useMemo(() => {
    const list = villagesDir.filter((v) => v.mandal === form.mandal).map((v) => v.name);
    return list.length ? list : villagesDir.map((v) => v.name);
  }, [villagesDir, form.mandal]);

  const captureGps = () => {
    if (!navigator.geolocation) {
      setCoords('18.08120, 82.66150 (Demo GPS)');
      setForm((f) => ({ ...f, locationText: f.locationText || `${f.village}, ${f.mandal.split(' (')[0]}` }));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const c = `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
        setCoords(c);
        setForm((f) => ({ ...f, locationText: f.locationText || `GPS ${c} (${f.village})` }));
      },
      () => {
        setCoords('18.08120, 82.66150 (Demo fallback)');
        setForm((f) => ({ ...f, locationText: f.locationText || `${f.village}, ${f.mandal.split(' (')[0]}` }));
      }
    );
  };

  const handleSubmitComplaint = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Citizen Name is required';
    if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim())) er.mobile = 'Enter a valid 10-digit Mobile Number';
    if (!form.mandal) er.mandal = 'Select Mandal';
    if (!form.village.trim()) er.village = 'Select or enter Village';
    if (!form.category) er.category = 'Select Problem Category';
    if (!form.description.trim()) er.description = 'Problem Description is required';
    setFormErrors(er);
    if (Object.keys(er).length) return;

    const newItem = {
      id: `MA-${Date.now().toString().slice(-8)}`,
      reportedById: session?.id || '',
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      mandal: form.mandal,
      village: form.village,
      category: form.category,
      title: form.title.trim() || `${form.category} Issue in ${form.village}`,
      description: form.description.trim(),
      priority: form.priority,
      locationText: form.locationText.trim() || `${form.village}, ${form.mandal.split(' (')[0]}`,
      lat: coords.includes(',') ? Number(coords.split(',')[0]) : 18.18,
      lng: coords.includes(',') ? Number(coords.split(',')[1]) : 82.65,
      photo: photo || '/images/alluri-valley.jpg',
      date: new Date().toISOString().slice(0, 10),
      status: 'Pending Mandal Check',
      mandalStatus: 'Pending',
      forwardedToDistrict: false,
      assignedOfficer: `${form.mandal.split(' (')[0]} Mandal Officer`,
      mandalVerifiedBy: '',
      mandalVerifiedAt: '',
      mandalRemarks: '',
      rejectionReason: '',
      districtDecision: 'Pending',
      assignedDepartment: '',
      resolutionProof: null,
      remarks: 'Submitted by Citizen. Pending Mandal Officer inspection.',
      timeline: [
        {
          stage: 'Submitted by Citizen',
          by: form.name.trim(),
          at: formatNow(),
          note: `Reported in ${form.village}, ${form.mandal.split(' (')[0]}`
        }
      ]
    };

    addCitizenComplaint(newItem);
    setSubmittedCard(newItem);
    setTrackedItem(newItem);
    setTrackIdInput(newItem.id);
    notify?.(`Complaint ${newItem.id} registered successfully!`);
  };

  const openTrackerFor = (complaint) => {
    setTrackedItem(complaint);
    setTrackIdInput(complaint.id);
    setActiveTab('track-complaint');
  };

  const handleTrackSearch = (e) => {
    e.preventDefault();
    const found = complaints.find((c) => c.id.toLowerCase() === trackIdInput.trim().toLowerCase()) || null;
    setTrackedItem(found);
    if (!found) notify?.('No complaint matched that ID in local demo records.');
  };

  const submitAppeal = (e, id) => {
    e.preventDefault();
    if (!appealText.trim()) {
      notify?.('Please enter a reason for appealing/reopening this complaint.');
      return;
    }
    appealComplaint(id, appealText.trim());
    setAppealTargetId('');
    setAppealText('');
    // Refresh tracked item snapshot
    const updated = complaints.find((c) => c.id === id);
    if (updated) {
      setTrackedItem({
        ...updated,
        status: 'Appealed / Reopened',
        remarks: `Reopened by Citizen Appeal: ${appealText.trim()}`
      });
    }
  };

  const liveTracked = trackedItem
    ? complaints.find((c) => c.id === trackedItem.id) || trackedItem
    : null;

  const filteredMyComplaints = myComplaints.filter((c) =>
    statusFilter === 'All' ? true : c.status === statusFilter
  );

  return (
    <PortalShell
      roleTitle={te ? 'పౌరుని పోర్టల్' : 'Citizen Portal'}
      roleSubtitle={te ? 'పౌర డ్యాష్‌బోర్డ్' : 'Citizen Dashboard'}
      roleTone="blue"
      RoleIcon={User}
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
      {/* DASHBOARD OVERVIEW */}
      {activeTab === 'dashboard' && (
        <div className="pd-stack">
          <div className="pd-head">
            <div>
              <span className="eyebrow">CITIZEN PORTAL · DEMO OVERVIEW</span>
              <h1>{te ? 'పౌరుని డ్యాష్‌బోర్డ్' : `Welcome, ${session?.name?.split(' (')[0] || 'Citizen'}`}</h1>
              <p>Submit village grievances, monitor Mandal &amp; District officer actions, and view resolution proof.</p>
            </div>
            <div className="pd-head-actions">
              <button className="btn-primary" onClick={() => setActiveTab('register-complaint')}>
                <Plus size={16} /> Register Complaint
              </button>
              <button className="btn-soft" onClick={() => setActiveTab('track-complaint')}>
                <Search size={16} /> Track ID
              </button>
            </div>
          </div>

          <section className="pd-kpi-5">
            <div className="pd-kpi-card tone-blue" onClick={() => setActiveTab('my-complaints')}>
              <span className="pd-kpi-icon"><ClipboardList size={22} /></span>
              <div><small>Total Complaints</small><strong>{counts.total}</strong></div>
            </div>
            <div className="pd-kpi-card tone-orange" onClick={() => setActiveTab('my-complaints')}>
              <span className="pd-kpi-icon"><Clock size={22} /></span>
              <div><small>Pending</small><strong>{counts.pending}</strong></div>
            </div>
            <div className="pd-kpi-card tone-teal" onClick={() => setActiveTab('my-complaints')}>
              <span className="pd-kpi-icon"><ArrowRight size={22} /></span>
              <div><small>In Progress</small><strong>{counts.inProgress}</strong></div>
            </div>
            <div className="pd-kpi-card tone-green" onClick={() => setActiveTab('my-complaints')}>
              <span className="pd-kpi-icon"><CheckCircle2 size={22} /></span>
              <div><small>Resolved</small><strong>{counts.resolved}</strong></div>
            </div>
            <div className="pd-kpi-card tone-crimson" onClick={() => setActiveTab('my-complaints')}>
              <span className="pd-kpi-icon"><XCircle size={22} /></span>
              <div><small>Rejected</small><strong>{counts.rejected}</strong></div>
            </div>
          </section>

          <section className="pd-grid-2">
            <div className="pd-panel">
              <div className="pd-panel-head">
                <h2>Recent Citizen Complaints</h2>
                <button className="card-link" onClick={() => setActiveTab('my-complaints')}>
                  View All <ArrowRight size={14} />
                </button>
              </div>
              <div className="pd-list">
                {myComplaints.slice(0, 5).map((c) => (
                  <div className="pd-row-card" key={c.id}>
                    <button
                      className="wf-thumb-btn"
                      onClick={() => c.photo && onPreviewPhoto?.({ src: c.photo, title: c.title, caption: `${c.village}, ${c.mandal.split(' (')[0]}` })}
                    >
                      {c.photo ? <img src={c.photo} alt={c.title} /> : <ImageIcon size={18} />}
                    </button>
                    <div className="pd-row-info">
                      <div className="pd-row-top">
                        <strong>{c.title}</strong>
                        <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                      </div>
                      <small>{c.id} · {c.village}, {c.mandal.split(' (')[0]} · {c.date}</small>
                      {c.rejectionReason && (
                        <small className="pd-reject-inline">Rejection Reason: {c.rejectionReason}</small>
                      )}
                    </div>
                    <button className="btn-soft small" onClick={() => openTrackerFor(c)}>
                      Track
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pd-panel">
              <div className="pd-panel-head">
                <h2>Recent Notifications ({unreadCount})</h2>
                <button className="card-link" onClick={markAllNotificationsRead}>
                  <CheckCheck size={14} /> Mark read
                </button>
              </div>
              <div className="wf-notif-list">
                {notifications.length === 0 ? (
                  <p className="wf-empty-note">No notifications yet.</p>
                ) : (
                  notifications.slice(0, 4).map((n) => (
                    <button
                      key={n.id}
                      className={n.read ? 'wf-notif-item' : 'wf-notif-item unread'}
                      onClick={() => {
                        const match = complaints.find((c) => c.id === n.complaintId);
                        if (match) openTrackerFor(match);
                      }}
                    >
                      <div className="wf-notif-top">
                        <strong>{n.title}</strong>
                        <span>{n.time}</span>
                      </div>
                      <p>{n.message}</p>
                    </button>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* REGISTER COMPLAINT */}
      {activeTab === 'register-complaint' && (
        <div className="pd-stack">
          <div className="pd-head">
            <div>
              <span className="eyebrow">CITIZEN GRIEVANCE SUBMISSION</span>
              <h1>{te ? 'కొత్త ఫిర్యాదు నమోదు' : 'Register a Village Complaint'}</h1>
              <p>Fill out the details below. Complaints go directly to your Mandal Officer queue (frontend demo).</p>
            </div>
          </div>

          {submittedCard ? (
            <div className="pd-panel pd-success-box">
              <CheckCircle2 size={42} color="#1f9d55" />
              <h2>Complaint Registered Successfully!</h2>
              <p>Your complaint has been routed to {submittedCard.mandal.split(' (')[0]} Mandal Officer for verification.</p>
              <div className="pd-id-chip">
                <small>UNIQUE COMPLAINT ID</small>
                <strong>{submittedCard.id}</strong>
              </div>
              <div className="pd-head-actions">
                <button className="btn-primary" onClick={() => openTrackerFor(submittedCard)}>
                  Track Complaint <ArrowRight size={15} />
                </button>
                <button
                  className="btn-soft"
                  onClick={() => {
                    setSubmittedCard(null);
                    setForm({ ...form, title: '', description: '', locationText: '' });
                    setPhoto('');
                  }}
                >
                  Register Another
                </button>
              </div>
            </div>
          ) : (
            <form className="pd-panel pd-form" onSubmit={handleSubmitComplaint} noValidate>
              <div className="form-grid">
                <label className="field">
                  <span>Citizen Name *</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" />
                  {formErrors.name && <small className="field-error">{formErrors.name}</small>}
                </label>
                <label className="field">
                  <span>Mobile Number *</span>
                  <input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="10-digit mobile number" />
                  {formErrors.mobile && <small className="field-error">{formErrors.mobile}</small>}
                </label>
                <label className="field">
                  <span>Mandal *</span>
                  <select
                    value={form.mandal}
                    onChange={(e) => {
                      const nextMandal = e.target.value;
                      const vMatch = villagesDir.find((v) => v.mandal === nextMandal);
                      setForm({ ...form, mandal: nextMandal, village: vMatch ? vMatch.name : form.village });
                    }}
                  >
                    {mandalsList.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  {formErrors.mandal && <small className="field-error">{formErrors.mandal}</small>}
                </label>
                <label className="field">
                  <span>Village *</span>
                  <select value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })}>
                    {mandalVillages.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                  {formErrors.village && <small className="field-error">{formErrors.village}</small>}
                </label>
                <label className="field">
                  <span>Problem Category *</span>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {categoriesList.filter((c) => c.enabled !== false).map((c) => (
                      <option key={c.id} value={c.en}>{c.en}</option>
                    ))}
                  </select>
                  {formErrors.category && <small className="field-error">{formErrors.category}</small>}
                </label>
                <label className="field">
                  <span>Priority</span>
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </label>
                <label className="field field-wide">
                  <span>Complaint Subject / Title</span>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Short summary (e.g. Borewell pump repair needed)" />
                </label>
                <label className="field field-wide">
                  <span>Problem Description *</span>
                  <textarea
                    rows="4"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe the issue clearly, when it started, and affected households..."
                  />
                  {formErrors.description && <small className="field-error">{formErrors.description}</small>}
                </label>
                <label className="field field-wide">
                  <span>Location / Landmark</span>
                  <div className="gps-row">
                    <input
                      value={form.locationText}
                      onChange={(e) => setForm({ ...form, locationText: e.target.value })}
                      placeholder="Landmark or GPS coordinates"
                    />
                    <button type="button" className="btn-soft" onClick={captureGps}>
                      <MapPin size={15} /> Capture GPS
                    </button>
                  </div>
                  {coords && <small className="muted">Captured coordinates: {coords}</small>}
                </label>
                <label className="field field-wide">
                  <span>Upload Photo Evidence</span>
                  <div className="upload-box">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const r = new FileReader();
                          r.onload = () => setPhoto(r.result);
                          r.readAsDataURL(f);
                        }
                      }}
                    />
                    {photo ? <img src={photo} alt="Preview" /> : <><Plus size={18} /><strong>Choose photo from device</strong><small>Stored locally in browser demo</small></>}
                  </div>
                  <div className="sample-photo-row">
                    <span>Quick sample photo:</span>
                    <button type="button" className="btn-soft small-btn" onClick={() => setPhoto('/images/alluri-hero.jpg')}>Road Sample</button>
                    <button type="button" className="btn-soft small-btn" onClick={() => setPhoto('/images/alluri-hills.jpg')}>Water Sample</button>
                    <button type="button" className="btn-soft small-btn" onClick={() => setPhoto('/images/alluri-valley.jpg')}>Village Sample</button>
                  </div>
                </label>
              </div>
              <div className="pd-form-foot">
                <span className="muted">Demo Note: Saved in local browser storage only.</span>
                <button type="submit" className="btn-primary">
                  <Send size={15} /> Submit Complaint
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* MY COMPLAINTS */}
      {activeTab === 'my-complaints' && (
        <div className="pd-stack">
          <div className="pd-head">
            <div>
              <span className="eyebrow">CITIZEN SUBMISSIONS</span>
              <h1>My Complaints ({filteredMyComplaints.length})</h1>
            </div>
            <div className="pd-head-actions">
              <select className="mini-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All Statuses</option>
                <option value="Pending Mandal Check">Pending Mandal Check</option>
                <option value="Forwarded to District">Forwarded to District</option>
                <option value="Department Assigned">Department Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
                <option value="Appealed / Reopened">Appealed / Reopened</option>
              </select>
              <button className="btn-primary small" onClick={() => setActiveTab('register-complaint')}>
                <Plus size={15} /> New Complaint
              </button>
            </div>
          </div>

          <div className="pd-panel">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>COMPLAINT ID</th>
                    <th>ISSUE &amp; LOCATION</th>
                    <th>CATEGORY</th>
                    <th>ASSIGNED OFFICER</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMyComplaints.map((c) => (
                    <tr key={c.id}>
                      <td><strong>{c.id}</strong><small>{c.date}</small></td>
                      <td>
                        <strong>{c.title}</strong>
                        <small>{c.village}, {c.mandal.split(' (')[0]}</small>
                      </td>
                      <td>{c.category}</td>
                      <td>{c.assignedOfficer || 'Mandal Officer'}</td>
                      <td>
                        <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                      </td>
                      <td>
                        <div className="pd-table-actions">
                          <button className="btn-soft small" onClick={() => openTrackerFor(c)}>Track</button>
                          {(c.status === 'Rejected' || c.status === 'Resolved') && (
                            <button
                              className="btn-soft small"
                              onClick={() => {
                                setAppealTargetId(c.id);
                                setActiveTab('track-complaint');
                                setTrackedItem(c);
                                setTrackIdInput(c.id);
                              }}
                            >
                              <RotateCcw size={13} /> Appeal
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TRACK COMPLAINT */}
      {activeTab === 'track-complaint' && (
        <div className="pd-stack">
          <div className="pd-head">
            <div>
              <span className="eyebrow">LIVE WORKFLOW TRACKER</span>
              <h1>Track Complaint Status</h1>
              <p>Inspect unique complaint ID, assigned officer, remarks, rejection reason, timeline, resolution proof, or appeal.</p>
            </div>
          </div>

          <form className="pd-panel pd-search-bar" onSubmit={handleTrackSearch}>
            <Search size={18} />
            <input
              value={trackIdInput}
              onChange={(e) => setTrackIdInput(e.target.value)}
              placeholder="Enter Complaint ID (e.g. MA-2025-1048, MA-2025-1046, MA-2025-1051)"
            />
            <button type="submit" className="btn-primary">Track ID</button>
          </form>

          {!liveTracked ? (
            <div className="pd-panel empty-state">
              <AlertCircle size={26} />
              <h3>No complaint selected</h3>
              <p>Enter a valid complaint ID or select one from My Complaints.</p>
            </div>
          ) : (
            <div className="pd-panel pd-track-card">
              <div className="pd-track-top">
                <div>
                  <span className="eyebrow">UNIQUE COMPLAINT ID · {liveTracked.id}</span>
                  <h2>{liveTracked.title}</h2>
                  <p>{liveTracked.category} · {liveTracked.village}, {liveTracked.mandal.split(' (')[0]}</p>
                </div>
                <span className={`pill-status status-${liveTracked.status.toLowerCase().replaceAll(' ', '-')}`}>
                  {liveTracked.status}
                </span>
              </div>

              <div className="pd-meta-4">
                <div><small>CURRENT STATUS</small><strong>{liveTracked.status}</strong></div>
                <div><small>ASSIGNED OFFICER</small><strong>{liveTracked.assignedOfficer || 'Mandal Officer'}</strong></div>
                <div><small>DEPARTMENT</small><strong>{liveTracked.assignedDepartment || 'Pending Assignment'}</strong></div>
                <div><small>LOCATION</small><strong>{liveTracked.locationText || liveTracked.village}</strong></div>
              </div>

              <div className="pd-remarks-box">
                <strong>Officer Remarks</strong>
                <p>{liveTracked.mandalRemarks || liveTracked.remarks || 'No remarks recorded yet.'}</p>
              </div>

              {liveTracked.rejectionReason && (
                <div className="pd-reject-box">
                  <XCircle size={18} />
                  <div>
                    <strong>Rejection Reason</strong>
                    <p>{liveTracked.rejectionReason}</p>
                  </div>
                </div>
              )}

              {liveTracked.resolutionProof && (
                <div className="pd-proof-box">
                  <button
                    className="wf-photo-box"
                    onClick={() =>
                      onPreviewPhoto?.({
                        src: liveTracked.resolutionProof.photo,
                        title: `Resolution Proof · ${liveTracked.id}`,
                        caption: liveTracked.resolutionProof.note
                      })
                    }
                  >
                    <img src={liveTracked.resolutionProof.photo} alt="Resolution proof" />
                  </button>
                  <div>
                    <span className="eyebrow">RESOLUTION PROOF ATTACHED</span>
                    <strong>{liveTracked.resolutionProof.note}</strong>
                    <small>
                      Uploaded by {liveTracked.resolutionProof.uploadedBy} · {liveTracked.resolutionProof.uploadedAt}
                    </small>
                  </div>
                </div>
              )}

              <div className="pd-timeline">
                <h3>Complaint Timeline</h3>
                <div className="wf-history-list">
                  {(liveTracked.timeline || []).map((step, i) => (
                    <div className="wf-history-step" key={i}>
                      <span className="wf-history-dot"><Check size={13} /></span>
                      <div>
                        <strong>{step.stage}</strong>
                        <small>{step.by} · {step.at}</small>
                        {step.note && <p>{step.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Appeal / Reopen Option */}
              {(liveTracked.status === 'Rejected' || liveTracked.status === 'Resolved') && (
                <div className="pd-appeal-box">
                  <div className="pd-appeal-head">
                    <div>
                      <strong>Not satisfied with outcome? Appeal / Reopen Complaint</strong>
                      <small>Reopening escalates this complaint to Mandal &amp; District Officers for fresh review.</small>
                    </div>
                    {appealTargetId !== liveTracked.id && (
                      <button className="btn-primary small" onClick={() => setAppealTargetId(liveTracked.id)}>
                        <RotateCcw size={14} /> Appeal / Reopen
                      </button>
                    )}
                  </div>
                  {appealTargetId === liveTracked.id && (
                    <form className="pd-appeal-form" onSubmit={(e) => submitAppeal(e, liveTracked.id)}>
                      <textarea
                        rows="3"
                        value={appealText}
                        onChange={(e) => setAppealText(e.target.value)}
                        placeholder="Explain why you are appealing or reopening this complaint..."
                      />
                      <div className="pd-head-actions">
                        <button type="submit" className="btn-primary small">Submit Appeal</button>
                        <button type="button" className="btn-soft small" onClick={() => setAppealTargetId('')}>Cancel</button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* COMPLAINT HISTORY */}
      {activeTab === 'history' && (
        <div className="pd-stack">
          <div className="pd-head">
            <div>
              <span className="eyebrow">COMPLETE LOG</span>
              <h1>Complaint History ({myComplaints.length})</h1>
            </div>
          </div>
          <div className="pd-list">
            {myComplaints.map((c) => (
              <div className="pd-panel pd-history-item" key={c.id}>
                <div className="pd-track-top">
                  <div>
                    <span className="eyebrow">{c.id} · {c.category} · {c.date}</span>
                    <h3>{c.title}</h3>
                  </div>
                  <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                </div>
                <p>{c.description}</p>
                <div className="wf-history-list">
                  {(c.timeline || []).map((ev, idx) => (
                    <div className="history-log-row" key={idx}>
                      <i />
                      <div>
                        <strong>{ev.stage}</strong>
                        <span>{ev.by} · {ev.at}{ev.note ? ` — ${ev.note}` : ''}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {activeTab === 'notifications' && (
        <div className="pd-stack">
          <div className="pd-head">
            <div>
              <span className="eyebrow">ALERTS &amp; UPDATES</span>
              <h1>Citizen Notifications ({unreadCount} unread)</h1>
            </div>
            <button className="btn-soft" onClick={markAllNotificationsRead}>
              <CheckCheck size={15} /> Mark All Read
            </button>
          </div>
          <div className="pd-panel">
            <div className="wf-notif-list">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  className={n.read ? 'wf-notif-item' : 'wf-notif-item unread'}
                  onClick={() => {
                    const match = complaints.find((c) => c.id === n.complaintId);
                    if (match) openTrackerFor(match);
                  }}
                >
                  <div className="wf-notif-top">
                    <strong>{n.title}</strong>
                    <span>{n.time}</span>
                  </div>
                  <p>{n.message}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PROFILE */}
      {activeTab === 'profile' && (
        <div className="pd-stack">
          <div className="pd-head">
            <div>
              <span className="eyebrow">DEMO ACCOUNT</span>
              <h1>Citizen Profile</h1>
            </div>
          </div>
          <div className="pd-panel pd-profile-card">
            <div className="pd-profile-head">
              <span className="pd-avatar tone-blue"><User size={28} /></span>
              <div>
                <h2>{session?.name || 'Citizen (Demo)'}</h2>
                <p>Registered Citizen · Mana Alluri Portal Demo</p>
              </div>
            </div>
            <div className="pd-meta-4">
              <div><small>EMAIL</small><strong>{session?.email || 'citizen@manaalluri.demo'}</strong></div>
              <div><small>MOBILE</small><strong>{session?.mobile || '9876543210'}</strong></div>
              <div><small>MANDAL</small><strong>{session?.mandal?.split(' (')[0] || 'Paderu'}</strong></div>
              <div><small>VILLAGE</small><strong>{session?.village || 'Sample village A'}</strong></div>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
