import React, { useState } from 'react';
import { Radio, Crosshair, MapPin, Play, Pause, Zap, Award } from 'lucide-react';
import { SCORING_RULES } from '../data/esportsData';

export default function LiveMatchCenter({
  matches,
  killFeed,
  liveSimOn,
  onToggleLiveSim,
  onTriggerTick,
}) {
  const [selectedMatchId, setSelectedMatchId] = useState('m4');
  const activeMatch = matches.find((m) => m.id === selectedMatchId) || matches[3];

  return (
    <section className="section-block" id="live-center">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title display-font">
              <Radio size={22} color="#ff5500" />
              LIVE MATCH CENTER &amp; KILL FEED
            </h2>
            <p className="section-subtitle">
              Track map-by-map results across Bermuda, Purgatory, and Kalahari with real-time
              elimination telemetry.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${liveSimOn ? 'btn-primary' : 'btn-ghost'}`}
              onClick={onToggleLiveSim}
            >
              {liveSimOn ? <Pause size={14} /> : <Play size={14} />}
              {liveSimOn ? 'Live Sim: ON' : 'Live Sim: OFF'}
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={onTriggerTick}>
              <Zap size={14} color="#ffb800" />
              Simulate Elimination
            </button>
          </div>
        </div>

        <div className="match-tabs">
          {matches.map((match) => (
            <button
              key={match.id}
              type="button"
              className={`match-tab ${match.id === activeMatch.id ? 'active' : ''}`}
              onClick={() => setSelectedMatchId(match.id)}
            >
              <MapPin size={14} />
              <span>
                {match.label}: {match.map}
              </span>
              {match.status === 'LIVE' ? (
                <span className="live-badge crimson" style={{ padding: '0.1rem 0.45rem' }}>
                  <span className="pulse-dot" />
                  LIVE
                </span>
              ) : (
                <span style={{ fontSize: '0.7rem', color: 'var(--gold)' }}>
                  ★ {match.booyahTag}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="match-center-grid">
          <div className="chamfer-card panel-pad">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap',
                marginBottom: '0.85rem',
              }}
            >
              <div>
                <div className="display-font" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                  {activeMatch.label} — {activeMatch.map.toUpperCase()}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {activeMatch.summary}
                </div>
              </div>
              <span className="tag-chip">
                <Award size={13} />
                {activeMatch.status === 'LIVE' ? 'IN PROGRESS' : `BOOYAH: ${activeMatch.booyahTag}`}
              </span>
            </div>

            <div className="map-telemetry" style={{ marginBottom: '1rem' }}>
              <div className="telemetry-cell">
                <small>Winner / Leader</small>
                <strong style={{ color: 'var(--gold)' }}>{activeMatch.booyahTeam}</strong>
              </div>
              <div className="telemetry-cell">
                <small>Match MVP</small>
                <strong>{activeMatch.mvp}</strong>
              </div>
              <div className="telemetry-cell">
                <small>Total Elims / Time</small>
                <strong className="mono-font">
                  {activeMatch.totalKills} • {activeMatch.duration}
                </strong>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                fontWeight: 700,
                marginBottom: '0.5rem',
              }}
            >
              Top Match Placements
            </div>

            <div style={{ display: 'grid', gap: '0.45rem' }}>
              {activeMatch.topPlacements.map((row) => (
                <div
                  key={row.tag}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.55rem 0.78rem',
                    borderRadius: '7px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className={`rank-num r${row.rank <= 3 ? row.rank : ''}`}>#{row.rank}</span>
                    <span style={{ fontWeight: 700 }}>{row.team}</span>
                    <span className="region-tag">{row.tag}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.83rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>
                      <strong style={{ color: '#fff' }}>{row.kills}</strong> Elims
                    </span>
                    <span className="mono-font" style={{ color: 'var(--gold)', fontWeight: 800 }}>
                      +{row.pts} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="chamfer-card panel-pad">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.8rem',
              }}
            >
              <div className="display-font" style={{ fontSize: '1.05rem', fontWeight: 800 }}>
                <Crosshair
                  size={16}
                  color="#ff5500"
                  style={{ verticalAlign: 'text-bottom', marginRight: '0.4rem' }}
                />
                LIVE KILL FEED (MATCH 4)
              </div>
              <span className="mono-font" style={{ fontSize: '0.74rem', color: '#34d399' }}>
                {killFeed.length} events
              </span>
            </div>

            <div className="kill-feed-list">
              {killFeed.map((ev) => (
                <div key={ev.id} className={`kill-feed-item ${ev.type}`}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.12rem' }}>
                    <div>
                      <strong style={{ color: '#ff8c42' }}>{ev.killer}</strong>{' '}
                      <span style={{ color: 'var(--text-dim)' }}>eliminated</span>{' '}
                      <strong style={{ color: '#e2e8f0' }}>{ev.victim}</strong>
                    </div>
                    <div style={{ fontSize: '0.71rem', color: 'var(--text-dim)' }}>
                      [{ev.killerTag}] vs [{ev.victimTag}] • {ev.time}
                    </div>
                  </div>
                  <span className="weapon-pill mono-font">{ev.weapon}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '1rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--text-dim)',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  marginBottom: '0.45rem',
                }}
              >
                FFWS Scoring Matrix
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {SCORING_RULES.map((rule) => (
                  <span
                    key={rule.place}
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.22rem 0.5rem',
                      borderRadius: '5px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {rule.place}: <strong style={{ color: 'var(--gold)' }}>{rule.pts}</strong>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
