import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Clock,
  Droplets,
  FileCheck2,
  Globe2,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  Landmark,
  Layers,
  Leaf,
  LogIn,
  Map as MapIcon,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Moon,
  PhoneCall,
  Plus,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Trash2,
  User,
  Users,
  X,
  Zap
} from 'lucide-react';

function AlluriDistrictMapSvg() {
  return (
    <svg className="mdh-map-svg" viewBox="0 0 260 190" role="img" aria-label="Alluri Sitharama Raju District map overview">
      <defs>
        <linearGradient id="mdhMapFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9f2b4" />
          <stop offset="55%" stopColor="#bce38b" />
          <stop offset="100%" stopColor="#94ce68" />
        </linearGradient>
      </defs>
      <path
        d="M28,118 L48,88 L74,78 L98,42 L134,26 L186,18 L218,32 L236,58 L224,90 L198,104 L182,126 L146,136 L124,158 L90,174 L56,168 L36,154 L18,140 Z"
        fill="url(#mdhMapFill)"
        stroke="#4f973d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M98,42 L132,76 L112,110 L74,78" fill="none" stroke="#85bd63" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M132,76 L198,104 M112,110 L146,136 M134,26 L166,70" fill="none" stroke="#85bd63" strokeWidth="1.2" strokeDasharray="3 3" />

      {[
        { x: 184, y: 42, label: 'Chintapalli' },
        { x: 112, y: 62, label: 'Rampachodavaram' },
        { x: 54, y: 102, label: 'Paderu' },
        { x: 182, y: 84, label: 'Koyyuru' },
        { x: 146, y: 108, label: 'Addateegala' },
        { x: 64, y: 138, label: 'Dumbriguda' },
        { x: 102, y: 162, label: 'Pedabayalu' }
      ].map((pt) => (
        <g key={pt.label}>
          <circle cx={pt.x} cy={pt.y} r="3.6" fill="#176a38" stroke="#ffffff" strokeWidth="1.4" />
          <text x={pt.x + 6} y={pt.y + 3} fontSize="8.2" fontWeight="700" fill="#18472a">
            {pt.label}
          </text>
        </g>
      ))}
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);

  const statsValues = useMemo(() => {
    const extraResolved = complaints.filter((c) => c.status === 'Resolved').length;
    const extraPending = complaints.filter((c) => c.status !== 'Resolved' && c.status !== 'Rejected').length;
    return {
      total: (2840 + complaints.length).toLocaleString('en-IN'),
      resolved: (1888 + extraResolved).toLocaleString('en-IN'),
      pending: (950 + extraPending).toLocaleString('en-IN')
    };
  }, [complaints]);

  const topKpiCards = [
    {
      id: 'total',
      label: te ? 'మొత్తం ఫిర్యాదులు' : 'Total Complaints',
      value: statsValues.total,
      sub: 'Demo Data',
      tone: 'green',
      Icon: ClipboardList,
      target: 'problems'
    },
    {
      id: 'resolved',
      label: te ? 'పరిష్కరించినవి' : 'Resolved Complaints',
      value: statsValues.resolved,
      sub: 'Demo Data',
      tone: 'blue',
      Icon: CheckCircle2,
      target: 'problems'
    },
    {
      id: 'pending',
      label: te ? 'పెండింగ్ ఫిర్యాదులు' : 'Pending Complaints',
      value: statsValues.pending,
      sub: 'Demo Data',
      tone: 'orange',
      Icon: Clock,
      target: 'track'
    },
    {
      id: 'projects',
      label: te ? 'కొనసాగుతున్న ప్రాజెక్టులు' : 'Active Projects',
      value: '126',
      sub: 'Demo Data',
      tone: 'purple',
      Icon: Building2,
      target: 'development'
    },
    {
      id: 'villages',
      label: te ? 'నమోదైన గ్రామాలు' : 'Registered Villages',
      value: '324',
      sub: 'Demo Data',
      tone: 'teal',
      Icon: HomeIcon,
      target: 'villages'
    }
  ];

  const quickAccessCards = [
    {
      id: 'report',
      title: te ? 'సమస్యను నివేదించండి' : 'Report a Problem',
      desc: te ? 'మీ ప్రాంత సమస్యను నమోదు చేయండి' : 'Raise an issue in your area',
      tone: 'grad-green',
      target: session?.role === 'officer' ? 'mandal-dashboard' : 'report',
      Icon: Megaphone,
      actionIcon: Plus
    },
    {
      id: 'track',
      title: te ? 'ఫిర్యాదు ట్రాక్' : 'Track Complaint',
      desc: te ? 'మీ ఫిర్యాదు స్థితిని చూడండి' : 'Track your submitted complaint status',
      tone: 'grad-blue',
      target: 'track',
      Icon: Search,
      actionIcon: ArrowRight
    },
    {
      id: 'district-info',
      title: te ? 'జిల్లా సమాచారం' : 'District Information',
      desc: te ? 'జిల్లా ప్రొఫైల్ & శాఖలు చూడండి' : 'Explore district profile, departments & contacts',
      tone: 'grad-amber',
      target: 'about',
      Icon: Landmark,
      actionIcon: ArrowRight
    },
    {
      id: 'mandals-villages',
      title: te ? 'మండలాలు & గ్రామాలు' : 'Mandalas & Villages',
      desc: te ? 'మండలం & గ్రామాల వివరాలు' : 'View mandal & village information',
      tone: 'grad-purple',
      target: 'villages',
      Icon: MapPin,
      actionIcon: ArrowRight
    },
    {
      id: 'dev-projects',
      title: te ? 'అభివృద్ధి పనులు' : 'Development Projects',
      desc: te ? 'జరుగుతున్న & పూర్తయిన పనులు' : 'Ongoing & completed development works',
      tone: 'grad-teal',
      target: 'development',
      Icon: Building2,
      actionIcon: ArrowRight
    },
    {
      id: 'emergency',
      title: te ? 'అత్యవసర సంప్రదింపు' : 'Emergency Contact',
      desc: te ? 'ముఖ్య హెల్ప్‌లైన్ నంబర్లు (24/7)' : 'Important helpline numbers',
      tone: 'grad-red',
      target: 'contact',
      Icon: AlertCircle,
      actionIcon: ArrowRight
    }
  ];

  const categoryCards = [
    { id: 'roads', title: te ? 'రోడ్లు & రవాణా' : 'Roads & Transport', count: 532, tone: 'cat-slate', Icon: Route, target: 'roads' },
    { id: 'water', title: te ? 'తాగునీరు' : 'Drinking Water', count: 412, tone: 'cat-blue', Icon: Droplets, target: 'categories' },
    { id: 'electricity', title: te ? 'విద్యుత్' : 'Electricity', count: 298, tone: 'cat-amber', Icon: Zap, target: 'categories' },
    { id: 'education', title: te ? 'విద్య' : 'Education', count: 214, tone: 'cat-indigo', Icon: GraduationCap, target: 'categories' },
    { id: 'health', title: te ? 'ఆరోగ్యం' : 'Health', count: 186, tone: 'cat-rose', Icon: HeartPulse, target: 'categories' },
    { id: 'agriculture', title: te ? 'వ్యవసాయం' : 'Agriculture', count: 164, tone: 'cat-green', Icon: Leaf, target: 'categories' },
    { id: 'sanitation', title: te ? 'పారిశుధ్యం' : 'Sanitation', count: 151, tone: 'cat-emerald', Icon: Trash2, target: 'categories' }
  ];

  const updatesList = useMemo(() => {
    const enabled = (announcements || []).filter((a) => a.active !== false);
    if (enabled.length >= 4) {
      return enabled.slice(0, 4).map((a, idx) => {
        const parts = (a.date || '').split(' ');
        const month = parts.length >= 2 ? parts[1].toUpperCase().slice(0, 3) : 'MAY';
        const day = parts.length >= 1 && /^\d+$/.test(parts[0]) ? parts[0] : String(18 - idx);
        return {
          month,
          day,
          title: te && a.teTitle ? a.teTitle : a.title,
          desc: a.desc || 'District public portal update and progress notice.',
          tag: idx === 0 ? 'New' : ['Health', 'Education', 'Utilities'][idx - 1] || 'Update',
          tagTone: idx === 0 ? 'green' : idx === 1 ? 'purple' : idx === 2 ? 'blue' : 'amber',
          target: a.target || 'problems'
        };
      });
    }
    return [
      {
        month: 'MAY',
        day: '18',
        title: te ? 'ప్రధాన గ్రామీణ రోడ్ల నిర్వహణ – దశ II ప్రారంభం' : 'Maintenance of Major Rural Roads – Phase II Started',
        desc: 'New project to improve connectivity in rural areas.',
        tag: 'New',
        tagTone: 'green',
        target: 'roads'
      },
      {
        month: 'MAY',
        day: '17',
        title: te ? 'పాడేరులో మెగా ఆరోగ్య శిబిరం నిర్వహణ' : 'Mega Health Camp Conducted in Paderu',
        desc: 'Free health checkups and medicines for citizens.',
        tag: 'Health',
        tagTone: 'purple',
        target: 'problems'
      },
      {
        month: 'MAY',
        day: '16',
        title: te ? 'మోడల్ స్కూల్ అభివృద్ధి శిబిరం పూర్తి' : 'Model School Development Camp Completed',
        desc: 'Upgrades to improve education quality.',
        tag: 'Education',
        tagTone: 'blue',
        target: 'development'
      },
      {
        month: 'MAY',
        day: '15',
        title: te ? 'నీటి సరఫరా పథకం పురోగతి సమీక్షా సమావేశం' : 'Water Supply Scheme Progress Review Meeting',
        desc: 'Officials review rural water supply projects.',
        tag: 'Utilities',
        tagTone: 'amber',
        target: 'development'
      }
    ];
  }, [announcements, te]);

  const popularSchemes = [
    { id: 'housing', title: te ? 'అందరికీ ఇల్లు' : 'Housing for All', sub: 'Homes for every needy family', image: '/images/scheme-housing.jpg' },
    { id: 'arogyasri', title: te ? 'వైఎస్ఆర్ ఆరోగ్యశ్రీ' : 'YSR Aarogyasri', sub: 'Quality healthcare for all', image: '/images/scheme-pension.jpg' },
    { id: 'rythu', title: te ? 'రైతు భరోసా' : 'Rythu Bharosa', sub: 'Support to our farmers', image: '/images/scheme-rythu.jpg' },
    { id: 'vidya', title: te ? 'విద్యా దీవెన' : 'Vidya Deevena', sub: 'Education support for students', image: '/images/scheme-vidya.jpg' }
  ];

  const searchableItems = [
    { label: 'About Alluri District', tag: 'District', target: 'about' },
    { label: 'Problem Categories', tag: 'Services', target: 'categories' },
    { label: 'Government Schemes & Benefits', tag: 'Schemes', target: 'schemes' },
    { label: 'Track Complaint Status', tag: 'Track', target: 'track' },
    { label: 'File a Grievance / Report Problem', tag: 'Report', target: 'report' },
    { label: 'Transport & Bus Routes', tag: 'Roads', target: 'roads' },
    { label: 'Development Monitoring', tag: 'Projects', target: 'development' },
    { label: 'Villages Directory', tag: 'Directory', target: 'villages' },
    { label: 'Public Problems / Reports', tag: 'Reports', target: 'problems' },
    { label: 'Contact & Helpline Desk', tag: 'Support', target: 'contact' },
    ...complaints.map((c) => ({ label: `${c.id} · ${c.title}`, tag: 'Complaint', target: 'track', trackId: c.id }))
  ];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchableItems.filter((it) => it.label.toLowerCase().includes(q)).slice(0, 6);
  }, [searchQuery, complaints]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      const first = searchResults[0];
      setSearchFocused(false);
      go(first.target, first.trackId ? { trackId: first.trackId } : undefined);
    } else if (searchQuery.trim()) {
      go('problems');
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
    <div className={darkMode ? 'mdh-root mdh-dark' : 'mdh-root'}>
      {/* Dark Emerald Top Header Bar */}
      <header className="mdh-topbar">
        <div className="mdh-topbar-inner">
          <div className="mdh-topbar-left">
            <button
              type="button"
              className="mdh-mobile-toggle"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle quick navigation"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <button type="button" className="mdh-brand" onClick={() => go('home')}>
              <DistrictEmblem />
              <div className="mdh-brand-copy">
                <strong>MANA ALLURI</strong>
                <span>Alluri Sitharama Raju District</span>
                <small>Public Problems &amp; Development Portal</small>
              </div>
            </button>

            <span className="mdh-topbar-motto">మన జిల్లా – మన సమస్యలు – మన పరిష్కారాలు</span>
          </div>

          <div className="mdh-topbar-right">
            <div className="mdh-search-wrap">
              <form className="mdh-search-box" onSubmit={handleSearchSubmit}>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                  placeholder={te ? 'సేవలు, ఫిర్యాదులు, గ్రామాలు వెతకండి...' : 'Search services, complaints, villages...'}
                  aria-label="Search portal"
                />
                <button type="submit" aria-label="Search">
                  <Search size={15} />
                </button>
              </form>

              {searchFocused && searchQuery.trim() && (
                <div className="mdh-search-results">
                  {searchResults.length === 0 ? (
                    <div className="mdh-search-empty">No matching services or complaints found.</div>
                  ) : (
                    searchResults.map((res, idx) => (
                      <button
                        key={`${res.label}-${idx}`}
                        type="button"
                        className="mdh-search-item"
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
              type="button"
              className="mdh-wa-btn"
              onClick={() => setWaModalOpen(true)}
              aria-label="WhatsApp Citizen Helpline"
            >
              <MessageCircle size={15} />
              <span>{te ? 'వాట్సాప్' : 'WhatsApp'}</span>
            </button>

            <div className="mdh-notif-wrap">
              <button
                type="button"
                className="mdh-icon-btn"
                onClick={() => setNotifOpen(!notifOpen)}
                aria-label="Notifications"
              >
                <Bell size={16} />
                {unreadCount > 0 && <span className="mdh-notif-badge">{unreadCount}</span>}
              </button>

              {notifOpen && (
                <div className="mdh-notif-popover">
                  <div className="mdh-notif-head">
                    <strong>Notifications ({unreadCount})</strong>
                    <button type="button" onClick={markAllNotificationsRead}>Mark all read</button>
                  </div>
                  {notifications.length === 0 ? (
                    <div className="mdh-search-empty">No notifications yet.</div>
                  ) : (
                    notifications.slice(0, 4).map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        className={n.read ? 'mdh-notif-item' : 'mdh-notif-item unread'}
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

            <button
              type="button"
              className="mdh-pill-btn"
              onClick={() => setLanguage(te ? 'en' : 'te')}
              aria-label="Toggle language"
            >
              <Globe2 size={15} />
              <span>{te ? 'తెలుగు' : 'English'}</span>
              <ChevronDown size={13} />
            </button>

            <button
              type="button"
              className={darkMode ? 'mdh-pill-btn active' : 'mdh-pill-btn'}
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {session ? (
              <div className="mdh-user-group">
                <button type="button" className="mdh-pill-btn active" onClick={() => go(sessionDashboardRoute)}>
                  <User size={15} />
                  <span>{(session.name || 'User').split(' ')[0]} · Dashboard</span>
                </button>
                <button type="button" className="mdh-icon-btn" onClick={onLogout} title="Logout" aria-label="Logout">
                  <X size={15} />
                </button>
              </div>
            ) : (
              <div className="mdh-login-wrap">
                <button
                  type="button"
                  className="mdh-pill-btn mdh-login-pill"
                  onClick={() => setLoginMenuOpen((v) => !v)}
                >
                  <User size={15} />
                  <span>{te ? 'పౌర లాగిన్' : 'Citizen Login'}</span>
                  <ChevronDown size={13} />
                </button>

                {loginMenuOpen && (
                  <div className="mdh-login-popover">
                    <button type="button" onClick={() => { setLoginMenuOpen(false); go('login', { role: 'citizen' }); }}>
                      <User size={15} /> Citizen Login
                    </button>
                    <button type="button" onClick={() => { setLoginMenuOpen(false); go('citizen-register'); }}>
                      <Users size={15} /> Citizen Register
                    </button>
                    <button type="button" onClick={() => { setLoginMenuOpen(false); go('login', { role: 'officer' }); }}>
                      <ShieldCheck size={15} /> Mandal Officer Login
                    </button>
                    <button type="button" onClick={() => { setLoginMenuOpen(false); go('login', { role: 'admin' }); }}>
                      <Landmark size={15} /> District Officer Login
                    </button>
                    <button type="button" onClick={() => { setLoginMenuOpen(false); go('login', { role: 'superadmin' }); }}>
                      <Sparkles size={15} /> Super Admin Login
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Quick Links Drawer */}
        {mobileMenuOpen && (
          <div className="mdh-mobile-drawer">
            {[
              { id: 'home', label: te ? 'హోమ్' : 'Home' },
              { id: 'report', label: te ? 'సమస్య నివేదన' : 'Report a Problem' },
              { id: 'track', label: te ? 'ఫిర్యాదు ట్రాక్' : 'Track Complaint' },
              { id: 'about', label: te ? 'జిల్లా గురించి' : 'District Information' },
              { id: 'categories', label: te ? 'సమస్యల వర్గాలు' : 'Problem Categories' },
              { id: 'schemes', label: te ? 'ప్రభుత్వ పథకాలు' : 'Government Schemes' },
              { id: 'villages', label: te ? 'గ్రామాలు' : 'Villages Directory' },
              { id: 'development', label: te ? 'అభివృద్ధి పనులు' : 'Development Projects' },
              { id: 'problems', label: te ? 'నివేదికలు' : 'Reports' },
              { id: 'contact', label: te ? 'సంప్రదించండి' : 'Emergency & Contact' },
              { id: 'login', label: te ? '4-పాత్రల లాగిన్' : '4-Role Portal Login' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  go(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {systemSettings?.maintenanceBanner && (
        <div className="mdh-maint-banner">
          Demo Portal Notice: Scheduled demo maintenance mode notice enabled in Super Admin Settings.
        </div>
      )}

      {/* Bright Panoramic Hero Banner + Overlapping 5-KPI Row */}
      <section className="mdh-hero-band">
        <div className="mdh-hero-backdrop" aria-hidden="true">
          <div className="mdh-hero-photo" />
          <div className="mdh-hero-mist" />
          <div className="mdh-hero-fade" />
        </div>

        <div className="mdh-container mdh-hero-inner">
          <div className="mdh-hero-center">
            <span className="mdh-welcome-tag">
              <Leaf size={14} className="mdh-leaf-l" />
              <em>{te ? 'స్వాగతం' : 'Welcome to'}</em>
              <Leaf size={14} className="mdh-leaf-r" />
            </span>

            <h1 className="mdh-hero-title">
              <span className="mdh-title-green">MANA</span>{' '}
              <span className="mdh-title-blue">ALLURI</span>
            </h1>

            <p className="mdh-hero-sub">
              {te
                ? 'అల్లూరి సీతారామరాజు జిల్లా ప్రజా సమస్యలు & అభివృద్ధి పోర్టల్'
                : 'Alluri Sitharama Raju District Public Problems & Development Portal'}
            </p>

            <div className="mdh-hero-ribbon">
              <span>మన జిల్లా – మన సమస్యలు – మన పరిష్కారాలు</span>
            </div>
          </div>

          {/* 5 Floating KPI Stat Cards */}
          <div className="mdh-kpi-row" aria-label="District portal statistics">
            {topKpiCards.map((k) => {
              const Icon = k.Icon;
              return (
                <button
                  key={k.id}
                  type="button"
                  className="mdh-kpi-card"
                  onClick={() => go(k.target)}
                >
                  <span className={`mdh-kpi-ico ${k.tone}`}>
                    <Icon size={22} />
                  </span>
                  <div className="mdh-kpi-copy">
                    <small>{k.label}</small>
                    <strong>{k.value}</strong>
                    <span>{k.sub}</span>
                  </div>
                  <span className={`mdh-kpi-arrow ${k.tone}`}>
                    <ChevronRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <main className="mdh-container mdh-main-stack">
        {/* Quick Access Services (6 Vibrant Cards) + Problem Categories (7 Tiles) */}
        <section className="mdh-surface-panel">
          <div className="mdh-panel-header">
            <div className="mdh-panel-title">
              <span className="mdh-badge-ico"><Zap size={16} /></span>
              <h2>{te ? 'త్వరిత సేవలు' : 'QUICK ACCESS SERVICES'}</h2>
              <span className="mdh-panel-rule" />
            </div>
            <button type="button" className="mdh-dark-pill-btn" onClick={() => go('categories')}>
              <span>{te ? 'అన్ని సేవలు చూడండి' : 'View All Services'}</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="mdh-quick-6-grid">
            {quickAccessCards.map(({ id, title, desc, tone, target, Icon, actionIcon: ActionIcon }) => (
              <button
                key={id}
                type="button"
                className={`mdh-quick-card ${tone}`}
                onClick={() => go(target)}
              >
                <div className="mdh-qc-top">
                  <strong>{title}</strong>
                  <span>{desc}</span>
                </div>
                <div className="mdh-qc-bottom">
                  <span className="mdh-qc-plus">
                    <ActionIcon size={15} />
                  </span>
                  <span className="mdh-qc-art" aria-hidden="true">
                    <Icon size={38} strokeWidth={1.6} />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Problem Categories (7 Columns) */}
          <div className="mdh-cat-subhead">
            <span className="mdh-badge-ico soft"><Layers size={15} /></span>
            <h3>{te ? 'సమస్యల వర్గాలు' : 'PROBLEM CATEGORIES'}</h3>
          </div>

          <div className="mdh-cat-7-grid">
            {categoryCards.map(({ id, title, count, tone, Icon, target }) => (
              <button
                key={id}
                type="button"
                className="mdh-cat-card"
                onClick={() => go(target)}
              >
                <span className={`mdh-cat-ico ${tone}`}>
                  <Icon size={20} />
                </span>
                <div className="mdh-cat-copy">
                  <strong>{title}</strong>
                  <b>{count}</b>
                  <small>Demo Data</small>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Middle 3-Column Bento Grid: District Overview | Latest Updates | Popular Schemes */}
        <section className="mdh-bento-3-grid">
          {/* Card 1: District Overview */}
          <div className="mdh-bento-card">
            <div className="mdh-bento-head">
              <div className="mdh-panel-title">
                <span className="mdh-badge-ico soft"><MapIcon size={15} /></span>
                <h2>{te ? 'జిల్లా అవలోకనం' : 'DISTRICT OVERVIEW'}</h2>
              </div>
            </div>

            <div className="mdh-overview-body">
              <button type="button" className="mdh-overview-map" onClick={() => go('map')} title="Open District Map">
                <AlluriDistrictMapSvg />
              </button>

              <div className="mdh-overview-info">
                <h3>Alluri Sitharama Raju District</h3>
                <p>
                  A scenic agency district blessed with rich tribal culture, forests, rivers and dedicated communities working together for a better tomorrow.
                </p>

                <div className="mdh-overview-stats">
                  <div>
                    <Building2 size={15} />
                    <strong>11</strong>
                    <small>Mandalas</small>
                  </div>
                  <div>
                    <HomeIcon size={15} />
                    <strong>324</strong>
                    <small>Villages</small>
                  </div>
                  <div>
                    <Users size={15} />
                    <strong>10.35 L</strong>
                    <small>Population</small>
                  </div>
                </div>

                <button type="button" className="mdh-dark-pill-btn full" onClick={() => go('about')}>
                  <span>{te ? 'జిల్లా ప్రొఫైల్ చూడండి' : 'View District Profile'}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Latest Updates */}
          <div className="mdh-bento-card">
            <div className="mdh-bento-head">
              <div className="mdh-panel-title">
                <span className="mdh-badge-ico soft"><FileCheck2 size={15} /></span>
                <h2>{te ? 'తాజా అప్‌డేట్స్' : 'LATEST UPDATES'}</h2>
              </div>
              <button type="button" className="mdh-mini-view-btn" onClick={() => go('problems')}>
                {te ? 'అన్నీ చూడండి' : 'View All'} <ChevronRight size={13} />
              </button>
            </div>

            <div className="mdh-updates-list">
              {updatesList.map((u) => (
                <button
                  key={u.title}
                  type="button"
                  className="mdh-update-item"
                  onClick={() => go(u.target)}
                >
                  <span className="mdh-date-badge">
                    <small>{u.month}</small>
                    <strong>{u.day}</strong>
                  </span>
                  <div className="mdh-update-copy">
                    <strong>{u.title}</strong>
                    <span>{u.desc}</span>
                  </div>
                  <span className={`mdh-tag-pill ${u.tagTone}`}>{u.tag}</span>
                </button>
              ))}
            </div>

            <p className="mdh-updates-foot">Stay updated with the latest development activities in your district.</p>
          </div>

          {/* Card 3: Popular Schemes */}
          <div className="mdh-bento-card">
            <div className="mdh-bento-head">
              <div className="mdh-panel-title">
                <span className="mdh-badge-ico soft"><Landmark size={15} /></span>
                <h2>{te ? 'ప్రముఖ పథకాలు' : 'POPULAR SCHEMES'}</h2>
              </div>
              <button type="button" className="mdh-mini-view-btn" onClick={() => go('schemes')}>
                {te ? 'అన్నీ చూడండి' : 'View All'} <ChevronRight size={13} />
              </button>
            </div>

            <div className="mdh-schemes-4-grid">
              {popularSchemes.map((sc) => (
                <button key={sc.id} type="button" className="mdh-scheme-tile" onClick={() => go('schemes')}>
                  <img src={sc.image} alt={sc.title} />
                  <div className="mdh-scheme-copy">
                    <strong>{sc.title}</strong>
                    <span>{sc.sub}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mdh-schemes-cta-bar">
              <div>
                <Landmark size={16} />
                <span>{te ? 'అన్ని ప్రభుత్వ పథకాలు & ప్రయోజనాలు చూడండి' : 'Explore all government schemes and benefits'}</span>
              </div>
              <button type="button" onClick={() => go('schemes')}>
                {te ? 'అన్నీ చూడండి' : 'View All Schemes'} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* Bottom 4 Feature Cards + Helpline Card */}
        <section className="mdh-bottom-4-grid">
          <div className="mdh-promo-card green" onClick={() => go('report')} role="button" tabIndex={0}>
            <div className="mdh-promo-copy">
              <strong>Your Voice Matters</strong>
              <p>Report issues in your area and help us build a better Alluri District.</p>
            </div>
            <span className="mdh-promo-ico"><Users size={34} /></span>
          </div>

          <div className="mdh-promo-card blue" onClick={() => go('track')} role="button" tabIndex={0}>
            <div className="mdh-promo-copy">
              <strong>Transparent &amp; Accountable</strong>
              <p>We ensure timely action and updates on every complaint.</p>
            </div>
            <span className="mdh-promo-ico"><Award size={34} /></span>
          </div>

          <div className="mdh-promo-card amber" onClick={() => go('development')} role="button" tabIndex={0}>
            <div className="mdh-promo-copy">
              <strong>Together for Development</strong>
              <p>Let&apos;s work together for a stronger, cleaner &amp; developed district.</p>
            </div>
            <span className="mdh-promo-ico"><Sprout size={34} /></span>
          </div>

          <button type="button" className="mdh-helpline-card" onClick={() => go('contact')}>
            <span className="mdh-hl-ico"><PhoneCall size={24} /></span>
            <div>
              <small>District Helpline (24/7)</small>
              <strong>08955 277 000</strong>
              <span>Available 24/7 for Public Assistance</span>
            </div>
          </button>
        </section>
      </main>

      {/* Dark Forest Footer */}
      <footer className="mdh-footer">
        <div className="mdh-container mdh-footer-inner">
          <span className="mdh-footer-copy">© 2026 Alluri Sitharama Raju District Administration. All Rights Reserved.</span>

          <div className="mdh-footer-links">
            <button type="button" onClick={() => go('about')}>About Us</button>
            <span>|</span>
            <button type="button" onClick={() => go('schemes')}>Terms &amp; Conditions</button>
            <span>|</span>
            <button type="button" onClick={() => go('about')}>Privacy Policy</button>
            <span>|</span>
            <button type="button" onClick={() => go('contact')}>Contact Us</button>
          </div>

          <div className="mdh-footer-social">
            <span>Follow Us</span>
            <button type="button" className="soc fb" onClick={() => go('about')} aria-label="Facebook">f</button>
            <button type="button" className="soc ig" onClick={() => go('tourism')} aria-label="Instagram">◎</button>
            <button type="button" className="soc tw" onClick={() => go('about')} aria-label="Twitter">𝕏</button>
            <button type="button" className="soc yt" onClick={() => go('development')} aria-label="YouTube">▶</button>
          </div>
        </div>
      </footer>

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
                <strong>08955 277 000 / WhatsApp Desk</strong>
                <small>Send &ldquo;HI&rdquo; to file or track a demo grievance</small>
              </div>
            </div>
            <div className="dh-wa-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  setWaModalOpen(false);
                  notify?.('WhatsApp helpline info copied / preview opened.');
                }}
              >
                <MessageCircle size={15} /> Copy Helpline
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
