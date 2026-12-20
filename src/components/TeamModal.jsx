import React from 'react';
import { X, Shield, Crosshair, Flame } from 'lucide-react';
import TeamBadge from './TeamBadge';

export default function TeamModal({ team, onClose }) {
  if (!team) return null;
  const totalPts = team.placementPts + team.kills;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${team.name} roster`}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <TeamBadge tag={team.tag} color={team.color} size={46} />
            <div>
              <div className="display-font" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                {team.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Tag: [{team.tag}] • {team.region} • {team.group}
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="map-telemetry" style={{ marginTop: '1rem' }}>
          <div className="telemetry-cell">
            <small>Total Points</small>
            <strong className="mono-font" style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>
              {totalPts} PTS
            </strong>
          </div>
          <div className="telemetry-cell">
            <small>Eliminations</small>
            <strong className="mono-font" style={{ color: '#ff7b00', fontSize: '1.2rem' }}>
              {team.kills} KILLS
            </strong>
          </div>
          <div className="telemetry-cell">
            <small>Booyahs!</small>
            <strong className="mono-font" style={{ color: '#34d399', fontSize: '1.2rem' }}>
              {team.booyahs} WINS
            </strong>
          </div>
        </div>

        <div style={{ marginTop: '1.1rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'var(--text-dim)',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              fontWeight: 700,
            }}
          >
            <span>
              <Shield size={13} style={{ verticalAlign: 'text-bottom', marginRight: '0.3rem' }} />
              Official Pro Roster
            </span>
            <span>Recent Form: {team.streak.join(' • ')}</span>
          </div>

          <div className="player-grid">
            {team.roster.map((player) => (
              <div key={player.uid} className="player-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.35rem',
                  }}
                >
                  <strong style={{ fontSize: '0.95rem' }}>{player.ign}</strong>
                  <span className="tag-chip" style={{ fontSize: '0.68rem', padding: '0.12rem 0.45rem' }}>
                    {player.role}
                  </span>
                </div>
                <div className="mono-font" style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                  UID: {player.uid}
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '0.55rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>
                    <Crosshair size={12} style={{ verticalAlign: 'middle' }} /> K/D:{' '}
                    <strong style={{ color: '#fff' }}>{player.kd}</strong>
                  </span>
                  <span>
                    HS: <strong style={{ color: 'var(--gold)' }}>{player.hs}</strong>
                  </span>
                  <span>
                    <Flame size={12} style={{ verticalAlign: 'middle', color: '#ff5500' }} />{' '}
                    {player.weapon}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
