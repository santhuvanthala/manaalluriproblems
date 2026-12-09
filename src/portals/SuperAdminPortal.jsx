import React, { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  Crown,
  Download,
  Edit3,
  FileText,
  Home as HomeIcon,
  KeyRound,
  Landmark,
  Layers,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Plus,
  RotateCcw,
  Settings,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
  Users
} from 'lucide-react';
import PortalShell from './PortalShell.jsx';

export default function SuperAdminPortal({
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
  saveComplaintsList,
  notifications = [],
  markAllNotificationsRead,
  officers = [],
  saveOfficer,
  deleteOfficer,
  citizens = [],
  saveCitizenRecord,
  mandalsList = [],
  addMandal,
  villagesDir = [],
  saveVillage,
  departmentsList = [],
  addDepartment,
  categoriesList = [],
  addCategory,
  toggleCategory,
  announcements = [],
  saveAnnouncement,
  rolePermissions = {},
  togglePermission,
  activityLogs = [],
  systemSettings = {},
  updateSystemSettings,
  resetDemoData,
  notify,
  DistrictEmblem
}) {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Officer create/edit form state
  const [officerForm, setOfficerForm] = useState({
    id: '',
    role: 'officer',
    name: '',
    email: '',
    mobile: '',
    mandal: mandalsList[0] || '',
    department: departmentsList[0] || '',
    designation: 'Mandal Officer',
    office: 'Paderu Collectorate (Demo)'
  });

  // Citizen add form
  const [citizenForm, setCitizenForm] = useState({
    name: '',
    mobile: '',
    email: '',
    mandal: mandalsList[0] || '',
    village: villagesDir[0]?.name || 'Sample village A'
  });

  // Geography & Department & Category & Announcement forms
  const [newMandalName, setNewMandalName] = useState('');
  const [villageForm, setVillageForm] = useState({
    name: '',
    mandal: mandalsList[0] || '',
    population: '1,200'
  });
  const [newDeptName, setNewDeptName] = useState('');
  const [catForm, setCatForm] = useState({ en: '', te: '', desc: '' });
  const [annForm, setAnnForm] = useState({ title: '', teTitle: '', target: 'problems' });

  const unreadCount = notifications.filter((n) => !n.read).length;
  const mandalOfficers = useMemo(() => officers.filter((o) => o.role === 'officer'), [officers]);
  const districtOfficers = useMemo(() => officers.filter((o) => o.role === 'admin'), [officers]);

  const sidebarItems = [
    { id: 'dashboard', label: te ? 'డ్యాష్‌బోర్డ్' : 'Dashboard', Icon: LayoutDashboard },
    { id: 'citizens', label: te ? 'పౌరుల నిర్వహణ' : 'Manage Citizens', Icon: Users, badge: citizens.length },
    { id: 'mandal-officers', label: te ? 'మండల అధికారులు' : 'Manage Mandal Officers', Icon: ShieldCheck, badge: mandalOfficers.length },
    { id: 'district-officers', label: te ? 'జిల్లా అధికారులు' : 'Manage District Officers', Icon: Landmark, badge: districtOfficers.length },
    { id: 'villages', label: te ? 'గ్రామాల నిర్వహణ' : 'Manage Villages', Icon: HomeIcon, badge: villagesDir.length },
    { id: 'mandals', label: te ? 'మండలాల నిర్వహణ' : 'Manage Mandals', Icon: Building2, badge: mandalsList.length },
    { id: 'departments', label: te ? 'శాఖల నిర్వహణ' : 'Manage Departments', Icon: Briefcase, badge: departmentsList.length },
    { id: 'complaints', label: te ? 'ఫిర్యాదుల నిర్వహణ' : 'Manage Complaints', Icon: ClipboardList, badge: complaints.length },
    { id: 'permissions', label: te ? 'పాత్రలు & అనుమతులు' : 'User Roles & Permissions', Icon: KeyRound },
    { id: 'reports', label: te ? 'నివేదికలు' : 'Reports', Icon: BarChart3 },
    { id: 'settings', label: te ? 'సిస్టమ్ సెట్టింగ్‌లు' : 'System Settings', Icon: Settings },
    { id: 'logs', label: te ? 'కార్యకలాప లాగ్స్' : 'Activity Logs', Icon: Activity, badge: activityLogs.length },
    { id: 'logout', label: te ? 'లాగ్ అవుట్' : 'Logout', Icon: LogOut }
  ];

  const handleSaveOfficerSubmit = (e, forcedRole) => {
    e.preventDefault();
    if (!officerForm.name.trim() || !officerForm.email.trim()) {
      notify?.('Officer Name and Email are required.');
      return;
    }
    saveOfficer({
      ...officerForm,
      role: forcedRole,
      mandal: forcedRole === 'admin' ? 'All Mandals' : officerForm.mandal
    });
    setOfficerForm({
      id: '',
      role: forcedRole,
      name: '',
      email: '',
      mobile: '',
      mandal: mandalsList[0] || '',
      department: departmentsList[0] || '',
      designation: forcedRole === 'admin' ? 'District Officer' : 'Mandal Officer',
      office: 'Paderu Collectorate (Demo)'
    });
  };

  const startEditOfficer = (off, tabId) => {
    setOfficerForm({
      id: off.id,
      role: off.role,
      name: off.name,
      email: off.email,
      mobile: off.mobile,
      mandal: off.mandal || mandalsList[0],
      department: off.department || departmentsList[0],
      designation: off.designation || '',
      office: off.office || 'Paderu Collectorate (Demo)'
    });
    setActiveTab(tabId);
  };

  const handleAdminStatusOverride = (id, nextStatus) => {
    const next = complaints.map((c) => (c.id === id ? { ...c, status: nextStatus } : c));
    saveComplaintsList(next);
    notify?.(`Super Admin updated ${id} status to ${nextStatus}`);
  };

  const handleExportSystemCsv = () => {
    const cols = ['id', 'name', 'mandal', 'village', 'category', 'assignedDepartment', 'status', 'date'];
    const body = [
      cols.join(','),
      ...complaints.map((c) => cols.map((k) => `"${String(c[k] || '').replaceAll('"', '""')}"`).join(','))
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }));
    a.download = 'mana-alluri-superadmin-system-report.csv';
    a.click();
    URL.revokeObjectURL(a.href);
    notify?.('Exported full system report CSV.');
  };

  return (
    <PortalShell
      roleTitle={te ? 'సూపర్ అడ్మిన్ పోర్టల్' : 'Super Admin Portal'}
      roleSubtitle="System Control Center"
      roleTone="purple"
      RoleIcon={Crown}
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
      <div className="pd-head">
        <div>
          <span className="eyebrow">LEVEL 4 · SUPER ADMIN GOVERNANCE &amp; CONFIGURATION</span>
          <h1>{sidebarItems.find((s) => s.id === activeTab)?.label || 'Super Admin Dashboard'}</h1>
          <p>Manage officers, citizens, 11 mandals, villages, departments, complaint categories, announcements &amp; role permissions.</p>
        </div>
        <div className="pd-head-actions">
          <button className="btn-primary small" onClick={handleExportSystemCsv}>
            <Download size={14} /> Export Report
          </button>
          <button className="btn-soft small" onClick={resetDemoData}>
            <RotateCcw size={14} /> Reset Demo
          </button>
        </div>
      </div>

      {/* DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="pd-stack">
          <section className="pd-kpi-5">
            <div className="pd-kpi-card tone-blue" onClick={() => setActiveTab('citizens')}>
              <span className="pd-kpi-icon"><Users size={22} /></span>
              <div><small>Citizens Directory</small><strong>{citizens.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-orange" onClick={() => setActiveTab('mandal-officers')}>
              <span className="pd-kpi-icon"><ShieldCheck size={22} /></span>
              <div><small>Mandal Officers</small><strong>{mandalOfficers.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-green" onClick={() => setActiveTab('district-officers')}>
              <span className="pd-kpi-icon"><Landmark size={22} /></span>
              <div><small>District Officers</small><strong>{districtOfficers.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-teal" onClick={() => setActiveTab('mandals')}>
              <span className="pd-kpi-icon"><Building2 size={22} /></span>
              <div><small>Mandals / Villages</small><strong>{mandalsList.length} / {villagesDir.length}</strong></div>
            </div>
            <div className="pd-kpi-card tone-purple" onClick={() => setActiveTab('complaints')}>
              <span className="pd-kpi-icon"><ClipboardList size={22} /></span>
              <div><small>Total Complaints</small><strong>{complaints.length}</strong></div>
            </div>
          </section>

          {/* Portal Announcements & Categories quick management */}
          <section className="pd-grid-2">
            <div className="pd-panel">
              <div className="pd-panel-head">
                <h2><Megaphone size={17} /> Portal Announcements (Homepage Feed)</h2>
              </div>
              <form
                className="pd-inline-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!annForm.title.trim()) return;
                  saveAnnouncement(annForm);
                  setAnnForm({ title: '', teTitle: '', target: 'problems' });
                }}
              >
                <input
                  value={annForm.title}
                  onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                  placeholder="New portal announcement title..."
                />
                <button type="submit" className="btn-primary small"><Plus size={14} /> Publish</button>
              </form>
              <div className="pd-list">
                {announcements.map((a) => (
                  <div className="pd-row-card" key={a.id}>
                    <div className="pd-row-info">
                      <strong>{a.title}</strong>
                      <small>{a.date} · Status: {a.active ? 'Published' : 'Hidden'}</small>
                    </div>
                    <button
                      className="btn-soft small"
                      onClick={() => saveAnnouncement({ ...a, active: !a.active })}
                    >
                      {a.active ? 'Hide' : 'Show'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pd-panel">
              <div className="pd-panel-head">
                <h2><Layers size={17} /> Complaint Categories ({categoriesList.length})</h2>
              </div>
              <form
                className="pd-inline-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!catForm.en.trim()) return;
                  addCategory(catForm.en, catForm.te, catForm.desc);
                  setCatForm({ en: '', te: '', desc: '' });
                }}
              >
                <input
                  value={catForm.en}
                  onChange={(e) => setCatForm({ ...catForm, en: e.target.value })}
                  placeholder="Add complaint category..."
                />
                <button type="submit" className="btn-primary small"><Plus size={14} /> Add</button>
              </form>
              <div className="pd-chip-grid">
                {categoriesList.map((cat) => (
                  <button
                    key={cat.id}
                    className={cat.enabled !== false ? 'pd-cat-chip active' : 'pd-cat-chip'}
                    onClick={() => toggleCategory(cat.id)}
                    title="Click to enable/disable category"
                  >
                    <span>{cat.en}</span>
                    <small>{cat.enabled !== false ? 'ON' : 'OFF'}</small>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* MANAGE CITIZENS */}
      {activeTab === 'citizens' && (
        <div className="pd-stack">
          <form
            className="pd-panel pd-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!citizenForm.name.trim() || !citizenForm.mobile.trim()) {
                notify?.('Citizen Name and Mobile are required.');
                return;
              }
              saveCitizenRecord(citizenForm);
              setCitizenForm({ name: '', mobile: '', email: '', mandal: mandalsList[0] || '', village: villagesDir[0]?.name || '' });
            }}
          >
            <div className="pd-panel-head"><h2><UserPlus size={17} /> Add Citizen Record (Demo)</h2></div>
            <div className="form-grid">
              <label className="field"><span>Full Name</span><input value={citizenForm.name} onChange={(e) => setCitizenForm({ ...citizenForm, name: e.target.value })} placeholder="Citizen Name" /></label>
              <label className="field"><span>Mobile</span><input value={citizenForm.mobile} onChange={(e) => setCitizenForm({ ...citizenForm, mobile: e.target.value })} placeholder="10-digit mobile" /></label>
              <label className="field"><span>Email</span><input value={citizenForm.email} onChange={(e) => setCitizenForm({ ...citizenForm, email: e.target.value })} placeholder="email@manaalluri.demo" /></label>
              <label className="field"><span>Mandal</span>
                <select value={citizenForm.mandal} onChange={(e) => setCitizenForm({ ...citizenForm, mandal: e.target.value })}>
                  {mandalsList.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
            </div>
            <div className="pd-form-foot"><span /><button type="submit" className="btn-primary small"><Plus size={14} /> Add Citizen</button></div>
          </form>

          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Registered Citizens ({citizens.length})</h2></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>ID</th><th>NAME</th><th>MOBILE &amp; EMAIL</th><th>MANDAL &amp; VILLAGE</th><th>STATUS</th></tr></thead>
                <tbody>
                  {citizens.map((c) => (
                    <tr key={c.id}>
                      <td><strong>{c.id}</strong></td>
                      <td><strong>{c.name}</strong></td>
                      <td>{c.mobile}<small>{c.email}</small></td>
                      <td>{c.mandal?.split(' (')[0]}<small>{c.village}</small></td>
                      <td>
                        <button
                          className="btn-soft small"
                          onClick={() => saveCitizenRecord({ ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' })}
                        >
                          {c.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MANAGE MANDAL OFFICERS */}
      {activeTab === 'mandal-officers' && (
        <div className="pd-stack">
          <form className="pd-panel pd-form" onSubmit={(e) => handleSaveOfficerSubmit(e, 'officer')}>
            <div className="pd-panel-head">
              <h2>{officerForm.id ? 'Edit Mandal Officer' : 'Create & Assign Mandal Officer'}</h2>
              {officerForm.id && (
                <button type="button" className="btn-soft small" onClick={() => setOfficerForm({ ...officerForm, id: '', name: '', email: '', mobile: '' })}>
                  Cancel Edit
                </button>
              )}
            </div>
            <div className="form-grid">
              <label className="field"><span>Officer Name *</span><input value={officerForm.name} onChange={(e) => setOfficerForm({ ...officerForm, name: e.target.value })} placeholder="e.g. K. Ramesh" /></label>
              <label className="field"><span>Official Email *</span><input value={officerForm.email} onChange={(e) => setOfficerForm({ ...officerForm, email: e.target.value })} placeholder="officer@manaalluri.demo" /></label>
              <label className="field"><span>Mobile</span><input value={officerForm.mobile} onChange={(e) => setOfficerForm({ ...officerForm, mobile: e.target.value })} placeholder="9876543210" /></label>
              <label className="field"><span>Assign Mandal</span>
                <select value={officerForm.mandal} onChange={(e) => setOfficerForm({ ...officerForm, mandal: e.target.value })}>
                  {mandalsList.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label className="field"><span>Department</span>
                <select value={officerForm.department} onChange={(e) => setOfficerForm({ ...officerForm, department: e.target.value })}>
                  {departmentsList.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </label>
              <label className="field"><span>Designation</span><input value={officerForm.designation} onChange={(e) => setOfficerForm({ ...officerForm, designation: e.target.value })} placeholder="Mandal Officer" /></label>
            </div>
            <div className="pd-form-foot">
              <span className="muted">Demo account updates immediately in Mandal Officer portal</span>
              <button type="submit" className="btn-primary small">{officerForm.id ? 'Update Officer' : 'Create Mandal Officer'}</button>
            </div>
          </form>

          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Mandal Officers ({mandalOfficers.length})</h2></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>ID</th><th>NAME</th><th>ASSIGNED MANDAL</th><th>DEPARTMENT</th><th>ACTIONS</th></tr></thead>
                <tbody>
                  {mandalOfficers.map((o) => (
                    <tr key={o.id}>
                      <td><strong>{o.id}</strong></td>
                      <td><strong>{o.name}</strong><small>{o.email} · {o.mobile}</small></td>
                      <td>{o.mandal?.split(' (')[0]}</td>
                      <td>{o.department}</td>
                      <td>
                        <div className="pd-table-actions">
                          <button className="btn-soft small" onClick={() => startEditOfficer(o, 'mandal-officers')}><Edit3 size={13} /> Edit</button>
                          <button className="btn-danger-soft small" onClick={() => deleteOfficer(o.id)}><Trash2 size={13} /></button>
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

      {/* MANAGE DISTRICT OFFICERS */}
      {activeTab === 'district-officers' && (
        <div className="pd-stack">
          <form className="pd-panel pd-form" onSubmit={(e) => handleSaveOfficerSubmit(e, 'admin')}>
            <div className="pd-panel-head">
              <h2>{officerForm.id ? 'Edit District Officer' : 'Create District Officer Account'}</h2>
            </div>
            <div className="form-grid">
              <label className="field"><span>Officer Name *</span><input value={officerForm.name} onChange={(e) => setOfficerForm({ ...officerForm, name: e.target.value })} placeholder="District Officer Name" /></label>
              <label className="field"><span>Official Email *</span><input value={officerForm.email} onChange={(e) => setOfficerForm({ ...officerForm, email: e.target.value })} placeholder="district.new@manaalluri.demo" /></label>
              <label className="field"><span>Mobile</span><input value={officerForm.mobile} onChange={(e) => setOfficerForm({ ...officerForm, mobile: e.target.value })} placeholder="9876543235" /></label>
              <label className="field"><span>District Office</span><input value={officerForm.office} onChange={(e) => setOfficerForm({ ...officerForm, office: e.target.value })} placeholder="Paderu Collectorate (Demo)" /></label>
            </div>
            <div className="pd-form-foot"><span /><button type="submit" className="btn-primary small">{officerForm.id ? 'Update District Officer' : 'Create District Officer'}</button></div>
          </form>

          <div className="pd-panel">
            <div className="pd-panel-head"><h2>District Officers ({districtOfficers.length})</h2></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>ID</th><th>NAME</th><th>OFFICE</th><th>DEPARTMENT</th><th>ACTIONS</th></tr></thead>
                <tbody>
                  {districtOfficers.map((o) => (
                    <tr key={o.id}>
                      <td><strong>{o.id}</strong></td>
                      <td><strong>{o.name}</strong><small>{o.email}</small></td>
                      <td>{o.office || 'Paderu Collectorate'}</td>
                      <td>{o.department}</td>
                      <td>
                        <div className="pd-table-actions">
                          <button className="btn-soft small" onClick={() => startEditOfficer(o, 'district-officers')}><Edit3 size={13} /> Edit</button>
                          <button className="btn-danger-soft small" onClick={() => deleteOfficer(o.id)}><Trash2 size={13} /></button>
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

      {/* MANAGE VILLAGES */}
      {activeTab === 'villages' && (
        <div className="pd-stack">
          <form
            className="pd-panel pd-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!villageForm.name.trim()) return;
              saveVillage(villageForm);
              setVillageForm({ name: '', mandal: mandalsList[0] || '', population: '1,200' });
            }}
          >
            <div className="pd-panel-head"><h2>Assign / Add Village to Mandal</h2></div>
            <div className="form-grid">
              <label className="field"><span>Village Name *</span><input value={villageForm.name} onChange={(e) => setVillageForm({ ...villageForm, name: e.target.value })} placeholder="e.g. Tajangi Hamlet" /></label>
              <label className="field"><span>Assign to Mandal</span>
                <select value={villageForm.mandal} onChange={(e) => setVillageForm({ ...villageForm, mandal: e.target.value })}>
                  {mandalsList.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label className="field"><span>Estimated Population (Demo)</span><input value={villageForm.population} onChange={(e) => setVillageForm({ ...villageForm, population: e.target.value })} /></label>
            </div>
            <div className="pd-form-foot"><span /><button type="submit" className="btn-primary small"><Plus size={14} /> Save Village</button></div>
          </form>

          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Villages Directory ({villagesDir.length})</h2></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>ID</th><th>VILLAGE</th><th>ASSIGNED MANDAL</th><th>POPULATION</th><th>STATUS</th></tr></thead>
                <tbody>
                  {villagesDir.map((v) => (
                    <tr key={v.id}>
                      <td><strong>{v.id}</strong></td>
                      <td><strong>{v.name}</strong></td>
                      <td>{v.mandal?.split(' (')[0]}</td>
                      <td>{v.population}</td>
                      <td><span className="pill-status status-resolved">{v.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MANAGE MANDALS */}
      {activeTab === 'mandals' && (
        <div className="pd-stack">
          <form
            className="pd-panel pd-inline-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!newMandalName.trim()) return;
              addMandal(newMandalName);
              setNewMandalName('');
            }}
          >
            <input value={newMandalName} onChange={(e) => setNewMandalName(e.target.value)} placeholder="Add new mandal name..." />
            <button type="submit" className="btn-primary small"><Plus size={14} /> Add Mandal</button>
          </form>
          <div className="pd-panel">
            <div className="pd-panel-head"><h2>All Mandals ({mandalsList.length})</h2></div>
            <div className="pd-village-grid">
              {mandalsList.map((m, idx) => (
                <div className="pd-village-card" key={m}>
                  <span className="eyebrow">MANDAL {String(idx + 1).padStart(2, '0')}</span>
                  <strong>{m.split(' (')[0]}</strong>
                  <small>{villagesDir.filter((v) => v.mandal === m).length} mapped villages · {complaints.filter((c) => c.mandal === m).length} complaints</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MANAGE DEPARTMENTS */}
      {activeTab === 'departments' && (
        <div className="pd-stack">
          <form
            className="pd-panel pd-inline-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!newDeptName.trim()) return;
              addDepartment(newDeptName);
              setNewDeptName('');
            }}
          >
            <input value={newDeptName} onChange={(e) => setNewDeptName(e.target.value)} placeholder="Add new district department..." />
            <button type="submit" className="btn-primary small"><Plus size={14} /> Add Department</button>
          </form>
          <div className="pd-panel">
            <div className="pd-panel-head"><h2>Active Departments ({departmentsList.length})</h2></div>
            <div className="pd-village-grid">
              {departmentsList.map((d) => (
                <div className="pd-village-card" key={d}>
                  <strong>{d}</strong>
                  <small>{complaints.filter((c) => c.assignedDepartment === d).length} assigned complaints</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MANAGE COMPLAINTS */}
      {activeTab === 'complaints' && (
        <div className="pd-panel">
          <div className="pd-panel-head"><h2>All Portal Complaints ({complaints.length})</h2></div>
          <div className="table-scroll">
            <table>
              <thead><tr><th>ID</th><th>TITLE &amp; VILLAGE</th><th>CATEGORY</th><th>DEPARTMENT</th><th>STATUS OVERRIDE</th></tr></thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.id}</strong><small>{c.date}</small></td>
                    <td><strong>{c.title}</strong><small>{c.village}, {c.mandal?.split(' (')[0]}</small></td>
                    <td>{c.category}</td>
                    <td>{c.assignedDepartment || 'Unassigned'}</td>
                    <td>
                      <select
                        className="mini-select"
                        value={c.status}
                        onChange={(e) => handleAdminStatusOverride(c.id, e.target.value)}
                      >
                        <option value="Pending Mandal Check">Pending Mandal Check</option>
                        <option value="Forwarded to District">Forwarded to District</option>
                        <option value="Approved">Approved</option>
                        <option value="Department Assigned">Department Assigned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Appealed / Reopened">Appealed / Reopened</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* USER ROLES & PERMISSIONS */}
      {activeTab === 'permissions' && (
        <div className="pd-panel">
          <div className="pd-panel-head"><h2>Role-Based Permissions Matrix (Demo Simulation)</h2></div>
          <div className="pd-perm-grid">
            {Object.entries(rolePermissions).map(([roleKey, perms]) => (
              <div className="pd-perm-card" key={roleKey}>
                <h3>{roleKey.toUpperCase()}</h3>
                <div className="pd-perm-list">
                  {Object.entries(perms).map(([permKey, enabled]) => (
                    <label className="pd-perm-row" key={permKey}>
                      <span>{permKey}</span>
                      <input type="checkbox" checked={Boolean(enabled)} onChange={() => togglePermission(roleKey, permKey)} />
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REPORTS */}
      {activeTab === 'reports' && (
        <div className="pd-panel">
          <div className="pd-panel-head">
            <h2>System Statistics &amp; Demo Exports</h2>
            <button className="btn-primary small" onClick={handleExportSystemCsv}><Download size={14} /> Download Master CSV</button>
          </div>
          <div className="pd-meta-4">
            <div><small>TOTAL CITIZENS</small><strong>{citizens.length}</strong></div>
            <div><small>TOTAL OFFICERS</small><strong>{officers.length}</strong></div>
            <div><small>ACTIVE CATEGORIES</small><strong>{categoriesList.filter((c) => c.enabled !== false).length}</strong></div>
            <div><small>RESOLVED RATE</small><strong>{complaints.length ? Math.round((complaints.filter((c) => c.status === 'Resolved').length / complaints.length) * 100) : 0}%</strong></div>
          </div>
        </div>
      )}

      {/* SYSTEM SETTINGS */}
      {activeTab === 'settings' && (
        <div className="pd-panel pd-form">
          <div className="pd-panel-head"><h2>System Configuration (Local Demo State)</h2></div>
          <div className="form-grid">
            <label className="field">
              <span>Portal Name</span>
              <input
                value={systemSettings.portalName || ''}
                onChange={(e) => updateSystemSettings({ portalName: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Auto-Escalation SLA (Days)</span>
              <input
                type="number"
                value={systemSettings.slaEscalationDays || 7}
                onChange={(e) => updateSystemSettings({ slaEscalationDays: Number(e.target.value) })}
              />
            </label>
          </div>
          <div className="pd-toggle-list">
            <label className="pd-perm-row">
              <span>Auto-forward Mandal-verified Genuine complaints to District Officer</span>
              <input
                type="checkbox"
                checked={Boolean(systemSettings.autoForwardVerified)}
                onChange={(e) => updateSystemSettings({ autoForwardVerified: e.target.checked })}
              />
            </label>
            <label className="pd-perm-row">
              <span>Allow Citizen Appeals / Reopen on Rejected or Resolved issues</span>
              <input
                type="checkbox"
                checked={Boolean(systemSettings.allowCitizenAppeals)}
                onChange={(e) => updateSystemSettings({ allowCitizenAppeals: e.target.checked })}
              />
            </label>
            <label className="pd-perm-row">
              <span>Show Maintenance Notice Banner on Homepage</span>
              <input
                type="checkbox"
                checked={Boolean(systemSettings.maintenanceBanner)}
                onChange={(e) => updateSystemSettings({ maintenanceBanner: e.target.checked })}
              />
            </label>
          </div>
        </div>
      )}

      {/* ACTIVITY LOGS */}
      {activeTab === 'logs' && (
        <div className="pd-panel">
          <div className="pd-panel-head"><h2>System Audit &amp; Activity Logs ({activityLogs.length})</h2></div>
          <div className="wf-history-list">
            {activityLogs.map((log) => (
              <div className="history-log-row" key={log.id}>
                <i />
                <div>
                  <strong>{log.actor} · <span className="eyebrow">{log.role}</span></strong>
                  <span>{log.action} ({log.target}) · {log.at}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </PortalShell>
  );
}
