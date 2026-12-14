import React,{useEffect,useState} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import {
  Activity, ArrowLeft, ArrowRight, ArrowUp, BadgeCheck, BarChart3, Bell, Briefcase, Building2, Bus, Calendar, Camera, Check, CheckCheck, CheckCircle2,
  ChevronDown, ChevronRight, CircleHelp, ClipboardList, Clock, Compass, Download, Droplets, Eye, EyeOff, Filter, Forward, Gift, Globe2,
  GraduationCap, HeartPulse, History, Home as HomeIcon, Hourglass, Image as ImageIcon, Info, KeyRound, Landmark, Layers,
  LayoutDashboard, Leaf, LogIn, LogOut, Map, MapPin, Megaphone, Menu, Mountain, Phone, PhoneCall, Plus, PlusSquare, Recycle, RotateCcw, Route,
  Search, Send, ShieldAlert, ShieldCheck, ShoppingBasket, Sparkles, Sprout, Star, Target, ThumbsDown, ThumbsUp, Trash2, Trees, TrendingUp, User, UserCheck, UserPlus, Users, X, Zap, Moon, Sun
} from 'lucide-react';
import {
  Area, AreaChart, CartesianGrid, Cell, LabelList, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';
import {
  authRoles, categories, categoryChartData, demoComplaints, departments, initialNotifications, latestUpdatesList, mandals, mandalStatsData,
  monthlyTrendData, popularSchemesList, quickServicesList, sidebarNav, teluguNav, villages
} from './data.js';
import AboutDistrictPage from './AboutDistrictPage.jsx';
import SchemesBenefitsPage from './SchemesBenefitsPage.jsx';
import TransportServicesPage from './TransportServicesPage.jsx';
import ContactPage from './ContactPage.jsx';
import DashboardHome from './DashboardHome.jsx';
import { usePortalStore } from './store/usePortalStore.js';
import RoleLoginPortal, { ProtectedRouteGate } from './portals/RoleLoginPortal.jsx';
import CitizenPortal from './portals/CitizenPortal.jsx';
import MandalOfficerPortal from './portals/MandalOfficerPortal.jsx';
import DistrictOfficerPortal from './portals/DistrictOfficerPortal.jsx';
import SuperAdminPortal from './portals/SuperAdminPortal.jsx';

const KEY = 'manaAlluriComplaints_v2';
const NOTIF_KEY = 'manaAlluriNotifications_v2';
const USERS_KEY = 'manaAlluriUsers';
const SESSION_KEY = 'manaAlluriSession';

const readComplaints = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
    localStorage.setItem(KEY, JSON.stringify(demoComplaints));
    return demoComplaints;
  } catch {
    return demoComplaints;
  }
};

const readNotifications = () => {
  try {
    const raw = localStorage.getItem(NOTIF_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    localStorage.setItem(NOTIF_KEY, JSON.stringify(initialNotifications));
    return initialNotifications;
  } catch {
    return initialNotifications;
  }
};

const readUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
  catch { return []; }
};

const readSession = () => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
  catch { return null; }
};

const formatNow = () => {
  const d = new Date();
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' +
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

const sidebarIcons = {
  home: HomeIcon,
  dashboard: LayoutDashboard,
  mandals: Building2,
  villages: HomeIcon,
  report: ClipboardList,
  track: Search,
  categories: Layers,
  map: Map,
  development: TrendingUp,
  schemes: Landmark,
  emergency: ShieldAlert,
  about: Info,
  contact: Phone,
  admin: ShieldCheck,
  auth: LogIn
};

function DistrictEmblem() {
  return (
    <svg className="emblem-svg" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#f3faf5" stroke="#1f7a4c" strokeWidth="2.5"/>
      <circle cx="32" cy="32" r="24" fill="none" stroke="#d8a93c" strokeWidth="1.5" strokeDasharray="3 2"/>
      <circle cx="32" cy="24" r="7" fill="#f5b83d"/>
      <path d="M12 42 Q22 25 32 34 T52 38 L52 49 Q32 55 12 49 Z" fill="#1b6e44"/>
      <path d="M15 45 Q26 33 36 41 T50 44 L50 50 Q32 55 15 50 Z" fill="#2c965b"/>
      <path d="M10 34 C9 25 14 17 21 13 M54 34 C55 25 50 17 43 13" fill="none" stroke="#2c8f56" strokeWidth="2.4" strokeLinecap="round"/>
      <circle cx="32" cy="11" r="2.2" fill="#d8a93c"/>
    </svg>
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const page = location.pathname.split('/')[1] || 'home';

  const store = usePortalStore();
  const {
    te,
    setLanguage,
    darkMode,
    toggleTheme,
    fontScale,
    changeFontScale,
    session,
    loginSession,
    logoutSession,
    complaints,
    saveComplaintsList,
    addCitizenComplaint,
    appealComplaint,
    verifyByMandal,
    updateByMandal,
    updateByDistrict,
    notifications,
    markAllNotificationsRead,
    officers,
    saveOfficer,
    deleteOfficer,
    citizens,
    saveCitizenRecord,
    mandalsList,
    addMandal,
    villagesDir,
    saveVillage,
    departmentsList,
    addDepartment,
    categoriesList,
    addCategory,
    toggleCategory,
    announcements,
    saveAnnouncement,
    rolePermissions,
    togglePermission,
    activityLogs,
    systemSettings,
    updateSystemSettings,
    resetDemoData,
    toast,
    notify
  } = store;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedTrackId, setSelectedTrackId] = useState('');
  const [preselectedRole, setPreselectedRole] = useState(null);
  const [portalContext, setPortalContext] = useState(() => sessionStorage.getItem('manaPortalContext') || 'citizen');
  const [previewPhoto, setPreviewPhoto] = useState(null);

  useEffect(() => {
    let nextCtx = null;
    if (page === 'mandal-dashboard' || page === 'officer') nextCtx = 'officer';
    else if (page === 'district-dashboard' || page === 'admin') nextCtx = 'admin';
    else if (['home', 'dashboard', 'citizen-dashboard', 'citizen-register', 'register', 'report'].includes(page)) nextCtx = 'citizen';
    if (nextCtx && nextCtx !== portalContext) {
      setPortalContext(nextCtx);
      try { sessionStorage.setItem('manaPortalContext', nextCtx); } catch {}
    }
  }, [page, portalContext]);

  const roleNotifications = notifications.filter((n) => {
    if (!session) return true;
    if (n.role === 'all') return true;
    if (session.role === 'officer') {
      return n.role === 'officer' && (!session.mandal || !n.mandal || n.mandal === session.mandal);
    }
    if (session.role === 'superadmin') return true;
    return n.role === session.role;
  });
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const go = (p, opts) => {
    if (opts?.trackId) setSelectedTrackId(opts.trackId);
    if (opts && 'role' in opts) setPreselectedRole(opts.role);
    else if (p === 'login' || p === 'auth' || p === 'portal-login') setPreselectedRole(null);
    navigate('/' + (p === 'home' ? '' : p));
    setMobileOpen(false);
    setNotifOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    logoutSession();
    navigate('/');
  };

  const refresh = () => notify('Local demo records refreshed.');

  const wrapWithOverlays = (content) => (
    <div className={darkMode ? 'portal-layout theme-dark' : 'portal-layout'}>
      {content}
      {previewPhoto && (
        <div className="photo-modal" onClick={() => setPreviewPhoto(null)} role="dialog" aria-label="Submitted photo preview">
          <div className="photo-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="photo-modal-head">
              <strong>{previewPhoto.title}</strong>
              <button onClick={() => setPreviewPhoto(null)} aria-label="Close preview"><X size={18} /></button>
            </div>
            <img src={previewPhoto.src} alt={previewPhoto.title} />
            <p>{previewPhoto.caption}</p>
          </div>
        </div>
      )}
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </div>
  );

  // 1. Homepage
  if (page === 'home') {
    return wrapWithOverlays(
      <DashboardHome
        te={te}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        setLanguage={setLanguage}
        fontScale={fontScale}
        changeFontScale={changeFontScale}
        session={session}
        onLogout={handleLogout}
        go={go}
        notifications={roleNotifications}
        unreadCount={unreadCount}
        notifOpen={notifOpen}
        setNotifOpen={setNotifOpen}
        markAllNotificationsRead={markAllNotificationsRead}
        complaints={complaints}
        announcements={announcements}
        systemSettings={systemSettings}
        notify={notify}
        DistrictEmblem={DistrictEmblem}
      />
    );
  }

  // 2. 4-Role Login Selection & Separate Forms
  if (page === 'login' || page === 'auth' || page === 'portal-login') {
    return wrapWithOverlays(
      <RoleLoginPortal
        te={te}
        go={go}
        session={session}
        onLogin={loginSession}
        onLogout={handleLogout}
        notify={notify}
        mandalsList={mandalsList}
        officers={officers}
        initialRole={preselectedRole}
      />
    );
  }

  // 3. Separate Citizen Dashboard (Protected Route Simulation)
  if (page === 'citizen-dashboard' || page === 'dashboard') {
    const allowed = session && (session.role === 'citizen' || session.role === 'superadmin');
    return wrapWithOverlays(
      allowed ? (
        <CitizenPortal
          te={te}
          session={session}
          onLogout={handleLogout}
          go={go}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          setLanguage={setLanguage}
          fontScale={fontScale}
          changeFontScale={changeFontScale}
          complaints={complaints}
          addCitizenComplaint={addCitizenComplaint}
          appealComplaint={appealComplaint}
          notifications={roleNotifications}
          markAllNotificationsRead={markAllNotificationsRead}
          mandalsList={mandalsList}
          villagesDir={villagesDir}
          categoriesList={categoriesList}
          onPreviewPhoto={setPreviewPhoto}
          notify={notify}
          DistrictEmblem={DistrictEmblem}
          initialTrackId={selectedTrackId}
        />
      ) : (
        <ProtectedRouteGate
          requiredRole="citizen"
          session={session}
          go={go}
          onLogin={loginSession}
          mandalsList={mandalsList}
          notify={notify}
          te={te}
        />
      )
    );
  }

  // 4. Separate Mandal Officer Dashboard (Protected Route Simulation)
  if (page === 'mandal-dashboard' || page === 'officer') {
    const allowed = session && (session.role === 'officer' || session.role === 'superadmin');
    return wrapWithOverlays(
      allowed ? (
        <MandalOfficerPortal
          te={te}
          session={session}
          onLogout={handleLogout}
          go={go}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          setLanguage={setLanguage}
          fontScale={fontScale}
          changeFontScale={changeFontScale}
          complaints={complaints}
          verifyByMandal={verifyByMandal}
          updateByMandal={updateByMandal}
          notifications={roleNotifications}
          markAllNotificationsRead={markAllNotificationsRead}
          mandalsList={mandalsList}
          departmentsList={departmentsList}
          categoriesList={categoriesList}
          onPreviewPhoto={setPreviewPhoto}
          resetDemoData={resetDemoData}
          notify={notify}
          DistrictEmblem={DistrictEmblem}
        />
      ) : (
        <ProtectedRouteGate
          requiredRole="officer"
          session={session}
          go={go}
          onLogin={loginSession}
          mandalsList={mandalsList}
          notify={notify}
          te={te}
        />
      )
    );
  }

  // 5. Separate District Officer Dashboard (Protected Route Simulation)
  if (page === 'district-dashboard' || page === 'admin') {
    const allowed = session && (session.role === 'admin' || session.role === 'superadmin');
    return wrapWithOverlays(
      allowed ? (
        <DistrictOfficerPortal
          te={te}
          session={session}
          onLogout={handleLogout}
          go={go}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          setLanguage={setLanguage}
          fontScale={fontScale}
          changeFontScale={changeFontScale}
          complaints={complaints}
          updateByDistrict={updateByDistrict}
          notifications={roleNotifications}
          markAllNotificationsRead={markAllNotificationsRead}
          mandalsList={mandalsList}
          departmentsList={departmentsList}
          officers={officers}
          activityLogs={activityLogs}
          onPreviewPhoto={setPreviewPhoto}
          resetDemoData={resetDemoData}
          notify={notify}
          DistrictEmblem={DistrictEmblem}
        />
      ) : (
        <ProtectedRouteGate
          requiredRole="admin"
          session={session}
          go={go}
          onLogin={loginSession}
          mandalsList={mandalsList}
          notify={notify}
          te={te}
        />
      )
    );
  }

  // 6. Separate Super Admin Dashboard (Protected Route Simulation)
  if (page === 'super-admin' || page === 'super-admin-dashboard') {
    const allowed = session && session.role === 'superadmin';
    return wrapWithOverlays(
      allowed ? (
        <SuperAdminPortal
          te={te}
          session={session}
          onLogout={handleLogout}
          go={go}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          setLanguage={setLanguage}
          fontScale={fontScale}
          changeFontScale={changeFontScale}
          complaints={complaints}
          saveComplaintsList={saveComplaintsList}
          notifications={roleNotifications}
          markAllNotificationsRead={markAllNotificationsRead}
          officers={officers}
          saveOfficer={saveOfficer}
          deleteOfficer={deleteOfficer}
          citizens={citizens}
          saveCitizenRecord={saveCitizenRecord}
          mandalsList={mandalsList}
          addMandal={addMandal}
          villagesDir={villagesDir}
          saveVillage={saveVillage}
          departmentsList={departmentsList}
          addDepartment={addDepartment}
          categoriesList={categoriesList}
          addCategory={addCategory}
          toggleCategory={toggleCategory}
          announcements={announcements}
          saveAnnouncement={saveAnnouncement}
          rolePermissions={rolePermissions}
          togglePermission={togglePermission}
          activityLogs={activityLogs}
          systemSettings={systemSettings}
          updateSystemSettings={updateSystemSettings}
          resetDemoData={resetDemoData}
          notify={notify}
          DistrictEmblem={DistrictEmblem}
        />
      ) : (
        <ProtectedRouteGate
          requiredRole="superadmin"
          session={session}
          go={go}
          onLogin={loginSession}
          mandalsList={mandalsList}
          notify={notify}
          te={te}
        />
      )
    );
  }

  const isAboutPage = page === 'about' || page === 'about-district';
  const isSchemesPage = page === 'schemes' || page === 'schemes-benefits';
  const isTrackPage = page === 'track' || page === 'track-complaint';
  const isReportPage = (page === 'report' || page === 'file-grievance') && session?.role !== 'officer';
  const isCategoriesPage = page === 'categories' || page === 'problem-categories';
  const isTransportPage = page === 'roads' || page === 'transport' || page === 'transport-services';
  const isContactPage = page === 'contact' || page === 'contacts' || page === 'contact-us';
  const isVillagesPage = page === 'villages';
  const isDevelopmentPage = page === 'development';
  const isProblemsPage = page === 'problems' || page === 'reports' || page === 'public-problems';
  const isFullWidthStandalone = isAboutPage || isSchemesPage || isTrackPage || isReportPage || isCategoriesPage || isTransportPage || isContactPage || isVillagesPage || isDevelopmentPage || isProblemsPage;
  const hideSidebar = page === 'citizen-register' || page === 'register' || isFullWidthStandalone;

  return wrapWithOverlays(
    <div className="unified-shell">
      <PortalHeader
        te={te}
        page={page}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        setLanguage={setLanguage}
        session={session}
        onLogout={handleLogout}
        go={go}
        notifications={roleNotifications}
        unreadCount={unreadCount}
        notifOpen={notifOpen}
        setNotifOpen={setNotifOpen}
        markAllNotificationsRead={markAllNotificationsRead}
        mobileOpen={mobileOpen}
        setMobileOpen={hideSidebar ? undefined : setMobileOpen}
      />

      <div className="unified-body">
        {!hideSidebar && (
          <LeftMenuSidebar
            te={te}
            page={page}
            portalContext={portalContext}
            session={session}
            go={go}
            darkMode={darkMode}
            toggleTheme={toggleTheme}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
          />
        )}

        <div className="unified-content-col">
          <main className="unified-main">
            <div className={isFullWidthStandalone ? 'about-fullwidth-wrap' : 'unified-stage-wrap'}>
              <Page
                page={page}
                te={te}
                go={go}
                complaints={complaints}
                notifications={roleNotifications}
                markAllNotificationsRead={markAllNotificationsRead}
                addCitizenComplaint={addCitizenComplaint}
                verifyByMandal={verifyByMandal}
                updateByDistrict={updateByDistrict}
                saveComplaintsList={saveComplaintsList}
                resetDemoData={resetDemoData}
                onPreviewPhoto={setPreviewPhoto}
                refresh={refresh}
                notify={notify}
                selectedTrackId={selectedTrackId}
                session={session}
                onLogin={loginSession}
                onLogout={handleLogout}
              />
            </div>
          </main>

          <WaveFooter go={go} session={session} />
        </div>
      </div>
    </div>
  );
}

function Page({
  page, te, go, complaints, notifications, markAllNotificationsRead,
  addCitizenComplaint, verifyByMandal, updateByDistrict, saveComplaintsList,
  resetDemoData, onPreviewPhoto, refresh, notify, selectedTrackId, session, onLogin, onLogout
}) {
  if (page === 'dashboard') {
    return (
      <CitizenDashboard
        te={te}
        go={go}
        session={session}
        complaints={complaints}
        notifications={notifications}
        markAllRead={markAllNotificationsRead}
        onPreviewPhoto={onPreviewPhoto}
        notify={notify}
      />
    );
  }
  if (page === 'citizen-register' || page === 'register') {
    return (
      <CitizenRegisterPage
        te={te}
        go={go}
        session={session}
        onLogin={onLogin}
        onLogout={onLogout}
        notify={notify}
      />
    );
  }
  if (page === 'mandal-dashboard' || page === 'officer') {
    return (
      <MandalOfficerDashboard
        te={te}
        go={go}
        session={session}
        complaints={complaints}
        notifications={notifications}
        markAllRead={markAllNotificationsRead}
        verifyByMandal={verifyByMandal}
        onPreviewPhoto={onPreviewPhoto}
        resetDemoData={resetDemoData}
      />
    );
  }
  if (page === 'district-dashboard') {
    return (
      <DistrictOfficerDashboard
        te={te}
        go={go}
        session={session}
        complaints={complaints}
        notifications={notifications}
        markAllRead={markAllNotificationsRead}
        updateByDistrict={updateByDistrict}
        onPreviewPhoto={onPreviewPhoto}
        resetDemoData={resetDemoData}
        notify={notify}
      />
    );
  }
  if (page === 'report' || page === 'file-grievance') {
    if (session?.role === 'officer') {
      return (
        <MandalOfficerDashboard
          te={te}
          go={go}
          session={session}
          complaints={complaints}
          notifications={notifications}
          markAllRead={markAllNotificationsRead}
          verifyByMandal={verifyByMandal}
          onPreviewPhoto={onPreviewPhoto}
          resetDemoData={resetDemoData}
        />
      );
    }
    return <Report te={te} go={go} addCitizenComplaint={addCitizenComplaint} session={session} />;
  }
  if (page === 'track' || page === 'track-complaint') {
    return <Track te={te} go={go} complaints={complaints} initialId={selectedTrackId} onPreviewPhoto={onPreviewPhoto} />;
  }
  if (page === 'history') {
    return (
      <ReportHistoryPage
        te={te}
        go={go}
        session={session}
        complaints={complaints}
        onPreviewPhoto={onPreviewPhoto}
        notify={notify}
      />
    );
  }
  if (page === 'admin') {
    if (session?.role === 'officer') {
      return (
        <MandalOfficerDashboard
          te={te}
          go={go}
          session={session}
          complaints={complaints}
          notifications={notifications}
          markAllRead={markAllNotificationsRead}
          verifyByMandal={verifyByMandal}
          onPreviewPhoto={onPreviewPhoto}
          resetDemoData={resetDemoData}
        />
      );
    }
    return (
      <DistrictOfficerDashboard
        te={te}
        go={go}
        session={session}
        complaints={complaints}
        notifications={notifications}
        markAllRead={markAllNotificationsRead}
        updateByDistrict={updateByDistrict}
        onPreviewPhoto={onPreviewPhoto}
        resetDemoData={resetDemoData}
        notify={notify}
        saveComplaintsList={saveComplaintsList}
        refresh={refresh}
      />
    );
  }
  if (page === 'map') return <MapPage te={te} complaints={complaints} />;
  if (page === 'categories' || page === 'problem-categories') {
    return <CategoriesPage te={te} go={go} session={session} />;
  }
  if (page === 'mandals' || page === 'villages') return <Directory te={te} page={page} go={go} />;
  if (page === 'problems' || page === 'reports' || page === 'public-problems') {
    return <Problems te={te} complaints={complaints} go={go} session={session} />;
  }
  if (page === 'development') return <Development te={te} go={go} session={session} />;
  if (page === 'about' || page === 'about-district') {
    return <AboutDistrictPage te={te} go={go} onPreviewPhoto={onPreviewPhoto} />;
  }
  if (page === 'schemes' || page === 'schemes-benefits') {
    return <SchemesBenefitsPage te={te} go={go} session={session} />;
  }
  if (page === 'roads' || page === 'transport' || page === 'transport-services') {
    return <TransportServicesPage te={te} go={go} session={session} onPreviewPhoto={onPreviewPhoto} />;
  }
  if (page === 'contact' || page === 'contacts' || page === 'contact-us') {
    return <ContactPage te={te} go={go} session={session} notify={notify} />;
  }
  return <InfoPage te={te} page={page} go={go} session={session} />;
}

const CategoryAxisTick = ({ x, y, payload }) => {
  const name = payload.value;
  const iconMap = {
    Roads: { Icon: Route, bg: '#e8f1fc', fg: '#1e78e8' },
    Water: { Icon: Droplets, bg: '#fff1e6', fg: '#ff7b1c' },
    Electricity: { Icon: Zap, bg: '#f1f9e3', fg: '#78b818' },
    Health: { Icon: HeartPulse, bg: '#fdeaf1', fg: '#f44b8a' },
    Education: { Icon: GraduationCap, bg: '#e6f7fe', fg: '#199bd8' },
    Others: { Icon: PlusSquare, bg: '#fff8e1', fg: '#e5a400' }
  };
  const cfg = iconMap[name] || iconMap.Others;
  const Icon = cfg.Icon;
  return (
    <g transform={`translate(${x},${y})`}>
      <foreignObject x={-36} y={4} width={72} height={46}>
        <div className="cat-tick">
          <span className="cat-tick-badge" style={{ background: cfg.bg, color: cfg.fg }}>
            <Icon size={14} />
          </span>
          <span>{name}</span>
        </div>
      </foreignObject>
    </g>
  );
};

function RoleNotificationsCard({ notifications, markAllRead, onSelect, te }) {
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <div className="dash-card wf-notif-panel">
      <div className="card-head">
        <div className="wf-head-left">
          <Bell size={18} className="wf-bell" />
          <h2>{te ? 'నోటిఫికేషన్లు' : 'Live Notifications'}</h2>
          {unread > 0 && <span className="wf-unread-chip">{unread} new</span>}
        </div>
        {notifications.length > 0 && (
          <button className="card-link" onClick={markAllRead}>
            <CheckCheck size={14} /> Mark all read
          </button>
        )}
      </div>
      {notifications.length === 0 ? (
        <p className="wf-empty-note">No notifications yet for this role.</p>
      ) : (
        <div className="wf-notif-list">
          {notifications.slice(0, 4).map((n) => (
            <button
              key={n.id}
              className={n.read ? 'wf-notif-item' : 'wf-notif-item unread'}
              onClick={() => n.complaintId && onSelect(n.complaintId)}
            >
              <div className="wf-notif-top">
                <strong>{n.title}</strong>
                <span>{n.time}</span>
              </div>
              <p>{n.message}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function WorkflowLevelBar({ activePage, go, te }) {
  const levels = activePage === 'mandal-dashboard'
    ? [
        { id: 'mandal-dashboard', label: te ? 'మండల అధికారి (ఫార్వర్డ్)' : 'Mandal Officer (Verify & Forward)', Icon: ShieldCheck },
      ]
    : [
        { id: 'dashboard', label: te ? '1. పౌరుని డ్యాష్‌బోర్డ్' : '1. Citizen Dashboard', Icon: User },
        { id: 'mandal-dashboard', label: te ? '2. మండల అధికారి (ఫార్వర్డ్)' : '2. Mandal Officer (Verify & Forward)', Icon: ShieldCheck },
      ];
  return (
    <div className="dash-card" style={{ padding: '12px 16px' }}>
      <div className="wf-controls-row" style={{ justifyContent: 'space-between' }}>
        <strong style={{ fontSize: '13.5px' }}>
          {activePage === 'mandal-dashboard'
            ? (te ? 'అధికారి ప్రవాహం:' : 'Officer Workflow:')
            : (te ? '3-దశల ఫిర్యాదు ప్రవాహం:' : '3-Level Workflow:')}
        </strong>
        <div className="wf-tab-row">
          {levels.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={activePage === id ? 'wf-tab active' : 'wf-tab'}
              onClick={() => go(id)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Icon size={14} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CitizenDashboard({ te, go, session, complaints, notifications, markAllRead, onPreviewPhoto, notify }) {
  const myComplaints = session
    ? complaints.filter(
        (c) =>
          c.reportedById === session.id ||
          (session.name && c.name.toLowerCase() === session.name.toLowerCase().replace(' (demo)', '')) ||
          (session.mobile && c.mobile === session.mobile)
      )
    : complaints;
  const shownMine = myComplaints.length ? myComplaints : complaints;
  const verifiedCount = shownMine.filter((c) => c.forwardedToDistrict).length;
  const resolvedCount = shownMine.filter((c) => c.status === 'Resolved').length;

  const kpis = [
    { label: te ? 'నా ఫిర్యాదులు' : 'My Reported Problems', value: shownMine.length, delta: 'History', tone: 'blue', Icon: ClipboardList, target: 'history' },
    { label: te ? 'మండల నిర్ధారణ' : 'Mandal Verified & Forwarded', value: verifiedCount, delta: 'Forwarded', tone: 'amber', Icon: Forward, target: 'history' },
    { label: te ? 'పరిష్కరించబడినవి' : 'Resolved Problems', value: resolvedCount, delta: 'Completed', tone: 'green', Icon: CheckCircle2, target: 'history' },
    { label: te ? 'జిల్లా మొత్తం డెమో' : 'Total District Reports', value: (2840 + complaints.length).toLocaleString(), delta: '12%', tone: 'orange', Icon: Users, target: 'problems' }
  ];

  return (
    <div className="dash-wrap">
      <div className="dash-titlebar">
        <div className="dash-heading">
          <span className="dash-title-icon"><User size={22} /></span>
          <div>
            <h1>{te ? 'పౌరుని డ్యాష్‌బోర్డ్' : 'Citizen Dashboard'}</h1>
            <span className="dash-sub-role">Welcome, {session?.name || 'Citizen'} · Report village problems & track live progress</span>
          </div>
        </div>
        <div className="dash-meta">
          <button className="btn-soft" onClick={() => go('citizen-register')}>
            <UserPlus size={16} /> {te ? 'పౌర రిజిస్టర్' : 'Citizen Register'}
          </button>
          <button className="btn-primary" onClick={() => go('report')}>
            <Plus size={16} /> {te ? 'సమస్యను నివేదించండి' : 'Report Village Problem'}
          </button>
          <span className="demo-badge">DEMO DATA</span>
        </div>
      </div>

      <section className="kpi-grid">
        {kpis.map(({ label, value, delta, tone, Icon, target }) => (
          <div className="kpi-card" key={label}>
            <div className="kpi-main">
              <div className={`kpi-icon ${tone}`}><Icon size={26} /></div>
              <div className="kpi-copy">
                <span className="kpi-label">{label}</span>
                <div className="kpi-num-row">
                  <strong>{value}</strong>
                  <span className="kpi-delta"><ArrowUp size={13} /> {delta}</span>
                </div>
              </div>
            </div>
            <button className="kpi-link" onClick={() => go(target)}>
              View Details <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </section>

      <section className="wf-citizen-split">
        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'నా ఫిర్యాదుల స్థితి' : 'My Submitted Problems & Status'}</h2>
            <div className="wf-head-actions">
              <button className="card-link" onClick={() => go('history')}>
                Full History <ArrowRight size={14} />
              </button>
              <button className="card-link" onClick={() => go('report')}>
                + New Report
              </button>
            </div>
          </div>
          <div className="wf-mini-list">
            {shownMine.slice(0, 5).map((c) => (
              <div className="wf-citizen-row" key={c.id}>
                <button
                  className="wf-thumb-btn"
                  onClick={() => c.photo && onPreviewPhoto({ src: c.photo, title: c.title, caption: `${c.village} · ${c.mandal.split(' (')[0]}` })}
                  title={c.photo ? 'View photo' : 'No photo attached'}
                >
                  {c.photo ? <img src={c.photo} alt={c.title} /> : <ImageIcon size={18} />}
                </button>
                <div className="wf-citizen-info">
                  <div className="wf-row-title">
                    <strong>{c.title}</strong>
                    <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                  </div>
                  <small>{c.id} · {c.village}, {c.mandal.split(' (')[0]} · {c.date}</small>
                  <div className="wf-badges-inline">
                    <span className={`wf-stage-chip ${c.mandalStatus === 'Genuine' ? 'ok' : c.mandalStatus === 'Not Genuine' ? 'bad' : 'wait'}`}>
                      Mandal: {c.mandalStatus || 'Pending'}
                    </span>
                    {c.assignedDepartment && <span className="wf-stage-chip dept">Dept: {c.assignedDepartment}</span>}
                  </div>
                </div>
                <button className="btn-soft" onClick={() => go('track', { trackId: c.id })}>
                  Track <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <RoleNotificationsCard
          te={te}
          notifications={notifications}
          markAllRead={markAllRead}
          onSelect={(cid) => go('track', { trackId: cid })}
        />
      </section>

      <DistrictAnalyticsAndExtended te={te} go={go} complaints={complaints} notify={notify} />
    </div>
  );
}

function MandalOfficerDashboard({ te, go, session, complaints, notifications, markAllRead, verifyByMandal, onPreviewPhoto, resetDemoData }) {
  const [selectedMandal, setSelectedMandal] = useState(session?.mandal || 'All Mandals');
  const [tab, setTab] = useState('All');
  const [remarksMap, setRemarksMap] = useState({});

  const mandalComplaints = complaints.filter((c) =>
    selectedMandal === 'All Mandals' ? true : c.mandal === selectedMandal
  );
  const filtered = mandalComplaints.filter((c) => {
    if (tab === 'Pending') return c.mandalStatus === 'Pending' || !c.mandalStatus;
    if (tab === 'Genuine') return c.mandalStatus === 'Genuine';
    if (tab === 'Not Genuine') return c.mandalStatus === 'Not Genuine';
    return true;
  });

  const pendingCount = mandalComplaints.filter((c) => c.mandalStatus === 'Pending' || !c.mandalStatus).length;
  const genuineCount = mandalComplaints.filter((c) => c.mandalStatus === 'Genuine').length;
  const notGenuineCount = mandalComplaints.filter((c) => c.mandalStatus === 'Not Genuine').length;

  return (
    <div className="dash-wrap">
      <WorkflowLevelBar activePage="mandal-dashboard" go={go} te={te} />
      <div className="dash-titlebar">
        <div className="dash-heading">
          <span className="dash-title-icon"><ShieldCheck size={22} /></span>
          <div>
            <h1>{te ? 'మండల అధికారి డ్యాష్‌బోర్డ్' : 'Mandal Officer Dashboard'}</h1>
            <span className="dash-sub-role">
              Verify citizen complaints in your mandal · Confirmed genuine complaints are automatically forwarded to District Officer
            </span>
          </div>
        </div>
        <div className="dash-meta">
          <select
            className="mini-select"
            value={selectedMandal}
            onChange={(e) => setSelectedMandal(e.target.value)}
            aria-label="Select mandal"
          >
            <option value="All Mandals">All Mandals</option>
            {mandals.map((m) => <option key={m} value={m}>{m.split(' (')[0]}</option>)}
          </select>
          <button className="btn-soft" onClick={resetDemoData} title="Reset demo complaints">
            <RotateCcw size={15} /> Reset Demo
          </button>
          <span className="demo-badge">LEVEL 2 · MANDAL</span>
        </div>
      </div>

      <section className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon blue"><ClipboardList size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Mandal Complaints</span>
              <div className="kpi-num-row"><strong>{mandalComplaints.length}</strong><span className="kpi-delta">{selectedMandal === 'All Mandals' ? 'All' : selectedMandal.split(' (')[0]}</span></div>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon amber"><Clock size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Pending Verification</span>
              <div className="kpi-num-row"><strong>{pendingCount}</strong><span className="kpi-delta">Action needed</span></div>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon green"><Forward size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Genuine & Forwarded</span>
              <div className="kpi-num-row"><strong>{genuineCount}</strong><span className="kpi-delta">Sent to District</span></div>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon orange"><ThumbsDown size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Marked Not Genuine</span>
              <div className="kpi-num-row"><strong>{notGenuineCount}</strong><span className="kpi-delta">Closed</span></div>
            </div>
          </div>
        </div>
      </section>

      <RoleNotificationsCard
        te={te}
        notifications={notifications}
        markAllRead={markAllRead}
        onSelect={(cid) => go('track', { trackId: cid })}
      />

      <section className="dash-card">
        <div className="card-head">
          <h2>Mandal Verification Queue ({filtered.length})</h2>
          <div className="wf-tab-row">
            {['All', 'Pending', 'Genuine', 'Not Genuine'].map((t) => (
              <button key={t} className={tab === t ? 'wf-tab active' : 'wf-tab'} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <CircleHelp size={24} />
            <h3>No complaints in this view</h3>
            <p>Try switching the mandal filter or status tab above.</p>
          </div>
        ) : (
          <div className="wf-queue-grid">
            {filtered.map((c) => (
              <div className="wf-card" key={c.id}>
                <div className="wf-card-top">
                  <div>
                    <span className="eyebrow">{c.id} · {c.category}</span>
                    <h3>{c.title}</h3>
                  </div>
                  <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                </div>

                <div className="wf-card-body">
                  <button
                    className="wf-photo-box"
                    onClick={() => c.photo && onPreviewPhoto({ src: c.photo, title: c.title, caption: `${c.name} · ${c.village}, ${c.mandal.split(' (')[0]}` })}
                    title="Click to enlarge photo"
                  >
                    {c.photo ? <img src={c.photo} alt={c.title} /> : <><ImageIcon size={24} /><small>No photo</small></>}
                  </button>

                  <div className="wf-card-details">
                    <p>{c.description}</p>
                    <div className="wf-meta-grid">
                      <span><strong>Citizen:</strong> {c.name} ({c.mobile})</span>
                      <span><strong>Village:</strong> {c.village}</span>
                      <span><strong>Mandal:</strong> {c.mandal.split(' (')[0]}</span>
                      <span><strong>Date:</strong> {c.date} · Priority: <b>{c.priority}</b></span>
                    </div>
                  </div>
                </div>

                {c.mandalStatus === 'Pending' || !c.mandalStatus ? (
                  <div className="wf-action-bar">
                    <input
                      className="wf-remark-input"
                      value={remarksMap[c.id] || ''}
                      onChange={(e) => setRemarksMap({ ...remarksMap, [c.id]: e.target.value })}
                      placeholder="Add Mandal Officer inspection remark (optional)..."
                    />
                    <div className="wf-action-btns">
                      <button
                        className="btn-primary"
                        onClick={() => verifyByMandal(c.id, true, remarksMap[c.id])}
                      >
                        <ThumbsUp size={15} /> Confirm Genuine & Forward to District
                      </button>
                      <button
                        className="btn-danger-soft"
                        onClick={() => verifyByMandal(c.id, false, remarksMap[c.id])}
                      >
                        <ThumbsDown size={15} /> Not Genuine
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className={`wf-verified-banner ${c.mandalStatus === 'Genuine' ? 'ok' : 'bad'}`}>
                    <div>
                      <strong>
                        {c.mandalStatus === 'Genuine'
                          ? 'Confirmed Genuine · Forwarded to District Officer'
                          : 'Marked Not Genuine · Closed at Mandal'}
                      </strong>
                      <small>{c.mandalVerifiedBy} · {c.mandalVerifiedAt} · {c.mandalRemarks}</small>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {c.mandalStatus === 'Genuine' && (
                        <button className="btn-primary" onClick={() => go('district-dashboard')}>
                          District Queue <ArrowRight size={14} />
                        </button>
                      )}
                      <button className="btn-soft" onClick={() => go('track', { trackId: c.id })}>
                        Timeline <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function DistrictOfficerDashboard({ te, go, session, complaints, notifications, markAllRead, updateByDistrict, onPreviewPhoto, resetDemoData, notify }) {
  const [tab, setTab] = useState('All');
  const [mandalFilter, setMandalFilter] = useState('All');
  const [drafts, setDrafts] = useState({});

  const forwarded = complaints.filter((c) => c.forwardedToDistrict);
  const filtered = forwarded.filter((c) => {
    const matchMandal = mandalFilter === 'All' || c.mandal === mandalFilter;
    if (!matchMandal) return false;
    if (tab === 'Pending') return c.status === 'Forwarded to District' || c.districtDecision === 'Pending';
    if (tab === 'Active') return ['Approved', 'Department Assigned', 'In Progress'].includes(c.status);
    if (tab === 'Resolved') return c.status === 'Resolved';
    if (tab === 'Rejected') return c.status === 'Rejected';
    return true;
  });

  const pendingAction = forwarded.filter((c) => c.status === 'Forwarded to District' || c.districtDecision === 'Pending').length;
  const activeCount = forwarded.filter((c) => ['Approved', 'Department Assigned', 'In Progress'].includes(c.status)).length;
  const resolvedCount = forwarded.filter((c) => c.status === 'Resolved').length;

  const getDraft = (c) => drafts[c.id] || {
    decision: c.districtDecision || 'Pending',
    department: c.assignedDepartment || '',
    status: c.status || 'Forwarded to District',
    remark: ''
  };

  const setDraftField = (c, field, value) => {
    const cur = getDraft(c);
    setDrafts({ ...drafts, [c.id]: { ...cur, [field]: value } });
  };

  const exportCsv = () => {
    const cols = ['id', 'name', 'mobile', 'village', 'mandal', 'category', 'title', 'mandalStatus', 'districtDecision', 'assignedDepartment', 'status', 'date'];
    const body = [
      cols.join(','),
      ...forwarded.map((c) => cols.map((k) => '"' + String(c[k] || '').replaceAll('"', '""') + '"').join(','))
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }));
    a.download = 'mana-alluri-district-officer-reports.csv';
    a.click();
    URL.revokeObjectURL(a.href);
    notify('Exported forwarded complaints CSV.');
  };

  return (
    <div className="dash-wrap">
      <div className="dash-titlebar">
        <div className="dash-heading">
          <span className="dash-title-icon"><Landmark size={22} /></span>
          <div>
            <h1>{te ? 'జిల్లా అధికారి డ్యాష్‌బోర్డ్' : 'District Officer Dashboard'}</h1>
            <span className="dash-sub-role">
              Review Mandal-verified complaints · Approve, reject, assign departments & resolve issues
            </span>
          </div>
        </div>
        <div className="dash-meta">
          <button className="btn-primary" onClick={exportCsv}><Download size={15} /> Export CSV</button>
          <button className="btn-soft" onClick={resetDemoData}><RotateCcw size={15} /> Reset Demo</button>
          <span className="demo-badge">LEVEL 3 · DISTRICT</span>
        </div>
      </div>

      <section className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon blue"><Forward size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Forwarded to District</span>
              <div className="kpi-num-row"><strong>{forwarded.length}</strong><span className="kpi-delta">Verified genuine</span></div>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon amber"><Clock size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Awaiting District Action</span>
              <div className="kpi-num-row"><strong>{pendingAction}</strong><span className="kpi-delta">Review queue</span></div>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon orange"><Briefcase size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Dept Assigned / Active</span>
              <div className="kpi-num-row"><strong>{activeCount}</strong><span className="kpi-delta">In Progress</span></div>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-main">
            <div className="kpi-icon green"><CheckCircle2 size={26} /></div>
            <div className="kpi-copy">
              <span className="kpi-label">Resolved by District</span>
              <div className="kpi-num-row"><strong>{resolvedCount}</strong><span className="kpi-delta">Completed</span></div>
            </div>
          </div>
        </div>
      </section>

      <RoleNotificationsCard
        te={te}
        notifications={notifications}
        markAllRead={markAllRead}
        onSelect={(cid) => go('track', { trackId: cid })}
      />

      <section className="dash-card">
        <div className="card-head">
          <h2>Mandal-Verified Complaints Queue ({filtered.length})</h2>
          <div className="wf-controls-row">
            <select className="mini-select" value={mandalFilter} onChange={(e) => setMandalFilter(e.target.value)}>
              <option value="All">All Mandals</option>
              {mandals.map((m) => <option key={m} value={m}>{m.split(' (')[0]}</option>)}
            </select>
            <div className="wf-tab-row">
              {['All', 'Pending', 'Active', 'Resolved', 'Rejected'].map((t) => (
                <button key={t} className={tab === t ? 'wf-tab active' : 'wf-tab'} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <CircleHelp size={24} />
            <h3>No forwarded complaints match this filter</h3>
            <p>Mandal Officers must confirm a complaint as genuine before it appears here.</p>
          </div>
        ) : (
          <div className="wf-queue-grid">
            {filtered.map((c) => {
              const d = getDraft(c);
              return (
                <div className="wf-card" key={c.id}>
                  <div className="wf-card-top">
                    <div>
                      <span className="eyebrow">{c.id} · {c.category} · Priority: {c.priority}</span>
                      <h3>{c.title}</h3>
                    </div>
                    <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                  </div>

                  <div className="wf-card-body">
                    <button
                      className="wf-photo-box"
                      onClick={() => c.photo && onPreviewPhoto({ src: c.photo, title: c.title, caption: `${c.name} · ${c.village}, ${c.mandal.split(' (')[0]}` })}
                      title="Click to enlarge citizen photo"
                    >
                      {c.photo ? <img src={c.photo} alt={c.title} /> : <><ImageIcon size={24} /><small>No photo</small></>}
                    </button>

                    <div className="wf-card-details">
                      <p>{c.description}</p>
                      <div className="wf-meta-grid">
                        <span><strong>Citizen:</strong> {c.name} ({c.mobile})</span>
                        <span><strong>Village:</strong> {c.village}</span>
                        <span><strong>Mandal:</strong> {c.mandal.split(' (')[0]}</span>
                        <span><strong>Reported:</strong> {c.date}</span>
                      </div>
                      <div className="wf-verify-box">
                        <BadgeCheck size={16} />
                        <div>
                          <strong>Mandal Verification: Genuine</strong>
                          <small>{c.mandalVerifiedBy} · {c.mandalVerifiedAt} · {c.mandalRemarks}</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="wf-district-controls">
                    <div className="wf-decision-btns">
                      <button
                        className="btn-primary small"
                        onClick={() => updateByDistrict(c.id, {
                          decision: 'Approved',
                          department: d.department,
                          status: d.department ? 'Department Assigned' : 'Approved',
                          remark: d.remark
                        })}
                      >
                        <ThumbsUp size={14} /> Approve
                      </button>
                      <button
                        className="btn-danger-soft small"
                        onClick={() => updateByDistrict(c.id, {
                          decision: 'Rejected',
                          department: d.department,
                          status: 'Rejected',
                          remark: d.remark || 'Rejected by District Officer.'
                        })}
                      >
                        <ThumbsDown size={14} /> Reject
                      </button>
                    </div>

                    <select
                      className="mini-select"
                      value={d.department}
                      onChange={(e) => setDraftField(c, 'department', e.target.value)}
                      aria-label="Assign department"
                    >
                      <option value="">Assign Department...</option>
                      {departments.map((dept) => <option key={dept} value={dept}>{dept}</option>)}
                    </select>

                    <select
                      className="mini-select"
                      value={d.status}
                      onChange={(e) => setDraftField(c, 'status', e.target.value)}
                      aria-label="Update status"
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
                      placeholder="District Officer remark / instructions..."
                    />

                    <button
                      className="btn-soft"
                      onClick={() => updateByDistrict(c.id, {
                        decision: d.status === 'Rejected' ? 'Rejected' : 'Approved',
                        department: d.department,
                        status: d.status,
                        remark: d.remark
                      })}
                    >
                      <Send size={14} /> Update Status
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <DistrictAnalyticsAndExtended te={te} go={go} complaints={complaints} notify={notify} />
    </div>
  );
}

function ReportHistoryPage({ te, go, session, complaints, onPreviewPhoto, notify }) {
  const myOnlyDefault = session?.role === 'citizen';
  const [scope, setScope] = useState(myOnlyDefault ? 'mine' : 'all');
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const mineList = complaints.filter(
    (c) =>
      c.reportedById === session?.id ||
      (session?.name && c.name.toLowerCase() === session.name.toLowerCase().replace(' (demo)', '')) ||
      (session?.mobile && c.mobile === session.mobile)
  );

  const baseRows = scope === 'mine' && mineList.length > 0 ? mineList : complaints;
  const rows = baseRows.filter((c) => {
    const matchQ = !q || `${c.id} ${c.title} ${c.village} ${c.mandal} ${c.description}`.toLowerCase().includes(q.toLowerCase());
    const matchStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchCat = categoryFilter === 'All' || c.category === categoryFilter;
    return matchQ && matchStatus && matchCat;
  });

  const pendingMandal = baseRows.filter((c) => c.mandalStatus === 'Pending' || !c.mandalStatus).length;
  const forwardedActive = baseRows.filter((c) => c.forwardedToDistrict && c.status !== 'Resolved' && c.status !== 'Rejected').length;
  const resolvedCount = baseRows.filter((c) => c.status === 'Resolved').length;

  const exportHistoryCsv = () => {
    const cols = ['id', 'date', 'name', 'village', 'mandal', 'category', 'title', 'mandalStatus', 'assignedDepartment', 'status'];
    const body = [
      cols.join(','),
      ...rows.map((c) => cols.map((k) => '"' + String(c[k] || '').replaceAll('"', '""') + '"').join(','))
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }));
    a.download = 'mana-alluri-report-history.csv';
    a.click();
    URL.revokeObjectURL(a.href);
    notify?.('Downloaded report history CSV.');
  };

  return (
    <>
      <PageHero
        eyebrow="CITIZEN PORTAL · REPORT HISTORY"
        title={te ? 'సమస్యల నివేదిక చరిత్ర' : 'Problems Report History'}
        desc="Review all submitted village problems, Mandal Officer verification outcomes, assigned departments, and complete timestamped progress history."
      />

      <div className="page-content">
        <DemoNotice>
          Showing {scope === 'mine' && mineList.length > 0 ? 'your citizen reports' : 'local & demo citizen reports'} saved in this browser. Click any photo to enlarge or open the full timeline.
        </DemoNotice>

        <section className="kpi-grid history-kpis">
          <div className="kpi-card">
            <div className="kpi-main">
              <div className="kpi-icon blue"><History size={24} /></div>
              <div className="kpi-copy">
                <span className="kpi-label">Total Reports</span>
                <div className="kpi-num-row"><strong>{baseRows.length}</strong></div>
              </div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-main">
              <div className="kpi-icon amber"><Clock size={24} /></div>
              <div className="kpi-copy">
                <span className="kpi-label">Pending Mandal Check</span>
                <div className="kpi-num-row"><strong>{pendingMandal}</strong></div>
              </div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-main">
              <div className="kpi-icon orange"><Forward size={24} /></div>
              <div className="kpi-copy">
                <span className="kpi-label">Forwarded / Active</span>
                <div className="kpi-num-row"><strong>{forwardedActive}</strong></div>
              </div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-main">
              <div className="kpi-icon green"><CheckCircle2 size={24} /></div>
              <div className="kpi-copy">
                <span className="kpi-label">Resolved</span>
                <div className="kpi-num-row"><strong>{resolvedCount}</strong></div>
              </div>
            </div>
          </div>
        </section>

        <div className="history-toolbar panel">
          <div className="wf-tab-row">
            {mineList.length > 0 && (
              <button className={scope === 'mine' ? 'wf-tab active' : 'wf-tab'} onClick={() => setScope('mine')}>
                My Reports ({mineList.length})
              </button>
            )}
            <button className={scope === 'all' || mineList.length === 0 ? 'wf-tab active' : 'wf-tab'} onClick={() => setScope('all')}>
              All Citizen Reports ({complaints.length})
            </button>
          </div>

          <div className="history-filters">
            <div className="searchbox history-search">
              <Search size={16} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by ID, title, village or mandal..." />
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
              <option value="All">All Statuses</option>
              <option value="Pending Mandal Check">Pending Mandal Check</option>
              <option value="Forwarded to District">Forwarded to District</option>
              <option value="Approved">Approved</option>
              <option value="Department Assigned">Department Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} aria-label="Filter by category">
              <option value="All">All Categories</option>
              {categories.map((c) => <option key={c.id} value={c.en}>{c.en}</option>)}
            </select>
            <button className="btn-soft" onClick={exportHistoryCsv}><Download size={15} /> Export CSV</button>
            {session?.role !== 'officer' && (
              <button className="btn-primary small" onClick={() => go('report')}><Plus size={15} /> New Report</button>
            )}
          </div>
        </div>

        {rows.length === 0 ? (
          <div className="panel empty-state">
            <CircleHelp size={26} />
            <h3>No matching reports in history</h3>
            <p>Try clearing your filters or submit a new village problem report.</p>
            {session?.role !== 'officer' && (
              <button className="btn-primary" onClick={() => go('report')}>Report a Problem</button>
            )}
          </div>
        ) : (
          <div className="wf-queue-grid">
            {rows.map((c) => {
              const mandalDone = c.mandalStatus === 'Genuine' || c.mandalStatus === 'Not Genuine';
              const districtDone = ['Approved', 'Department Assigned', 'In Progress', 'Resolved'].includes(c.status);
              const resolvedDone = c.status === 'Resolved';
              const rejected = c.status === 'Rejected';
              return (
                <div className="history-card" key={c.id}>
                  <div className="wf-card-top">
                    <div>
                      <span className="eyebrow">{c.id} · {c.category} · {c.date}</span>
                      <h3>{c.title}</h3>
                    </div>
                    <div className="history-top-badges">
                      <span className={`priority priority-${c.priority.toLowerCase()}`}>{c.priority} Priority</span>
                      <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>{c.status}</span>
                    </div>
                  </div>

                  <div className="wf-card-body">
                    <button
                      className="wf-photo-box"
                      onClick={() => c.photo && onPreviewPhoto({ src: c.photo, title: c.title, caption: `${c.village}, ${c.mandal.split(' (')[0]}` })}
                      title={c.photo ? 'Click to enlarge photo' : 'No photo'}
                    >
                      {c.photo ? <img src={c.photo} alt={c.title} /> : <><ImageIcon size={24} /><small>No photo</small></>}
                    </button>

                    <div className="wf-card-details">
                      <p>{c.description}</p>
                      <div className="wf-meta-grid">
                        <span><strong>Reported By:</strong> {c.name} ({c.mobile})</span>
                        <span><strong>Location:</strong> {c.village}, {c.mandal.split(' (')[0]}</span>
                        <span><strong>Mandal Check:</strong> {c.mandalStatus || 'Pending'}{c.mandalVerifiedBy ? ` (${c.mandalVerifiedBy})` : ''}</span>
                        <span><strong>Department:</strong> {c.assignedDepartment || 'Not assigned yet'}</span>
                      </div>

                      <div className="history-stepper">
                        <div className="h-step done">
                          <span>1</span>
                          <small>Submitted</small>
                        </div>
                        <div className={`h-step ${rejected && c.mandalStatus === 'Not Genuine' ? 'bad' : mandalDone ? 'done' : ''}`}>
                          <span>2</span>
                          <small>{c.mandalStatus === 'Not Genuine' ? 'Not Genuine' : mandalDone ? 'Mandal Genuine' : 'Mandal Check'}</small>
                        </div>
                        <div className={`h-step ${rejected && c.mandalStatus !== 'Not Genuine' ? 'bad' : districtDone ? 'done' : ''}`}>
                          <span>3</span>
                          <small>{c.assignedDepartment ? c.assignedDepartment.split(' ')[0] : districtDone ? 'Approved' : 'District Review'}</small>
                        </div>
                        <div className={`h-step ${resolvedDone ? 'done' : ''}`}>
                          <span>4</span>
                          <small>Resolved</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="history-log-box">
                    <div className="history-log-head">
                      <strong>Activity History ({c.timeline?.length || 1} updates)</strong>
                      <button className="card-link" onClick={() => go('track', { trackId: c.id })}>
                        Open Full Tracker <ArrowRight size={14} />
                      </button>
                    </div>
                    <div className="history-log-items">
                      {(c.timeline && c.timeline.length > 0
                        ? c.timeline
                        : [{ stage: 'Submitted by Citizen', by: c.name, at: c.date, note: c.remarks || 'Recorded in portal' }]
                      ).map((ev, idx) => (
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
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

function DistrictAnalyticsAndExtended({ te, go, complaints }) {
  const [mandalFilter, setMandalFilter] = useState('All Mandals');

  const visibleMandals = mandalStatsData.filter((m) =>
    mandalFilter === 'All Mandals' ? true : m.region === mandalFilter
  );

  const highlights = [
    { label: te ? 'మెరుగైన రోడ్లు' : 'Better Roads', Icon: Route, tone: 'green' },
    { label: te ? 'సురక్షిత త్రాగునీరు' : 'Clean Water', Icon: Droplets, tone: 'blue' },
    { label: te ? 'నాణ్యమైన విద్య' : 'Quality Education', Icon: GraduationCap, tone: 'teal' },
    { label: te ? 'మెరుగైన వైద్యం' : 'Improved Healthcare', Icon: PlusSquare, tone: 'emerald' },
    { label: te ? 'పచ్చని పర్యావరణం' : 'Green Environment', Icon: Trees, tone: 'forest' }
  ];

  return (
    <>

      <section className="charts-grid">
        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'వర్గాల వారీ సమస్యలు' : 'Category-wise Problems'}</h2>
          </div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={205}>
              <PieChart>
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #dbe6df', fontSize: 13 }} />
                <Pie
                  data={categoryChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius="82%"
                  stroke="#ffffff"
                  strokeWidth={2}
                  onClick={() => go('problems')}
                  style={{ cursor: 'pointer' }}
                >
                  {categoryChartData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="category-pie-legend">
              {categoryChartData.map((entry) => (
                <span key={entry.name}><i style={{ background: entry.color }} />{entry.name}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'నెలవారీ ధోరణి' : 'Monthly Trend'}</h2>
            <div className="trend-legend">
              <span><i style={{ background: '#1e78e8' }} /> Reported</span>
              <span><i style={{ background: '#26a352' }} /> Resolved</span>
            </div>
          </div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={245}>
              <AreaChart data={monthlyTrendData} margin={{ top: 26, right: 20, left: -6, bottom: 8 }}>
                <defs>
                  <linearGradient id="resolvedArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#26a352" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#26a352" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="reportedArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e78e8" stopOpacity={0.14} />
                    <stop offset="100%" stopColor="#1e78e8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf2ee" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 13, fill: '#4f655b', fontWeight: 600 }}
                  axisLine={{ stroke: '#e1e8e3' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 1000]}
                  ticks={[0, 500, 1000]}
                  tickFormatter={(v) => v.toLocaleString()}
                  tick={{ fontSize: 13, fill: '#5f746a' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #dbe6df', fontSize: 13 }} />
                <Area
                  type="monotone"
                  dataKey="reported"
                  name="Reported"
                  stroke="#1e78e8"
                  strokeWidth={2.8}
                  fill="url(#reportedArea)"
                  dot={{ r: 5, fill: '#fff', stroke: '#1e78e8', strokeWidth: 2.5 }}
                >
                  <LabelList
                    dataKey="reported"
                    position="top"
                    offset={9}
                    style={{ fontSize: 13, fontWeight: 700, fill: '#1a382c' }}
                  />
                </Area>
                <Area
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke="#26a352"
                  strokeWidth={2.8}
                  fill="url(#resolvedArea)"
                  dot={{ r: 5, fill: '#fff', stroke: '#26a352', strokeWidth: 2.5 }}
                >
                  <LabelList
                    dataKey="resolved"
                    position="bottom"
                    offset={10}
                    style={{ fontSize: 13, fontWeight: 700, fill: '#266942' }}
                  />
                </Area>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="bottom-analytics-grid">
        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'మండలాల వారీ గణాంకాలు' : 'Mandal-wise Statistics'}</h2>
            <select
              className="mini-select"
              value={mandalFilter}
              onChange={(e) => setMandalFilter(e.target.value)}
              aria-label="Filter mandals"
            >
              <option>All Mandals</option>
              <option>Central</option>
              <option>North</option>
              <option>South</option>
            </select>
          </div>
          <div className="mandal-bars">
            {visibleMandals.map((m) => (
              <div className="mandal-bar-row" key={m.name} onClick={() => go('mandals')}>
                <span className="mandal-name">{m.name}</span>
                <div className="mandal-track">
                  <div
                    className="mandal-fill"
                    style={{ width: `${Math.round((m.count / 560) * 100)}%`, background: m.gradient }}
                  />
                  <span className="mandal-val">{m.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'తాజా ఫిర్యాదులు' : 'Latest Complaints'}</h2>
            <button className="card-link" onClick={() => go('problems')}>
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="latest-table-wrap">
            <table className="latest-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Problem</th>
                  <th>Mandal</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {complaints.slice(0, 4).map((c) => (
                  <tr key={c.id} onClick={() => go('track', { trackId: c.id })} className="clickable-row">
                    <td className="id-cell">{c.id}</td>
                    <td className="title-cell">{c.title}</td>
                    <td>{c.mandal.split(' (')[0].replace(' Valley', '')}</td>
                    <td>
                      <span className={`pill-status status-${c.status.toLowerCase().replaceAll(' ', '-')}`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'జిల్లా మ్యాప్' : 'District Map'}</h2>
            <button className="card-link" onClick={() => go('map')}>
              View Map <ArrowRight size={14} />
            </button>
          </div>
          <div className="mini-map-body" onClick={() => go('map')}>
            <svg viewBox="0 0 280 175" className="district-svg" aria-label="Alluri Sitharama Raju District stylized map">
              <text x="16" y="34" fontSize="13" fontWeight="700" fill="#8ca398">N</text>
              <path d="M20 18 L17 24 L23 24 Z" fill="#8ca398" />
              <path d="M88 45 L138 22 L182 32 L175 68 L132 76 L92 66 Z" fill="#bde38a" stroke="#fff" strokeWidth="2" />
              <path d="M182 32 L226 42 L238 78 L195 92 L175 68 Z" fill="#9cd368" stroke="#fff" strokeWidth="2" />
              <path d="M44 74 L92 66 L132 76 L124 116 L76 122 L38 98 Z" fill="#a8da74" stroke="#fff" strokeWidth="2" />
              <path d="M132 76 L175 68 L195 92 L176 128 L124 116 Z" fill="#cde898" stroke="#fff" strokeWidth="2" />
              <path d="M76 122 L124 116 L142 150 L96 158 L62 142 Z" fill="#8ac959" stroke="#fff" strokeWidth="2" />
              <circle cx="132" cy="48" r="8" fill="#e53935" stroke="#fff" strokeWidth="2" />
              <circle cx="176" cy="54" r="8" fill="#fbc02d" stroke="#fff" strokeWidth="2" />
              <circle cx="104" cy="96" r="8" fill="#43a047" stroke="#fff" strokeWidth="2" />
              <circle cx="72" cy="112" r="8" fill="#1e88e5" stroke="#fff" strokeWidth="2" />
              <circle cx="156" cy="108" r="8" fill="#fbc02d" stroke="#fff" strokeWidth="2" />
            </svg>
            <div className="mini-map-legend">
              <span><i style={{ background: '#e53935' }} /> Roads</span>
              <span><i style={{ background: '#1e88e5' }} /> Water</span>
              <span><i style={{ background: '#fbc02d' }} /> Electricity</span>
              <span><i style={{ background: '#43a047' }} /> Others</span>
            </div>
            <div className="mini-map-caption">Alluri Sitharama Raju District</div>
          </div>
        </div>
      </section>

      <section className="highlights-bar">
        <div className="highlights-card">
          <h3>{te ? 'జిల్లా అభివృద్ధి ముఖ్యాంశాలు' : 'District Development Highlights'}</h3>
          <div className="highlights-list">
            {highlights.map(({ label, Icon, tone }) => (
              <button key={label} className="highlight-pill" onClick={() => go('development')}>
                <span className={`hl-icon ${tone}`}><Icon size={18} /></span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <button className="together-cta" onClick={() => go('report')}>
          <Users size={28} />
          <div>
            <strong>Together for a</strong>
            <span>Developed Alluri District</span>
          </div>
        </button>
      </section>

      <section className="extended-section">
        <div className="section-subhead">
          <div>
            <span className="eyebrow">{te ? 'పౌర సేవలు · త్వరిత ప్రాప్యత' : 'CITIZEN SERVICES · QUICK ACCESS'}</span>
            <h2>{te ? 'ప్రధాన పోర్టల్ సేవలు' : 'Essential District Services'}</h2>
          </div>
          <button className="card-link" onClick={() => go('categories')}>
            {te ? 'అన్ని వర్గాలు చూడండి' : 'Explore All Categories'} <ArrowRight size={14} />
          </button>
        </div>
        <div className="quick-services-grid">
          <button className="service-tile" onClick={() => go('report')}>
            <span className="service-tile-icon blue"><ClipboardList size={22} /></span>
            <strong>{te ? 'సమస్యను నివేదించండి' : 'Report a Problem'}</strong>
            <p>{te ? 'రోడ్డు, నీరు, విద్యుత్ లేదా స్థానిక సమస్యను సులభంగా నమోదు చేయండి.' : 'Submit road, water, power or local civic issues in a few steps.'}</p>
            <span className="service-tile-go">{te ? 'ఇప్పుడే నమోదు చేయండి' : 'Start Report'} <ArrowRight size={14} /></span>
          </button>
          <button className="service-tile" onClick={() => go('track')}>
            <span className="service-tile-icon green"><Search size={22} /></span>
            <strong>{te ? 'ఫిర్యాదును ట్రాక్ చేయండి' : 'Track Complaint'}</strong>
            <p>{te ? 'మీ ఫిర్యాదు ఐడీతో ప్రస్తుత స్థితిని పరిశీలించండి.' : 'Check real-time demo timeline and remarks using your complaint ID.'}</p>
            <span className="service-tile-go">{te ? 'స్థితిని చూడండి' : 'Check Status'} <ArrowRight size={14} /></span>
          </button>
          <button className="service-tile" onClick={() => go('mandals')}>
            <span className="service-tile-icon amber"><Building2 size={22} /></span>
            <strong>{te ? 'మండలాల డైరెక్టరీ' : 'Mandals & Villages'}</strong>
            <p>{te ? 'పాడేరు, అరకు, చింతపల్లి మరియు ఇతర మండలాల సమాచారం చూడండి.' : 'Browse Paderu, Araku Valley, Chintapalli and district hamlets.'}</p>
            <span className="service-tile-go">{te ? 'డైరెక్టరీ చూడండి' : 'Open Directory'} <ArrowRight size={14} /></span>
          </button>
          <button className="service-tile" onClick={() => go('map')}>
            <span className="service-tile-icon purple"><Compass size={22} /></span>
            <strong>{te ? 'ఇంటరాక్టివ్ మ్యాప్' : 'Interactive Problem Map'}</strong>
            <p>{te ? 'మ్యాప్‌పై నమోదైన ప్రజా సమస్యల స్థానాలను చూడండి.' : 'Inspect geo-tagged demo complaint markers on OpenStreetMap.'}</p>
            <span className="service-tile-go">{te ? 'మ్యాప్ తెరవండి' : 'Launch Map'} <ArrowRight size={14} /></span>
          </button>
        </div>
      </section>

      <section className="extended-split-grid">
        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'రంగాల వారీ పురోగతి' : 'Sector-wise Resolution Progress'}</h2>
            <button className="card-link" onClick={() => go('development')}>
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="sector-progress-list">
            {[
              ['Roads & Ghat Bridges', 72, '1,024 / 1,420 demo works', '#1e78e8'],
              ['Drinking Water & Borewells', 61, '540 / 885 demo points', '#19a3b8'],
              ['Tribal Welfare & Education', 84, '412 / 490 demo schools', '#1fa452'],
              ['Primary Healthcare Clinics', 58, '196 / 338 demo clinics', '#e85d88'],
              ['Rural Electrification', 78, '610 / 782 demo lines', '#82be24'],
              ['Sanitation & Drainage', 66, '318 / 480 demo wards', '#f08a24']
            ].map(([title, pct, note, color]) => (
              <div className="sector-item" key={title}>
                <div className="sector-top">
                  <strong>{title}</strong>
                  <span>{pct}%</span>
                </div>
                <div className="progress-track">
                  <i style={{ width: `${pct}%`, background: color }} />
                </div>
                <small>{note} · Illustrative indicator</small>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card">
          <div className="card-head">
            <h2>{te ? 'ఇటీవలి క్షేత్ర స్థాయి అప్‌డేట్స్' : 'Recent Field Updates & Activity'}</h2>
            <button className="card-link" onClick={() => go('problems')}>
              All Activity <ArrowRight size={14} />
            </button>
          </div>
          <div className="field-feed">
            {[
              ['Araku Ghat Road Resurfacing', 'Araku Valley', '24 Apr 2025', 'Resolved', 'Road crew completed surface patching near viewpoint stretch.'],
              ['Drinking Water Pipeline Check', 'Paderu', '23 Apr 2025', 'In Progress', 'Inspection team reviewing overhead tank pressure levels.'],
              ['Solar Street Light Installation', 'Chintapalli', '22 Apr 2025', 'Assigned', 'Maintenance unit assigned to main market junction poles.'],
              ['Monsoon Culvert & Drain Clearing', 'Kothapalli', '21 Apr 2025', 'Pending', 'Scheduled pre-monsoon silt clearing near village approach.']
            ].map(([title, mandal, date, status, desc]) => (
              <button key={title} className="field-feed-item" onClick={() => go('problems')}>
                <div className="field-feed-head">
                  <strong>{title}</strong>
                  <span className={`pill-status status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>
                </div>
                <p>{desc}</p>
                <div className="field-feed-meta">
                  <span><MapPin size={13} /> {mandal}</span>
                  <span><Calendar size={13} /> {date}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="extended-section">
        <div className="section-subhead">
          <div>
            <span className="eyebrow">{te ? 'అల్లూరి సీతారామరాజు జిల్లా' : 'DISCOVER THE DISTRICT'}</span>
            <h2>{te ? 'ప్రాంతీయ అభివృద్ధి & ప్రజా సమాచారం' : 'Alluri Sitharama Raju Regional Spotlight'}</h2>
          </div>
          <button className="card-link" onClick={() => go('about')}>
            {te ? 'జిల్లా గురించి' : 'About District'} <ArrowRight size={14} />
          </button>
        </div>
        <div className="region-showcase-grid">
          <button className="region-card" onClick={() => go('roads')} style={{ backgroundImage: "url('/images/alluri-hero.jpg')" }}>
            <div className="region-shade" />
            <div className="region-body">
              <span className="region-tag">INFRASTRUCTURE</span>
              <h3>Araku Valley & Ghat Connectivity</h3>
              <p>Hill road safety, bridges, and public transport corridors across Eastern Ghats.</p>
            </div>
          </button>
          <button className="region-card" onClick={() => go('tourism')} style={{ backgroundImage: "url('/images/alluri-hills.jpg')" }}>
            <div className="region-shade" />
            <div className="region-body">
              <span className="region-tag">ENVIRONMENT & WATER</span>
              <h3>Lambasingi & Waterfall Reserves</h3>
              <p>Natural springs, forest preservation, and eco-tourism infrastructure updates.</p>
            </div>
          </button>
          <button className="region-card" onClick={() => go('villages')} style={{ backgroundImage: "url('/images/alluri-valley.jpg')" }}>
            <div className="region-shade" />
            <div className="region-body">
              <span className="region-tag">RURAL WELFARE</span>
              <h3>Paderu & Tribal Hamlets</h3>
              <p>Community healthcare, drinking water access, schools, and local scheme outreach.</p>
            </div>
          </button>
        </div>
      </section>

      <section className="helpline-bar">
        <div className="helpline-grid">
          <button className="helpline-pill" onClick={() => go('emergency')}>
            <span className="hlp-num">112</span>
            <div><strong>Unified Emergency</strong><small>Police · Fire · Rescue</small></div>
          </button>
          <button className="helpline-pill" onClick={() => go('healthcare')}>
            <span className="hlp-num blue">108</span>
            <div><strong>Medical Ambulance</strong><small>24×7 Emergency Care</small></div>
          </button>
          <button className="helpline-pill" onClick={() => go('emergency')}>
            <span className="hlp-num pink">181</span>
            <div><strong>Women Helpline</strong><small>Safety & Assistance</small></div>
          </button>
          <button className="helpline-pill" onClick={() => go('contact')}>
            <span className="hlp-num amber"><PhoneCall size={18} /></span>
            <div><strong>Portal Feedback</strong><small>Contact Demo Team</small></div>
          </button>
        </div>
        <button className="back-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to Top <ArrowUp size={15} />
        </button>
      </section>
    </>
  );
}

function PageHero({ eyebrow, title, desc }) {
  return (
    <div className="page-hero">
      <div className="page-hero-inner">
        <div className="breadcrumbs">MANA ALLURI <span>/</span> {eyebrow.toUpperCase()}</div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{desc}</p>
        <span className="page-mark"><Mountain size={75} /></span>
      </div>
    </div>
  );
}

function DemoNotice({ children }) {
  return (
    <div className="notice">
      <Sparkles size={17} />
      <span>{children || 'Demonstration frontend · All figures and records shown here are illustrative sample data.'}</span>
    </div>
  );
}

function ComplaintTable({ rows, actions }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>REPORT</th>
            <th>LOCATION</th>
            <th>CATEGORY</th>
            <th>PRIORITY</th>
            <th>STATUS</th>
            {actions && <th>ACTION</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((c, i) => (
            <tr key={c.id + i}>
              <td><strong>{c.title}</strong><small>{c.id} · {c.date}</small></td>
              <td>{c.village}<small>{c.mandal.split(' (')[0]}</small></td>
              <td>{c.category}</td>
              <td><span className={'priority priority-' + c.priority.toLowerCase()}>{c.priority}</span></td>
              <td><span className={'status status-' + c.status.toLowerCase().replaceAll(' ', '-')}>{c.status}</span></td>
              {actions && <td>{actions(c)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CategoriesPage({ te, go, session }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filteredCats = categories.filter(
    (c) =>
      !q ||
      c.en.toLowerCase().includes(q) ||
      c.te.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q)
  );

  return (
    <div className="about-page-root">
      <section className="about-hero-banner">
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="about-container about-hero-inner">
          <div className="about-hero-top">
            <button type="button" className="about-back-btn" onClick={() => go('home')}>
              <ArrowLeft size={16} />
              <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
            </button>
            <span className="about-official-pill">
              <Layers size={14} />
              <span>{te ? 'ప్రజా సేవలు · సమస్యల వర్గాలు' : 'PUBLIC SERVICES · PROBLEM CATEGORIES'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>{te ? 'సమస్యల వర్గాలు' : 'Problem Categories & Citizen Services'}</h1>
              <p>
                {te
                  ? 'మన అల్లూరి పోర్టల్‌లో నివేదించగల వివిధ గ్రామీణ సమస్యలు మరియు ప్రజా సేవలను ఇక్కడ చూడండి.'
                  : 'Explore all village grievance categories supported by Mana Alluri — from roads, drinking water, and electricity to tribal welfare, healthcare, and education.'}
              </p>
              <div className="about-hero-actions">
                {session?.role !== 'officer' && (
                  <button type="button" className="about-btn-green" onClick={() => go('report')}>
                    <span>{te ? 'సమస్య నివేదించండి' : 'File a Grievance'}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
                <button type="button" className="about-btn-blue" onClick={() => go('problems')}>
                  <ClipboardList size={16} />
                  <span>{te ? 'ప్రజా సమస్యలు చూడండి' : 'Browse Public Reports'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <Layers size={22} className="ak-green" />
                <strong>{categories.length}</strong>
                <span>{te ? 'సేవా వర్గాలు' : 'Service Categories'}</span>
              </div>
              <div className="about-kpi-glass">
                <ShieldCheck size={22} className="ak-blue" />
                <strong>3-Level</strong>
                <span>{te ? 'అధికారుల పరిశీలన' : 'Mandal & District Review'}</span>
              </div>
              <div className="about-kpi-glass">
                <MapPin size={22} className="ak-green" />
                <strong>11+ Mandals</strong>
                <span>{te ? 'జిల్లా అంతటా సేవలు' : 'District-Wide Coverage'}</span>
              </div>
              <div className="about-kpi-glass">
                <Globe2 size={22} className="ak-blue" />
                <strong>EN / తెలుగు</strong>
                <span>{te ? 'ద్విభాషా పోర్టల్' : 'Bilingual Citizen Support'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="about-container about-sections-stack">
        <div className="about-card">
          <div className="schemes-toolbar-row">
            <div className="about-card-head">
              <span className="about-ico-badge green"><Layers size={20} /></span>
              <div>
                <span className="about-eyebrow">ALL PROBLEM CATEGORIES ({filteredCats.length})</span>
                <h2>{te ? 'వర్గం ఎంచుకోండి' : 'Choose a Category to Inspect Reports'}</h2>
              </div>
            </div>
            <div className="schemes-search-box">
              <Search size={16} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={te ? 'వర్గం పేరు వెతకండి...' : 'Search categories (roads, water, power...)'}
              />
            </div>
          </div>
          <DemoNotice />
        </div>

        <div className="category-grid category-page-grid categories-full-grid">
          {filteredCats.map((c) => {
            const I = c.Icon;
            return (
              <button key={c.id} className="category-card" onClick={() => go('problems')}>
                <span className="cat-icon"><I size={20} /></span>
                <span className="cat-count">{c.count} <small>DEMO</small></span>
                <strong>{c.en}</strong>
                <span className="cat-te">{c.te}</span>
                <p>{c.desc}</p>
                <span className="cat-link">View details <ArrowRight size={14} /></span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Problems({ te, complaints, go, session }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const q = search.trim().toLowerCase();
  const rows = complaints.filter((c) => {
    const matchCat = filter === 'All' || c.category === filter;
    const matchText =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.village.toLowerCase().includes(q) ||
      c.mandal.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  const pendingCount = complaints.filter((c) => c.status === 'Pending Mandal Check').length;
  const activeCount = complaints.filter((c) => c.forwardedToDistrict || c.status === 'In Progress').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  return (
    <div className="about-page-root">
      <section className="about-hero-banner">
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="about-container about-hero-inner">
          <div className="about-hero-top">
            <button type="button" className="about-back-btn" onClick={() => go('home')}>
              <ArrowLeft size={16} />
              <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
            </button>
            <span className="about-official-pill">
              <ClipboardList size={14} />
              <span>{te ? 'పౌర నివేదికలు · ప్రజా సమస్యలు' : 'CITIZEN REPORTS · PUBLIC PROBLEMS'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>{te ? 'ప్రజా సమస్యలు & నివేదికల పట్టిక' : 'Public Problems & Citizen Reports'}</h1>
              <p>
                {te
                  ? 'ఈ బ్రౌజర్‌లో నివేదించబడిన గ్రామీణ సమస్యలు, వాటి ప్రస్తుత స్థితి మరియు మండల/జిల్లా స్థాయి పురోగతిని చూడండి.'
                  : 'Browse recent village problem reports saved in this browser along with illustrative district demo records, status badges, and priorities.'}
              </p>
              <div className="about-hero-actions">
                {session?.role !== 'officer' && (
                  <button type="button" className="about-btn-green" onClick={() => go('report')}>
                    <span>{te ? 'సమస్యను నివేదించండి' : 'Report a Problem'}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
                <button type="button" className="about-btn-blue" onClick={() => go('track')}>
                  <Search size={16} />
                  <span>{te ? 'ఫిర్యాదు స్థితి ట్రాక్' : 'Track Complaint Status'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <ClipboardList size={22} className="ak-blue" />
                <strong>{complaints.length}</strong>
                <span>{te ? 'మొత్తం నివేదికలు' : 'Total Reports'}</span>
              </div>
              <div className="about-kpi-glass">
                <Clock size={22} className="ak-green" />
                <strong>{pendingCount}</strong>
                <span>{te ? 'మండల పరిశీలనలో' : 'Pending Mandal Check'}</span>
              </div>
              <div className="about-kpi-glass">
                <Forward size={22} className="ak-blue" />
                <strong>{activeCount}</strong>
                <span>{te ? 'జిల్లాకు పంపబడినవి' : 'Forwarded / Active'}</span>
              </div>
              <div className="about-kpi-glass">
                <CheckCircle2 size={22} className="ak-green" />
                <strong>{resolvedCount}</strong>
                <span>{te ? 'పరిష్కరించినవి' : 'Resolved Issues'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="about-container about-sections-stack">
        <DemoNotice />
        <div className="filter-bar" style={{ marginTop: 0 }}>
          <span><Filter size={16} /> Filter reports</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            {categories.map((c) => <option key={c.id}>{c.en}</option>)}
          </select>
          <div className="schemes-search-box">
            <Search size={15} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, village, mandal..."
            />
          </div>
          <span className="muted">{rows.length} reports</span>
          {session?.role !== 'officer' && (
            <button className="btn-primary small" onClick={() => go('report')}>
              Report a problem <Plus size={15} />
            </button>
          )}
        </div>
        <div className="panel table-panel"><ComplaintTable rows={rows} /></div>
      </div>
    </div>
  );
}

function Directory({ te, page, go }) {
  const [q, setQ] = useState('');
  const [selectedMandal, setSelectedMandal] = useState('All');
  const isM = page === 'mandals';
  const list = (isM ? mandals : villages).filter((x) => x.toLowerCase().includes(q.toLowerCase()));

  if (!isM) {
    return (
      <div className="about-page-root">
        <section className="about-hero-banner">
          <div className="about-hero-bg" />
          <div className="about-hero-overlay" />
          <div className="about-container about-hero-inner">
            <div className="about-hero-top">
              <button type="button" className="about-back-btn" onClick={() => go('home')}>
                <ArrowLeft size={16} />
                <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
              </button>
              <span className="about-official-pill">
                <HomeIcon size={14} />
                <span>{te ? 'జిల్లా డైరెక్టరీ · గ్రామాలు' : 'DISTRICT DIRECTORY · VILLAGES'}</span>
              </span>
            </div>

            <div className="about-hero-grid">
              <div className="about-hero-copy">
                <h1>{te ? 'అల్లూరి జిల్లా గ్రామాల డైరెక్టరీ' : 'Villages Directory & Community Hubs'}</h1>
                <p>
                  {te
                    ? 'అల్లూరి సీతారామరాజు జిల్లాలోని గ్రామాలు, రహదారి సౌకర్యాలు మరియు తాగునీటి వనరుల సమాచారాన్ని చూడండి.'
                    : 'Browse sample village profiles across Alluri Sitharama Raju District with road access, drinking water notes, and quick civic problem reporting.'}
                </p>
                <div className="about-hero-actions">
                  <button type="button" className="about-btn-green" onClick={() => go('report')}>
                    <span>{te ? 'గ్రామ సమస్య నివేదించండి' : 'Report Village Problem'}</span>
                    <ArrowRight size={16} />
                  </button>
                  <button type="button" className="about-btn-blue" onClick={() => go('map')}>
                    <MapPin size={16} />
                    <span>{te ? 'జిల్లా మ్యాప్ చూడండి' : 'View District Map'}</span>
                  </button>
                </div>
              </div>

              <div className="about-hero-kpis">
                <div className="about-kpi-glass">
                  <HomeIcon size={22} className="ak-green" />
                  <strong>{villages.length} Sample</strong>
                  <span>{te ? 'నమూనా గ్రామాలు' : 'Directory Entries'}</span>
                </div>
                <div className="about-kpi-glass">
                  <Building2 size={22} className="ak-blue" />
                  <strong>{mandals.length} Mandals</strong>
                  <span>{te ? 'మండలాలు' : 'Reference Mandals'}</span>
                </div>
                <div className="about-kpi-glass">
                  <Route size={22} className="ak-green" />
                  <strong>Ghat Links</strong>
                  <span>{te ? 'రోడ్డు కనెక్టివిటీ' : 'Road Access Notes'}</span>
                </div>
                <div className="about-kpi-glass">
                  <Droplets size={22} className="ak-blue" />
                  <strong>Water Desk</strong>
                  <span>{te ? 'తాగునీటి సమాచారం' : 'Drinking Water Info'}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="about-container about-sections-stack">
          <DemoNotice>Directory preview · Names and records are illustrative references, not a complete verified administrative list.</DemoNotice>
          <div className="directory-tools" style={{ marginTop: 0 }}>
            <div className="searchbox">
              <Search size={17} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={te ? 'గ్రామం పేరు వెతకండి…' : 'Search villages…'} />
            </div>
            <select value={selectedMandal} onChange={(e) => setSelectedMandal(e.target.value)}>
              <option value="All">All mandals</option>
              {mandals.map((x) => <option key={x} value={x}>{x.split(' (')[0]}</option>)}
            </select>
            <span className="muted">{list.length} results</span>
          </div>
          <div className="directory-grid">
            {list.map((name, i) => (
              <div className="directory-card" key={name}>
                <div className="dir-top">
                  <span className="dir-icon"><MapPin size={18} /></span>
                  <span className="sample-tag">VILLAGE</span>
                </div>
                <h3>{name}</h3>
                <p>
                  {selectedMandal === 'All' ? 'Village facilities preview' : `${selectedMandal.split(' (')[0]} zone`} · Entry {String(i + 1).padStart(2, '0')}
                </p>
                <div className="dir-facts">
                  <span><Route size={14} />Road access</span>
                  <span><Droplets size={14} />Water info</span>
                </div>
                <button className="text-button" onClick={() => go('problems')}>
                  View details <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="DISTRICT DIRECTORY"
        title={te ? 'మండలాల డైరెక్టరీ' : 'Mandal directory'}
        desc="Directory preview for this project demonstration. Verify administrative names and records with official sources before operational use."
      />
      <div className="page-content">
        <DemoNotice>Directory preview · Names and records are illustrative references, not a complete verified administrative list.</DemoNotice>
        <div className="directory-tools">
          <div className="searchbox">
            <Search size={17} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search mandals…" />
          </div>
          <span className="muted">{list.length} results</span>
        </div>
        <div className="directory-grid">
          {list.map((name, i) => (
            <div className="directory-card" key={name}>
              <div className="dir-top">
                <span className="dir-icon"><MapPin size={18} /></span>
                <span className="sample-tag">REFERENCE</span>
              </div>
              <h3>{name}</h3>
              <p>Mandal information preview · Demo entry {String(i + 1).padStart(2, '0')}</p>
              <div className="dir-facts">
                <span><Route size={14} />Road access</span>
                <span><Droplets size={14} />Water info</span>
              </div>
              <button className="text-button" onClick={() => go('villages')}>
                View details <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Report({ te, go, addCitizenComplaint, session }) {
  const [form, setForm] = useState({
    name: session?.name || '',
    mobile: session?.mobile || '',
    mandal: session?.mandal || '',
    village: session?.village || '',
    category: '',
    title: '',
    description: '',
    priority: 'Medium'
  });
  const [photo, setPhoto] = useState('');
  const [coords, setCoords] = useState('');
  const [saved, setSaved] = useState(null);
  const [errors, setErrors] = useState({});
  const update = (k, v) => setForm({ ...form, [k]: v });

  const gps = () => {
    if (!navigator.geolocation) { setCoords('Location access unavailable'); return; }
    navigator.geolocation.getCurrentPosition(
      (p) => setCoords(`${p.coords.latitude.toFixed(5)}, ${p.coords.longitude.toFixed(5)}`),
      () => setCoords('Location permission not granted')
    );
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Enter your name';
    if (!/^[0-9+\s-]{10,15}$/.test(form.mobile)) er.mobile = 'Enter a valid mobile number';
    ['mandal', 'village', 'category', 'title', 'description'].forEach((k) => {
      if (!form[k].trim()) er[k] = 'This field is required';
    });
    setErrors(er);
    if (Object.keys(er).length) return;
    const nowLabel = formatNow();
    const item = {
      ...form,
      id: `MA-${Date.now().toString().slice(-8)}`,
      reportedById: session?.id || '',
      date: new Date().toISOString().slice(0, 10),
      status: 'Pending Mandal Check',
      mandalStatus: 'Pending',
      forwardedToDistrict: false,
      mandalVerifiedBy: '',
      mandalVerifiedAt: '',
      mandalRemarks: '',
      districtDecision: 'Pending',
      assignedDepartment: '',
      lat: coords.includes(',') ? Number(coords.split(',')[0]) : 18.21,
      lng: coords.includes(',') ? Number(coords.split(',')[1]) : 82.65,
      photo: photo || '/images/alluri-valley.jpg',
      remarks: 'Submitted by Citizen. Waiting for Mandal Officer verification.',
      district: 'Alluri Sitharama Raju',
      timeline: [
        {
          stage: 'Submitted by Citizen',
          by: form.name.trim(),
          at: nowLabel,
          note: `Reported in ${form.village}, ${form.mandal.split(' (')[0]}`
        }
      ]
    };
    addCitizenComplaint(item);
    setSaved(item);
  };

  if (saved) {
    return (
      <div className="success-wrap">
        <div className="success-card">
          <span className="success-icon"><Check size={34} /></span>
          <span className="eyebrow">DEMO REPORT SAVED</span>
          <h1>Thank you for sharing.</h1>
          <p>Your sample report was saved in this browser for demonstration purposes.</p>
          <div className="generated-id">
            <small>YOUR DEMO COMPLAINT ID</small>
            <strong>{saved.id}</strong>
          </div>
          <div className="success-actions">
            <button className="btn-primary" onClick={() => go('track', { trackId: saved.id })}>
              Track this report <ArrowRight size={15} />
            </button>
            <button
              className="btn-soft"
              onClick={() => {
                setSaved(null);
                setForm({ name: '', mobile: '', mandal: '', village: '', category: '', title: '', description: '', priority: 'Medium' });
              }}
            >
              Submit another
            </button>
          </div>
          <div className="notice">
            <CircleHelp size={16} /> This is a demonstration frontend. Complaints are not submitted to government departments.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="about-page-root">
      <section className="about-hero-banner">
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="about-container about-hero-inner">
          <div className="about-hero-top">
            <button type="button" className="about-back-btn" onClick={() => go('home')}>
              <ArrowLeft size={16} />
              <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
            </button>
            <span className="about-official-pill">
              <ClipboardList size={14} />
              <span>{te ? 'పౌర సేవలు · ఫిర్యాదు నమోదు' : 'CITIZEN SERVICES · FILE A GRIEVANCE'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>{te ? 'గ్రామ సమస్యను నివేదించండి' : 'File a Village Grievance'}</h1>
              <p>
                {te
                  ? 'మీ గ్రామంలోని రోడ్డు, నీరు, విద్యుత్ లేదా ఇతర సమస్యలను ఫోటోతో నమోదు చేయండి. మీ నివేదిక ఈ బ్రౌజర్‌లో సురక్షితంగా భద్రపరచబడుతుంది.'
                  : 'Submit village road, drinking water, power, health, or civic problems with photo and GPS coordinates for Mandal Officer verification and District Department action.'}
              </p>
              <div className="about-hero-actions">
                <button type="button" className="about-btn-blue" onClick={() => go('track')}>
                  <Search size={16} />
                  <span>{te ? 'ఫిర్యాదు స్థితి ట్రాక్' : 'Track Complaint Status'}</span>
                </button>
                <button type="button" className="about-btn-green" onClick={() => go('history')}>
                  <History size={16} />
                  <span>{te ? 'నివేదిక చరిత్ర చూడండి' : 'View Report History'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <ClipboardList size={22} className="ak-green" />
                <strong>Step 1</strong>
                <span>{te ? 'పౌరుడు సమర్పించడం' : 'Citizen Submits Photo & GPS'}</span>
              </div>
              <div className="about-kpi-glass">
                <ShieldCheck size={22} className="ak-blue" />
                <strong>Step 2</strong>
                <span>{te ? 'మండల అధికారి పరిశీలన' : 'Mandal Officer Checks'}</span>
              </div>
              <div className="about-kpi-glass">
                <Forward size={22} className="ak-green" />
                <strong>Step 3</strong>
                <span>{te ? 'జిల్లా శాఖకు పంపడం' : 'District Dept Assignment'}</span>
              </div>
              <div className="about-kpi-glass">
                <CheckCircle2 size={22} className="ak-blue" />
                <strong>Step 4</strong>
                <span>{te ? 'సమస్య పరిష్కారం' : 'Verified Resolution'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="about-container about-sections-stack">
        <div className="report-layout report-fullwidth-layout">
        <div className="report-main">
          <DemoNotice>This is a demonstration frontend. Complaints are not submitted to government departments.</DemoNotice>
          <form className="panel report-form" onSubmit={submit} noValidate>
            <div className="form-heading">
              <div><span className="eyebrow">NEW DEMO REPORT</span><h2>Complaint details</h2></div>
              <span className="required-note">* Required fields</span>
            </div>
            <div className="form-grid">
              <Field label="Citizen name" error={errors.name}>
                <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Enter your full name" />
              </Field>
              <Field label="Mobile number" error={errors.mobile}>
                <input value={form.mobile} onChange={(e) => update('mobile', e.target.value)} placeholder="10-digit mobile number" inputMode="tel" />
              </Field>
              <Field label="District"><input value="Alluri Sitharama Raju" disabled /></Field>
              <Field label="Mandal" error={errors.mandal}>
                <select value={form.mandal} onChange={(e) => update('mandal', e.target.value)}>
                  <option value="">Select mandal</option>
                  {mandals.map((m) => <option key={m}>{m}</option>)}
                </select>
              </Field>
              <Field label="Village" error={errors.village}>
                <select value={form.village} onChange={(e) => update('village', e.target.value)}>
                  <option value="">Select sample village</option>
                  {villages.map((v) => <option key={v}>{v}</option>)}
                </select>
              </Field>
              <Field label="Problem category" error={errors.category}>
                <select value={form.category} onChange={(e) => update('category', e.target.value)}>
                  <option value="">Choose a category</option>
                  {categories.map((c) => <option key={c.id}>{c.en}</option>)}
                </select>
              </Field>
              <Field label="Problem title" error={errors.title} wide>
                <input value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="A short summary of the issue" />
              </Field>
              <Field label="Describe the problem" error={errors.description} wide>
                <textarea rows="4" value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Share useful details, such as when it began and who is affected…" />
              </Field>
              <Field label="Priority">
                <select value={form.priority} onChange={(e) => update('priority', e.target.value)}>
                  <option>Low</option><option>Medium</option><option>High</option>
                </select>
              </Field>
              <Field label="GPS location">
                <div className="gps-row">
                  <input value={coords} readOnly placeholder="Location not added" />
                  <button type="button" className="btn-soft" onClick={gps}><MapPin size={15} /> Get location</button>
                </div>
              </Field>
              <Field label="Upload a photo" wide>
                <label className="upload-box">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        const reader = new FileReader();
                        reader.onload = () => setPhoto(reader.result);
                        reader.readAsDataURL(f);
                      }
                    }}
                  />
                  {photo ? <img src={photo} alt="Upload preview" /> : <><span className="upload-icon"><Plus size={18} /></span><strong>Choose an image</strong><small>Image preview is stored only in this browser</small></>}
                </label>
                <div className="sample-photo-row">
                  <span>Or attach a quick sample photo:</span>
                  <button type="button" className="btn-soft small-btn" onClick={() => setPhoto('/images/alluri-hero.jpg')}>Road Sample</button>
                  <button type="button" className="btn-soft small-btn" onClick={() => setPhoto('/images/alluri-hills.jpg')}>Water Sample</button>
                  <button type="button" className="btn-soft small-btn" onClick={() => setPhoto('/images/alluri-valley.jpg')}>Village Sample</button>
                </div>
              </Field>
            </div>
            <div className="form-footer">
              <span>By submitting, you confirm this is a sample demo report.</span>
              <button className="btn-primary" type="submit">Submit demo report <ArrowRight size={16} /></button>
            </div>
          </form>
        </div>

        <aside className="report-aside">
          <div className="aside-card aside-green">
            <span className="aside-icon"><ShieldCheck size={21} /></span>
            <span className="eyebrow">YOUR PRIVACY</span>
            <h3>Demo data stays here.</h3>
            <p>Reports are stored in local browser storage only. No department receives this information.</p>
            <div className="aside-sep" />
            <div className="aside-mini"><Check size={15} /> No server submission</div>
            <div className="aside-mini"><Check size={15} /> No account required</div>
          </div>
          <div className="aside-card">
            <span className="eyebrow">WHAT HAPPENS NEXT?</span>
            <h3>Follow the sample status</h3>
            <p>After submission, use your generated complaint ID on the tracking page.</p>
            <button className="text-button" onClick={() => go('track')}>Go to tracking <ArrowRight size={14} /></button>
          </div>
        </aside>
      </div>
      </div>
    </div>
  );
}

function Field({ label, error, wide, children }) {
  return (
    <label className={'field ' + (wide ? 'field-wide' : '')}>
      <span>{label}</span>
      {children}
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

function Track({ te, go, complaints, initialId, onPreviewPhoto }) {
  const [id, setId] = useState(initialId || '');
  const [item, setItem] = useState(() =>
    initialId ? complaints.find((c) => c.id.toLowerCase() === initialId.toLowerCase()) || null : null
  );
  const [searched, setSearched] = useState(Boolean(initialId));

  useEffect(() => {
    if (initialId) {
      setId(initialId);
      setItem(complaints.find((c) => c.id.toLowerCase() === initialId.toLowerCase()) || null);
      setSearched(true);
    }
  }, [initialId, complaints]);

  const lookupById = (targetId) => {
    setId(targetId);
    setItem(complaints.find((c) => c.id.toLowerCase() === targetId.trim().toLowerCase()) || null);
    setSearched(true);
  };

  const search = (e) => {
    e.preventDefault();
    lookupById(id);
  };

  const sampleIds = complaints.slice(0, 3).map((c) => c.id);
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;
  const activeCount = complaints.filter((c) => c.forwardedToDistrict || c.status === 'In Progress').length;

  return (
    <div className="about-page-root">
      <section className="about-hero-banner">
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="about-container about-hero-inner">
          <div className="about-hero-top">
            <button type="button" className="about-back-btn" onClick={() => go('home')}>
              <ArrowLeft size={16} />
              <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
            </button>
            <span className="about-official-pill">
              <Search size={14} />
              <span>{te ? 'పౌర సేవలు · ఫిర్యాదు ట్రాకింగ్' : 'CITIZEN SERVICES · COMPLAINT TRACKING'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>{te ? 'ఫిర్యాదు స్థితి ట్రాకింగ్' : 'Track Your Complaint Status'}</h1>
              <p>
                {te
                  ? 'మీ ఫిర్యాదు ఐడిని నమోదు చేసి మండల అధికారి పరిశీలన మరియు జిల్లా అధికారి పురోగతిని లైవ్‌గా చూడండి.'
                  : 'Enter your complaint reference ID to inspect live Mandal Officer verification, assigned District Department action, evidence photos, and step-by-step resolution timeline.'}
              </p>
              <div className="track-quick-picks">
                <span>{te ? 'నమూనా ఐడిలు:' : 'Quick Try:'}</span>
                {sampleIds.map((sample) => (
                  <button key={sample} type="button" className="tqp-pill" onClick={() => lookupById(sample)}>
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <ClipboardList size={22} className="ak-blue" />
                <strong>{complaints.length}</strong>
                <span>{te ? 'మొత్తం నివేదికలు' : 'Demo Records Tracked'}</span>
              </div>
              <div className="about-kpi-glass">
                <Forward size={22} className="ak-green" />
                <strong>{activeCount}</strong>
                <span>{te ? 'జిల్లా స్థాయిలో కొనసాగుతున్నాయి' : 'Forwarded / Active'}</span>
              </div>
              <div className="about-kpi-glass">
                <CheckCircle2 size={22} className="ak-green" />
                <strong>{resolvedCount}</strong>
                <span>{te ? 'పరిష్కరించినవి' : 'Resolved Issues'}</span>
              </div>
              <div className="about-kpi-glass">
                <ShieldCheck size={22} className="ak-blue" />
                <strong>3-Level</strong>
                <span>{te ? 'పారదర్శక వర్క్‌ఫ్లో' : 'Verified Workflow'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="about-container about-sections-stack">
        <div className="track-search panel">
          <span className="track-search-icon"><Search size={21} /></span>
          <div>
            <span className="eyebrow">REPORT LOOKUP</span>
            <h2>Where does your report stand?</h2>
            <p>Search uses this browser’s local demo records. Try <strong>MA-2025-1051</strong>, <strong>MA-2025-1049</strong>, or <strong>MA-2025-1048</strong>.</p>
          </div>
          <form onSubmit={search}>
            <input value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g. MA-2025-1049" required />
            <button className="btn-primary">Find report <ArrowRight size={15} /></button>
          </form>
        </div>

        {searched && !item && (
          <div className="empty-state">
            <CircleHelp size={24} />
            <h3>No matching report found</h3>
            <p>Check your complaint ID and try again. Sample ID: <button onClick={() => lookupById('MA-2025-1049')}>MA-2025-1049</button></p>
          </div>
        )}

        {item && (
          <div className="track-result panel">
            <div className="track-result-head">
              <div>
                <span className="eyebrow">COMPLAINT ID · {item.id}</span>
                <h2>{item.title}</h2>
                <p>{item.category} · {item.village}, {item.mandal.split(' (')[0]}</p>
              </div>
              <span className={'status status-' + item.status.toLowerCase().replaceAll(' ', '-')}>{item.status}</span>
            </div>

            <div className="track-details">
              <div><small>CITIZEN</small><strong>{item.name} ({item.mobile})</strong></div>
              <div><small>ASSIGNED OFFICER</small><strong>{item.assignedOfficer || 'Mandal Officer'}</strong></div>
              <div><small>MANDAL VERIFICATION</small><strong>{item.mandalStatus || 'Pending'}{item.forwardedToDistrict ? ' · Forwarded' : ''}</strong></div>
              <div><small>ASSIGNED DEPARTMENT</small><strong>{item.assignedDepartment || 'Not assigned yet'}</strong></div>
              <div><small>DESCRIPTION</small><strong>{item.description}</strong></div>
            </div>

            {item.rejectionReason && (
              <div className="pd-reject-box" style={{ marginTop: 12 }}>
                <strong>Rejection Reason:</strong> <span>{item.rejectionReason}</span>
              </div>
            )}

            {item.resolutionProof && (
              <div className="pd-proof-box" style={{ marginTop: 12 }}>
                <button
                  className="wf-photo-box"
                  onClick={() => onPreviewPhoto?.({ src: item.resolutionProof.photo, title: `Resolution Proof · ${item.id}`, caption: item.resolutionProof.note })}
                >
                  <img src={item.resolutionProof.photo} alt="Resolution proof" />
                </button>
                <div>
                  <span className="eyebrow">RESOLUTION PROOF</span>
                  <strong>{item.resolutionProof.note}</strong>
                  <small>{item.resolutionProof.uploadedBy} · {item.resolutionProof.uploadedAt}</small>
                </div>
              </div>
            )}

            {item.photo && (
              <div className="track-photo-row">
                <button
                  className="wf-photo-box"
                  onClick={() => onPreviewPhoto?.({ src: item.photo, title: item.title, caption: `${item.village}, ${item.mandal.split(' (')[0]}` })}
                >
                  <img src={item.photo} alt={item.title} />
                </button>
                <div className="track-photo-note">
                  <strong>Submitted Evidence Photo</strong>
                  <small>Click the thumbnail to view full size.</small>
                  {item.mandalVerifiedBy && <small>Verified by: {item.mandalVerifiedBy} ({item.mandalVerifiedAt})</small>}
                </div>
              </div>
            )}

            <div className="timeline">
              <h3>3-Level Workflow Timeline</h3>
              {item.timeline && item.timeline.length > 0 ? (
                <div className="wf-history-list">
                  {item.timeline.map((step, i) => (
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
              ) : (
                <p className="muted">Submitted on {item.date}</p>
              )}
            </div>

            {item.remarks && <div className="remark"><strong>Latest remark</strong><p>{item.remarks}</p></div>}
            <DemoNotice>Statuses and updates on this page are demonstration data stored in this browser.</DemoNotice>
          </div>
        )}
      </div>
    </div>
  );
}

function MapPage({ te, complaints }) {
  const [category, setCategory] = useState('All');
  const [mandal, setMandal] = useState('All');
  const items = complaints.filter(
    (c) => (category === 'All' || c.category === category) && (mandal === 'All' || c.mandal === mandal)
  );
  return (
    <>
      <PageHero
        eyebrow="DISTRICT VIEW"
        title={te ? 'జిల్లా సమస్యల మ్యాప్' : 'District problem map'}
        desc="Explore illustrative report points on OpenStreetMap. Markers are approximate demo locations and do not represent verified complaint geography."
      />
      <div className="page-content">
        <DemoNotice>Illustrative demo locations · Map points are approximate and are not verified administrative boundaries.</DemoNotice>
        <div className="map-controls">
          <label>Category <select value={category} onChange={(e) => setCategory(e.target.value)}><option>All</option>{categories.map((c) => <option key={c.id}>{c.en}</option>)}</select></label>
          <label>Mandal <select value={mandal} onChange={(e) => setMandal(e.target.value)}><option>All</option>{mandals.map((m) => <option key={m}>{m}</option>)}</select></label>
          <span className="map-legend"><i /> Demo report location <b>{items.length} shown</b></span>
        </div>
        <LeafletMap items={items} />
        <div className="map-disclaimer"><MapPin size={16} /> Locations are approximate demo points. Use no marker as official boundary or service information.</div>
      </div>
    </>
  );
}

function LeafletMap({ items }) {
  const ref = React.useRef(null);
  const mapRef = React.useRef(null);
  const layerRef = React.useRef(null);

  useEffect(() => {
    let active = true;
    import('leaflet').then(({ default: L }) => {
      if (!active || !ref.current) return;
      import('leaflet/dist/leaflet.css');
      const map = L.map(ref.current).setView([18.16, 82.64], 9);
      mapRef.current = map;
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
      layerRef.current = L.layerGroup().addTo(map);
    }).catch(() => {});
    return () => {
      active = false;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const m = mapRef.current;
    if (!m) return;
    import('leaflet').then(({ default: L }) => {
      layerRef.current?.clearLayers();
      items.forEach((c) =>
        L.marker([c.lat, c.lng])
          .addTo(layerRef.current)
          .bindPopup(`<strong>${escapeHtml(c.title)}</strong><br>${escapeHtml(c.category)}<br>${escapeHtml(c.village)}<br><small>Illustrative demo location</small>`)
      );
    });
  }, [items]);

  return <div className="leaflet-map" ref={ref}><div className="map-loading">Loading OpenStreetMap…</div></div>;
}

function escapeHtml(x) {
  return String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function Development({ te, go, session }) {
  const rows = [
    ['Road Development', 'Road access and maintenance', 72],
    ['Drinking Water', 'Water service access', 61],
    ['Education', 'Learning facilities', 84],
    ['Healthcare', 'Community health access', 58],
    ['Electricity', 'Power and lighting', 78],
    ['Sanitation', 'Waste and sanitation', 66],
    ['Transportation', 'Public mobility', 49],
    ['Internet Connectivity', 'Network availability', 55]
  ];
  return (
    <div className="about-page-root">
      <section className="about-hero-banner">
        <div className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="about-container about-hero-inner">
          <div className="about-hero-top">
            <button type="button" className="about-back-btn" onClick={() => go('home')}>
              <ArrowLeft size={16} />
              <span>{te ? 'హోమ్ పేజీకి తిరిగి వెళ్ళండి' : 'Back to Home'}</span>
            </button>
            <span className="about-official-pill">
              <TrendingUp size={14} />
              <span>{te ? 'ప్రజా సమాచారం · అభివృద్ధి పర్యవేక్షణ' : 'PUBLIC INFORMATION · DEVELOPMENT MONITORING'}</span>
            </span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>{te ? 'జిల్లా అభివృద్ధి పర్యవేక్షణ' : 'Development Monitoring & Infrastructure'}</h1>
              <p>
                {te
                  ? 'రోడ్లు, తాగునీరు, విద్య, ఆరోగ్యం మరియు డిజిటల్ కనెక్టివిటీ వంటి ముఖ్య రంగాలలోని పురోగతి సూచికలను చూడండి.'
                  : 'Explore illustrative indicators for key development themes across Alluri Sitharama Raju District. Percentages are sample UI data and are not official measurements.'}
              </p>
              <div className="about-hero-actions">
                {session?.role !== 'officer' && (
                  <button type="button" className="about-btn-green" onClick={() => go('report')}>
                    <span>{te ? 'అభివృద్ధి సమస్య నివేదించండి' : 'Report Infrastructure Gap'}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
                <button type="button" className="about-btn-blue" onClick={() => go('roads')}>
                  <Route size={16} />
                  <span>{te ? 'రవాణా & ఘాట్ రోడ్లు' : 'Transport & Roads'}</span>
                </button>
              </div>
            </div>

            <div className="about-hero-kpis">
              <div className="about-kpi-glass">
                <Activity size={22} className="ak-green" />
                <strong>{rows.length} Sectors</strong>
                <span>{te ? 'అభివృద్ధి రంగాలు' : 'Tracked Themes (Demo)'}</span>
              </div>
              <div className="about-kpi-glass">
                <GraduationCap size={22} className="ak-blue" />
                <strong>84%</strong>
                <span>{te ? 'విద్యా సదుపాయాలు' : 'Education Index (Demo)'}</span>
              </div>
              <div className="about-kpi-glass">
                <Route size={22} className="ak-green" />
                <strong>72%</strong>
                <span>{te ? 'రోడ్ల అభివృద్ధి' : 'Road Access (Demo)'}</span>
              </div>
              <div className="about-kpi-glass">
                <Droplets size={22} className="ak-blue" />
                <strong>61%</strong>
                <span>{te ? 'తాగునీటి సరఫరా' : 'Drinking Water (Demo)'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="about-container about-sections-stack">
        <DemoNotice>All progress indicators below are illustrative demonstration values. They are not official statistics.</DemoNotice>
        <div className="development-grid">
          {rows.map(([title, desc, v], i) => (
            <div className="development-card" key={title}>
              <span className="dev-icon">{i < 2 ? <MapPin size={19} /> : i === 2 ? <Users size={19} /> : <Activity size={19} />}</span>
              <span className="eyebrow">DEMO INDICATOR {String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="dev-value"><strong>{v}%</strong><span>illustrative</span></div>
              <div className="progress-track"><i style={{ width: v + '%' }} /></div>
              <small>Demo estimate · Not official</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const pageContent = {
  about: ['About the district', 'An introduction to Alluri Sitharama Raju district and the purpose of this citizen portal.', 'District identity, community services and public information are presented here as a frontend concept. Use verified public sources for official district facts.'],
  schemes: ['Government schemes', 'Browse scheme information and discover what support may be available.', 'This section is an informational prototype. Scheme eligibility, application links and deadlines should be verified through the relevant official department.'],
  education: ['Education information', 'Explore education access and facility topics across the district.', 'Demo content can organize school concerns, facility requests and community feedback. It does not publish an official school directory.'],
  healthcare: ['Healthcare information', 'Find a clear starting point for healthcare related community concerns.', 'This prototype highlights access, facility and service information themes. For urgent medical care, contact local emergency services.'],
  agriculture: ['Agriculture information', 'A place for agricultural concerns, seasonal information and farmer support topics.', 'The demo provides a structure for sharing irrigation, crop and service concerns. No live advisories or scheme status are provided.'],
  roads: ['Roads and infrastructure', 'Explore road access, bridges and local infrastructure concerns.', 'Report a road concern through the demo form. Locations and sample counts are illustrative only.'],
  water: ['Drinking water information', 'Explore community water access, supply and quality concerns.', 'This informational preview does not provide live water quality data, supply schedules or official facility records.'],
  employment: ['Employment information', 'Discover employment and skills related information themes.', 'This section can organize training and local opportunity resources. Sample content is not a live job listing.'],
  tourism: ['Tourism development', 'Explore tourism themes across the region’s distinctive landscapes.', 'A future directory could highlight visitor information, facilities and community-led tourism. Confirm travel and access information through official sources.'],
  emergency: ['Emergency information', 'Quick access to emergency guidance.', 'If someone is in immediate danger, contact India’s emergency response number 112 or the relevant local service. This demonstration portal is not monitored for emergencies.'],
  contact: ['Contact the portal team', 'Share feedback about this frontend demonstration.', 'This is a concept demonstration and is not operated by a district department. Use official district contact channels for public services.']
};

function InfoPage({ te, page, go, session }) {
  const [title, desc, body] = pageContent[page] || pageContent.about;
  return (
    <>
      <PageHero
        eyebrow="DISTRICT INFORMATION"
        title={te ? ({
          about: 'జిల్లా గురించి', schemes: 'ప్రభుత్వ పథకాలు', education: 'విద్యా సమాచారం',
          healthcare: 'ఆరోగ్య సమాచారం', agriculture: 'వ్యవసాయ సమాచారం', roads: 'రోడ్లు మరియు మౌలిక సదుపాయాలు',
          water: 'తాగునీటి సమాచారం', employment: 'ఉపాధి సమాచారం', tourism: 'పర్యాటక అభివృద్ధి',
          emergency: 'అత్యవసర సమాచారం', contact: 'సంప్రదించండి'
        }[page] || title) : title}
        desc={desc}
      />
      <div className="info-layout">
        <div className="info-main panel">
          <span className="info-symbol"><Mountain size={31} /></span>
          <span className="eyebrow">MANA ALLURI · INFORMATION PREVIEW</span>
          <h2>{title}</h2>
          <p className="info-lead">{body}</p>
          <p>Mana Alluri brings public concerns and district development themes into one easy-to-explore experience. This frontend prototype uses illustrative demo records and browser-only storage to show how a citizen-facing service might work.</p>
          <div className="info-actions">
            {session?.role !== 'officer' && (
              <button className="btn-primary" onClick={() => go(page === 'emergency' ? 'contact' : 'report')}>
                {page === 'emergency' ? 'View contact information' : 'Share a concern'} <ArrowRight size={15} />
              </button>
            )}
            <button className="btn-soft" onClick={() => go('dashboard')}>Explore dashboard <ArrowRight size={15} /></button>
          </div>
        </div>
        <aside className="info-aside">
          <div className="info-side-image">
            <span>ALLURI SITHARAMA RAJU<br /><small>LANDSCAPE STUDY · ILLUSTRATIVE</small></span>
          </div>
          <div className="info-side-card">
            <span className="eyebrow">A PUBLIC SERVICE CONCEPT</span>
            <h3>One district.<br />One digital platform.</h3>
            <p>Explore sample services and information areas in this demo.</p>
            <button className="text-button" onClick={() => go('categories')}>Browse problem categories <ArrowRight size={14} /></button>
          </div>
        </aside>
      </div>
    </>
  );
}

function CitizenRegisterPage({ te, go, session, onLogin, onLogout, notify }) {
  const [mode, setMode] = useState('register');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [registeredUsers, setRegisteredUsers] = useState(() => readUsers().filter((u) => u.role === 'citizen'));
  const [loginForm, setLoginForm] = useState({ identifier: '', password: '' });
  const [regForm, setRegForm] = useState({
    name: '',
    mobile: '',
    email: '',
    mandal: mandals[0],
    village: villages[0],
    password: '',
    confirm: ''
  });

  const handleCitizenLogin = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    const er = {};
    if (!loginForm.identifier.trim()) er.identifier = 'Enter registered email or mobile number';
    if (!loginForm.password.trim()) er.password = 'Enter password';
    setErrors(er);
    if (Object.keys(er).length) return;

    const users = readUsers().filter((u) => u.role === 'citizen');
    const idLower = loginForm.identifier.trim().toLowerCase();
    const matched = users.find(
      (u) => u.email.toLowerCase() === idLower || u.mobile === loginForm.identifier.trim()
    );
    if (matched && matched.password !== loginForm.password) {
      setErrors({ password: 'Incorrect password for this citizen account' });
      return;
    }

    const demoCitizen = authRoles.find((r) => r.id === 'citizen');
    const user = matched || {
      id: `USR-${Date.now().toString().slice(-6)}`,
      role: 'citizen',
      name: loginForm.identifier.includes('@') ? loginForm.identifier.split('@')[0] : (demoCitizen?.demoName || 'Citizen'),
      email: loginForm.identifier.includes('@') ? loginForm.identifier.trim() : (demoCitizen?.demoEmail || 'citizen@manaalluri.demo'),
      mobile: /^[0-9+\s-]{8,15}$/.test(loginForm.identifier.trim()) ? loginForm.identifier.trim() : (demoCitizen?.demoMobile || '9876543210'),
      mandal: demoCitizen?.demoMandal || mandals[0],
      village: demoCitizen?.demoVillage || villages[0]
    };

    onLogin(user);
    notify(`Signed in as Citizen: ${user.name}`);
    go('dashboard');
  };

  const quickDemoCitizen = () => {
    const cfg = authRoles.find((r) => r.id === 'citizen');
    const user = {
      id: 'DEMO-CITIZEN',
      role: 'citizen',
      name: cfg?.demoName || 'Ramesh Naidu (Demo)',
      email: cfg?.demoEmail || 'citizen@manaalluri.demo',
      mobile: cfg?.demoMobile || '9876543210',
      mandal: cfg?.demoMandal || mandals[0],
      village: cfg?.demoVillage || villages[0]
    };
    onLogin(user);
    notify(`Signed in as ${user.name}`);
    go('dashboard');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    const er = {};
    if (!regForm.name.trim()) er.name = 'Enter citizen full name';
    if (!/^[0-9+\s-]{10,15}$/.test(regForm.mobile.trim())) er.mobile = 'Enter a valid 10-digit mobile number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regForm.email.trim())) er.email = 'Enter a valid email address';
    if (regForm.password.length < 4) er.password = 'Password must be at least 4 characters';
    if (regForm.password !== regForm.confirm) er.confirm = 'Passwords do not match';
    setErrors(er);
    if (Object.keys(er).length) return;

    const users = readUsers();
    const emailLower = regForm.email.trim().toLowerCase();
    if (users.some((u) => u.role === 'citizen' && u.email.toLowerCase() === emailLower)) {
      setErrors({ email: 'A citizen with this email is already registered' });
      return;
    }

    const newUser = {
      id: `USR-${Date.now().toString().slice(-6)}`,
      role: 'citizen',
      name: regForm.name.trim(),
      mobile: regForm.mobile.trim(),
      email: regForm.email.trim(),
      mandal: regForm.mandal,
      village: regForm.village,
      password: regForm.password
    };

    const nextUsers = [newUser, ...users];
    try { localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers)); } catch {}
    setRegisteredUsers(nextUsers.filter((u) => u.role === 'citizen'));
    setLoginForm({ identifier: newUser.email, password: '' });
    setErrors({});
    setSuccessMessage(`Registration complete for ${newUser.name}. Sign in with your email or mobile number.`);
    setMode('login');
    notify(`Citizen registered: ${newUser.name}. Please sign in.`);
  };

  return (
    <>
      <PageHero
        eyebrow="CITIZEN PORTAL ACCESS"
        title={mode === 'register' ? (te ? 'పౌర రిజిస్ట్రేషన్' : 'Citizen Registration') : (te ? 'పౌర లాగిన్' : 'Citizen Login')}
        desc={te ? 'మీ గ్రామం మరియు మండల సమస్యలను నివేదించడానికి పౌరునిగా నమోదు లేదా లాగిన్ చేయండి.' : 'Register a new citizen profile or sign in to report village problems and track your submissions.'}
      />

      <div className="auth-layout">
        <div className="panel auth-card">
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              className={mode === 'register' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => { setMode('register'); setErrors({}); setSuccessMessage(''); }}
            >
              <UserPlus size={17} /> {te ? 'పౌర రిజిస్టర్' : 'Citizen Register'}
            </button>
            <button
              type="button"
              className={mode === 'login' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => { setMode('login'); setErrors({}); setSuccessMessage(''); }}
            >
              <LogIn size={17} /> {te ? 'పౌర లాగిన్' : 'Citizen Login'}
            </button>
          </div>

          {mode === 'register' ? (
            <>
              <div className="notice" style={{ marginBottom: 0 }}>
                <UserPlus size={17} />
                <span><strong>Citizen Registration</strong> · Enter your details below to register in this browser demo and open your Citizen Dashboard.</span>
              </div>

              <form className="auth-form" onSubmit={handleRegister} noValidate>
                <div className="form-grid">
                  <Field label="Citizen Full Name" error={errors.name}>
                    <input
                      value={regForm.name}
                      onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                      placeholder="Enter citizen full name"
                    />
                  </Field>
                  <Field label="Mobile Number" error={errors.mobile}>
                    <input
                      value={regForm.mobile}
                      onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })}
                      placeholder="10-digit mobile number"
                      inputMode="tel"
                    />
                  </Field>
                  <Field label="Email Address" error={errors.email} wide>
                    <input
                      type="email"
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      placeholder="citizen@manaalluri.demo"
                    />
                  </Field>
                  <Field label="Mandal">
                    <select value={regForm.mandal} onChange={(e) => setRegForm({ ...regForm, mandal: e.target.value })}>
                      {mandals.map((m) => <option key={m}>{m}</option>)}
                    </select>
                  </Field>
                  <Field label="Village">
                    <select value={regForm.village} onChange={(e) => setRegForm({ ...regForm, village: e.target.value })}>
                      {villages.map((v) => <option key={v}>{v}</option>)}
                    </select>
                  </Field>
                  <Field label="Password" error={errors.password}>
                    <div className="password-row">
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={regForm.password}
                        onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                        placeholder="Create password"
                      />
                      <button
                        type="button"
                        className="eye-btn"
                        onClick={() => setShowPass(!showPass)}
                        aria-label={showPass ? 'Hide password' : 'Show password'}
                      >
                        {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </Field>
                  <Field label="Confirm Password" error={errors.confirm}>
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={regForm.confirm}
                      onChange={(e) => setRegForm({ ...regForm, confirm: e.target.value })}
                      placeholder="Re-enter password"
                    />
                  </Field>
                </div>

                <button className="btn-primary auth-submit" type="submit">
                  <UserPlus size={17} /> Register as Citizen
                </button>
              </form>
            </>
          ) : (
            <>
              {successMessage && (
                <div className="notice success" role="status" style={{ marginBottom: 0 }}>
                  <CheckCircle2 size={17} />
                  <span>{successMessage}</span>
                </div>
              )}
              <div className="notice" style={{ marginBottom: 0 }}>
                <LogIn size={17} />
                <span><strong>Citizen Login</strong> · Sign in with your registered email or mobile number.</span>
              </div>

              <form className="auth-form" onSubmit={handleCitizenLogin} noValidate>
                <Field label="Citizen Email or Mobile" error={errors.identifier}>
                  <input
                    value={loginForm.identifier}
                    onChange={(e) => setLoginForm({ ...loginForm, identifier: e.target.value })}
                    placeholder="citizen@manaalluri.demo or 9876543210"
                  />
                </Field>

                <Field label="Password" error={errors.password}>
                  <div className="password-row">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowPass(!showPass)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                    >
                      {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </Field>

                <button className="btn-primary auth-submit" type="submit">
                  <KeyRound size={17} /> Login as Citizen
                </button>

                <div className="quick-demo-box">
                  <span className="eyebrow">QUICK DEMO CITIZEN SIGN IN</span>
                  <div className="quick-demo-btns">
                    <button type="button" className="btn-soft" onClick={quickDemoCitizen}>
                      <User size={15} /> Demo Citizen
                    </button>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        <aside className="auth-aside">
          {session && (
            <div className="panel session-card">
              <div className="session-head">
                <span className="aside-icon"><UserCheck size={20} /></span>
                <div>
                  <span className="eyebrow">ACTIVE CITIZEN PROFILE</span>
                  <h3>{session.name}</h3>
                </div>
              </div>
              <div className="session-meta">
                <div><small>EMAIL</small><strong>{session.email}</strong></div>
                <div><small>MOBILE</small><strong>{session.mobile}</strong></div>
                {session.mandal && <div><small>MANDAL</small><strong>{session.mandal.split(' (')[0]}</strong></div>}
                {session.village && <div><small>VILLAGE</small><strong>{session.village}</strong></div>}
              </div>
              <div className="session-actions">
                <button className="btn-primary" onClick={() => go('dashboard')}>
                  Open Citizen Dashboard <ArrowRight size={14} />
                </button>
                <button className="btn-soft" onClick={onLogout}>
                  Clear Profile
                </button>
              </div>
            </div>
          )}

          <div className="panel">
            <span className="eyebrow">REGISTERED CITIZENS ({registeredUsers.length})</span>
            {registeredUsers.length === 0 ? (
              <p style={{ margin: '10px 0 0', fontSize: '13.5px' }}>
                No citizen accounts registered yet. Fill the form to register your profile locally.
              </p>
            ) : (
              <div className="role-guide-list" style={{ marginTop: '10px' }}>
                {registeredUsers.slice(0, 5).map((u) => (
                  <div className="role-guide-item" key={u.id}>
                    <strong>{u.name}</strong>
                    <p>{u.mobile} · {u.mandal.split(' (')[0]} ({u.village})</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

const roleIcons = {
  citizen: User,
  officer: ShieldCheck,
  admin: Landmark
};

function AuthPage({ te, go, session, onLogin, onLogout, notify, initialMode = 'login', initialRole = 'citizen' }) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState(initialMode === 'register' ? 'citizen' : initialRole);

  useEffect(() => {
    setMode(initialMode);
    if (initialMode === 'register') setRole('citizen');
  }, [initialMode]);

  useEffect(() => {
    if (initialMode !== 'register' && initialRole) setRole(initialRole);
  }, [initialRole, initialMode]);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginForm, setLoginForm] = useState({ identifier: '', password: '', mandal: mandals[0] });
  const [regForm, setRegForm] = useState({
    name: '',
    mobile: '',
    email: '',
    mandal: mandals[0],
    village: villages[0],
    password: '',
    confirm: ''
  });

  const activeRole = authRoles.find((r) => r.id === role) || authRoles[0];

  const quickDemoLogin = (targetRole) => {
    const cfg = authRoles.find((r) => r.id === targetRole);
    const demoUser = {
      id: `DEMO-${targetRole.toUpperCase()}`,
      role: targetRole,
      name: cfg.demoName,
      email: cfg.demoEmail,
      mobile: cfg.demoMobile,
      mandal: cfg.demoMandal || '',
      village: cfg.demoVillage || '',
      department: cfg.demoDepartment || '',
      designation: cfg.demoDesignation || '',
      office: cfg.demoOffice || ''
    };
    onLogin(demoUser);
    notify(`Signed in as ${cfg.label} (Demo)`);
    go('dashboard');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const er = {};
    if (!loginForm.identifier.trim()) er.identifier = 'Enter email or mobile number';
    if (!loginForm.password.trim()) er.password = 'Enter password';
    setErrors(er);
    if (Object.keys(er).length) return;

    const users = readUsers();
    const idLower = loginForm.identifier.trim().toLowerCase();
    const matched = users.find(
      (u) =>
        u.role === role &&
        (u.email.toLowerCase() === idLower || u.mobile.replace(/\s+/g, '') === idLower)
    );

    if (matched && matched.password !== loginForm.password) {
      setErrors({ password: 'Incorrect password for this demo account' });
      return;
    }

    const user = matched || {
      id: `USR-${Date.now().toString().slice(-6)}`,
      role,
      name: activeRole.demoName,
      email: loginForm.identifier.includes('@') ? loginForm.identifier.trim() : activeRole.demoEmail,
      mobile: /^[0-9+\s-]{8,15}$/.test(loginForm.identifier.trim()) ? loginForm.identifier.trim() : activeRole.demoMobile,
      mandal: role === 'officer' ? loginForm.mandal : (activeRole.demoMandal || ''),
      village: activeRole.demoVillage || '',
      department: activeRole.demoDepartment || '',
      designation: activeRole.demoDesignation || '',
      office: activeRole.demoOffice || ''
    };

    onLogin(user);
    notify(`Logged in as ${activeRole.label}`);
    go('dashboard');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const er = {};
    if (!regForm.name.trim()) er.name = 'Enter full name';
    if (!/^[0-9+\s-]{10,15}$/.test(regForm.mobile.trim())) er.mobile = 'Enter a valid 10-digit mobile number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regForm.email.trim())) er.email = 'Enter a valid email address';
    if (regForm.password.length < 4) er.password = 'Password must be at least 4 characters';
    if (regForm.password !== regForm.confirm) er.confirm = 'Passwords do not match';
    setErrors(er);
    if (Object.keys(er).length) return;

    const users = readUsers();
    const emailLower = regForm.email.trim().toLowerCase();
    if (users.some((u) => u.role === 'citizen' && u.email.toLowerCase() === emailLower)) {
      setErrors({ email: 'An account with this email is already registered for Citizen' });
      return;
    }

    const newUser = {
      id: `USR-${Date.now().toString().slice(-6)}`,
      role: 'citizen',
      name: regForm.name.trim(),
      mobile: regForm.mobile.trim(),
      email: regForm.email.trim(),
      mandal: regForm.mandal,
      village: regForm.village,
      password: regForm.password
    };

    try { localStorage.setItem(USERS_KEY, JSON.stringify([newUser, ...users])); } catch {}
    onLogin(newUser);
    notify('Registered & signed in as Citizen');
    go('dashboard');
  };

  return (
    <>
      <PageHero
        eyebrow="PORTAL ACCESS · 3 LOGIN TYPES"
        title={te ? 'లాగిన్ & రిజిస్ట్రేషన్' : 'Login & Registration'}
        desc="Login as Citizen, Mandal Officer, or District Officer. New account registration is available for Citizens only."
      />

      <div className="auth-layout">
        <div className="panel auth-card">
          <div className="auth-tabs" role="tablist">
            <button
              className={mode === 'login' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => { setMode('login'); setErrors({}); }}
            >
              <LogIn size={17} /> {te ? 'లాగిన్' : 'Login'}
            </button>
            <button
              className={mode === 'register' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => { setMode('register'); setRole('citizen'); setErrors({}); }}
            >
              <UserPlus size={17} /> {te ? 'పౌర రిజిస్టర్' : 'Citizen Register'}
            </button>
          </div>

          {mode === 'login' ? (
            <>
              <div className="role-section-label">
                <span className="eyebrow">SELECT LOGIN TYPE (3 ROLES)</span>
              </div>

              <div className="role-grid">
                {authRoles.map((r) => {
                  const Icon = roleIcons[r.id] || User;
                  const selected = role === r.id;
                  return (
                    <button
                      type="button"
                      key={r.id}
                      className={selected ? `role-card selected ${r.tone}` : `role-card ${r.tone}`}
                      onClick={() => { setRole(r.id); setErrors({}); }}
                    >
                      <div className="role-card-top">
                        <span className={`role-icon ${r.tone}`}><Icon size={20} /></span>
                        {selected && <BadgeCheck size={18} className="role-check" />}
                      </div>
                      <strong>{te ? r.teLabel : r.label}</strong>
                      <small>{te ? r.teTagline : r.tagline}</small>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="notice" style={{ marginBottom: 0 }}>
              <UserCheck size={17} />
              <span><strong>Citizen Registration Only</strong> · Mandal Officers and District Officers sign in using the Login tab.</span>
            </div>
          )}

          {mode === 'login' ? (
            <form className="auth-form" onSubmit={handleLogin} noValidate>
              {role === 'officer' && (
                <Field label="Select Your Assigned Mandal">
                  <select
                    value={loginForm.mandal}
                    onChange={(e) => setLoginForm({ ...loginForm, mandal: e.target.value })}
                  >
                    {mandals.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </Field>
              )}
              <Field label={`${activeRole.label} Email or Mobile`} error={errors.identifier}>
                <input
                  value={loginForm.identifier}
                  onChange={(e) => setLoginForm({ ...loginForm, identifier: e.target.value })}
                  placeholder={activeRole.demoEmail}
                />
              </Field>

              <Field label="Password" error={errors.password}>
                <div className="password-row">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="Enter demo password"
                  />
                  <button
                    type="button"
                    className="eye-btn"
                    onClick={() => setShowPass(!showPass)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </Field>

              <button className="btn-primary auth-submit" type="submit">
                <KeyRound size={17} /> Login as {activeRole.label}
              </button>

              <div className="quick-demo-box">
                <span className="eyebrow">INSTANT 1-CLICK DEMO SIGN IN</span>
                <div className="quick-demo-btns">
                  <button type="button" className="btn-soft" onClick={() => quickDemoLogin('citizen')}>
                    <User size={15} /> Demo Citizen
                  </button>
                  <button type="button" className="btn-soft" onClick={() => quickDemoLogin('officer')}>
                    <ShieldCheck size={15} /> Demo Officer
                  </button>
                  <button type="button" className="btn-soft" onClick={() => quickDemoLogin('admin')}>
                    <Landmark size={15} /> Demo District Officer
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <form className="auth-form" onSubmit={handleRegister} noValidate>
              <div className="form-grid">
                <Field label="Citizen Full Name" error={errors.name}>
                  <input
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    placeholder="Enter citizen full name"
                  />
                </Field>
                <Field label="Mobile Number" error={errors.mobile}>
                  <input
                    value={regForm.mobile}
                    onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })}
                    placeholder="10-digit mobile number"
                    inputMode="tel"
                  />
                </Field>
                <Field label="Email Address" error={errors.email} wide>
                  <input
                    type="email"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    placeholder="citizen@manaalluri.demo"
                  />
                </Field>
                <Field label="Mandal">
                  <select value={regForm.mandal} onChange={(e) => setRegForm({ ...regForm, mandal: e.target.value })}>
                    {mandals.map((m) => <option key={m}>{m}</option>)}
                  </select>
                </Field>
                <Field label="Village">
                  <select value={regForm.village} onChange={(e) => setRegForm({ ...regForm, village: e.target.value })}>
                    {villages.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </Field>
                <Field label="Password" error={errors.password}>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={regForm.password}
                    onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                    placeholder="Create password"
                  />
                </Field>
                <Field label="Confirm Password" error={errors.confirm}>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={regForm.confirm}
                    onChange={(e) => setRegForm({ ...regForm, confirm: e.target.value })}
                    placeholder="Re-enter password"
                  />
                </Field>
              </div>

              <button className="btn-primary auth-submit" type="submit">
                <UserPlus size={17} /> Register as Citizen
              </button>
            </form>
          )}
        </div>

        <aside className="auth-aside">
          {session && (
            <div className="panel session-card">
              <div className="session-head">
                <span className="aside-icon"><UserCheck size={20} /></span>
                <div>
                  <span className="eyebrow">ACTIVE SESSION</span>
                  <h3>{session.name}</h3>
                </div>
              </div>
              <div className="session-meta">
                <div><small>ROLE</small><strong>{session.role === 'officer' ? 'Mandal Officer' : session.role === 'admin' ? 'District Officer' : 'Citizen'}</strong></div>
                <div><small>EMAIL</small><strong>{session.email}</strong></div>
                <div><small>MOBILE</small><strong>{session.mobile}</strong></div>
                {session.mandal && <div><small>MANDAL</small><strong>{session.mandal.split(' (')[0]}</strong></div>}
                {session.department && <div><small>DEPARTMENT</small><strong>{session.department}</strong></div>}
                {session.designation && <div><small>DESIGNATION</small><strong>{session.designation}</strong></div>}
              </div>
              <div className="session-actions">
                <button className="btn-primary" onClick={() => go(session.role === 'citizen' ? 'dashboard' : 'admin')}>
                  {session.role === 'citizen' ? 'Open Dashboard' : 'Open Management Panel'} <ArrowRight size={15} />
                </button>
                <button className="btn-soft" onClick={onLogout}>
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </div>
          )}

          <div className="aside-card aside-green">
            <span className="eyebrow">THREE PORTAL ROLES</span>
            <h3>How each account works</h3>
            <div className="role-guide-list">
              <div>
                <strong>1. Citizen (Login & Register)</strong>
                <p>Register or sign in to submit complaints and track status updates.</p>
              </div>
              <div>
                <strong>2. Mandal Officer (Login Only)</strong>
                <p>Sign in directly to inspect mandal-level reports and update field progress.</p>
              </div>
              <div>
                <strong>3. District Officer (Login Only)</strong>
                <p>Review Mandal-verified problems, approve/reject, assign departments & resolve.</p>
              </div>
            </div>
          </div>

          <DemoNotice>
            Demonstration authentication · Accounts and sessions are stored locally in this browser only.
          </DemoNotice>
        </aside>
      </div>
    </>
  );
}

const serviceIconMap = {
  bus: Bus,
  agri: Sprout,
  village: HomeIcon,
  ration: ShoppingBasket,
  citizen: Users,
  waste: Recycle,
  grievance: Megaphone,
  schemes: Landmark,
  info: Info,
  maps: MapPin
};

function SchemeArt({ id }) {
  if (id === 'rythu') {
    return (
      <svg viewBox="0 0 120 84" className="scheme-art-svg" aria-hidden="true">
        <circle cx="60" cy="28" r="14" fill="#f0b67f" />
        <path d="M40 24 Q60 10 80 24 Z" fill="#ffffff" />
        <path d="M32 76 C32 52 88 52 88 76 Z" fill="#2e8b43" />
        <path d="M84 56 L84 26 M84 36 L94 28 M84 42 L76 34" stroke="#1b6b2f" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'aasara') {
    return (
      <svg viewBox="0 0 120 84" className="scheme-art-svg" aria-hidden="true">
        <circle cx="56" cy="28" r="13" fill="#eab082" />
        <path d="M34 76 C34 52 78 52 78 76 Z" fill="#e06d2c" />
        <rect x="64" y="48" width="38" height="24" rx="4" fill="#243c5a" />
        <rect x="67" y="51" width="32" height="16" rx="2" fill="#82c4ff" />
      </svg>
    );
  }
  if (id === 'indiramma') {
    return (
      <svg viewBox="0 0 120 84" className="scheme-art-svg" aria-hidden="true">
        <path d="M26 42 L60 16 L94 42 Z" fill="#d9534f" />
        <rect x="34" y="42" width="52" height="32" rx="3" fill="#fff8ec" stroke="#d8b58a" strokeWidth="2" />
        <rect x="52" y="52" width="16" height="22" rx="2" fill="#7c4d2b" />
        <rect x="39" y="49" width="9" height="9" fill="#6ab7f5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 84" className="scheme-art-svg" aria-hidden="true">
      <circle cx="60" cy="27" r="13" fill="#ebb285" />
      <path d="M46 25 Q60 12 74 25 L74 34 L46 34 Z" fill="#1e2d40" />
      <path d="M36 76 C36 52 84 52 84 76 Z" fill="#2670c9" />
      <rect x="44" y="54" width="32" height="18" rx="3" fill="#ffffff" stroke="#1e5bb5" strokeWidth="2" />
    </svg>
  );
}

function LeftMenuSidebar({ te, page, portalContext = 'citizen', session, go, darkMode, toggleTheme, mobileOpen, setMobileOpen }) {
  const isMandalPage = page === 'mandal-dashboard' || page === 'officer';
  const isDistrictPage = page === 'district-dashboard' || page === 'admin';
  const isMandalMode = isMandalPage || (portalContext === 'officer' && page !== 'home');
  const isDistrictMode = isDistrictPage || (portalContext === 'admin' && page !== 'home');
  const menuItems = [
    { id: 'home', label: te ? 'హోమ్' : 'Home', Icon: HomeIcon, active: page === 'home' },
    { id: 'login', label: te ? '4-పాత్రల లాగిన్' : '4-Role Portal Login', Icon: LogIn, active: page === 'login' || page === 'auth' },
    ...(isMandalMode || isDistrictMode
      ? []
      : [
          { id: 'citizen-dashboard', label: te ? 'పౌరుని డ్యాష్‌బోర్డ్' : 'Citizen Dashboard', Icon: LayoutDashboard, active: page === 'dashboard' || page === 'citizen-dashboard' },
          { id: 'citizen-register', label: te ? 'పౌర రిజిస్టర్' : 'Citizen Register', Icon: UserPlus, active: page === 'citizen-register' || page === 'register' }
        ]),
    ...(isMandalMode
      ? [
          { id: 'mandal-dashboard', label: te ? 'మండల అధికారి' : 'Mandal Officer', Icon: ShieldCheck, active: isMandalPage }
        ]
      : []),
    ...(isDistrictMode
      ? [
          { id: 'district-dashboard', label: te ? 'జిల్లా అధికారి' : 'District Officer', Icon: Landmark, active: isDistrictPage }
        ]
      : []),
    { id: 'super-admin', label: te ? 'సూపర్ అడ్మిన్' : 'Super Admin', Icon: ShieldCheck, active: page === 'super-admin' },
    { id: 'categories', label: te ? 'సేవలు & వర్గాలు' : 'Services', Icon: Layers, active: page === 'categories' || page === 'problems' },
    { id: 'schemes', label: te ? 'పథకాలు' : 'Schemes', Icon: Landmark, active: page === 'schemes' },
    { id: 'about', label: te ? 'జిల్లా గురించి' : 'District', Icon: Building2, active: page === 'about' },
    ...(isMandalMode || isDistrictMode || session?.role === 'officer'
      ? []
      : [
          { id: 'report', label: te ? 'సమస్యను నివేదించండి' : 'Grievance / Report', Icon: ClipboardList, active: page === 'report' }
        ]),
    ...(isDistrictMode
      ? []
      : [
          { id: 'history', label: te ? 'నివేదిక చరిత్ర' : 'Report History', Icon: History, active: page === 'history' }
        ]),
    { id: 'track', label: te ? 'ఫిర్యాదు ట్రాక్' : 'Track Complaint', Icon: Search, active: page === 'track' },
    { id: 'mandals', label: te ? 'మండలాలు' : 'Mandals', Icon: Building2, active: page === 'mandals' },
    { id: 'villages', label: te ? 'గ్రామాలు' : 'Villages', Icon: HomeIcon, active: page === 'villages' },
    { id: 'map', label: te ? 'జిల్లా మ్యాప్' : 'District Map', Icon: Map, active: page === 'map' },
    { id: 'development', label: te ? 'అభివృద్ధి' : 'Development', Icon: TrendingUp, active: page === 'development' },
    { id: 'emergency', label: te ? 'అత్యవసర సమాచారం' : 'Emergency', Icon: ShieldAlert, active: page === 'emergency' }
  ];

  return (
    <>
      <aside className={mobileOpen ? 'left-menu-sidebar open' : 'left-menu-sidebar'} aria-label="Left menu navigation">
        <div className="left-menu-top">
          <span className="left-menu-caption">{te ? 'మెనూ' : 'PORTAL MENU'}</span>
          <nav className="left-menu-list">
            {menuItems.map(({ id, label, Icon, active }) => (
              <button
                key={id}
                className={active ? 'left-nav-item active' : 'left-nav-item'}
                onClick={() => { setMobileOpen?.(false); go(id); }}
              >
                <span className="left-nav-icon"><Icon size={18} /></span>
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="left-menu-bottom">
          <button className="left-theme-switch" onClick={toggleTheme} aria-label="Toggle dark mode">
            <span className="left-theme-info">
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </span>
            <span className={darkMode ? 'theme-track on' : 'theme-track'}><i /></span>
          </button>

          <button className="left-pride-card" onClick={() => { setMobileOpen?.(false); go('about'); }}>
            <div className="pride-shade" />
            <div className="pride-text">
              <strong>Araku Valley</strong>
              <span>Our Pride</span>
            </div>
          </button>
        </div>
      </aside>
      {mobileOpen && <div className="left-menu-backdrop" onClick={() => setMobileOpen(false)} />}
    </>
  );
}

function PortalHeader({
  te, darkMode, toggleTheme, setLanguage, session, onLogout, go,
  notifications = [], unreadCount = 0, notifOpen, setNotifOpen, markAllNotificationsRead,
  mobileOpen, setMobileOpen
}) {
  const dateLabel = new Date().toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <header className="unified-header">
      <div className="utility-bar">
        <div className="unified-wrap utility-inner">
          <div className="utility-left">
            <span>Alluri Sitharama Raju District</span>
            <span className="util-sep">|</span>
            <span>Andhra Pradesh</span>
          </div>
          <div className="utility-center">
            <Calendar size={14} />
            <span>{dateLabel}</span>
          </div>
          <div className="utility-right">
            <button onClick={() => go('about')}>Help</button>
            <span className="util-sep">|</span>
            <button onClick={() => go('track')}>FAQ</button>
            <span className="util-sep">|</span>
            <button onClick={() => go('contact')}>Contact Us</button>
          </div>
        </div>
      </div>

      <div className="portal-navbar">
        <div className="unified-wrap navbar-inner">
          <div className="navbar-left-cluster">
            {setMobileOpen && (
              <button
                className="navbar-mobile-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle left menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            )}

            <button className="navbar-brand" onClick={() => go('home')}>
              <DistrictEmblem />
              <div className="navbar-brand-text">
                <div className="brand-title-row">
                  <strong className="brand-blue">Mana</strong>{' '}
                  <strong className="brand-green">Alluri</strong>
                  <Leaf size={17} className="brand-leaf" />
                </div>
                <span className="brand-dist">Alluri Sitharama Raju District</span>
                <small className="brand-motto">Digital District • Happy Citizens</small>
              </div>
            </button>
          </div>

          <div className="navbar-right">
            <button
              className="navbar-theme-pill"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <div className="lang-dual-pill" role="group" aria-label="Language toggle">
              <button className={te ? 'active' : ''} onClick={() => setLanguage('te')}>Telugu</button>
              <button className={!te ? 'active' : ''} onClick={() => setLanguage('en')}>English</button>
            </div>

            {setNotifOpen && (
              <div className="notif-wrap">
                <button
                  className="nav-icon-btn"
                  onClick={() => setNotifOpen(!notifOpen)}
                  aria-label="Notifications"
                  title="Notifications"
                >
                  <Bell size={18} />
                  {unreadCount > 0 && <span className="notif-badge-count">{unreadCount}</span>}
                </button>
                {notifOpen && (
                  <div className="notif-popover">
                    <div className="notif-head">
                      <strong>Notifications ({unreadCount} new)</strong>
                      <button className="notif-clear" onClick={markAllNotificationsRead}>Mark read</button>
                    </div>
                    {notifications.length === 0 ? (
                      <div className="notif-empty">No notifications yet.</div>
                    ) : (
                      notifications.slice(0, 5).map((n) => (
                        <button
                          key={n.id}
                          className={n.read ? 'notif-item' : 'notif-item unread'}
                          onClick={() => go(session?.role === 'citizen' ? 'track' : 'dashboard', { trackId: n.complaintId })}
                        >
                          <strong>{n.title}</strong>
                          <small>{n.message}</small>
                          <span className="notif-time">{n.time}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {session ? (
              <div className="nav-user-cluster">
                <button
                  className="nav-user-pill"
                  onClick={() =>
                    go(
                      session.role === 'superadmin'
                        ? 'super-admin'
                        : session.role === 'admin'
                        ? 'district-dashboard'
                        : session.role === 'officer'
                        ? 'mandal-dashboard'
                        : 'citizen-dashboard'
                    )
                  }
                  title="Open your dashboard"
                >
                  <span className={`role-dot ${session.role}`} />
                  <span>{session.name.split(' ')[0]}</span>
                  <small>
                    {session.role === 'superadmin'
                      ? 'Super Admin'
                      : session.role === 'officer'
                      ? 'Mandal'
                      : session.role === 'admin'
                      ? 'District'
                      : 'Citizen'}
                  </small>
                </button>
                <button className="nav-icon-btn" onClick={onLogout} title="Logout" aria-label="Logout">
                  <LogOut size={17} />
                </button>
              </div>
            ) : (
              <button className="nav-login-btn" onClick={() => go('login')}>
                <LogIn size={15} /> <span>Portal Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function WaveFooter({ go, session }) {
  return (
    <footer className="wave-footer">
      <div className="wave-accent-strip" />
      <div className="unified-wrap wave-footer-main">
        <div className="wave-footer-brand">
          <div className="brand-title-row">
            <strong className="wf-brand-white">Mana</strong>{' '}
            <strong className="wf-brand-green">Alluri</strong>
            <Leaf size={17} className="brand-leaf" />
          </div>
          <span>Alluri Sitharama Raju District</span>
        </div>

        <div className="wave-footer-links">
          <button onClick={() => go('home')}>Sitemap</button>
          <button onClick={() => go('about')}>Privacy Policy</button>
          <button onClick={() => go('schemes')}>Terms &amp; Conditions</button>
          <button onClick={() => go('contact')}>Feedback</button>
          <button onClick={() => go('login')}>4-Role Login</button>
          <button onClick={() => go('citizen-dashboard')}>Citizen Portal</button>
          <button onClick={() => go('citizen-register')}>Citizen Register</button>
          <button onClick={() => go('mandal-dashboard')}>Mandal Officer</button>
          <button onClick={() => go('district-dashboard')}>District Officer</button>
          <button onClick={() => go('super-admin')}>Super Admin</button>
        </div>

        <div className="wave-footer-social">
          <span>Follow Us</span>
          <div className="social-row">
            <button className="soc-pill yt" onClick={() => go('about')} aria-label="Video updates">▶</button>
            <button className="soc-pill fb" onClick={() => go('about')} aria-label="Community page">f</button>
            <button className="soc-pill x" onClick={() => go('about')} aria-label="Updates feed">𝕏</button>
            <button className="soc-pill ig" onClick={() => go('about')} aria-label="Gallery">◎</button>
            <button className="soc-pill wa" onClick={() => go('contact')} aria-label="Citizen helpline">✆</button>
          </div>
        </div>
      </div>

      <div className="wave-footer-bottom">
        <div className="unified-wrap wave-footer-bottom-inner">
          <span>© 2026 Mana Alluri · Alluri Sitharama Raju District Portal (Frontend Demo)</span>
          <em>Digital District... Happy Citizens...</em>
        </div>
      </div>
    </footer>
  );
}

function PublicHomePage({
  te, darkMode, toggleTheme, setLanguage, session, onLogout, go,
  notifications, unreadCount, notifOpen, setNotifOpen, markAllNotificationsRead, onPreviewPhoto
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const galleryItems = [
    { src: '/images/alluri-hills.jpg', title: 'Eastern Ghats Waterfalls', caption: 'Katiki & Lambasingi misty valley streams' },
    { src: '/images/alluri-portal-hero.jpg', title: 'Alluri Heritage & Culture', caption: 'Tribal cultural pride of Alluri Sitharama Raju District' },
    { src: '/images/alluri-valley.jpg', title: 'Terraced Hill Villages', caption: 'Green valleys & rural hamlets near Paderu' },
    { src: '/images/alluri-hero.jpg', title: 'Araku Valley Ghat Road', caption: 'Scenic mountain road connectivity in Eastern Ghats' }
  ];

  return (
    <div className="unified-shell">
      <PortalHeader
        te={te}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        setLanguage={setLanguage}
        session={session}
        onLogout={onLogout}
        go={go}
        notifications={notifications}
        unreadCount={unreadCount}
        notifOpen={notifOpen}
        setNotifOpen={setNotifOpen}
        markAllNotificationsRead={markAllNotificationsRead}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="unified-body">
        <LeftMenuSidebar
          te={te}
          page="home"
          session={session}
          go={go}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <div className="unified-content-col">
          <section className="mana-hero">
        <div className="mana-hero-bg" />
        <div className="mana-hero-ribbon" />
        <div className="unified-wrap mana-hero-inner">
          <div className="mana-hero-left">
            <h1 className="mana-hero-title">
              <span className="mh-blue">Mana</span>{' '}
              <span className="mh-green">Alluri</span>
              <Leaf size={34} className="mh-leaf" />
            </h1>
            <h2 className="mana-hero-sub">Alluri Sitharama Raju District</h2>
            <p className="mana-hero-tagline">
              {te ? 'అభివృద్ధి • పారదర్శకత • సంక్షేమం' : 'Development • Transparency • Welfare'}
            </p>
            <div className="mana-hero-pill">
              Together for a Progressive<br />Alluri Sitharama Raju District
            </div>
            <div className="mana-hero-ctas">
              <button className="mana-hero-btn" onClick={() => go('categories')}>
                {te ? 'సేవలను చూడండి' : 'Explore Services'} <ArrowRight size={17} />
              </button>
              {!session && (
                <button className="mana-hero-login" onClick={() => go('login')}>
                  <LogIn size={16} /> {te ? 'లాగిన్ / రిజిస్టర్' : 'Login / Register'}
                </button>
              )}
            </div>
          </div>

          <div className="mana-hero-map-badge" onClick={() => go('map')}>
            <MapPin size={22} />
            <strong>Alluri Sitharama Raju District</strong>
          </div>
        </div>
      </section>

      <section className="unified-wrap quick-services-wrap">
        <div className="quick-services-shell">
          <div className="qs-header">
            <div className="qs-title-row">
              <span className="qs-leaf"><Leaf size={22} /></span>
              <div>
                <h2>{te ? 'త్వరిత సేవలు' : 'Quick Services'}</h2>
                <p>Access all district citizen services at your fingertips</p>
              </div>
            </div>
            <button className="outline-pill-btn" onClick={() => go('categories')}>
              View All Services <ArrowRight size={15} />
            </button>
          </div>

          <div className="pastel-services-grid">
            {quickServicesList.map((s) => {
              const Icon = serviceIconMap[s.id] || Info;
              const target = s.target === 'report' && session?.role === 'officer'
                ? 'dashboard'
                : (s.target === 'dashboard' && !session ? 'login' : s.target);
              return (
                <button
                  key={s.id}
                  className={`pastel-card ${s.tone}`}
                  onClick={() => go(target)}
                >
                  <span className={`pastel-icon ${s.tone}`}><Icon size={24} /></span>
                  <div className="pastel-label-row">
                    <strong>{te ? s.teTitle : s.title}</strong>
                    <span className="pastel-arrow"><ChevronRight size={14} /></span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="unified-wrap glance-wrap">
        <div className="glance-band">
          <div className="glance-photo" />
          <div className="glance-overlay" />
          <div className="glance-content">
            <div className="glance-left">
              <span className="glance-trend"><TrendingUp size={34} /></span>
              <div>
                <h2>Our District<br />at a Glance</h2>
                <p>Progress Towards a Better Tomorrow</p>
              </div>
            </div>
            <div className="glance-stats">
              <div className="glance-stat">
                <Users size={28} />
                <strong>11</strong>
                <span>Mandals</span>
              </div>
              <div className="glance-stat">
                <UserCheck size={28} />
                <strong>4.21L+</strong>
                <span>Population</span>
              </div>
              <div className="glance-stat">
                <HomeIcon size={28} />
                <strong>2,140</strong>
                <span>Villages</span>
              </div>
              <div className="glance-stat">
                <Compass size={28} />
                <strong>7,533</strong>
                <span>Sq.Km</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="unified-wrap home-mid-grid">
        <div className="portal-card">
          <div className="portal-card-head">
            <div className="pch-left">
              <span className="pch-icon star"><Star size={20} /></span>
              <h2>{te ? 'తాజా అప్‌డేట్స్' : 'Latest Updates'}</h2>
            </div>
            <button className="blue-text-link" onClick={() => go('problems')}>
              View All <ArrowRight size={15} />
            </button>
          </div>
          <div className="updates-feed">
            {latestUpdatesList.map((u) => (
              <button key={u.title} className="update-row" onClick={() => go(u.target)}>
                <span className="update-dot" style={{ background: u.dot }} />
                <ArrowRight size={14} className="update-arrow" />
                <strong>{u.title}</strong>
                <span className="update-date">{u.date}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="portal-card">
          <div className="portal-card-head">
            <div className="pch-left">
              <span className="pch-icon gift"><Gift size={20} /></span>
              <div>
                <h2>{te ? 'ప్రముఖ పథకాలు' : 'Popular Schemes'}</h2>
                <small>Government Schemes for Your Welfare</small>
              </div>
            </div>
            <button className="blue-text-link" onClick={() => go('schemes')}>
              View All <ArrowRight size={15} />
            </button>
          </div>
          <div className="schemes-grid-4">
            {popularSchemesList.map((sc) => (
              <button key={sc.id} className="scheme-mini-card" onClick={() => go('schemes')}>
                <div className="scheme-thumb" style={{ background: sc.bg }}>
                  <SchemeArt id={sc.id} />
                </div>
                <strong>{te ? sc.teTitle : sc.title}</strong>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="unified-wrap home-bottom-grid">
        <div className="vision-card">
          <div className="vision-bg" />
          <div className="vision-shade" />
          <div className="vision-body">
            <div className="vision-head">
              <span className="vision-target"><Target size={24} /></span>
              <h2>Our Vision</h2>
            </div>
            <p>Building a Smart, Prosperous and Happy Alluri Sitharama Raju District</p>
            <button className="vision-btn" onClick={() => go('about')}>
              Know More <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="portal-card">
          <div className="portal-card-head">
            <div className="pch-left">
              <span className="pch-icon cam"><Camera size={20} /></span>
              <h2>{te ? 'గ్యాలరీ' : 'Gallery'}</h2>
            </div>
            <button className="blue-text-link" onClick={() => go('tourism')}>
              View All <ArrowRight size={15} />
            </button>
          </div>
          <div className="gallery-row-4">
            {galleryItems.map((g) => (
              <button key={g.title} className="gallery-thumb" onClick={() => onPreviewPhoto?.(g)} title={g.title}>
                <img src={g.src} alt={g.title} />
              </button>
            ))}
          </div>
          <div className="gallery-dots" aria-hidden="true">
            <i className="active" /><i /><i /><i />
          </div>
        </div>
      </section>

      <section className="unified-wrap home-roles-band">
        <div className="portal-card">
          <div className="portal-card-head">
            <div className="pch-left">
              <span className="pch-icon users"><Users size={20} /></span>
              <div>
                <h2>3-Level Portal Access</h2>
                <small>Citizens can Login or Register · Mandal Officers &amp; District Officers use Login only</small>
              </div>
            </div>
          </div>
          <div className="public-role-cards">
            {authRoles.map((r) => {
              const Icon = roleIcons[r.id] || User;
              return (
                <div className="public-role-card" key={r.id}>
                  <span className={`role-icon ${r.tone}`}><Icon size={22} /></span>
                  <h3>{te ? r.teLabel : r.label}</h3>
                  <p>{te ? r.teTagline : r.tagline}</p>
                  <div className="public-role-actions">
                    <button className="btn-primary" onClick={() => go('login', { role: r.id })}>
                      Login <ArrowRight size={14} />
                    </button>
                    {r.id === 'citizen' ? (
                      <button className="btn-soft" onClick={() => go('register', { role: 'citizen' })}>
                        Register
                      </button>
                    ) : (
                      <span className="official-only-chip">Login Only</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <WaveFooter go={go} session={session} />
        </div>
      </div>
    </div>
  );
}

function StandaloneAuthPage({ te, darkMode, toggleTheme, setLanguage, initialMode, initialRole, go, session, onLogin, onLogout, notify }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="unified-shell">
      <PortalHeader
        te={te}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        setLanguage={setLanguage}
        session={session}
        onLogout={onLogout}
        go={go}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <div className="unified-body">
        <LeftMenuSidebar
          te={te}
          page={initialMode === 'register' ? 'register' : 'login'}
          session={session}
          go={go}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />
        <div className="unified-content-col">
          <main className="standalone-auth-main">
            <AuthPage
              te={te}
              go={go}
              session={session}
              onLogin={onLogin}
              onLogout={onLogout}
              notify={notify}
              initialMode={initialMode}
              initialRole={initialRole}
            />
          </main>
          <WaveFooter go={go} session={session} />
        </div>
      </div>
    </div>
  );
}
