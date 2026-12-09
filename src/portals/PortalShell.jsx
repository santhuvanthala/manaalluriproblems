import React, { useState } from 'react';
import {
  Bell,
  ChevronDown,
  Globe2,
  Home as HomeIcon,
  LogOut,
  Menu,
  Moon,
  Sun,
  X
} from 'lucide-react';

export default function PortalShell({
  roleTitle,
  roleSubtitle,
  roleTone = 'green',
  RoleIcon,
  sidebarItems = [],
  activeTab,
  onSelectTab,
  session,
  onLogout,
  go,
  te,
  setLanguage,
  darkMode,
  toggleTheme,
  fontScale = 100,
  changeFontScale,
  notifications = [],
  unreadCount = 0,
  markAllNotificationsRead,
  DistrictEmblem,
  children
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className={`ps-shell tone-${roleTone}`}>
      {/* Top Portal Bar */}
      <header className="ps-header">
        <div className="ps-header-left">
          <button
            className="ps-mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle dashboard sidebar"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button className="ps-brand" onClick={() => go('home')}>
            {DistrictEmblem ? <DistrictEmblem /> : null}
            <div className="ps-brand-text">
              <strong>Mana Alluri</strong>
              <span>{roleTitle}</span>
            </div>
          </button>

          <span className={`ps-role-chip tone-${roleTone}`}>
            {RoleIcon ? <RoleIcon size={14} /> : null}
            <span>{roleSubtitle}</span>
          </span>
        </div>

        <div className="ps-header-right">
          <button className="ps-util-btn" onClick={() => go('home')} title="Go to Public Homepage">
            <HomeIcon size={15} />
            <span>{te ? 'హోమ్' : 'Public Home'}</span>
          </button>

          <div className="ps-font-group" role="group" aria-label="Font size controls">
            <button type="button" onClick={() => changeFontScale?.(-5)} aria-label="Decrease font size">A-</button>
            <button type="button" className={fontScale === 100 ? 'active' : ''} onClick={() => changeFontScale?.('reset')} aria-label="Reset font size">A</button>
            <button type="button" onClick={() => changeFontScale?.(5)} aria-label="Increase font size">A+</button>
          </div>

          <button className="ps-util-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          <button className="ps-util-btn" onClick={() => setLanguage(te ? 'en' : 'te')} aria-label="Switch language">
            <Globe2 size={15} />
            <span>{te ? 'తెలుగు' : 'English'}</span>
            <ChevronDown size={13} />
          </button>

          <div className="ps-notif-wrap">
            <button
              className="ps-icon-btn"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifications"
            >
              <Bell size={17} />
              {unreadCount > 0 && <span className="ps-notif-badge">{unreadCount}</span>}
            </button>
            {notifOpen && (
              <div className="ps-notif-popover">
                <div className="ps-notif-head">
                  <strong>Notifications ({unreadCount})</strong>
                  <button onClick={markAllNotificationsRead}>Mark read</button>
                </div>
                {notifications.length === 0 ? (
                  <p className="ps-notif-empty">No notifications for this role.</p>
                ) : (
                  notifications.slice(0, 5).map((n) => (
                    <button
                      key={n.id}
                      className={n.read ? 'ps-notif-item' : 'ps-notif-item unread'}
                      onClick={() => {
                        setNotifOpen(false);
                        if (sidebarItems.some((s) => s.id === 'notifications')) {
                          onSelectTab('notifications');
                        }
                      }}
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

          <div className="ps-user-pill" title={session?.email}>
            <span className={`ps-user-dot tone-${roleTone}`} />
            <div>
              <strong>{session?.name?.split(' (')[0] || 'Demo User'}</strong>
              <small>{roleTitle}</small>
            </div>
          </div>
        </div>
      </header>

      <div className="ps-body">
        {/* Role-Specific Sidebar */}
        <aside className={mobileOpen ? `ps-sidebar open tone-${roleTone}` : `ps-sidebar tone-${roleTone}`}>
          <div className="ps-sidebar-head">
            <span className="ps-sidebar-label">{roleTitle.toUpperCase()}</span>
            {session?.mandal && <small>{session.mandal.split(' (')[0]}</small>}
          </div>

          <nav className="ps-nav" aria-label={`${roleTitle} navigation`}>
            {sidebarItems.map((item) => {
              const Icon = item.Icon;
              const isLogout = item.id === 'logout';
              return (
                <button
                  key={item.id}
                  className={
                    isLogout
                      ? 'ps-nav-item logout'
                      : activeTab === item.id
                      ? 'ps-nav-item active'
                      : 'ps-nav-item'
                  }
                  onClick={() => {
                    setMobileOpen(false);
                    if (isLogout) onLogout();
                    else onSelectTab(item.id);
                  }}
                >
                  <span className="ps-nav-icon">
                    <Icon size={17} />
                  </span>
                  <span className="ps-nav-text">{item.label}</span>
                  {item.badge > 0 && <span className="ps-nav-badge">{item.badge}</span>}
                </button>
              );
            })}
          </nav>

          <div className="ps-sidebar-foot">
            <button className="ps-switch-role-btn" onClick={() => go('login')}>
              Switch Role / Login
            </button>
            <span className="ps-demo-foot">DEMO PORTAL · FRONTEND ONLY</span>
          </div>
        </aside>

        {mobileOpen && <div className="ps-backdrop" onClick={() => setMobileOpen(false)} />}

        <main className="ps-main">
          <div className="ps-content">{children}</div>
        </main>
      </div>
    </div>
  );
}
