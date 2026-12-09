import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  Bus,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  CloudSun,
  Eye,
  FileCheck2,
  Globe2,
  Home as HomeIcon,
  Landmark,
  Layers,
  LogIn,
  Map as MapIcon,
  Megaphone,
  Menu,
  MessageCircle,
  Moon,
  Search,
  ShieldCheck,
  Smartphone,
  Sun,
  User,
  Users,
  X,
  Zap
} from 'lucide-react';
import { weatherDemo } from './data.js';

function AlluriDistrictMapSvg() {
  return (
    <svg className="dh-district-svg" viewBox="0 0 180 240" role="img" aria-label="Illustrative Alluri Sitharama Raju District map graphic">
      <defs>
        <linearGradient id="asrMapGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6eb84a" />
          <stop offset="55%" stopColor="#46963c" />
          <stop offset="100%" stopColor="#2e6f31" />
        </linearGradient>
      </defs>
      <g fill="url(#asrMapGrad)" stroke="#c6f0b0" strokeWidth="1.2" strokeLinejoin="round">
        <polygon points="96,12 132,20 144,44 120,56 92,40" />
        <polygon points="144,44 166,64 152,92 126,84 120,56" />
        <polygon points="92,40 120,56 126,84 94,92 78,66" />
        <polygon points="78,66 94,92 72,114 50,96 62,72" />
        <polygon points="126,84 152,92 146,124 114,122 94,92" />
        <polygon points="72,114 94,92 114,122 92,146 66,134" />
        <polygon points="50,96 72,114 66,134 40,126 36,104" />
        <polygon points="114,122 146,124 134,158 104,154 92,146" />
        <polygon points="66,134 92,146 104,154 88,184 56,166" />
        <polygon points="40,126 66,134 56,166 28,154 24,132" />
        <polygon points="56,166 88,184 74,212 42,204 34,180" />
        <polygon points="28,154 56,166 34,180 18,168" />
        <polygon points="88,184 104,154 122,174 102,204 74,212" />
      </g>
      <circle cx="105" cy="96" r="4.5" fill="#fff263" stroke="#154726" strokeWidth="1.4" />
      <circle cx="136" cy="70" r="4.5" fill="#4cc9f0" stroke="#154726" strokeWidth="1.4" />
      <circle cx="62" cy="148" r="4.5" fill="#ff7b54" stroke="#154726" strokeWidth="1.4" />
    </svg>
  );
}

export default function DashboardHome({
  te,
  darkMode,
  toggleTheme,
  setLanguage,
  fontScale = 100,
  changeFontScale,
  session,
  onLogout,
  go,
  notifications = [],
  unreadCount = 0,
  notifOpen,
  setNotifOpen,
  markAllNotificationsRead,
  complaints = [],
  announcements = [],
  systemSettings = {},
  notify,
  DistrictEmblem
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);

  const resolvedTotal = useMemo(() => {
    const extraResolved = complaints.filter((c) => c.status === 'Resolved').length;
    return (12457 + extraResolved).toLocaleString('en-IN');
  }, [complaints]);

  const activeUpdates = useMemo(() => {
    const enabled = (announcements || []).filter((a) => a.active !== false);
    if (enabled.length) {
      return enabled.map((a) => ({
        title: te && a.teTitle ? a.teTitle : a.title,
        date: a.date,
        dot: a.dot || '#44d068',
        target: a.target || 'problems'
      }));
    }
    return [
      { title: te ? 'విద్యార్థులకు ఉచిత బస్సు ప్రయాణం' : 'Free Bus Travel for Students', date: 'May 24, 2025', dot: '#44d068', target: 'roads' },
      { title: te ? 'కొత్త ఆరోగ్య కేంద్రం ప్రారంభం' : 'New Health Centre Inaugurated', date: 'May 22, 2025', dot: '#39a0ed', target: 'healthcare' },
      { title: te ? 'రోడ్ల నిర్మాణ పనులు ప్రారంభం' : 'Road Construction Work Started', date: 'May 20, 2025', dot: '#f5a623', target: 'development' },
      { title: te ? 'మే 30న మెగా జాబ్ మేళా' : 'Mega Job Fair on May 30', date: 'May 18, 2025', dot: '#f25c69', target: 'employment' },
      { title: te ? 'ఫిర్యాదుల పరిష్కార శిబిరం నిర్వహణ' : 'Grievance Redressal Camp Conducted', date: 'May 17, 2025', dot: '#78d64b', target: 'problems' }
    ];
  }, [announcements, te]);

  const topNavLinks = [
    { id: 'home', label: te ? 'హోమ్' : 'Home' },
    { id: 'about', label: te ? 'జిల్లా గురించి' : 'About District' },
    { id: 'villages', label: te ? 'గ్రామాలు' : 'Villages' },
    { id: 'categories', label: te ? 'సేవలు' : 'Services' },
    { id: 'development', label: te ? 'అభివృద్ధి' : 'Development' },
    { id: 'schemes', label: te ? 'ప్రభుత్వ పథకాలు' : 'Government Schemes' },
    { id: 'problems', label: te ? 'నివేదికలు' : 'Reports' },
    { id: 'contact', label: te ? 'సంప్రదించండి' : 'Contact Us' }
  ];

  const quickAccessCards = [
    {
      id: 'grievance',
      title: te ? 'ఫిర్యాదు నమోదు' : 'File a Grievance',
      desc: te ? 'గ్రామ సమస్యను ఫోటోతో నమోదు చేయండి' : 'Report village issues with photo & GPS',
      Icon: ClipboardList,
      tone: 'dh-tone-green',
      target: 'report'
    },
    {
      id: 'track',
      title: te ? 'ఫిర్యాదు ట్రాక్' : 'Track Complaint',
      desc: te ? 'మీ ఫిర్యాదు స్థితి & టైమ్‌లైన్ చూడండి' : 'Check live workflow status & remarks',
      Icon: Search,
      tone: 'dh-tone-blue',
      target: 'track'
    },
    {
      id: 'categories',
      title: te ? 'సమస్యల వర్గాలు' : 'Problem Categories',
      desc: te ? 'రోడ్లు, నీరు, విద్యుత్ & ఆరోగ్య సేవలు' : 'Roads, water, power, health & more',
      Icon: Layers,
      tone: 'dh-tone-purple',
      target: 'categories'
    },
    {
      id: 'schemes',
      title: te ? 'పథకాలు & ప్రయోజనాలు' : 'Schemes & Benefits',
      desc: te ? 'రైతు భరోసా, విద్యా దీవెన, ఇల్లు' : 'Explore welfare schemes & eligibility',
      Icon: Landmark,
      tone: 'dh-tone-orange',
      target: 'schemes'
    },
    {
      id: 'citizen-services',
      title: te ? 'పౌర సేవలు' : 'Citizen Services',
      desc: te ? 'పౌర డ్యాష్‌బోర్డ్, చరిత్ర & అప్పీళ్లు' : 'Citizen portal, history & appeals',
      Icon: Users,
      tone: 'dh-tone-teal',
      target: session?.role === 'citizen' ? 'citizen-dashboard' : 'login',
      opts: session?.role === 'citizen' ? undefined : { role: 'citizen' }
    },
    {
      id: 'transport',
      title: te ? 'రవాణా సేవలు' : 'Transport Services',
      desc: te ? 'ఘాట్ రోడ్లు, బస్సు మార్గాలు & కనెక్టివిటీ' : 'Ghat bus corridors & road connectivity',
      Icon: Bus,
      tone: 'dh-tone-cobalt',
      target: 'roads'
    }
  ];

  const searchablePages = [
    { id: 'login', label: te ? 'పోర్టల్ లాగిన్ (4 పాత్రలు)' : 'Portal Login (4 Roles)' },
    { id: 'citizen-dashboard', label: te ? 'పౌరుని డ్యాష్‌బోర్డ్' : 'Citizen Dashboard' },
    { id: 'mandal-dashboard', label: te ? 'మండల అధికారి డ్యాష్‌బోర్డ్' : 'Mandal Officer Dashboard' },
    { id: 'district-dashboard', label: te ? 'జిల్లా అధికారి డ్యాష్‌బోర్డ్' : 'District Officer Dashboard' },
    { id: 'super-admin', label: te ? 'సూపర్ అడ్మిన్ డ్యాష్‌బోర్డ్' : 'Super Admin Dashboard' },
    { id: 'categories', label: te ? 'సేవలు & సమస్యల వర్గాలు' : 'Services & Problem Categories' },
    { id: 'report', label: te ? 'ఫిర్యాదు చేయండి' : 'File a Grievance' },
    { id: 'track', label: te ? 'స్థితి ట్రాక్' : 'Track Complaint' },
    { id: 'schemes', label: te ? 'ప్రభుత్వ పథకాలు' : 'Government Schemes' },
    { id: 'villages', label: te ? 'గ్రామాలు' : 'Villages Directory' },
    { id: 'development', label: te ? 'అభివృద్ధి' : 'Development' },
    { id: 'about', label: te ? 'జిల్లా గురించి' : 'About District' },
    { id: 'contact', label: te ? 'సంప్రదించండి' : 'Contact Us' }
  ];

  const popularSchemes = [
    {
      id: 'housing',
      title: te ? 'అందరికీ ఇల్లు' : 'Housing for All',
      subtitle: te ? 'ప్రతి ఒక్కరికీ అందుబాటులో ఇల్లు' : 'Affordable housing for everyone',
      image: '/images/scheme-housing.jpg'
    },
    {
      id: 'vidya',
      title: te ? 'విద్యా దీవెన' : 'Vidya Deevena',
      subtitle: te ? 'విద్యార్థులకు ఆర్థిక సహాయం' : 'Financial support for students',
      image: '/images/scheme-vidya.jpg'
    },
    {
      id: 'pension',
      title: te ? 'పెన్షన్ పథకం' : 'Pension Scheme',
      subtitle: te ? 'వృద్ధులకు ఆర్థిక భరోసా' : 'Support for senior citizens',
      image: '/images/scheme-pension.jpg'
    },
    {
      id: 'rythu',
      title: te ? 'రైతు భరోసా' : 'Rythu Bharosa',
      subtitle: te ? 'రైతులకు పెట్టుబడి సాయం' : 'Support for farmers',
      image: '/images/scheme-rythu.jpg'
    }
  ];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items = [
      ...searchablePages.map((s) => ({ label: s.label, tag: 'Page', target: s.id })),
      ...popularSchemes.map((s) => ({ label: s.title, tag: 'Scheme', target: 'schemes' })),
      ...activeUpdates.map((u) => ({ label: u.title, tag: 'Update', target: u.target })),
      ...complaints.map((c) => ({ label: `${c.id} · ${c.title}`, tag: 'Complaint', target: 'track', trackId: c.id }))
    ];
    return items.filter((it) => it.label.toLowerCase().includes(q)).slice(0, 6);
  }, [searchQuery, searchablePages, popularSchemes, activeUpdates, complaints]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      const first = searchResults[0];
      setSearchFocused(false);
      go(first.target, first.trackId ? { trackId: first.trackId } : undefined);
    } else if (searchQuery.trim()) {
      go('categories');
    }
  };

  const sessionDashboardRoute =
    session?.role === 'superadmin'
      ? 'super-admin'
      : session?.role === 'admin'
      ? 'district-dashboard'
      : session?.role === 'officer'
      ? 'mandal-dashboard'
      : 'citizen-dashboard';

  return (
    <div className={darkMode ? 'dh-root dh-dark' : 'dh-root'}>
      <div className="dh-bg-motion" aria-hidden="true">
        <div className="dh-bg-image" />
        <div className="dh-bg-scrim" />
        <div className="dh-sun-glow" />
      </div>

      {/* Top Glass Header */}
      <header className="dh-topbar">
        <div className="dh-topbar-left">
          <button
            className="dh-mobile-menu-btn"
            onClick={() => setNavMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {navMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <button className="dh-brand" onClick={() => go('home')}>
            <DistrictEmblem />
            <div className="dh-brand-copy">
              <strong>MANA ALLURI</strong>
              <span>{te ? 'అల్లూరి సీతారామరాజు జిల్లా · డిజిటల్ జిల్లా' : 'Alluri Sitharama Raju District · Digital District, Happy Citizens'}</span>
            </div>
          </button>
        </div>

        <div className="dh-topbar-right">
          <div className="dh-search-wrap">
            <form className="dh-search-box" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                placeholder={te ? 'సేవలు, పథకాలు, ఫిర్యాదులు వెతకండి...' : 'Search services, schemes, complaints...'}
                aria-label="Search services, schemes, information"
              />
              <button type="submit" className="dh-search-btn" aria-label="Search">
                <Search size={16} />
              </button>
            </form>

            {searchFocused && searchQuery.trim() && (
              <div className="dh-search-results">
                {searchResults.length === 0 ? (
                  <div className="dh-search-empty">No matching services or complaints found.</div>
                ) : (
                  searchResults.map((res, idx) => (
                    <button
                      key={`${res.label}-${idx}`}
                      className="dh-search-item"
                      onMouseDown={() => go(res.target, res.trackId ? { trackId: res.trackId } : undefined)}
                    >
                      <span>{res.label}</span>
                      <small>{res.tag}</small>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <button
            className="dh-pill-btn dh-whatsapp-btn"
            onClick={() => setWaModalOpen(true)}
            title="WhatsApp Citizen Helpline (Demo)"
            aria-label="WhatsApp Contact"
          >
            <MessageCircle size={15} />
            <span>{te ? 'వాట్సాప్' : 'WhatsApp'}</span>
          </button>

          <div className="dh-font-controls" role="group" aria-label="Font size controls">
            <button type="button" onClick={() => changeFontScale?.(-5)} title="Decrease font size" aria-label="Decrease font size">
              A-
            </button>
            <button
              type="button"
              className={fontScale === 100 ? 'active' : ''}
              onClick={() => changeFontScale?.('reset')}
              title="Reset font size"
              aria-label="Reset font size"
            >
              A
            </button>
            <button type="button" onClick={() => changeFontScale?.(5)} title="Increase font size" aria-label="Increase font size">
              A+
            </button>
          </div>

          <button
            className={darkMode ? 'dh-pill-btn dh-theme-btn active' : 'dh-pill-btn dh-theme-btn'}
            onClick={toggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            <span>{darkMode ? (te ? 'లైట్' : 'Light') : (te ? 'డార్క్' : 'Dark')}</span>
          </button>

          <button
            className="dh-pill-btn"
            onClick={() => setLanguage(te ? 'en' : 'te')}
            aria-label="Switch language"
          >
            <Globe2 size={15} />
            <span>{te ? 'తెలుగు' : 'English'}</span>
            <ChevronDown size={13} />
          </button>

          <div className="dh-notif-wrap">
            <button
              className="dh-icon-btn"
              onClick={() => setNotifOpen(!notifOpen)}
              aria-label="Notifications"
            >
              <Bell size={17} />
              {unreadCount > 0 && <span className="dh-notif-badge">{unreadCount}</span>}
            </button>

            {notifOpen && (
              <div className="dh-notif-popover">
                <div className="dh-notif-head">
                  <strong>Notifications ({unreadCount})</strong>
                  <button onClick={markAllNotificationsRead}>Mark all read</button>
                </div>
                {notifications.length === 0 ? (
                  <div className="dh-search-empty">No notifications yet.</div>
                ) : (
                  notifications.slice(0, 4).map((n) => (
                    <button
                      key={n.id}
                      className={n.read ? 'dh-notif-item' : 'dh-notif-item unread'}
                      onClick={() => go(session?.role === 'citizen' ? 'track' : 'problems', { trackId: n.complaintId })}
                    >
                      <strong>{n.title}</strong>
                      <small>{n.message}</small>
                      <span>{n.time}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {session ? (
            <div className="dh-role-switch">
              <button
                className="dh-role-btn active"
                onClick={() => go(sessionDashboardRoute)}
                title="Open your active dashboard"
              >
                <User size={14} />
                <span>{session.name.split(' ')[0]} · Dashboard</span>
              </button>
              <button className="dh-role-btn" onClick={onLogout}>
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="dh-auth-cta-group">
              <button
                className="dh-login-btn dh-citizen-login-btn"
                onClick={() => go('login', { role: 'citizen' })}
              >
                <User size={15} />
                <span>{te ? 'పౌర లాగిన్' : 'Citizen Login'}</span>
              </button>
              <button
                className="dh-login-btn dh-officer-login-btn"
                onClick={() => go('login', { role: 'officer' })}
              >
                <ShieldCheck size={15} />
                <span>{te ? 'అధికారి లాగిన్' : 'Officer Login'}</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Primary Glass Navigation Bar */}
      <nav className={navMenuOpen ? 'dh-subnav open' : 'dh-subnav'} aria-label="Primary portal navigation">
        <div className="dh-subnav-inner">
          <div className="dh-subnav-links">
            {topNavLinks.map((item) => (
              <button
                key={item.id}
                className={item.id === 'home' ? 'dh-nav-link active' : 'dh-nav-link'}
                onClick={() => {
                  setNavMenuOpen(false);
                  go(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            className="dh-subnav-portal-btn"
            onClick={() => {
              setNavMenuOpen(false);
              go('login');
            }}
          >
            <LogIn size={14} />
            <span>{te ? '4-పాత్రల పోర్టల్ లాగిన్' : '4-Role Portal Login'}</span>
          </button>
        </div>
      </nav>

      {systemSettings?.maintenanceBanner && (
        <div className="dh-maint-banner">
          <span>Demo Portal Notice: Scheduled demo maintenance mode notice enabled in Super Admin Settings.</span>
        </div>
      )}

      {/* Main Shell */}
      <div className="dh-body">
        <main className="dh-main">
          {/* Hero */}
          <section className="dh-hero">
            <span className="dh-hero-kicker">
              {te ? 'అల్లూరి సీతారామరాజు జిల్లా · స్మార్ట్ ప్రజా పోర్టల్' : 'ALLURI SITHARAMA RAJU DISTRICT · SMART GRIEVANCE & VILLAGE PORTAL'}
            </span>
            <h1>{te ? 'మన జిల్లా – పరిష్కారాలు' : <>OUR DISTRICT <span className="dh-hero-highlight">– SOLUTIONS</span></>}</h1>
            <p>{te ? 'మెరుగైన జిల్లా కోసం కలిసికట్టుగా, ఉజ్వల భవిష్యత్తు కోసం కలిసికట్టుగా.' : 'Together for a Better District, Together for a Brighter Tomorrow.'}</p>
            <div className="dh-hero-actions">
              <button className="dh-cta-secondary" onClick={() => go('login')}>
                <ShieldCheck size={15} />
                <span>{te ? '4-పాత్రల లాగిన్' : '4-Role Portal Login'}</span>
              </button>
            </div>
          </section>

          {/* 5-Column Stat Strip */}
          <section className="dh-stats-bar" aria-label="District statistics">
            <div className="dh-stat-cell">
              <span className="dh-stat-icon white"><Users size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'మొత్తం మండలాలు' : 'Total Mandals'}</span>
                <strong>11</strong>
              </div>
            </div>
            <div className="dh-stat-cell">
              <span className="dh-stat-icon white"><Building2 size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'మొత్తం గ్రామాలు' : 'Total Villages'}</span>
                <strong>2,140</strong>
              </div>
            </div>
            <div className="dh-stat-cell">
              <span className="dh-stat-icon gold"><Users size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'జనాభా' : 'Population'}</span>
                <strong>4.21 L+</strong>
              </div>
            </div>
            <div className="dh-stat-cell">
              <span className="dh-stat-icon cream"><MapIcon size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'విస్తీర్ణం' : 'Area'}</span>
                <strong>7,533 Sq.Km</strong>
              </div>
            </div>
            <div className="dh-stat-cell">
              <span className="dh-stat-icon green"><CheckCircle2 size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'పరిష్కరించిన సమస్యలు (డెమో)' : 'Issues Resolved (Demo Data)'}</span>
                <strong>{resolvedTotal}</strong>
              </div>
            </div>
          </section>

          {/* Quick Access Services (6 Cards) */}
          <section className="dh-quick-services-section" aria-label="Quick access services">
            <div className="dh-section-head">
              <h2 className="dh-section-title"><Zap size={18} aria-hidden="true" />{te ? 'త్వరిత సేవలు' : 'Quick Access Services'}</h2>
              <button className="dh-section-link" onClick={() => go('categories')}>
                <span>{te ? 'అన్ని సేవలు చూడండి' : 'All Services'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
            <div className="dh-services-grid dh-services-grid-6">
              {quickAccessCards.map(({ id, title, desc, Icon, tone, target, opts }) => (
                <button
                  key={id}
                  className={`dh-service-card ${tone}`}
                  onClick={() => go(target, opts)}
                >
                  <span className="dh-service-icon"><Icon size={22} /></span>
                  <div className="dh-service-copy">
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </div>
                  <span className="dh-service-arrow"><ArrowRight size={12} /></span>
                </button>
              ))}
            </div>
          </section>

          {/* Lower 3-Column Row */}
          <section className="dh-lower-grid">
            {/* District at a Glance */}
            <div className="dh-glass-card">
              <div className="dh-card-head">
                <div className="dh-card-title">
                  <h2>{te ? 'జిల్లా ఒక చూపులో' : 'District at a Glance'}</h2>
                </div>
              </div>

              <div className="dh-glance-body">
                <button className="dh-map-svg-btn" onClick={() => go('map')} title="Open interactive district map">
                  <AlluriDistrictMapSvg />
                </button>

                <div className="dh-glance-metrics">
                  <div className="dh-glance-row">
                    <span className="dh-glance-row-label"><Building2 size={14} /> {te ? 'మండలాలు' : 'Total Mandals'}</span>
                    <strong>11</strong>
                  </div>
                  <div className="dh-glance-row">
                    <span className="dh-glance-row-label"><HomeIcon size={14} /> {te ? 'గ్రామాలు' : 'Total Villages'}</span>
                    <strong>2,140</strong>
                  </div>
                  <div className="dh-glance-row">
                    <span className="dh-glance-row-label"><Users size={14} /> {te ? 'జనాభా' : 'Population'}</span>
                    <strong>4.21 L+</strong>
                  </div>
                  <div className="dh-glance-row">
                    <span className="dh-glance-row-label"><MapIcon size={14} /> {te ? 'విస్తీర్ణం' : 'Area'}</span>
                    <strong>7,533 Sq.Km</strong>
                  </div>
                  <button className="dh-glance-profile-btn" onClick={() => go('about')}>
                    <span>{te ? 'జిల్లా ప్రొఫైల్ చూడండి' : 'View District Profile'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Latest Updates */}
            <div className="dh-glass-card">
              <div className="dh-card-head">
                <div className="dh-card-title">
                  <Megaphone size={17} color="#249241" />
                  <h2>{te ? 'తాజా అప్‌డేట్స్' : 'Latest Updates'}</h2>
                </div>
                <button className="dh-view-all" onClick={() => go('problems')}>
                  <span>{te ? 'అన్నీ చూడండి' : 'View All'}</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              <div className="dh-updates-viewport">
                <div className="dh-updates-track">
                  {[...activeUpdates, ...activeUpdates].map((u, idx) => (
                    <button key={`${u.title}-${idx}`} className="dh-update-row" onClick={() => go(u.target)}>
                      <span className="dh-update-left">
                        <span className="dh-dot" style={{ background: u.dot }} />
                        <span>{u.title}</span>
                      </span>
                      <span className="dh-update-date">{u.date}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Popular Schemes */}
            <div className="dh-glass-card dh-schemes-panel">
              <div className="dh-card-head">
                <div className="dh-card-title">
                  <FileCheck2 size={17} color="#249241" />
                  <h2>{te ? 'ప్రముఖ పథకాలు' : 'Popular Schemes'}</h2>
                </div>
                <button className="dh-view-all" onClick={() => go('schemes')}>
                  <span>{te ? 'అన్నీ చూడండి' : 'View All'}</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              <div className="dh-schemes-grid">
                {popularSchemes.map((s) => (
                  <button key={s.id} className="dh-scheme-card" onClick={() => go('schemes')}>
                    <img src={s.image} alt={s.title} />
                    <div className="dh-scheme-info">
                      <strong>{s.title}</strong>
                      <span>{s.subtitle}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Bottom Glass Footer Strip */}
          <footer className="dh-footer-strip">
            <div className="dh-footer-col dh-weather-footer">
              <div className="dh-footer-icon-ring weather"><CloudSun size={22} /></div>
              <div className="dh-footer-copy">
                <h3>{weatherDemo.tempC}°C · {te ? weatherDemo.teCondition : weatherDemo.condition}</h3>
                <p>{weatherDemo.location} · Humidity {weatherDemo.humidity}</p>
                <small>Weather demo</small>
              </div>
            </div>

            <div className="dh-footer-col">
              <div className="dh-footer-icon-ring"><Eye size={21} /></div>
              <div className="dh-footer-copy">
                <h3>{te ? 'మా లక్ష్యం' : 'Our Vision'}</h3>
                <p>Transparent Governance. Inclusive Development. Sustainable Future for All.</p>
              </div>
            </div>

            <div className="dh-footer-col dh-app-col">
              <div className="dh-app-left">
                <div className="dh-footer-icon-ring"><Smartphone size={21} /></div>
                <div className="dh-footer-copy">
                  <h3>{te ? 'మొబైల్ యాప్ డౌన్‌లోడ్' : 'Download Mobile App'}</h3>
                  <p>Access services on the go</p>
                </div>
              </div>
              <div className="dh-store-badges">
                <button className="dh-store-btn" onClick={() => notify?.('Mana Alluri Android app preview coming soon!')}>
                  <span>▶</span>
                  <span>Google Play</span>
                </button>
                <button className="dh-store-btn" onClick={() => notify?.('Mana Alluri iOS app preview coming soon!')}>
                  <span></span>
                  <span>App Store</span>
                </button>
              </div>
            </div>

            <div className="dh-footer-col dh-social-col">
              <div className="dh-footer-copy">
                <h3>{te ? 'మాతో కలవండి' : 'Connect With Us'}</h3>
                <p>Follow us on social media</p>
              </div>
              <div className="dh-social-row">
                <button className="dh-social-btn fb" onClick={() => go('about')} aria-label="Facebook">f</button>
                <button className="dh-social-btn tw" onClick={() => go('about')} aria-label="Twitter">𝕏</button>
                <button className="dh-social-btn ig" onClick={() => go('tourism')} aria-label="Instagram">◎</button>
                <button className="dh-social-btn yt" onClick={() => go('development')} aria-label="YouTube">▶</button>
              </div>
            </div>
            <div className="dh-footer-col dh-footer-nic" aria-label="National Informatics Centre">
              <span>National Informatics Centre</span>
              <strong>NIC</strong>
            </div>
          </footer>
          <div className="dh-copyright">© 2026 Mana Alluri · Alluri Sitharama Raju District Portal (Frontend Demo)</div>
        </main>
      </div>

      {/* WhatsApp Contact Demo Modal */}
      {waModalOpen && (
        <div className="photo-modal" onClick={() => setWaModalOpen(false)} role="dialog" aria-label="WhatsApp Citizen Contact">
          <div className="photo-modal-box dh-wa-modal" onClick={(e) => e.stopPropagation()}>
            <div className="photo-modal-head">
              <strong>WhatsApp District Helpline (Demo)</strong>
              <button onClick={() => setWaModalOpen(false)} aria-label="Close modal"><X size={18} /></button>
            </div>
            <p>
              Connect with the Alluri Sitharama Raju District Citizen Grievance Desk on WhatsApp for quick status alerts and village support (Frontend Demo).
            </p>
            <div className="dh-wa-number-box">
              <MessageCircle size={22} color="#1f9d55" />
              <div>
                <strong>+91 8935-1967-00 (Demo Helpline)</strong>
                <small>Send "HI" to file or track a demo grievance</small>
              </div>
            </div>
            <div className="dh-wa-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  setWaModalOpen(false);
                  notify?.('WhatsApp demo link copied / preview triggered.');
                }}
              >
                <MessageCircle size={15} /> Copy Demo Helpline
              </button>
              <button
                className="btn-soft"
                onClick={() => {
                  setWaModalOpen(false);
                  go('contact');
                }}
              >
                Open Contact Page
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
