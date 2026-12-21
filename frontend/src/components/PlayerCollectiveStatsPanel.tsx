'use client'

import React from 'react'
import { Award, Shield, Target, Zap, Info } from 'lucide-react'
import { getPlayerCareerStats } from '../data/playerStatsDB'
import { getDetailedPlayerRole } from '../lib/bowlerClassification'

interface StatPlayerInput {
  name: string
  role: string
  formerTeam?: string
  nationality?: string
  is_overseas?: boolean
  basePrice?: number
  powerIndex?: number
  statsSummary?: string
}

export function PlayerCollectiveStatsPanel({
  player,
  compact = false,
  hideTeams = false,
}: {
  player: StatPlayerInput
  compact?: boolean
  hideTeams?: boolean
}) {
  const career = getPlayerCareerStats(player.name)
  const roleUpper = (player.role || 'BAT').toUpperCase()
  const detailedRole = getDetailedPlayerRole(player)
  const isT20Scope = career?.statsScope === 'T20'
  const s26 = career?.ipl2026
  const bat = career?.batting
  const bowl = career?.bowling

  const spanText =
    career?.debutYear && career?.lastYear
      ? `${career.debutYear}–${career.lastYear} (${career.seasons || 1} ${isT20Scope ? 'T20 Seasons' : 'Seasons'})`
      : s26
      ? 'IPL 2026 Season'
      : '0 Official T20/IPL Matches • Emerging Prospect'

  const showBatting = roleUpper === 'BAT' || roleUpper === 'WK' || roleUpper === 'AR'
  const showBowling = roleUpper === 'BOWL' || roleUpper === 'AR'

  return (
    <div
      className={`rounded-2xl bg-slate-950/90 border border-white/10 font-mono text-xs space-y-2.5 ${
        compact ? 'p-3' : 'p-3.5'
      }`}
    >
      {/* Header Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0 flex-wrap">
          <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-black">
            {detailedRole}
          </span>
          {career?.batHand && (
            <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9.5px] text-gray-300 font-bold">
              {career.batHand}
            </span>
          )}
          {career?.caps && (career.caps.ipl || career.caps.t20i || career.caps.odi) ? (
            <span className="px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/25 text-[9.5px] text-sky-300 font-bold">
              {career.caps.ipl ? `IPL ${career.caps.ipl}` : ''}
              {career.caps.ipl && career.caps.t20i ? ' • ' : ''}
              {career.caps.t20i ? `T20I ${career.caps.t20i}` : ''}
              {!career.caps.ipl && !career.caps.t20i && career.caps.odi ? `ODI ${career.caps.odi}` : ''}
            </span>
          ) : null}
          <span className="text-[10.5px] text-gray-300 truncate">{spanText}</span>
        </div>
        {!hideTeams && career?.teams && (
          <span
            className="text-[10px] text-gray-400 truncate max-w-full sm:max-w-[260px]"
            title={career.teams}
          >
            {isT20Scope ? 'Teams: ' : 'IPL Teams: '}{career.teams}
          </span>
        )}
      </div>

      {/* Role-Specific Collective Stats */}
      {career?.uncappedProspect || (!bat && !bowl && !s26) ? (
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2 text-[11px] text-gray-300">
          <Info size={14} className="text-sky-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-white">
              {career?.country ? `${career.country}${career.state ? ` (${career.state})` : ''} • ` : ''}
              New Young Player (0 Big Matches Yet)
            </div>
            <div className="text-gray-400 mt-0.5">
              {[
                career?.batHand,
                career?.bowlStyle,
                player.statsSummary || `${detailedRole} • Base ₹${player.basePrice ?? 0.3} Cr`
              ].filter(Boolean).join(' • ')}
            </div>
          </div>
        </div>
      ) : (
        <div className={`grid gap-2.5 ${showBatting && showBowling ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
          {/* BATTING COLLECTIVE STATS (Shown for BAT, WK, AR) */}
          {showBatting && (
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-amber-300">
                <span className="flex items-center gap-1">
                  <Zap size={12} /> {isT20Scope ? 'T20 / Domestic Career Batting' : roleUpper === 'WK' ? 'WK-Batter Career Batting' : 'IPL Career Batting'}
                </span>
                {bat ? <span className="text-gray-400">{bat.inns} Inns</span> : <span className="text-gray-400">2026 Debut</span>}
              </div>

              {bat ? (
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">RUNS</span>
                    <strong className="text-sm font-black text-white">{bat.runs.toLocaleString()}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">AVG</span>
                    <strong className="text-sm font-black text-emerald-400">{bat.avg > 0 ? bat.avg.toFixed(1) : '-'}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[10px] text-slate-300 block">STRIKE RATE (SPEED)</span>
                    <strong className="text-sm font-black text-amber-300">{bat.sr.toFixed(1)}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[10px] text-slate-300 block">HIGHEST SCORE</span>
                    <strong className="text-xs font-black text-white">{bat.hs}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">100s / 50s</span>
                    <strong className="text-xs font-black text-sky-300">
                      {bat.hundreds} / {bat.fifties}
                    </strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">4s / 6s</span>
                    <strong className="text-xs font-black text-gray-200">
                      {bat.fours} / {bat.sixes}
                    </strong>
                  </div>
                </div>
              ) : s26?.runs !== undefined ? (
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">2026 RUNS</span>
                    <strong className="text-sm font-black text-white">{s26.runs}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">AVG</span>
                    <strong className="text-sm font-black text-emerald-400">{s26.batAvg ?? '-'}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">SR</span>
                    <strong className="text-sm font-black text-amber-300">{s26.batSr ?? '-'}</strong>
                  </div>
                </div>
              ) : (
                <div className="text-[11px] text-gray-400">No {isT20Scope ? 'T20' : 'IPL'} batting innings recorded yet.</div>
              )}
            </div>
          )}

          {/* BOWLING COLLECTIVE STATS (Shown for BOWL, AR) */}
          {showBowling && (
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-sky-300">
                <span className="flex items-center gap-1">
                  <Target size={12} /> {isT20Scope ? 'T20 / Domestic Career Bowling' : 'IPL Career Bowling'}
                </span>
                {bowl ? <span className="text-gray-400">{bowl.inns} Inns</span> : <span className="text-gray-400">2026 Debut</span>}
              </div>

              {bowl ? (
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">WICKETS</span>
                    <strong className="text-sm font-black text-white">{bowl.wkts}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[10px] text-slate-300 block">RUNS / OVER</span>
                    <strong className="text-sm font-black text-emerald-400">{bowl.econ.toFixed(2)}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[10px] text-slate-300 block">BEST BOWLING</span>
                    <strong className="text-sm font-black text-sky-300">{bowl.best}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">BOWL AVG</span>
                    <strong className="text-xs font-black text-white">{bowl.avg > 0 ? bowl.avg.toFixed(1) : '-'}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">BOWL SR</span>
                    <strong className="text-xs font-black text-amber-300">{bowl.sr > 0 ? bowl.sr.toFixed(1) : '-'}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">3W / 4W / 5W</span>
                    <strong className="text-xs font-black text-gray-200">
                      {bowl.threeW} / {bowl.fourW} / {bowl.fiveW}
                    </strong>
                  </div>
                </div>
              ) : s26?.wkts !== undefined ? (
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">2026 WKTS</span>
                    <strong className="text-sm font-black text-white">{s26.wkts}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">ECON</span>
                    <strong className="text-sm font-black text-emerald-400">{s26.econ ?? '-'}</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                    <span className="text-[9px] text-gray-400 block">BBI</span>
                    <strong className="text-sm font-black text-sky-300">{s26.bbi ?? '-'}</strong>
                  </div>
                </div>
              ) : (
                <div className="text-[11px] text-gray-400">No {isT20Scope ? 'T20' : 'IPL'} bowling innings recorded yet.</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* IPL 2026 Recent Form Strip (Tailored by Role) */}
      {s26 && (
        <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
          <span className="font-black text-emerald-300 flex items-center gap-1">
            <Award size={12} /> IPL 2026 ({s26.mat} Mat):
          </span>
          <div className="flex flex-wrap items-center gap-2 text-gray-200">
            {showBatting && s26.runs !== undefined && (
              <span>
                <strong className="text-white">{s26.runs} Runs</strong> (HS {s26.hs || '-'} • Avg {s26.batAvg ?? '-'} • SR {s26.batSr ?? '-'})
              </span>
            )}
            {showBowling && s26.wkts !== undefined && (
              <span>
                <strong className="text-sky-300">{s26.wkts} Wkts</strong> (BBI {s26.bbi || '-'} • Econ {s26.econ ?? '-'})
              </span>
            )}
          </div>
        </div>
      )}

      {/* Supplementary Note: For Bowlers who have useful lower-order batting or Batters with part-time wickets */}
      {roleUpper === 'BOWL' && bat && bat.runs > 50 && (
        <div className="text-[10px] text-gray-400 flex items-center gap-1.5">
          <Shield size={11} className="text-amber-400 shrink-0" />
          <span>Lower-order batting: {bat.runs} runs ({bat.inns} inns • SR {bat.sr.toFixed(1)} • HS {bat.hs})</span>
        </div>
      )}
    </div>
  )
}
