import React, { useState } from 'react';
import {
  UserPlus,
  Sparkles,
  CheckCircle2,
  Copy,
  Trash2,
  ShieldAlert,
  Ticket,
} from 'lucide-react';
import TeamBadge from './TeamBadge';

const COLOR_SWATCHES = ['#ff5500', '#ffb800', '#38bdf8', '#10b981', '#a855f7', '#ef4444'];
const REGIONS = ['INDIA', 'SEA', 'BRAZIL', 'LATAM', 'MENA', 'EUROPE'];
const MODES = ['Battle Royale Squad', 'Clash Squad (4v4)'];
const ROLES = ['IGL', 'Rusher', 'Sniper', 'Support'];

const EMPTY_PLAYERS = [
  { ign: '', uid: '', role: 'IGL' },
  { ign: '', uid: '', role: 'Rusher' },
  { ign: '', uid: '', role: 'Sniper' },
  { ign: '', uid: '', role: 'Support' },
];

export default function SquadRegistration({
  registeredSquads,
  onRegisterSquad,
  onRemoveSquad,
  onNotify,
}) {
  const [teamName, setTeamName] = useState('');
  const [tag, setTag] = useState('');
  const [region, setRegion] = useState('INDIA');
  const [mode, setMode] = useState('Battle Royale Squad');
  const [color, setColor] = useState('#ff5500');
  const [captainContact, setCaptainContact] = useState('');
  const [players, setPlayers] = useState(EMPTY_PLAYERS);
  const [subPlayer, setSubPlayer] = useState({ ign: '', uid: '', role: 'Support' });
  const [includeSub, setIncludeSub] = useState(false);
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [errors, setErrors] = useState({});
  const [latestPass, setLatestPass] = useState(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState(null);

  const handlePlayerChange = (index, field, value) => {
    setPlayers((prev) =>
      prev.map((p, idx) => (idx === index ? { ...p, [field]: value } : p))
    );
  };

  const fillDemoSquad = () => {
    setTeamName('Crimson Strikers');
    setTag('CRMS');
    setRegion('INDIA');
    setMode('Battle Royale Squad');
    setColor('#ff5500');
    setCaptainContact('crimson_igl#9012');
    setPlayers([
      { ign: 'CRMS_KAZE', uid: '1829304751', role: 'IGL' },
      { ign: 'CRMS_BLITZ', uid: '1829304752', role: 'Rusher' },
      { ign: 'CRMS_EAGLE', uid: '1829304753', role: 'Sniper' },
      { ign: 'CRMS_TANK', uid: '1829304754', role: 'Support' },
    ]);
    setIncludeSub(false);
    setAcceptedRules(true);
    setErrors({});
    onNotify('Demo squad details loaded — ready to submit!');
  };

  const validate = () => {
    const nextErrors = {};
    if (teamName.trim().length < 3) nextErrors.teamName = 'Team name must be at least 3 characters.';
    const cleanTag = tag.trim().toUpperCase();
    if (!/^[A-Z0-9]{2,4}$/.test(cleanTag)) {
      nextErrors.tag = 'Tag must be 2–4 letters or digits.';
    }
    if (captainContact.trim().length < 4) {
      nextErrors.captainContact = 'Enter Discord tag or email for lobby codes.';
    }

    const seenUids = new Set();
    players.forEach((p, idx) => {
      if (p.ign.trim().length < 2) {
        nextErrors[`p_${idx}_ign`] = 'IGN required';
      }
      if (!/^\d{8,12}$/.test(p.uid.trim())) {
        nextErrors[`p_${idx}_uid`] = 'UID must be 8–12 digits';
      } else if (seenUids.has(p.uid.trim())) {
        nextErrors[`p_${idx}_uid`] = 'Duplicate UID';
      } else {
        seenUids.add(p.uid.trim());
      }
    });

    if (includeSub) {
      if (subPlayer.ign.trim().length < 2) nextErrors.sub_ign = 'Sub IGN required';
      if (!/^\d{8,12}$/.test(subPlayer.uid.trim())) {
        nextErrors.sub_uid = 'UID must be 8–12 digits';
      } else if (seenUids.has(subPlayer.uid.trim())) {
        nextErrors.sub_uid = 'Duplicate UID';
      }
    }

    if (!acceptedRules) {
      nextErrors.acceptedRules = 'You must agree to FFWS Anti-Cheat & Mobile-Only rules.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      onNotify('Please fix the highlighted registration fields.', 'warn');
      return;
    }

    const passId = `FF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const roster = includeSub
      ? [...players, { ...subPlayer, role: `${subPlayer.role} (Sub)` }]
      : [...players];

    const newSquad = {
      id: `reg-${Date.now()}`,
      passId,
      teamName: teamName.trim(),
      tag: tag.trim().toUpperCase(),
      region,
      mode,
      color,
      captainContact: captainContact.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      roster,
    };

    onRegisterSquad(newSquad);
    setLatestPass(newSquad);
    setTeamName('');
    setTag('');
    setCaptainContact('');
    setPlayers(EMPTY_PLAYERS);
    setSubPlayer({ ign: '', uid: '', role: 'Support' });
    setIncludeSub(false);
    setAcceptedRules(false);
    setErrors({});
  };

  const copyPass = async (passId) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(passId);
      }
      onNotify(`Copied Qualifier Pass ${passId} to clipboard!`);
    } catch {
      onNotify(`Qualifier Pass ID: ${passId}`);
    }
  };

  return (
    <section className="section-block" id="register-squad">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title display-font">
              <UserPlus size={22} color="#ff5500" />
              TOURNAMENT REGISTRATION // JOIN SQUAD
            </h2>
            <p className="section-subtitle">
              Enter your 4-player Free Fire squad (plus optional substitute) to lock in a slot for
              the FFWS 2026 Open Qualifiers.
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={fillDemoSquad}>
            <Sparkles size={14} color="#ffb800" />
            Auto-Fill Demo Squad
          </button>
        </div>

        <div className="reg-layout">
          <form className="chamfer-card panel-pad" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="teamName">Squad Name</label>
                <input
                  id="teamName"
                  className={`form-control ${errors.teamName ? 'invalid' : ''}`}
                  placeholder="e.g. Phoenix Raiders"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                />
                {errors.teamName && <span className="error-text">{errors.teamName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="teamTag">Clan / Team Tag (2–4 chars)</label>
                <input
                  id="teamTag"
                  maxLength={4}
                  className={`form-control mono-font ${errors.tag ? 'invalid' : ''}`}
                  placeholder="e.g. PHX"
                  value={tag}
                  onChange={(e) => setTag(e.target.value.toUpperCase())}
                />
                {errors.tag && <span className="error-text">{errors.tag}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="region">Server / Region</label>
                <select
                  id="region"
                  className="form-control"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                >
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="mode">Tournament Division</label>
                <select
                  id="mode"
                  className="form-control"
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                >
                  {MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="captainContact">Captain Discord / Email</label>
                <input
                  id="captainContact"
                  className={`form-control ${errors.captainContact ? 'invalid' : ''}`}
                  placeholder="captain#1234 or email"
                  value={captainContact}
                  onChange={(e) => setCaptainContact(e.target.value)}
                />
                {errors.captainContact && (
                  <span className="error-text">{errors.captainContact}</span>
                )}
              </div>

              <div className="form-group">
                <label>Emblem Accent Color</label>
                <div className="color-swatches" style={{ paddingTop: '0.3rem' }}>
                  {COLOR_SWATCHES.map((swatch) => (
                    <button
                      key={swatch}
                      type="button"
                      className={`swatch ${color === swatch ? 'selected' : ''}`}
                      style={{ backgroundColor: swatch }}
                      aria-label={`Select color ${swatch}`}
                      onClick={() => setColor(swatch)}
                    />
                  ))}
                </div>
              </div>

              <div className="form-group full" style={{ marginTop: '0.35rem' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.45rem',
                  }}
                >
                  <label>Active 4-Player Roster (Free Fire UIDs 8–12 digits)</label>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setIncludeSub((v) => !v)}
                  >
                    {includeSub ? 'Remove 5th Sub' : '+ Add 5th Substitute'}
                  </button>
                </div>

                <div style={{ display: 'grid', gap: '0.55rem' }}>
                  {players.map((p, idx) => (
                    <div key={idx} className="roster-slot-card">
                      <div className="form-group">
                        <label htmlFor={`p-ign-${idx}`}>Player {idx + 1} IGN</label>
                        <input
                          id={`p-ign-${idx}`}
                          className={`form-control ${errors[`p_${idx}_ign`] ? 'invalid' : ''}`}
                          placeholder={`Player ${idx + 1} Name`}
                          value={p.ign}
                          onChange={(e) => handlePlayerChange(idx, 'ign', e.target.value)}
                        />
                        {errors[`p_${idx}_ign`] && (
                          <span className="error-text">{errors[`p_${idx}_ign`]}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor={`p-uid-${idx}`}>Free Fire UID</label>
                        <input
                          id={`p-uid-${idx}`}
                          className={`form-control mono-font ${errors[`p_${idx}_uid`] ? 'invalid' : ''}`}
                          placeholder="e.g. 1849203144"
                          value={p.uid}
                          onChange={(e) =>
                            handlePlayerChange(idx, 'uid', e.target.value.replace(/\D/g, ''))
                          }
                        />
                        {errors[`p_${idx}_uid`] && (
                          <span className="error-text">{errors[`p_${idx}_uid`]}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor={`p-role-${idx}`}>Role</label>
                        <select
                          id={`p-role-${idx}`}
                          className="form-control"
                          value={p.role}
                          onChange={(e) => handlePlayerChange(idx, 'role', e.target.value)}
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}

                  {includeSub && (
                    <div className="roster-slot-card" style={{ borderColor: 'rgba(255,184,0,0.35)' }}>
                      <div className="form-group">
                        <label htmlFor="sub-ign">5th Sub IGN</label>
                        <input
                          id="sub-ign"
                          className={`form-control ${errors.sub_ign ? 'invalid' : ''}`}
                          placeholder="Substitute IGN"
                          value={subPlayer.ign}
                          onChange={(e) => setSubPlayer({ ...subPlayer, ign: e.target.value })}
                        />
                        {errors.sub_ign && <span className="error-text">{errors.sub_ign}</span>}
                      </div>
                      <div className="form-group">
                        <label htmlFor="sub-uid">Free Fire UID</label>
                        <input
                          id="sub-uid"
                          className={`form-control mono-font ${errors.sub_uid ? 'invalid' : ''}`}
                          placeholder="e.g. 1849203999"
                          value={subPlayer.uid}
                          onChange={(e) =>
                            setSubPlayer({ ...subPlayer, uid: e.target.value.replace(/\D/g, '') })
                          }
                        />
                        {errors.sub_uid && <span className="error-text">{errors.sub_uid}</span>}
                      </div>
                      <div className="form-group">
                        <label htmlFor="sub-role">Role</label>
                        <select
                          id="sub-role"
                          className="form-control"
                          value={subPlayer.role}
                          onChange={(e) => setSubPlayer({ ...subPlayer, role: e.target.value })}
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group full">
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.55rem',
                    textTransform: 'none',
                    letterSpacing: 'normal',
                    cursor: 'pointer',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={acceptedRules}
                    onChange={(e) => setAcceptedRules(e.target.checked)}
                    style={{ marginTop: '0.2rem', accentColor: '#ff5500' }}
                  />
                  <span>
                    I confirm all players are Lv. 40+ on mobile devices only (no emulators,
                    scripts, or teaming) and agree to FFWS Anti-Cheat verification.
                  </span>
                </label>
                {errors.acceptedRules && (
                  <span className="error-text">{errors.acceptedRules}</span>
                )}
              </div>

              <div className="form-group full" style={{ marginTop: '0.25rem' }}>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <CheckCircle2 size={17} />
                  Submit Squad &amp; Generate Qualifier Pass
                </button>
              </div>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Live Crest Preview */}
            <div className="chamfer-card panel-pad">
              <div
                style={{
                  fontSize: '0.73rem',
                  color: 'var(--text-dim)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  fontWeight: 700,
                  marginBottom: '0.7rem',
                }}
              >
                Live Squad Crest Preview
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.85rem',
                  borderRadius: '8px',
                  background: 'rgba(0,0,0,0.34)',
                  border: `1px solid ${color}55`,
                }}
              >
                <TeamBadge tag={tag || 'FFWS'} color={color} size={52} />
                <div>
                  <div className="display-font" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                    {teamName.trim() || 'YOUR SQUAD NAME'}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    [{tag || 'TAG'}] • {region} • {mode}
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Qualifier Pass */}
            {latestPass && (
              <div
                className="chamfer-card panel-pad"
                style={{ borderColor: 'rgba(16, 185, 129, 0.5)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#34d399', fontWeight: 800 }}>
                  <Ticket size={18} />
                  REGISTRATION CONFIRMED!
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  <strong>{latestPass.teamName}</strong> [{latestPass.tag}] is locked into the{' '}
                  {latestPass.region} {latestPass.mode} bracket.
                </p>
                <div
                  style={{
                    marginTop: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'rgba(0,0,0,0.35)',
                    padding: '0.6rem 0.8rem',
                    borderRadius: '7px',
                    border: '1px dashed rgba(255,184,0,0.45)',
                  }}
                >
                  <span className="mono-font" style={{ color: 'var(--gold)', fontWeight: 800 }}>
                    {latestPass.passId}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => copyPass(latestPass.passId)}
                  >
                    <Copy size={13} />
                    Copy Pass
                  </button>
                </div>
              </div>
            )}

            {/* Registered Squads List */}
            <div className="chamfer-card panel-pad">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                }}
              >
                <div className="display-font" style={{ fontSize: '1.05rem', fontWeight: 800 }}>
                  REGISTERED OPEN SQUADS ({registeredSquads.length})
                </div>
                <span className="region-tag">VERIFIED</span>
              </div>

              {registeredSquads.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem', padding: '0.8rem 0' }}>
                  No squads registered yet. Be the first squad in the bracket!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '380px', overflowY: 'auto' }}>
                  {registeredSquads.map((sq) => (
                    <div
                      key={sq.id}
                      style={{
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '8px',
                        padding: '0.7rem 0.8rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <TeamBadge tag={sq.tag} color={sq.color} size={32} />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                              {sq.teamName} <span style={{ color: 'var(--text-dim)' }}>[{sq.tag}]</span>
                            </div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                              {sq.region} • {sq.mode} •{' '}
                              <span className="mono-font" style={{ color: 'var(--gold)' }}>
                                {sq.passId}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.35rem' }}>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            title="Copy Pass ID"
                            onClick={() => copyPass(sq.passId)}
                          >
                            <Copy size={12} />
                          </button>
                          {confirmRemoveId === sq.id ? (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => {
                                onRemoveSquad(sq.id);
                                setConfirmRemoveId(null);
                              }}
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              title="Withdraw Squad"
                              onClick={() => setConfirmRemoveId(sq.id)}
                            >
                              <Trash2 size={12} color="#f87171" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.35rem',
                          marginTop: '0.5rem',
                        }}
                      >
                        {sq.roster.map((member, i) => (
                          <span
                            key={`${sq.id}-${i}`}
                            style={{
                              fontSize: '0.71rem',
                              background: 'rgba(255,255,255,0.04)',
                              padding: '0.16rem 0.45rem',
                              borderRadius: '4px',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {member.ign} ({member.role})
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  marginTop: '0.85rem',
                  fontSize: '0.74rem',
                  color: 'var(--text-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <ShieldAlert size={14} color="#ffb800" />
                Room IDs &amp; passwords are sent 20 mins before kickoff.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
