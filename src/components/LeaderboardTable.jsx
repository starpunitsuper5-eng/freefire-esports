import React, { useMemo, useState } from 'react';
import { Trophy, Search, ArrowUpDown, Users } from 'lucide-react';
import TeamBadge from './TeamBadge';

const REGIONS = ['ALL', 'INDIA', 'SEA', 'BR', 'LATAM'];

export default function LeaderboardTable({ teams, onInspectTeam }) {
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('total');

  const sortedTeams = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...teams]
      .filter((t) => (regionFilter === 'ALL' ? true : t.region === regionFilter))
      .filter((t) =>
        q ? t.name.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q) : true
      )
      .sort((a, b) => {
        if (sortBy === 'kills') return b.kills - a.kills;
        if (sortBy === 'booyahs') return b.booyahs - a.booyahs;
        if (sortBy === 'placement') return b.placementPts - a.placementPts;
        return b.placementPts + b.kills - (a.placementPts + a.kills);
      });
  }, [teams, regionFilter, query, sortBy]);

  return (
    <section className="section-block" id="leaderboard">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title display-font">
              <Trophy size={22} color="#ffb800" />
              OVERALL STANDINGS &amp; TEAM LEADERBOARD
            </h2>
            <p className="section-subtitle">
              Top 6 squads advance to the Global Championship Stage. Click any squad to view player
              rosters, K/D, and headshot stats.
            </p>
          </div>
          <span className="tag-chip">
            <Users size={13} />
            Top 6 Qualification Cutoff
          </span>
        </div>

        <div className="controls-bar">
          <div className="filter-pills" role="group" aria-label="Filter by region">
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                className={`filter-pill ${regionFilter === region ? 'active' : ''}`}
                onClick={() => setRegionFilter(region)}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search team name or tag..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table className="standings-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Squad</th>
                <th>Region</th>
                <th>Matches</th>
                <th className="sortable" onClick={() => setSortBy('booyahs')}>
                  Booyahs <ArrowUpDown size={11} style={{ verticalAlign: 'middle' }} />
                </th>
                <th className="sortable" onClick={() => setSortBy('placement')}>
                  Place Pts <ArrowUpDown size={11} style={{ verticalAlign: 'middle' }} />
                </th>
                <th className="sortable" onClick={() => setSortBy('kills')}>
                  Kills <ArrowUpDown size={11} style={{ verticalAlign: 'middle' }} />
                </th>
                <th className="sortable" onClick={() => setSortBy('total')}>
                  Total Pts <ArrowUpDown size={11} style={{ verticalAlign: 'middle' }} />
                </th>
                <th>Match 4 Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedTeams.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                    No squads match your filter.
                  </td>
                </tr>
              ) : (
                sortedTeams.map((team, idx) => {
                  const totalPts = team.placementPts + team.kills;
                  const isTopSix = idx < 6 && regionFilter === 'ALL' && !query.trim();
                  const showCutoff = idx === 5 && regionFilter === 'ALL' && !query.trim();

                  return (
                    <tr
                      key={team.id}
                      className={showCutoff ? 'cutoff-row' : ''}
                      onClick={() => onInspectTeam(team)}
                    >
                      <td>
                        <span className={`rank-num r${idx < 3 ? idx + 1 : ''}`}>{idx + 1}</span>
                      </td>
                      <td>
                        <div className="team-cell">
                          <TeamBadge tag={team.tag} color={team.color} size={34} />
                          <div>
                            <div style={{ fontWeight: 700 }}>{team.name}</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                              {team.group} • [{team.tag}]
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="region-tag">{team.region}</span>
                      </td>
                      <td className="mono-font">{team.matches}</td>
                      <td className="mono-font" style={{ color: team.booyahs > 0 ? 'var(--gold)' : 'var(--text-muted)', fontWeight: 700 }}>
                        {team.booyahs}
                      </td>
                      <td className="mono-font">{team.placementPts}</td>
                      <td className="mono-font" style={{ color: '#ff8c42', fontWeight: 700 }}>
                        {team.kills}
                      </td>
                      <td className="mono-font" style={{ fontSize: '1.02rem', fontWeight: 800, color: '#fff' }}>
                        {totalPts}
                      </td>
                      <td>
                        {team.aliveInLive ? (
                          <span className="status-pill qualified">
                            <span className="pulse-dot" />
                            ALIVE ({team.playersAlive}/4)
                          </span>
                        ) : isTopSix ? (
                          <span className="status-pill contender">QUALIFY ZONE</span>
                        ) : (
                          <span className="status-pill danger">ELIMINATED</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
