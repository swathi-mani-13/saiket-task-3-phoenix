import React from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  CalendarClock,
  CheckCircle2,
  Settings,
  X,
} from 'lucide-react';
import { PhoenixEmblem } from './PhoenixEmblem';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
  { id: 'today', label: 'Today', icon: CalendarDays },
  { id: 'upcoming', label: 'Upcoming', icon: CalendarClock },
  { id: 'completed', label: 'Completed', icon: CheckCircle2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({
  activeNav,
  onSelectNav,
  counts,
  mobileOpen,
  onCloseMobile,
}) {
  const handleSelect = (id) => {
    onSelectNav(id);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}
        aria-label="Primary Navigation"
      >
        <div className="sidebar-brand">
          <PhoenixEmblem size={36} />
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">PHOENIX</span>
            <span className="sidebar-brand-tag">RISE. ORGANISE. ACHIEVE.</span>
          </div>
          {mobileOpen && (
            <button
              type="button"
              className="task-icon-btn"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              style={{ marginLeft: 'auto' }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            const badgeCount = counts[item.id];

            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-nav-item ${isActive ? 'sidebar-nav-item--active' : ''}`}
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="sidebar-nav-left">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </span>
                {typeof badgeCount === 'number' && (
                  <span className="sidebar-nav-badge">{badgeCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div>Saiket Systems Internship</div>
          <div style={{ color: 'var(--gold-antique)', marginTop: 2 }}>
            Task 3 &bull; React.js
          </div>
        </div>
      </aside>
    </>
  );
}
