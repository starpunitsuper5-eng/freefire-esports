import React from 'react';
import { Trophy, UserPlus, Radio, Crosshair, ChevronRight } from 'lucide-react';
import TeamBadge from './TeamBadge';

export default function HeroBanner({
  topTeams,
  aliveSquadsCount,
  alivePlayersCount,
  registeredCount,
  onJumpStandings,
  onJumpRegister,
  onInspectTeam,
}) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-main">
          <div>
            <div className="hero-eyebrow">
              <span className="tag-chip">FFWS 2026 // APEX GRAND FINALS</span>
              <span className="live-badge">
                <span className="pulse-dot" />
                MATCHDAY 2 LIVE
              </span>
              <span
                className="tag-chip"
                style={{
                  background: 'rgba(255, 85, 0, 0.14)',
                  borderColor: 'rgba(255, 85, 0, 0.4)',
                  color: '#ff944d',
                }}
              >
                Created by Mrinal Krishna Nath
              </span>
            </div>
            <h1 className="hero-title display-font">
              DROP. CLASH. CLAIM THE <span>BOOYAH!</span>
            </h1>
            <p className="hero-desc" style={{ marginTop: '0.7rem' }}>
              Follow live Free Fire Battle Royale &amp; Clash Squad standings, real-time elimination
              telemetry, pro squad rosters, and register your 4-player squad for the 2026 Open
              Qualifiers.
            </p>
          </div>

          <div className="hero-stats-row">
            <div className="stat-box">
              <div className="stat-label">Prize Pool</div>
              <div className="stat-val accent display-font">$1,000,000</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Finals Teams</div>
              <div className="stat-val display-font">10 Pro Squads</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Maps</div>
              <div className="stat-val display-font">BRM • PUR • KAL</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Open Qualifiers</div>
              <div className="stat-val display-font">{registeredCount} Squads</div>
            </div>
          </div>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={onJumpStandings}>
              <Trophy size={17} />
              Live Scores &amp; Standings
            </button>
            <button type="button" className="btn btn-gold" onClick={onJumpRegister}>
              <UserPlus size={17} />
              Register Your Squad
            </button>
          </div>
        </div>

        <aside className="chamfer-card hero-live-card">
          <div>
            <div className="live-card-header">
              <div>
                <div className="display-font" style={{ fontSize: '1.05rem', fontWeight: 800 }}>
                  MATCH 4 // BERMUDA HUD
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Peak Final Circle • Booyah = 12 pts
                </div>
              </div>
              <span className="live-badge crimson">
                <Radio size={12} />
                LIVE
              </span>
            </div>

            <div className="map-telemetry" style={{ marginTop: '0.9rem' }}>
              <div className="telemetry-cell">
                <small>Squads Alive</small>
                <strong className="mono-font" style={{ color: '#34d399' }}>
                  {aliveSquadsCount} / 10
                </strong>
              </div>
              <div className="telemetry-cell">
                <small>Players Alive</small>
                <strong className="mono-font" style={{ color: '#ffb800' }}>
                  {alivePlayersCount} / 40
                </strong>
              </div>
              <div className="telemetry-cell">
                <small>Zone Phase</small>
                <strong className="mono-font" style={{ color: '#ff7b00' }}>
                  5 / 6
                </strong>
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.5rem',
                fontSize: '0.75rem',
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                fontWeight: 700,
              }}
            >
              <span>Top Championship Contenders</span>
              <span>Total Pts</span>
            </div>

            <div className="mini-leaders">
              {topTeams.map((team, idx) => {
                const total = team.placementPts + team.kills;
                return (
                  <div
                    key={team.id}
                    className="mini-leader-row"
                    role="button"
                    tabIndex={0}
                    onClick={() => onInspectTeam(team)}
                    onKeyDown={(e) => e.key === 'Enter' && onInspectTeam(team)}
                  >
                    <div className="mini-leader-left">
                      <span className={`rank-num r${idx + 1}`}>{idx + 1}</span>
                      <TeamBadge tag={team.tag} color={team.color} size={30} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{team.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {team.booyahs} Booyah • {team.kills} Kills
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span
                        className="mono-font"
                        style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--gold)' }}
                      >
                        {total}
                      </span>
                      <ChevronRight size={14} color="#64748b" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '0.7rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Crosshair size={13} color="#ff5500" />
              Click any team to inspect full roster
            </span>
            <span className="mono-font" style={{ color: '#ff7b00' }}>
              1 KILL = 1 PT
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
