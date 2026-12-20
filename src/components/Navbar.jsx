import React from 'react';
import { Flame, Radio, Trophy, UserPlus, ShieldCheck } from 'lucide-react';

export default function Navbar({
  activeView,
  onSelectView,
  registeredCount,
  liveSimOn,
  viewers,
}) {
  return (
    <>
      <div className="ticker-bar">
        <div className="container ticker-inner">
          <div className="ticker-items">
            <span className="live-badge crimson">
              <span className="pulse-dot" />
              LIVE: MATCH 4 — BERMUDA
            </span>
            <span className="ticker-pill">
              <Radio size={13} color="#ff5500" />
              Safe Zone: <strong>Phase 5 Shrinking (Peak)</strong>
            </span>
            <span className="ticker-pill">
              <Trophy size={13} color="#ffb800" />
              Prize Pool: <strong>$1,000,000 USD</strong>
            </span>
            <span className="ticker-pill">
              <ShieldCheck size={13} color="#34d399" />
              Open Qualifier Squads: <strong>{registeredCount} Registered</strong>
            </span>
          </div>
          <div className="ticker-pill mono-font">
            <span>{viewers.toLocaleString()} watching</span>
            {liveSimOn && <span style={{ color: '#34d399' }}>• AUTO-SYNC</span>}
          </div>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <div
            className="brand"
            role="button"
            tabIndex={0}
            onClick={() => onSelectView('all')}
            onKeyDown={(e) => e.key === 'Enter' && onSelectView('all')}
          >
            <div className="brand-mark">
              <Flame size={21} strokeWidth={2.5} />
            </div>
            <div className="brand-text">
              <span className="brand-title display-font">FFWS // BOOYAH ARENA</span>
              <span className="brand-sub">Free Fire Esports Championship</span>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="Primary Navigation">
            <button
              type="button"
              className={`nav-tab ${activeView === 'all' ? 'active' : ''}`}
              onClick={() => onSelectView('all')}
            >
              <Flame size={15} />
              Overview
            </button>
            <button
              type="button"
              className={`nav-tab ${activeView === 'standings' ? 'active' : ''}`}
              onClick={() => onSelectView('standings')}
            >
              <Trophy size={15} />
              Live & Standings
            </button>
            <button
              type="button"
              className={`nav-tab ${activeView === 'register' ? 'active' : ''}`}
              onClick={() => onSelectView('register')}
            >
              <UserPlus size={15} />
              Register Squad
            </button>
          </nav>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onSelectView('register')}
          >
            <UserPlus size={15} />
            Join Qualifiers
          </button>
        </div>
      </header>
    </>
  );
}
