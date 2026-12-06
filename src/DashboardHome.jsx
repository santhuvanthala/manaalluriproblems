import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  Eye,
  FileCheck2,
  Globe2,
  Home as HomeIcon,
  Landmark,
  LogOut,
  Map as MapIcon,
  Megaphone,
  Moon,
  Search,
  ShieldCheck,
  Smartphone,
  Sun,
  User,
  UserPlus,
  Users
} from 'lucide-react';

function AlluriDistrictMapSvg() {
  return (
    <svg className="dh-district-svg" viewBox="0 0 180 240" role="img" aria-label="Alluri Sitharama Raju District mandal map">
      <defs>
        <linearGradient id="asrMapGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6eb84a" />
          <stop offset="55%" stopColor="#46963c" />
          <stop offset="100%" stopColor="#2e6f31" />
        </linearGradient>
      </defs>
      {/* Stylized multi-mandal polygon map of Alluri Sitharama Raju District */}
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
    </svg>
  );
}

export default function DashboardHome({
  te,
  darkMode,
  toggleTheme,
  setLanguage,
  session,
  onLogout,
  go,
  notifications = [],
  unreadCount = 0,
  notifOpen,
  setNotifOpen,
  markAllNotificationsRead,
  complaints = [],
  notify,
  DistrictEmblem
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const resolvedTotal = useMemo(() => {
    const extraResolved = complaints.filter((c) => c.status === 'Resolved').length;
    return (12457 + extraResolved).toLocaleString('en-IN');
  }, [complaints]);

  const searchablePages = [
    { id: 'dashboard', label: te ? 'పౌరుని డ్యాష్‌బోర్డ్' : 'Citizen Dashboard' },
    { id: 'citizen-register', label: te ? 'పౌర రిజిస్టర్' : 'Citizen Register' },
    { id: 'mandal-dashboard', label: te ? 'మండల అధికారి డ్యాష్‌బోర్డ్' : 'Mandal Officer Dashboard' },
    { id: 'district-dashboard', label: te ? 'జిల్లా అధికారి డ్యాష్‌బోర్డ్' : 'District Officer Dashboard' },
    { id: 'categories', label: te ? 'సేవలు' : 'Services' },
    { id: 'report', label: te ? 'ఫిర్యాదు చేయండి' : 'File a Grievance' },
    { id: 'track', label: te ? 'స్థితి ట్రాక్' : 'Track Status' },
    { id: 'schemes', label: te ? 'పథకాలు' : 'Schemes' },
    { id: session ? 'dashboard' : 'problems', label: te ? 'పౌర వేదిక' : 'Citizen Corner' },
    { id: 'development', label: te ? 'వార్తలు & అప్‌డేట్స్' : 'News & Updates' },
    { id: 'tourism', label: te ? 'గ్యాలరీ' : 'Gallery' },
    { id: 'about', label: te ? 'ప్రశ్నలు (FAQs)' : 'FAQs' },
    { id: 'contact', label: te ? 'సంప్రదించండి' : 'Contact Us' }
  ];

  const updates = [
    { title: te ? 'విద్యార్థులకు ఉచిత బస్సు ప్రయాణం' : 'Free Bus Travel for Students', date: 'May 24, 2025', dot: '#44d068', target: 'roads' },
    { title: te ? 'కొత్త ఆరోగ్య కేంద్రం ప్రారంభం' : 'New Health Centre Inaugurated', date: 'May 22, 2025', dot: '#39a0ed', target: 'healthcare' },
    { title: te ? 'రోడ్ల నిర్మాణ పనులు ప్రారంభం' : 'Road Construction Work Started', date: 'May 20, 2025', dot: '#f5a623', target: 'development' },
    { title: te ? 'మే 30న మెగా జాబ్ మేళా' : 'Mega Job Fair on May 30', date: 'May 18, 2025', dot: '#f25c69', target: 'employment' },
    { title: te ? 'ఫిర్యాదుల పరిష్కార శిబిరం నిర్వహణ' : 'Grievance Redressal Camp Conducted', date: 'May 17, 2025', dot: '#78d64b', target: 'problems' }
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
      ...updates.map((u) => ({ label: u.title, tag: 'Update', target: u.target })),
      ...complaints.map((c) => ({ label: `${c.id} · ${c.title}`, tag: 'Complaint', target: 'track', trackId: c.id }))
    ];
    return items.filter((it) => it.label.toLowerCase().includes(q)).slice(0, 6);
  }, [searchQuery, searchablePages, popularSchemes, updates, complaints]);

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

  return (
    <div className={darkMode ? 'dh-root dh-dark' : 'dh-root'}>
      {/* Top Bar */}
      <header className="dh-topbar">
        <div className="dh-topbar-left">
          <button className="dh-brand" onClick={() => go('home')}>
            <DistrictEmblem />
            <div className="dh-brand-copy">
              <strong>Alluri Sitharama Raju District</strong>
              <span>{te ? 'ఆంధ్రప్రదేశ్' : 'Andhra Pradesh'}</span>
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
                placeholder={te ? 'సేవలు, పథకాలు, సమాచారం వెతకండి...' : 'Search services, schemes, information...'}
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
            className={darkMode ? 'dh-pill-btn dh-theme-btn active' : 'dh-pill-btn dh-theme-btn'}
            onClick={toggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            <span>{darkMode ? (te ? 'లైట్ మోడ్' : 'Light Mode') : (te ? 'డార్క్ మోడ్' : 'Dark Mode')}</span>
          </button>

          <button
            className="dh-pill-btn"
            onClick={() => setLanguage(te ? 'en' : 'te')}
            aria-label="Switch language"
          >
            <Globe2 size={16} />
            <span>{te ? 'తెలుగు' : 'English'}</span>
            <ChevronDown size={14} />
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

          <div className="dh-role-switch" role="group" aria-label="Role dashboards">
            <button
              className="dh-role-btn"
              onClick={() => go('mandal-dashboard')}
              aria-label="Open Mandal Officer Dashboard"
            >
              <ShieldCheck size={14} />
              <span>{te ? 'మండల అధికారి' : 'Mandal Officer'}</span>
            </button>
            <button
              className="dh-role-btn"
              onClick={() => go('district-dashboard')}
              aria-label="Open District Officer Dashboard"
            >
              <Landmark size={14} />
              <span>{te ? 'జిల్లా అధికారి' : 'District Officer'}</span>
            </button>
          </div>

          <button
            className="dh-login-btn"
            onClick={() => go('citizen-register')}
            aria-label="Citizen Register"
          >
            <UserPlus size={15} />
            <span>{te ? 'పౌర రిజిస్టర్' : 'Citizen Register'}</span>
          </button>

          {session && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button className="dh-login-btn" onClick={() => go('dashboard')}>
                <User size={16} />
                <span>{session.name.split(' ')[0]}</span>
              </button>
              <button className="dh-icon-btn" onClick={onLogout} aria-label="Logout" title="Logout">
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Shell */}
      <div className="dh-body">
        <main className="dh-main">
          {/* Hero */}
          <section className="dh-hero">
            <h1>{te ? 'మన జిల్లా - పరిష్కారాలు' : 'OUR DISTRICT - SOLUTIONS'}</h1>
            <p>{te ? 'మెరుగైన జిల్లా కోసం కలిసికట్టుగా. ఉజ్వల భవిష్యత్తు కోసం కలిసికట్టుగా.' : 'Together for a Better District. Together for a Better Tomorrow.'}</p>
            <div className="dh-hero-actions">
              <button className="dh-cta-primary" onClick={() => go('categories')}>
                <span>{te ? 'సేవలను చూడండి' : 'Explore Services'}</span>
                <ArrowRight size={16} />
              </button>
              <button className="dh-cta-secondary" onClick={() => go('report')}>
                <span>{te ? 'సమస్యను నివేదించండి' : 'Report an Issue'}</span>
              </button>
            </div>
          </section>

          {/* 5-Column Stat Strip */}
          <section className="dh-stats-bar" aria-label="District statistics">
            <div className="dh-stat-cell">
              <span className="dh-stat-icon white"><Users size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'మొత్తం మండలాలు' : 'Total Mandals'}</span>
                <strong>16</strong>
              </div>
            </div>
            <div className="dh-stat-cell">
              <span className="dh-stat-icon white"><Building2 size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'మొత్తం గ్రామాలు' : 'Total Villages'}</span>
                <strong>672</strong>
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
                <span>{te ? 'విస్తీర్ణం (చ.కి.మీ)' : 'Area (Sq.Km)'}</span>
                <strong>7,533</strong>
              </div>
            </div>
            <div className="dh-stat-cell">
              <span className="dh-stat-icon green"><CheckCircle2 size={26} /></span>
              <div className="dh-stat-text">
                <span>{te ? 'పరిష్కరించిన సమస్యలు' : 'Issues Resolved'}</span>
                <strong>{resolvedTotal}</strong>
              </div>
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
                    <strong>16</strong>
                  </div>
                  <div className="dh-glance-row">
                    <span className="dh-glance-row-label"><HomeIcon size={14} /> {te ? 'గ్రామాలు' : 'Total Villages'}</span>
                    <strong>672</strong>
                  </div>
                  <div className="dh-glance-row">
                    <span className="dh-glance-row-label"><Users size={14} /> {te ? 'జనాభా' : 'Population'}</span>
                    <strong>4.21 L+</strong>
                  </div>
                  <div className="dh-glance-row">
                    <span className="dh-glance-row-label"><MapIcon size={14} /> {te ? 'విస్తీర్ణం (చ.కి.మీ)' : 'Area (Sq.Km)'}</span>
                    <strong>7,533</strong>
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
                  <Megaphone size={17} color="#f8e38c" />
                  <h2>{te ? 'తాజా అప్‌డేట్స్' : 'Latest Updates'}</h2>
                </div>
                <button className="dh-view-all" onClick={() => go('problems')}>
                  <span>{te ? 'అన్నీ చూడండి' : 'View All'}</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              <div className="dh-updates-list">
                {updates.map((u) => (
                  <button key={u.title} className="dh-update-row" onClick={() => go(u.target)}>
                    <span className="dh-update-left">
                      <span className="dh-dot" style={{ background: u.dot }} />
                      <span>{u.title}</span>
                    </span>
                    <span className="dh-update-date">{u.date}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Schemes */}
            <div className="dh-glass-card dh-schemes-panel">
              <div className="dh-card-head">
                <div className="dh-card-title">
                  <FileCheck2 size={17} color="#f4f8e6" />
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
          </footer>
        </main>
      </div>
    </div>
  );
}
