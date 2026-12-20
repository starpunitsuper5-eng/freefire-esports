import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Flame, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  INITIAL_TEAMS,
  MATCHES,
  INITIAL_KILL_FEED,
  SIM_EVENTS_POOL,
  INITIAL_REGISTERED_SQUADS,
} from './data/esportsData';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import LiveMatchCenter from './components/LiveMatchCenter';
import LeaderboardTable from './components/LeaderboardTable';
import SquadRegistration from './components/SquadRegistration';
import TeamModal from './components/TeamModal';

const STORAGE_KEY = 'ffws_registered_squads_v1';

export default function App() {
  const [activeView, setActiveView] = useState('all');
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [matches, setMatches] = useState(MATCHES);
  const [killFeed, setKillFeed] = useState(INITIAL_KILL_FEED);
  const [liveSimOn, setLiveSimOn] = useState(false);
  const [simIndex, setSimIndex] = useState(0);
  const [viewers, setViewers] = useState(148420);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [toasts, setToasts] = useState([]);

  const [registeredSquads, setRegisteredSquads] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors inside restricted sandboxes
    }
    return INITIAL_REGISTERED_SQUADS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(registeredSquads));
    } catch {
      // Ignore storage errors
    }
  }, [registeredSquads]);

  const pushToast = useCallback((message, tone = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const triggerLiveTick = useCallback(() => {
    const eventTemplate = SIM_EVENTS_POOL[simIndex % SIM_EVENTS_POOL.length];
    const now = new Date();
    const timeStr = `${String(now.getMinutes()).padStart(2, '0')}:${String(
      now.getSeconds()
    ).padStart(2, '0')}`;

    const newEvent = {
      id: `kf-${Date.now()}`,
      time: timeStr,
      ...eventTemplate,
    };

    setKillFeed((prev) => [newEvent, ...prev.slice(0, 14)]);
    setSimIndex((i) => i + 1);
    setViewers((v) => v + Math.floor(Math.random() * 180 + 40));

    setTeams((prev) =>
      prev.map((team) => {
        if (team.tag === eventTemplate.killerTag) {
          return { ...team, kills: team.kills + 1 };
        }
        if (team.tag === eventTemplate.victimTag && team.playersAlive > 1) {
          return { ...team, playersAlive: team.playersAlive - 1 };
        }
        return team;
      })
    );

    setMatches((prev) =>
      prev.map((m) =>
        m.id === 'm4'
          ? {
              ...m,
              totalKills: m.totalKills + 1,
              topPlacements: m.topPlacements.map((p) =>
                p.tag === eventTemplate.killerTag
                  ? { ...p, kills: p.kills + 1, pts: p.pts + 1 }
                  : p
              ),
            }
          : m
      )
    );
  }, [simIndex]);

  useEffect(() => {
    if (!liveSimOn) return undefined;
    const timer = setInterval(() => {
      triggerLiveTick();
    }, 3200);
    return () => clearInterval(timer);
  }, [liveSimOn, triggerLiveTick]);

  const sortedTopTeams = useMemo(() => {
    return [...teams]
      .sort((a, b) => b.placementPts + b.kills - (a.placementPts + a.kills))
      .slice(0, 3);
  }, [teams]);

  const aliveSquadsCount = useMemo(
    () => teams.filter((t) => t.aliveInLive).length,
    [teams]
  );

  const alivePlayersCount = useMemo(
    () => teams.reduce((sum, t) => sum + (t.aliveInLive ? t.playersAlive : 0), 0),
    [teams]
  );

  const handleRegisterSquad = (newSquad) => {
    setRegisteredSquads((prev) => [newSquad, ...prev]);
    pushToast(`Squad "${newSquad.teamName}" registered! Pass: ${newSquad.passId}`);
  };

  const handleRemoveSquad = (id) => {
    setRegisteredSquads((prev) => prev.filter((s) => s.id !== id));
    pushToast('Squad registration withdrawn.', 'warn');
  };

  const scrollToSection = (view, elementId) => {
    setActiveView(view);
    if (elementId) {
      setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  return (
    <div className="tactical-grid-bg" style={{ minHeight: '100vh' }}>
      <Navbar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        registeredCount={registeredSquads.length}
        liveSimOn={liveSimOn}
        viewers={viewers}
      />

      {activeView === 'all' && (
        <HeroBanner
          topTeams={sortedTopTeams}
          aliveSquadsCount={aliveSquadsCount}
          alivePlayersCount={alivePlayersCount}
          registeredCount={registeredSquads.length}
          onJumpStandings={() => scrollToSection('all', 'live-center')}
          onJumpRegister={() => scrollToSection('all', 'register-squad')}
          onInspectTeam={setSelectedTeam}
        />
      )}

      {(activeView === 'all' || activeView === 'standings') && (
        <>
          <LiveMatchCenter
            matches={matches}
            killFeed={killFeed}
            liveSimOn={liveSimOn}
            onToggleLiveSim={() => {
              setLiveSimOn((v) => !v);
              pushToast(
                !liveSimOn
                  ? 'Live Match Simulation enabled — scores updating!'
                  : 'Live Match Simulation paused.'
              );
            }}
            onTriggerTick={triggerLiveTick}
          />
          <LeaderboardTable teams={teams} onInspectTeam={setSelectedTeam} />
        </>
      )}

      {(activeView === 'all' || activeView === 'register') && (
        <SquadRegistration
          registeredSquads={registeredSquads}
          onRegisterSquad={handleRegisterSquad}
          onRemoveSquad={handleRemoveSquad}
          onNotify={pushToast}
        />
      )}

      <footer className="footer">
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.8rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Flame size={16} color="#ff5500" />
            <strong style={{ color: 'var(--text-main)' }}>FFWS // BOOYAH ARENA</strong>
            <span>• Free Fire Esports Hub 2026</span>
          </div>
          <div style={{ color: 'var(--text-muted)' }}>
            Created by <strong style={{ color: 'var(--gold)' }}>Mrinal Krishna Nath</strong> •
            Mobile-Only Fair Play
          </div>
        </div>
      </footer>

      <TeamModal team={selectedTeam} onClose={() => setSelectedTeam(null)} />

      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast-item">
            {t.tone === 'warn' ? (
              <AlertTriangle size={17} color="#ffb800" style={{ flexShrink: 0, marginTop: 1 }} />
            ) : (
              <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: 1 }} />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
