import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Crown,
  Eye,
  EyeOff,
  Home as HomeIcon,
  KeyRound,
  Landmark,
  Lock,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  User,
  UserCheck,
  UserPlus
} from 'lucide-react';
import { authRoles } from '../data.js';

const roleIconMap = {
  citizen: User,
  officer: ShieldCheck,
  admin: Landmark,
  superadmin: Crown
};

const USERS_KEY = 'manaAlluriUsers';

function readRegisteredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function buildDemoUser(roleCfg, mandalsList = [], extra = {}) {
  return {
    id: `DEMO-${roleCfg.id.toUpperCase()}`,
    role: roleCfg.id,
    name: extra.name || roleCfg.demoName,
    email: extra.email || roleCfg.demoEmail,
    mobile: extra.mobile || roleCfg.demoMobile,
    mandal: extra.mandal || roleCfg.demoMandal || mandalsList[0] || '',
    village: extra.village || roleCfg.demoVillage || 'Sample village A',
    department: extra.department || roleCfg.demoDepartment || '',
    designation: extra.designation || roleCfg.demoDesignation || roleCfg.shortLabel,
    office: extra.office || roleCfg.demoOffice || 'Alluri District Portal (Demo)'
  };
}

export function ProtectedRouteGate({ requiredRole, session, go, onLogin, mandalsList, notify, te }) {
  const roleCfg = authRoles.find((r) => r.id === requiredRole) || authRoles[0];
  const Icon = roleIconMap[requiredRole] || Lock;

  const handleQuickEnter = () => {
    const user = buildDemoUser(roleCfg, mandalsList);
    onLogin(user);
    notify?.(`Demo session started as ${roleCfg.shortLabel}`);
  };

  return (
    <div className="pr-gate-wrap">
      <div className={`pr-gate-card accent-${roleCfg.tone}`}>
        <div className={`pr-gate-icon tone-${roleCfg.tone}`}>
          <Icon size={32} />
        </div>
        <span className="pr-gate-badge">
          <Lock size={13} /> PROTECTED ROUTE SIMULATION · {roleCfg.shortLabel.toUpperCase()}
        </span>
        <h2>
          {session
            ? `Signed in as ${session.name} (${session.role.toUpperCase()})`
            : te
            ? `${roleCfg.teLabel} అవసరం`
            : `${roleCfg.shortLabel} Authentication Required`}
        </h2>
        <p>
          {session
            ? `Your current demo session does not have ${roleCfg.shortLabel} access. Switch to the ${roleCfg.shortLabel} role to open this separate dashboard.`
            : `Please sign in through the ${roleCfg.label} form to access the dedicated ${roleCfg.shortLabel} Dashboard.`}
        </p>

        <div className="pr-gate-creds">
          <div><small>DEMO EMAIL</small><strong>{roleCfg.demoEmail}</strong></div>
          <div><small>DEMO PASSWORD</small><strong>{roleCfg.demoPass}</strong></div>
        </div>

        <div className="pr-gate-actions">
          <button className={`pr-btn-role tone-${roleCfg.tone}`} onClick={() => go('login', { role: requiredRole })}>
            <KeyRound size={16} /> Open {roleCfg.shortLabel} Login Form
          </button>
          <button className="btn-primary" onClick={handleQuickEnter}>
            <Sparkles size={16} /> 1-Click Demo {roleCfg.shortLabel} Sign In
          </button>
          <button className="btn-soft" onClick={() => go('home')}>
            <HomeIcon size={16} /> Back to Homepage
          </button>
        </div>

        <div className="pr-security-note">
          <ShieldAlert size={15} />
          <span>Frontend Demonstration Only: Real role-based access control requires a secure backend &amp; server-side token validation.</span>
        </div>
      </div>
    </div>
  );
}

export default function RoleLoginPortal({
  te,
  go,
  session,
  onLogin,
  onLogout,
  notify,
  mandalsList = [],
  officers = [],
  initialRole = null
}) {
  const [selectedRole, setSelectedRole] = useState(initialRole || null);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const [citizenForm, setCitizenForm] = useState({ identifier: '', password: '' });
  const [mandalForm, setMandalForm] = useState({
    mandal: mandalsList[0] || 'Paderu (demo reference)',
    identifier: '',
    password: ''
  });
  const [districtForm, setDistrictForm] = useState({
    office: 'Paderu Collectorate (Demo)',
    identifier: '',
    password: ''
  });
  const [adminForm, setAdminForm] = useState({
    identifier: '',
    password: '',
    securityCode: 'ASR-2026'
  });

  useEffect(() => {
    if (initialRole) {
      setSelectedRole(initialRole);
      setErrors({});
    }
  }, [initialRole]);

  const activeCfg = authRoles.find((r) => r.id === selectedRole);

  const openRoleCard = (roleId) => {
    setSelectedRole(roleId);
    setShowPass(false);
    setErrors({});
  };

  const fillDemoCredentials = (roleId) => {
    const cfg = authRoles.find((r) => r.id === roleId);
    if (!cfg) return;
    setErrors({});
    if (roleId === 'citizen') {
      setCitizenForm({ identifier: cfg.demoEmail, password: cfg.demoPass });
    } else if (roleId === 'officer') {
      setMandalForm({ mandal: cfg.demoMandal, identifier: cfg.demoEmail, password: cfg.demoPass });
    } else if (roleId === 'admin') {
      setDistrictForm({ office: cfg.demoOffice, identifier: cfg.demoEmail, password: cfg.demoPass });
    } else if (roleId === 'superadmin') {
      setAdminForm({ identifier: cfg.demoEmail, password: cfg.demoPass, securityCode: 'ASR-2026' });
    }
  };

  const instantDemoLogin = (roleId) => {
    const cfg = authRoles.find((r) => r.id === roleId);
    if (!cfg) return;
    const demoUser = buildDemoUser(cfg, mandalsList);
    onLogin(demoUser);
    notify?.(`Signed in as ${cfg.shortLabel} (Demo)`);
    go(cfg.dashboardRoute);
  };

  const submitCitizen = (e) => {
    e.preventDefault();
    const er = {};
    if (!citizenForm.identifier.trim()) er.identifier = 'Enter your registered email or mobile number';
    if (!citizenForm.password.trim()) er.password = 'Password is required';
    else if (citizenForm.password.length < 4) er.password = 'Password must be at least 4 characters';
    setErrors(er);
    if (Object.keys(er).length) return;

    const users = readRegisteredUsers().filter((u) => u.role === 'citizen');
    const idLower = citizenForm.identifier.trim().toLowerCase();
    const matched = users.find((u) => u.email?.toLowerCase() === idLower || u.mobile === citizenForm.identifier.trim());
    if (matched && matched.password !== citizenForm.password) {
      setErrors({ password: 'Incorrect demo password for this registered citizen' });
      return;
    }

    const cfg = authRoles.find((r) => r.id === 'citizen');
    const user = matched || buildDemoUser(cfg, mandalsList, {
      name: citizenForm.identifier.includes('@') ? citizenForm.identifier.split('@')[0] : cfg.demoName,
      email: citizenForm.identifier.includes('@') ? citizenForm.identifier.trim() : cfg.demoEmail,
      mobile: /^[0-9+\s-]{8,15}$/.test(citizenForm.identifier.trim()) ? citizenForm.identifier.trim() : cfg.demoMobile
    });

    onLogin(user);
    notify?.(`Welcome ${user.name} — Redirecting to Citizen Dashboard`);
    go('citizen-dashboard');
  };

  const submitMandalOfficer = (e) => {
    e.preventDefault();
    const er = {};
    if (!mandalForm.mandal) er.mandal = 'Select assigned mandal';
    if (!mandalForm.identifier.trim()) er.identifier = 'Enter Officer email or ID';
    if (!mandalForm.password.trim()) er.password = 'Enter demo password';
    else if (mandalForm.password.length < 4) er.password = 'Password must be at least 4 characters';
    setErrors(er);
    if (Object.keys(er).length) return;

    const cfg = authRoles.find((r) => r.id === 'officer');
    const matchedOfficer = officers.find(
      (o) =>
        o.role === 'officer' &&
        (o.email.toLowerCase() === mandalForm.identifier.trim().toLowerCase() || o.mandal === mandalForm.mandal)
    );
    const user = buildDemoUser(cfg, mandalsList, {
      name: matchedOfficer?.name || cfg.demoName,
      email: mandalForm.identifier.includes('@') ? mandalForm.identifier.trim() : cfg.demoEmail,
      mandal: mandalForm.mandal,
      department: matchedOfficer?.department || cfg.demoDepartment
    });
    onLogin(user);
    notify?.(`Signed in as Mandal Officer (${mandalForm.mandal.split(' (')[0]})`);
    go('mandal-dashboard');
  };

  const submitDistrictOfficer = (e) => {
    e.preventDefault();
    const er = {};
    if (!districtForm.identifier.trim()) er.identifier = 'Enter District Officer email or ID';
    if (!districtForm.password.trim()) er.password = 'Enter demo password';
    else if (districtForm.password.length < 4) er.password = 'Password must be at least 4 characters';
    setErrors(er);
    if (Object.keys(er).length) return;

    const cfg = authRoles.find((r) => r.id === 'admin');
    const matchedOfficer = officers.find(
      (o) => o.role === 'admin' && o.email.toLowerCase() === districtForm.identifier.trim().toLowerCase()
    );
    const user = buildDemoUser(cfg, mandalsList, {
      name: matchedOfficer?.name || cfg.demoName,
      email: districtForm.identifier.includes('@') ? districtForm.identifier.trim() : cfg.demoEmail,
      office: districtForm.office
    });
    onLogin(user);
    notify?.('Signed in as District Officer — Opening District Portal');
    go('district-dashboard');
  };

  const submitSuperAdmin = (e) => {
    e.preventDefault();
    const er = {};
    if (!adminForm.identifier.trim()) er.identifier = 'Enter Super Admin email or username';
    if (!adminForm.password.trim()) er.password = 'Enter Super Admin demo password';
    if (!adminForm.securityCode.trim()) er.securityCode = 'Enter demo access code (e.g. ASR-2026)';
    setErrors(er);
    if (Object.keys(er).length) return;

    const cfg = authRoles.find((r) => r.id === 'superadmin');
    const user = buildDemoUser(cfg, mandalsList, {
      email: adminForm.identifier.includes('@') ? adminForm.identifier.trim() : cfg.demoEmail
    });
    onLogin(user);
    notify?.('Signed in as Super Admin — Opening Control Center');
    go('super-admin');
  };

  return (
    <div className="rl-page">
      <div className="rl-hero-banner">
        <div className="rl-hero-inner">
          <div>
            <span className="rl-eyebrow">MANA ALLURI · ROLE-BASED PORTAL ACCESS</span>
            <h1>{te ? '4-పాత్రల పోర్టల్ లాగిన్' : 'Smart District Role-Based Login'}</h1>
            <p>
              {te
                ? 'పౌరులు, మండల అధికారులు, జిల్లా అధికారులు మరియు సూపర్ అడ్మిన్ కోసం వేర్వేరు లాగిన్ విధానాలు.'
                : 'Select one of the four dedicated portal roles below to sign in and launch its separate dashboard.'}
            </p>
          </div>
          <button className="rl-home-btn" onClick={() => go('home')}>
            <HomeIcon size={16} /> <span>{te ? 'హోమ్ పేజీ' : 'Back to Homepage'}</span>
          </button>
        </div>
      </div>

      <div className="rl-container">
        {/* Security Disclaimer */}
        <div className="rl-security-banner">
          <ShieldAlert size={18} />
          <div>
            <strong>Frontend Demonstration Only:</strong> Do not enter real passwords or sensitive personal information. Use the provided mock demo credentials for presentation — real authentication requires a secure backend.
          </div>
        </div>

        {/* Active session indicator if already logged in */}
        {session && (
          <div className="rl-active-session">
            <div className="rl-active-left">
              <UserCheck size={20} />
              <div>
                <strong>Active Demo Session: {session.name}</strong>
                <span>Role: {authRoles.find((r) => r.id === session.role)?.shortLabel || session.role} · {session.email}</span>
              </div>
            </div>
            <div className="rl-active-actions">
              <button
                className="btn-primary small"
                onClick={() => go(authRoles.find((r) => r.id === session.role)?.dashboardRoute || 'citizen-dashboard')}
              >
                Open My Dashboard <ArrowRight size={14} />
              </button>
              <button className="btn-soft small" onClick={onLogout}>
                <LogOut size={14} /> Logout
              </button>
            </div>
          </div>
        )}

        {/* 4 Attractive Login Cards */}
        {!selectedRole ? (
          <section className="rl-cards-grid" aria-label="Four role-based login cards">
            {authRoles.map((r, idx) => {
              const Icon = roleIconMap[r.id] || User;
              return (
                <article key={r.id} className={`rl-role-card tone-${r.tone}`}>
                  <div className="rl-card-stripe" />
                  <div className="rl-card-head">
                    <span className={`rl-card-icon tone-${r.tone}`}>
                      <Icon size={26} />
                    </span>
                    <span className="rl-card-num">ROLE 0{idx + 1}</span>
                  </div>
                  <h2>{te ? r.teLabel : r.label.toUpperCase()}</h2>
                  <p>{te ? r.teTagline : r.tagline}</p>

                  <div className="rl-demo-mini">
                    <span>Demo ID: <b>{r.demoEmail}</b></span>
                    <span>Demo Pass: <b>{r.demoPass}</b></span>
                  </div>

                  <div className="rl-card-footer">
                    <button className={`rl-login-cta tone-${r.tone}`} onClick={() => openRoleCard(r.id)}>
                      <span>Login as {r.shortLabel}</span>
                      <ArrowRight size={16} />
                    </button>
                    <button
                      className="rl-instant-link"
                      onClick={() => instantDemoLogin(r.id)}
                      title={`Instant demo login for ${r.shortLabel}`}
                    >
                      1-Click Demo Login
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          /* Corresponding Separate Login Form */
          <section className="rl-form-stage">
            <div className="rl-form-topbar">
              <button className="btn-soft" onClick={() => { setSelectedRole(null); setErrors({}); }}>
                <ArrowLeft size={16} /> All 4 Login Cards
              </button>
              <div className="rl-role-pills">
                {authRoles.map((r) => {
                  const Icon = roleIconMap[r.id] || User;
                  return (
                    <button
                      key={r.id}
                      className={selectedRole === r.id ? `rl-role-pill active tone-${r.tone}` : 'rl-role-pill'}
                      onClick={() => openRoleCard(r.id)}
                    >
                      <Icon size={14} /> <span>{r.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeCfg && (
              <div className="rl-form-grid">
                {/* Left: Role-specific Form */}
                <div className={`rl-form-panel tone-${activeCfg.tone}`}>
                  <div className="rl-form-header">
                    <span className={`rl-card-icon tone-${activeCfg.tone}`}>
                      {React.createElement(roleIconMap[activeCfg.id] || User, { size: 24 })}
                    </span>
                    <div>
                      <span className="eyebrow">{activeCfg.label.toUpperCase()}</span>
                      <h2>{te ? activeCfg.teLabel : activeCfg.label}</h2>
                      <p>{te ? activeCfg.teTagline : activeCfg.tagline}</p>
                    </div>
                  </div>

                  {/* FORM 1: CITIZEN LOGIN */}
                  {selectedRole === 'citizen' && (
                    <form className="rl-form" onSubmit={submitCitizen} noValidate>
                      <label className="field">
                        <span>Citizen Email or Mobile Number *</span>
                        <input
                          value={citizenForm.identifier}
                          onChange={(e) => setCitizenForm({ ...citizenForm, identifier: e.target.value })}
                          placeholder="citizen@manaalluri.demo or 9876543210"
                        />
                        {errors.identifier && <small className="field-error">{errors.identifier}</small>}
                      </label>

                      <label className="field">
                        <span>Password *</span>
                        <div className="password-row">
                          <input
                            type={showPass ? 'text' : 'password'}
                            value={citizenForm.password}
                            onChange={(e) => setCitizenForm({ ...citizenForm, password: e.target.value })}
                            placeholder="Enter demo password"
                          />
                          <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)} aria-label="Toggle password">
                            {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                          </button>
                        </div>
                        {errors.password && <small className="field-error">{errors.password}</small>}
                      </label>

                      <div className="rl-form-actions">
                        <button type="submit" className="rl-submit-btn tone-blue">
                          <KeyRound size={16} /> Sign In to Citizen Portal
                        </button>
                        <button type="button" className="btn-soft" onClick={() => go('citizen-register')}>
                          <UserPlus size={16} /> New Citizen Registration
                        </button>
                      </div>
                    </form>
                  )}

                  {/* FORM 2: MANDAL OFFICER LOGIN */}
                  {selectedRole === 'officer' && (
                    <form className="rl-form" onSubmit={submitMandalOfficer} noValidate>
                      <label className="field">
                        <span>Assigned Mandal *</span>
                        <select
                          value={mandalForm.mandal}
                          onChange={(e) => setMandalForm({ ...mandalForm, mandal: e.target.value })}
                        >
                          {mandalsList.map((m) => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                        {errors.mandal && <small className="field-error">{errors.mandal}</small>}
                      </label>

                      <label className="field">
                        <span>Mandal Officer Email / Employee ID *</span>
                        <input
                          value={mandalForm.identifier}
                          onChange={(e) => setMandalForm({ ...mandalForm, identifier: e.target.value })}
                          placeholder="mandal@manaalluri.demo"
                        />
                        {errors.identifier && <small className="field-error">{errors.identifier}</small>}
                      </label>

                      <label className="field">
                        <span>Password *</span>
                        <div className="password-row">
                          <input
                            type={showPass ? 'text' : 'password'}
                            value={mandalForm.password}
                            onChange={(e) => setMandalForm({ ...mandalForm, password: e.target.value })}
                            placeholder="Enter demo password"
                          />
                          <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)} aria-label="Toggle password">
                            {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                          </button>
                        </div>
                        {errors.password && <small className="field-error">{errors.password}</small>}
                      </label>

                      <div className="rl-form-actions">
                        <button type="submit" className="rl-submit-btn tone-orange">
                          <ShieldCheck size={16} /> Sign In to Mandal Officer Portal
                        </button>
                      </div>
                    </form>
                  )}

                  {/* FORM 3: DISTRICT OFFICER LOGIN */}
                  {selectedRole === 'admin' && (
                    <form className="rl-form" onSubmit={submitDistrictOfficer} noValidate>
                      <label className="field">
                        <span>District Office / Unit</span>
                        <select
                          value={districtForm.office}
                          onChange={(e) => setDistrictForm({ ...districtForm, office: e.target.value })}
                        >
                          <option value="Paderu Collectorate (Demo)">Paderu Collectorate (Demo)</option>
                          <option value="ITDA Paderu (Demo)">ITDA Paderu (Demo)</option>
                          <option value="District Grievance Monitoring Cell">District Grievance Monitoring Cell</option>
                        </select>
                      </label>

                      <label className="field">
                        <span>District Officer Email / ID *</span>
                        <input
                          value={districtForm.identifier}
                          onChange={(e) => setDistrictForm({ ...districtForm, identifier: e.target.value })}
                          placeholder="district@manaalluri.demo"
                        />
                        {errors.identifier && <small className="field-error">{errors.identifier}</small>}
                      </label>

                      <label className="field">
                        <span>Password *</span>
                        <div className="password-row">
                          <input
                            type={showPass ? 'text' : 'password'}
                            value={districtForm.password}
                            onChange={(e) => setDistrictForm({ ...districtForm, password: e.target.value })}
                            placeholder="Enter demo password"
                          />
                          <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)} aria-label="Toggle password">
                            {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                          </button>
                        </div>
                        {errors.password && <small className="field-error">{errors.password}</small>}
                      </label>

                      <div className="rl-form-actions">
                        <button type="submit" className="rl-submit-btn tone-green">
                          <Landmark size={16} /> Sign In to District Officer Portal
                        </button>
                      </div>
                    </form>
                  )}

                  {/* FORM 4: SUPER ADMIN LOGIN */}
                  {selectedRole === 'superadmin' && (
                    <form className="rl-form" onSubmit={submitSuperAdmin} noValidate>
                      <label className="field">
                        <span>Super Admin Email / Username *</span>
                        <input
                          value={adminForm.identifier}
                          onChange={(e) => setAdminForm({ ...adminForm, identifier: e.target.value })}
                          placeholder="superadmin@manaalluri.demo"
                        />
                        {errors.identifier && <small className="field-error">{errors.identifier}</small>}
                      </label>

                      <label className="field">
                        <span>Admin Password *</span>
                        <div className="password-row">
                          <input
                            type={showPass ? 'text' : 'password'}
                            value={adminForm.password}
                            onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                            placeholder="Enter demo password"
                          />
                          <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)} aria-label="Toggle password">
                            {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                          </button>
                        </div>
                        {errors.password && <small className="field-error">{errors.password}</small>}
                      </label>

                      <label className="field">
                        <span>Demo Security Access Code *</span>
                        <input
                          value={adminForm.securityCode}
                          onChange={(e) => setAdminForm({ ...adminForm, securityCode: e.target.value })}
                          placeholder="ASR-2026"
                        />
                        {errors.securityCode && <small className="field-error">{errors.securityCode}</small>}
                      </label>

                      <div className="rl-form-actions">
                        <button type="submit" className="rl-submit-btn tone-purple">
                          <Crown size={16} /> Sign In to Super Admin Control Center
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Right: Demo Credentials & Role Capabilities */}
                <aside className="rl-creds-aside">
                  <div className="rl-creds-card">
                    <span className="eyebrow">DEMO PRESENTATION CREDENTIALS</span>
                    <h3>{activeCfg.shortLabel} Mock Account</h3>
                    <div className="rl-creds-list">
                      <div><small>DEMO EMAIL / ID</small><strong>{activeCfg.demoEmail}</strong></div>
                      <div><small>DEMO MOBILE</small><strong>{activeCfg.demoMobile}</strong></div>
                      <div><small>DEMO PASSWORD</small><strong>{activeCfg.demoPass}</strong></div>
                      {activeCfg.demoMandal && <div><small>DEFAULT MANDAL</small><strong>{activeCfg.demoMandal.split(' (')[0]}</strong></div>}
                    </div>

                    <div className="rl-creds-btns">
                      <button type="button" className="btn-soft" onClick={() => fillDemoCredentials(activeCfg.id)}>
                        <BadgeCheck size={15} /> Fill Demo Credentials
                      </button>
                      <button type="button" className="btn-primary" onClick={() => instantDemoLogin(activeCfg.id)}>
                        <Sparkles size={15} /> Instant 1-Click Demo Login
                      </button>
                    </div>
                  </div>

                  <div className="rl-creds-card">
                    <span className="eyebrow">DASHBOARD CAPABILITIES</span>
                    <ul className="rl-cap-list">
                      {selectedRole === 'citizen' && (
                        <>
                          <li>Submit village complaints with photo &amp; GPS location</li>
                          <li>Track complaint timeline, remarks &amp; resolution proof</li>
                          <li>Appeal / reopen rejected or unresolved issues</li>
                        </>
                      )}
                      {selectedRole === 'officer' && (
                        <>
                          <li>Inspect mandal &amp; village-wise complaints</li>
                          <li>Accept/verify or reject with mandatory rejection reason</li>
                          <li>Assign departments, update status &amp; upload proof photos</li>
                        </>
                      )}
                      {selectedRole === 'admin' && (
                        <>
                          <li>Monitor all 11 mandals &amp; Mandal Officer activities</li>
                          <li>Review escalated &amp; delayed SLA issues</li>
                          <li>View Recharts analytics &amp; export demo reports</li>
                        </>
                      )}
                      {selectedRole === 'superadmin' && (
                        <>
                          <li>Create/edit Mandal &amp; District Officers and Citizens</li>
                          <li>Manage mandals, villages, departments &amp; categories</li>
                          <li>Configure roles/permissions, announcements &amp; audit logs</li>
                        </>
                      )}
                    </ul>
                  </div>
                </aside>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
