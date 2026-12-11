'use client';

import React, { useState, useEffect } from 'react';
import { Swords, MapPin } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { useStore } from '../../store/useStore';
import { usePlayerData } from '../../lib/usePlayerData';
import { gameAudio, triggerGameHaptic } from '../../lib/gameAudioAndHaptics';

export default function WinProbabilityPage() {
  const { players } = usePlayerData();
  const [teamA, setTeamA] = useState<string[]>([]);
  const [teamB, setTeamB] = useState<string[]>([]);
  const [venue, setVenue] = useState('Mumbai');
  const [probability, setProbability] = useState<{
    team_a_win_prob: number;
    team_b_win_prob: number;
    key_matchups: string[];
  } | null>(null);

  const venues = ['Chennai', 'Mumbai', 'Kolkata', 'Hyderabad', 'Bengaluru', 'Delhi', 'Jaipur', 'Lucknow', 'Ahmedabad', 'Dharamsala'];
  const { mySquad } = useStore();

  useEffect(() => {
    if (players.length > 0 && teamA.length === 0) {
      if (mySquad && mySquad.length > 0) {
        const squadIds = mySquad.map((p: any) => String(p.player_id || p.id)).slice(0, 11);
        setTeamA(squadIds);
      } else {
        setTeamA(players.slice(0, 11).map((p) => p.player_id));
      }
      if (teamB.length === 0 && players.length >= 22) {
        setTeamB(players.slice(11, 22).map((p) => p.player_id));
      }
    }
  }, [players, mySquad, teamA.length, teamB.length]);

  const calculateWinProb = () => {
    const aPlayers = players.filter((p) => teamA.includes(p.player_id));
    const bPlayers = players.filter((p) => teamB.includes(p.player_id));

    const avgPowerA = aPlayers.reduce((sum, p) => sum + p.Power_Index, 0) / Math.max(1, aPlayers.length);
    const avgPowerB = bPlayers.reduce((sum, p) => sum + p.Power_Index, 0) / Math.max(1, bPlayers.length);

    const spinFriendly = venue === 'Chennai' || venue === 'Lucknow' || venue === 'Kolkata';
    const paceBonusA = aPlayers.filter((p) => p.role === 'BOWL').length * (spinFriendly ? 0.6 : 1.0);
    const paceBonusB = bPlayers.filter((p) => p.role === 'BOWL').length * (spinFriendly ? 0.6 : 1.0);

    const scoreA = avgPowerA + paceBonusA;
    const scoreB = avgPowerB + paceBonusB;
    const diff = scoreA - scoreB;
    const probA = Math.min(88, Math.max(12, 50 + diff * 2.2));
    const probB = 100 - probA;

    const topA = [...aPlayers].sort((x, y) => y.Power_Index - x.Power_Index)[0];
    const topB = [...bPlayers].sort((x, y) => y.Power_Index - x.Power_Index)[0];

    setProbability({
      team_a_win_prob: probA,
      team_b_win_prob: probB,
      key_matchups: [
        topA ? `Team A key threat: ${topA.name} (PI ${Math.round(topA.Power_Index)})` : 'Select players for Team A',
        topB ? `Team B key threat: ${topB.name} (PI ${Math.round(topB.Power_Index)})` : 'Select players for Team B',
        `Venue conditions: ${venue} favors ${spinFriendly ? 'spinners and tactical batting' : 'pace and boundary hitters'}.`,
      ],
    });
    gameAudio.playConfettiFanfare();
    triggerGameHaptic('heavy');
  };

  const togglePlayer = (teamIds: string[], setTeamIds: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    gameAudio.playUiTap('light');
    triggerGameHaptic('light');
    if (teamIds.includes(id)) {
      setTeamIds(teamIds.filter((pid) => pid !== id));
    } else if (teamIds.length < 11) {
      setTeamIds([...teamIds, id]);
    }
  };

  const chartData = probability
    ? [
        { name: 'Team A', value: probability.team_a_win_prob },
        { name: 'Team B', value: probability.team_b_win_prob },
      ]
    : [];

  return (
    <div className="min-h-screen bg-transparent text-white px-4 sm:px-6 safe-page-top pb-16">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="p-5 sm:p-7 rounded-2xl bg-slate-900/90 border border-white/15 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 w-full">
            <h2 className="text-base sm:text-lg font-display font-black text-amber-400 mb-3 text-center scoreboard-text">
              TEAM A SQUAD ({teamA.length}/11)
            </h2>
            <div className="h-56 overflow-y-auto bg-slate-950/80 rounded-xl p-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 border border-white/10">
              {players.map((p) => {
                const selected = teamA.includes(p.player_id);
                return (
                  <div
                    key={p.player_id}
                    onClick={() => togglePlayer(teamA, setTeamA, p.player_id)}
                    className={`p-2 rounded-lg cursor-pointer text-xs flex justify-between items-center transition-colors ${
                      selected ? 'bg-amber-500 text-slate-950 font-bold' : 'hover:bg-white/10 text-slate-300 bg-slate-900/60'
                    }`}
                  >
                    <span className="truncate">{p.name}</span>
                    <span className="text-[10px] opacity-75 ml-1 font-mono">{p.role}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 shrink-0 w-full md:w-auto">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-white/15 w-full md:w-48">
              <label className="flex items-center gap-1.5 mb-1.5 text-xs text-slate-400 font-semibold">
                <MapPin size={14} className="text-amber-400" /> Match Venue
              </label>
              <select
                className="w-full bg-slate-900 border border-white/15 rounded-lg p-2 text-xs text-white font-bold outline-none"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
              >
                {venues.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-3xl font-display font-black text-slate-500 scoreboard-text">VS</div>

            <button
              type="button"
              onClick={calculateWinProb}
              disabled={teamA.length < 1 || teamB.length < 1}
              className="w-full md:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl game-tap flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-lg"
            >
              <Swords size={16} /> Calculate Odds
            </button>
          </div>

          <div className="flex-1 w-full">
            <h2 className="text-base sm:text-lg font-display font-black text-emerald-400 mb-3 text-center scoreboard-text">
              TEAM B SQUAD ({teamB.length}/11)
            </h2>
            <div className="h-56 overflow-y-auto bg-slate-950/80 rounded-xl p-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 border border-white/10">
              {players.map((p) => {
                const selected = teamB.includes(p.player_id);
                return (
                  <div
                    key={p.player_id}
                    onClick={() => togglePlayer(teamB, setTeamB, p.player_id)}
                    className={`p-2 rounded-lg cursor-pointer text-xs flex justify-between items-center transition-colors ${
                      selected ? 'bg-emerald-500 text-slate-950 font-bold' : 'hover:bg-white/10 text-slate-300 bg-slate-900/60'
                    }`}
                  >
                    <span className="truncate">{p.name}</span>
                    <span className="text-[10px] opacity-75 ml-1 font-mono">{p.role}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {probability && (
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-white/15 flex flex-col md:flex-row items-center gap-8 shadow-xl animate-scale-in">
            <div className="w-56 h-56 relative shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={80} paddingAngle={4}>
                    <Cell fill="#f59e0b" />
                    <Cell fill="#10b981" />
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center font-display text-xl font-black">
                <span>{probability.team_a_win_prob.toFixed(0)}%</span>
                <span className="text-[11px] text-gray-400 font-sans font-semibold">Team A Odds</span>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <h3 className="text-lg font-black text-amber-400 font-display uppercase">Match Prediction Summary</h3>
              <p className="text-xs sm:text-sm text-gray-300">
                Win projection based on squad Power Index, bowling balance, and {venue} pitch conditions.
              </p>
              <div className="space-y-1.5">
                <span className="text-[11px] uppercase font-bold text-gray-400 block">Key Matchups:</span>
                {probability.key_matchups.map((m, i) => (
                  <div key={i} className="text-xs text-gray-200">
                    • {m}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
