'use client'

import { useEffect, useState } from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Search } from 'lucide-react'
import { usePlayerData, Player } from '../../lib/usePlayerData'
import { gameAudio, triggerGameHaptic } from '../../lib/gameAudioAndHaptics'

const getRoleColorHex = (role: string) => {
  switch (role) {
    case 'BAT': return '#38bdf8'
    case 'BOWL': return '#fb7185'
    case 'AR': return '#fbbf24'
    case 'WK': return '#34d399'
    default: return '#fbbf24'
  }
}

export default function ComparePlayers() {
  const { players } = usePlayerData()
  const [playerA, setPlayerA] = useState<Player | null>(null)
  const [playerB, setPlayerB] = useState<Player | null>(null)
  const [searchA, setSearchA] = useState('')
  const [searchB, setSearchB] = useState('')

  useEffect(() => {
    if (players.length > 1 && (!playerA || !playerB)) {
      const sorted = [...players].sort((a, b) => b.Power_Index - a.Power_Index)
      setPlayerA(sorted[0])
      setPlayerB(sorted[1])
    }
  }, [players, playerA, playerB])

  const normalizeScore = (val: number | null | undefined, max: number, inverse = false) => {
    if (val === null || val === undefined) return 10
    let score = (val / max) * 100
    if (inverse) {
      score = 100 - score
    }
    return Math.max(10, Math.min(100, score))
  }

  const chartData = [
    {
      metric: 'Power Index',
      TeamA: playerA ? normalizeScore(playerA.Power_Index, 100) : 0,
      TeamB: playerB ? normalizeScore(playerB.Power_Index, 100) : 0,
    },
    {
      metric: 'Batting Strike Rate',
      TeamA: playerA ? normalizeScore(playerA.batting_sr, 200) : 0,
      TeamB: playerB ? normalizeScore(playerB.batting_sr, 200) : 0,
    },
    {
      metric: 'Batting Average',
      TeamA: playerA ? normalizeScore(playerA.batting_avg, 50) : 0,
      TeamB: playerB ? normalizeScore(playerB.batting_avg, 50) : 0,
    },
    {
      metric: 'Bowling Economy (Inv)',
      TeamA: playerA && playerA.bowling_econ ? normalizeScore(playerA.bowling_econ, 12, true) : 10,
      TeamB: playerB && playerB.bowling_econ ? normalizeScore(playerB.bowling_econ, 12, true) : 10,
    },
    {
      metric: 'Wickets Per Match',
      TeamA: playerA ? normalizeScore(playerA.bowling_wpm, 2) : 0,
      TeamB: playerB ? normalizeScore(playerB.bowling_wpm, 2) : 0,
    },
  ]

  return (
    <div className="min-h-screen text-white px-4 sm:px-6 safe-page-top pb-16 font-sans max-w-6xl mx-auto animate-tab-enter">
      <div className="text-center mb-8 p-4 rounded-2xl bg-slate-900/90 border border-white/15 shadow-xl">
        <h1 className="text-2xl sm:text-4xl font-black font-display uppercase tracking-widest text-amber-400 mb-1">
          Head-to-Head Comparison
        </h1>
        <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto">
          Compare player ratings, roles, and auction value across the 2027 pool.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
        {/* Player A Selector & Card */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search Player A..."
              value={searchA}
              onChange={(e) => setSearchA(e.target.value)}
              className="w-full bg-slate-900 border border-amber-500/40 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
            />
            {searchA && (
              <div className="absolute z-20 w-full mt-1 bg-slate-950 border border-white/15 rounded-xl max-h-48 overflow-y-auto shadow-xl">
                {players.filter((p) => p.name.toLowerCase().includes(searchA.toLowerCase())).slice(0, 10).map((p, i) => (
                  <div
                    key={p.player_id || i}
                    className="p-2.5 hover:bg-white/10 cursor-pointer text-sm flex justify-between game-tap"
                    onClick={() => {
                      gameAudio.playCardSwap()
                      triggerGameHaptic('light')
                      setPlayerA(p)
                      setSearchA('')
                    }}
                  >
                    <span>{p.name}</span>
                    <span className="text-xs text-gray-400">{p.role}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {playerA && (
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/15 shadow-xl space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-xs text-slate-950 shrink-0"
                    style={{ background: getRoleColorHex(playerA.role) }}
                  >
                    {playerA.role}
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gray-400">
                      {playerA.team_name || 'IPL'} • {playerA.nationality}
                    </div>
                    <h2 className="text-lg sm:text-xl font-black text-white">{playerA.name}</h2>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono text-xs font-black">
                  ₹{playerA.base_price} Cr
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 text-xs text-gray-300">
                {playerA.capped_status || 'Capped'} • {playerA.is_overseas ? 'Overseas' : 'Domestic'} • {playerA.specific_role || playerA.role}
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/5">
                  <span className="text-base font-black text-amber-400 font-mono block">{playerA.Power_Index.toFixed(0)}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold">Power Index</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/5">
                  <span className="text-base font-black text-white font-mono block">{playerA.batting_sr ? playerA.batting_sr.toFixed(0) : '-'}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold">Bat SR</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/5">
                  <span className="text-base font-black text-white font-mono block">{playerA.bowling_wpm ? playerA.bowling_wpm.toFixed(1) : '-'}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold">Wkt/M</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Player B Selector & Card */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search Player B..."
              value={searchB}
              onChange={(e) => setSearchB(e.target.value)}
              className="w-full bg-slate-900 border border-emerald-500/40 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-400"
            />
            {searchB && (
              <div className="absolute z-20 w-full mt-1 bg-slate-950 border border-white/15 rounded-xl max-h-48 overflow-y-auto shadow-xl">
                {players.filter((p) => p.name.toLowerCase().includes(searchB.toLowerCase())).slice(0, 10).map((p, i) => (
                  <div
                    key={p.player_id || i}
                    className="p-2.5 hover:bg-white/10 cursor-pointer text-sm flex justify-between game-tap"
                    onClick={() => {
                      gameAudio.playCardSwap()
                      triggerGameHaptic('light')
                      setPlayerB(p)
                      setSearchB('')
                    }}
                  >
                    <span>{p.name}</span>
                    <span className="text-xs text-gray-400">{p.role}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {playerB && (
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/15 shadow-xl space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-xs text-slate-950 shrink-0"
                    style={{ background: getRoleColorHex(playerB.role) }}
                  >
                    {playerB.role}
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gray-400">
                      {playerB.team_name || 'IPL'} • {playerB.nationality}
                    </div>
                    <h2 className="text-lg sm:text-xl font-black text-white">{playerB.name}</h2>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-black">
                  ₹{playerB.base_price} Cr
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 text-xs text-gray-300">
                {playerB.capped_status || 'Capped'} • {playerB.is_overseas ? 'Overseas' : 'Domestic'} • {playerB.specific_role || playerB.role}
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/5">
                  <span className="text-base font-black text-emerald-400 font-mono block">{playerB.Power_Index.toFixed(0)}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold">Power Index</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/5">
                  <span className="text-base font-black text-white font-mono block">{playerB.batting_sr ? playerB.batting_sr.toFixed(0) : '-'}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold">Bat SR</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/5">
                  <span className="text-base font-black text-white font-mono block">{playerB.bowling_wpm ? playerB.bowling_wpm.toFixed(1) : '-'}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold">Wkt/M</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Radar Chart Performance Comparison */}
      {playerA && playerB && (
        <div className="rounded-2xl border border-white/15 bg-slate-900/90 p-5 sm:p-8 shadow-2xl max-w-4xl mx-auto mb-12">
          <h2 className="text-lg sm:text-xl font-bold text-white mb-6 text-center uppercase tracking-widest font-display">
            Skill Comparison
          </h2>

          <div className="h-72 sm:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="78%" data={chartData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                  formatter={(value, name) => [
                    `${Number(value ?? 0).toFixed(0)} / 100`,
                    name === 'TeamA' ? playerA.name : playerB.name
                  ]}
                />
                <Legend
                  formatter={(value) => (
                    <span className="text-slate-300 font-semibold ml-2 text-xs">
                      {value === 'TeamA' ? playerA.name : playerB.name}
                    </span>
                  )}
                />
                <Radar
                  name="TeamA"
                  dataKey="TeamA"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  fill="#f59e0b"
                  fillOpacity={0.3}
                />
                <Radar
                  name="TeamB"
                  dataKey="TeamB"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fill="#10b981"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
