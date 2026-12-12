'use client';

import React from 'react';
import { BarChart3, TrendingUp, Target } from 'lucide-react';

export interface WagonShotPoint {
  runs: number;
  x: number;
  y: number;
}

export interface OverRunSummary {
  over: number; // 1..20
  runs: number;
  wickets: number;
  cumulativeRuns: number;
}

export interface InningsAnalyticsData {
  teamShort: string;
  teamName: string;
  teamColor: string;
  totalRuns: number;
  totalWickets: number;
  oversPlayed: number;
  wagonShots: WagonShotPoint[];
  overSummaries: OverRunSummary[];
}

export function computeInningsAnalyticsFromBalls(inn: {
  teamShort: string;
  teamName: string;
  teamColor: string;
  totalRuns: number;
  totalWickets: number;
  oversPlayed: number;
  balls: Array<{
    over: number;
    runs: number;
    isWicket: boolean;
    isExtra?: boolean;
    shotDirection?: { x: number; y: number; name: string };
  }>;
}): InningsAnalyticsData {
  const overMap = new Map<number, { runs: number; wickets: number }>();
  let maxOver = 0;

  inn.balls.forEach((b) => {
    const ov = (b.over || 0) + 1;
    if (ov > maxOver) maxOver = ov;
    const prev = overMap.get(ov) || { runs: 0, wickets: 0 };
    prev.runs += b.runs || 0;
    if (b.isWicket) prev.wickets += 1;
    overMap.set(ov, prev);
  });

  const overSummaries: OverRunSummary[] = [];
  let runningTotal = 0;
  for (let ov = 1; ov <= maxOver; ov++) {
    const entry = overMap.get(ov) || { runs: 0, wickets: 0 };
    runningTotal += entry.runs;
    overSummaries.push({
      over: ov,
      runs: entry.runs,
      wickets: entry.wickets,
      cumulativeRuns: runningTotal,
    });
  }

  const wagonShots: WagonShotPoint[] = inn.balls
    .filter((b) => !b.isExtra && !b.isWicket && (b.runs === 1 || b.runs === 2 || b.runs === 4 || b.runs === 6))
    .map((b, idx) => ({
      runs: b.runs,
      x: b.shotDirection?.x ?? 50 + (idx % 2 === 0 ? 22 : -22),
      y: b.shotDirection?.y ?? 25 + ((idx * 13) % 45),
    }));

  return {
    teamShort: inn.teamShort,
    teamName: inn.teamName,
    teamColor: inn.teamColor || '#f59e0b',
    totalRuns: inn.totalRuns,
    totalWickets: inn.totalWickets,
    oversPlayed: inn.oversPlayed,
    wagonShots,
    overSummaries,
  };
}

/** Deterministic fallback for AI-simulated schedule scorecards that have summary stats only. */
export function synthesizeAnalyticsFromSummary(inn: {
  teamShort: string;
  teamName: string;
  teamColor: string;
  totalRuns: number;
  totalWickets: number;
  oversPlayed: number;
  battingScorecard?: Array<{ runs: number; fours: number; sixes: number }>;
}): InningsAnalyticsData {
  const wholeOvers = Math.max(1, Math.min(20, Math.ceil(inn.oversPlayed || 20)));
  let seed = (inn.teamShort || 'IPL')
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, inn.totalRuns + inn.totalWickets * 31);
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Distribute runs across overs realistically (higher in PP 1-6 & Death 16-20)
  const weights: number[] = [];
  for (let i = 1; i <= wholeOvers; i++) {
    const phaseWeight = i <= 6 ? 1.1 : i >= 16 ? 1.35 : 0.85;
    weights.push(phaseWeight * (0.65 + nextRand() * 0.75));
  }
  const weightSum = weights.reduce((a, b) => a + b, 0) || 1;
  const overRunsArr = weights.map((w) => Math.max(2, Math.round((w / weightSum) * inn.totalRuns)));
  const diff = inn.totalRuns - overRunsArr.reduce((a, b) => a + b, 0);
  overRunsArr[wholeOvers - 1] = Math.max(0, overRunsArr[wholeOvers - 1] + diff);

  const wktPerOver = new Array(wholeOvers).fill(0);
  for (let w = 0; w < inn.totalWickets; w++) {
    const ovIdx = Math.min(wholeOvers - 1, Math.floor(nextRand() * wholeOvers));
    wktPerOver[ovIdx] += 1;
  }

  let running = 0;
  const overSummaries: OverRunSummary[] = overRunsArr.map((r, i) => {
    running += r;
    return {
      over: i + 1,
      runs: r,
      wickets: wktPerOver[i],
      cumulativeRuns: running,
    };
  });

  // Build representative wagon wheel points from scorecard fours & sixes + singles/doubles
  const totalFours = inn.battingScorecard?.reduce((s, b) => s + (b.fours || 0), 0) || Math.floor(inn.totalRuns / 14);
  const totalSixes = inn.battingScorecard?.reduce((s, b) => s + (b.sixes || 0), 0) || Math.floor(inn.totalRuns / 24);
  const boundaryRuns = totalFours * 4 + totalSixes * 6;
  const remRuns = Math.max(0, inn.totalRuns - boundaryRuns);
  const singlesCount = Math.min(45, Math.round(remRuns * 0.65));
  const doublesCount = Math.min(18, Math.round((remRuns - singlesCount) / 2));

  const sectors = [
    { angle: -1.15, name: 'Long-Off' },
    { angle: -2.0, name: 'Long-On' },
    { angle: -0.65, name: 'Extra Cover' },
    { angle: -2.45, name: 'Mid-Wicket' },
    { angle: 0.05, name: 'Point' },
    { angle: 3.08, name: 'Square Leg' },
    { angle: 0.8, name: 'Third Man' },
    { angle: 2.35, name: 'Fine Leg' },
  ];

  const wagonShots: WagonShotPoint[] = [];
  const pushShots = (count: number, runVal: number, radiusScale: number) => {
    for (let i = 0; i < count; i++) {
      const sec = sectors[Math.floor(nextRand() * sectors.length)];
      const jitter = (nextRand() - 0.5) * 0.42;
      const a = sec.angle + jitter;
      const rX = 44 * radiusScale;
      const rY = 41 * radiusScale;
      // Radiate visually from batting crease (50, 74) across circular turf
      const x = Math.max(6, Math.min(94, 50 + Math.cos(a) * rX));
      const y = Math.max(7, Math.min(93, 50 + Math.sin(a) * rY));
      wagonShots.push({ runs: runVal, x, y });
    }
  };

  pushShots(singlesCount, 1, 0.48);
  pushShots(doublesCount, 2, 0.66);
  pushShots(totalFours, 4, 0.96);
  pushShots(totalSixes, 6, 1.03);

  return {
    teamShort: inn.teamShort,
    teamName: inn.teamName,
    teamColor: inn.teamColor || '#f59e0b',
    totalRuns: inn.totalRuns,
    totalWickets: inn.totalWickets,
    oversPlayed: inn.oversPlayed,
    wagonShots,
    overSummaries,
  };
}

function MiniWagonWheelCard({ inn }: { inn: InningsAnalyticsData }) {
  const count1s = inn.wagonShots.filter((s) => s.runs === 1).length;
  const count2s = inn.wagonShots.filter((s) => s.runs === 2).length;
  const count4s = inn.wagonShots.filter((s) => s.runs === 4).length;
  const count6s = inn.wagonShots.filter((s) => s.runs === 6).length;

  return (
    <div className="p-3 rounded-2xl bg-slate-950/90 border border-white/10 flex flex-col gap-2.5 shadow-lg">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: inn.teamColor }}
          />
          <span className="text-xs font-black text-white truncate">
            {inn.teamShort} Wagon Wheel
          </span>
        </div>
        <span className="text-[11px] font-mono font-bold text-slate-300 shrink-0">
          {inn.totalRuns}/{inn.totalWickets}
        </span>
      </div>

      {/* Clean SVG Circular Stadium Wagon Wheel */}
      <div className="relative w-full aspect-square max-w-[230px] mx-auto rounded-full overflow-hidden border border-white/15 bg-[#092917] shadow-inner">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id={`wwTurf_${inn.teamShort}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#176136" />
              <stop offset="65%" stopColor="#104727" />
              <stop offset="100%" stopColor="#092917" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="96" fill={`url(#wwTurf_${inn.teamShort})`} stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="54" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" strokeDasharray="3 3" />
          {/* 22-Yard Pitch Centerpiece (Bowler @ top, Batter @ (100, 142)) */}
          <rect x="93" y="42" width="14" height="106" rx="2" fill="#cfa974" stroke="rgba(90,60,25,0.7)" strokeWidth="0.8" />
          <line x1="90" y1="54" x2="110" y2="54" stroke="#ffffff" strokeWidth="1" opacity="0.85" />
          <line x1="90" y1="142" x2="110" y2="142" stroke="#ffffff" strokeWidth="1.2" opacity="0.9" />

          {/* Scoring Rays radiating from Batting Crease (100, 142) */}
          {inn.wagonShots.map((s, idx) => {
            const tx = Math.max(8, Math.min(192, (s.x / 100) * 200));
            const ty = Math.max(8, Math.min(192, (s.y / 100) * 200));
            const color =
              s.runs === 6 ? '#f59e0b' : s.runs === 4 ? '#38bdf8' : s.runs === 2 ? '#a855f7' : '#34d399';
            const width = s.runs === 6 ? 2.2 : s.runs === 4 ? 1.8 : s.runs === 2 ? 1.2 : 0.9;
            const opacity = s.runs >= 4 ? 0.92 : 0.65;
            return (
              <g key={idx}>
                <line
                  x1="100"
                  y1="142"
                  x2={tx}
                  y2={ty}
                  stroke={color}
                  strokeWidth={width}
                  strokeOpacity={opacity}
                  strokeLinecap="round"
                />
                {s.runs >= 4 && (
                  <circle cx={tx} cy={ty} r={s.runs === 6 ? 3 : 2.3} fill={color} />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Minimal Shot Breakdown Legend */}
      <div className="flex items-center justify-center gap-3 text-[11px] font-mono">
        <span className="flex items-center gap-1 text-emerald-300 font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400" /> 1s: {count1s}
        </span>
        <span className="flex items-center gap-1 text-purple-300 font-bold">
          <span className="w-2 h-2 rounded-full bg-purple-400" /> 2s: {count2s}
        </span>
        <span className="flex items-center gap-1 text-sky-300 font-bold">
          <span className="w-2 h-2 rounded-full bg-sky-400" /> 4s: {count4s}
        </span>
        <span className="flex items-center gap-1 text-amber-300 font-bold">
          <span className="w-2 h-2 rounded-full bg-amber-400" /> 6s: {count6s}
        </span>
      </div>
    </div>
  );
}

interface MatchAnalyticsChartsProps {
  inn1: InningsAnalyticsData;
  inn2: InningsAnalyticsData;
}

export default function MatchAnalyticsCharts({ inn1, inn2 }: MatchAnalyticsChartsProps) {
  const maxOvers = Math.max(
    1,
    20,
    inn1.overSummaries[inn1.overSummaries.length - 1]?.over || 0,
    inn2.overSummaries[inn2.overSummaries.length - 1]?.over || 0
  );

  // Use clean fallback accent when two teams have very close colors
  const team1Color = inn1.teamColor || '#f59e0b';
  const team2Color =
    inn2.teamColor && inn2.teamColor.toLowerCase() !== team1Color.toLowerCase()
      ? inn2.teamColor
      : '#38bdf8';

  const maxCumRuns = Math.max(
    40,
    inn1.totalRuns,
    inn2.totalRuns,
    ...inn1.overSummaries.map((o) => o.cumulativeRuns),
    ...inn2.overSummaries.map((o) => o.cumulativeRuns)
  );
  const maxOverRuns = Math.max(
    12,
    ...inn1.overSummaries.map((o) => o.runs),
    ...inn2.overSummaries.map((o) => o.runs)
  );

  // Enlarged, crystal-clear Worm & Manhattan chart dimensions
  const wW = 600;
  const wH = 245;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = wW - padL - padR;
  const plotH = wH - padT - padB;

  const buildWormPath = (overs: OverRunSummary[]) => {
    if (overs.length === 0) return '';
    const pts = [`${padL},${padT + plotH}`];
    overs.forEach((o) => {
      const x = padL + (o.over / maxOvers) * plotW;
      const y = padT + plotH - (o.cumulativeRuns / maxCumRuns) * plotH;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    });
    return `M ${pts.join(' L ')}`;
  };

  const inn1Map = new Map(inn1.overSummaries.map((o) => [o.over, o]));
  const inn2Map = new Map(inn2.overSummaries.map((o) => [o.over, o]));

  return (
    <div className="space-y-4">
      {/* Header + Team Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-amber-400" />
          <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">
            Match Run Graphs
          </h4>
        </div>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="flex items-center gap-1.5 text-white">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: team1Color }} />
            {inn1.teamShort} ({inn1.totalRuns}/{inn1.totalWickets})
          </span>
          <span className="flex items-center gap-1.5 text-white">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: team2Color }} />
            {inn2.teamShort} ({inn2.totalRuns}/{inn2.totalWickets})
          </span>
        </div>
      </div>

      {/* 1. WORM CHART — CUMULATIVE RUNS PROGRESSION */}
      {(inn1.overSummaries.length > 0 || inn2.overSummaries.length > 0) && (
        <div className="p-3 sm:p-4 rounded-2xl bg-slate-950/90 border border-white/10 space-y-2 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-black text-white uppercase tracking-wider">
              <TrendingUp size={14} className="text-emerald-400" />
              <span>Run Progression (Worm Chart)</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Runs vs Overs</span>
          </div>

          <svg viewBox={`0 0 ${wW} ${wH}`} className="w-full h-auto overflow-visible">
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
              const y = padT + plotH * (1 - t);
              const val = Math.round(maxCumRuns * t);
              return (
                <g key={i}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={padL + plotW}
                    y2={y}
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill="#cbd5e1"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* X-axis over markers (5, 10, 15, 20) */}
            {[5, 10, 15, 20].map((ov) => {
              const x = padL + (ov / maxOvers) * plotW;
              return (
                <g key={ov}>
                  <line
                    x1={x}
                    y1={padT}
                    x2={x}
                    y2={padT + plotH}
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x}
                    y={padT + plotH + 18}
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    Ov {ov}
                  </text>
                </g>
              );
            })}

            {/* Team 1 line + wicket dots */}
            {inn1.overSummaries.length > 0 && (
              <g>
                <path
                  d={buildWormPath(inn1.overSummaries)}
                  fill="none"
                  stroke={team1Color}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {inn1.overSummaries.map(
                  (o) =>
                    o.wickets > 0 && (
                      <circle
                        key={`w1_${o.over}`}
                        cx={padL + (o.over / maxOvers) * plotW}
                        cy={padT + plotH - (o.cumulativeRuns / maxCumRuns) * plotH}
                        r="4.2"
                        fill="#f43f5e"
                        stroke="#ffffff"
                        strokeWidth="1.2"
                      />
                    )
                )}
              </g>
            )}

            {/* Team 2 line + wicket dots */}
            {inn2.overSummaries.length > 0 && (
              <g>
                <path
                  d={buildWormPath(inn2.overSummaries)}
                  fill="none"
                  stroke={team2Color}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {inn2.overSummaries.map(
                  (o) =>
                    o.wickets > 0 && (
                      <circle
                        key={`w2_${o.over}`}
                        cx={padL + (o.over / maxOvers) * plotW}
                        cy={padT + plotH - (o.cumulativeRuns / maxCumRuns) * plotH}
                        r="4.2"
                        fill="#f43f5e"
                        stroke="#ffffff"
                        strokeWidth="1.2"
                      />
                    )
                )}
              </g>
            )}
          </svg>
        </div>
      )}

      {/* 3. MANHATTAN BAR CHART — RUNS PER OVER */}
      {(inn1.overSummaries.length > 0 || inn2.overSummaries.length > 0) && (
        <div className="p-3 sm:p-4 rounded-2xl bg-slate-950/90 border border-white/10 space-y-2 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-black text-white uppercase tracking-wider">
              <BarChart3 size={14} className="text-sky-400" />
              <span>Runs Per Over (Manhattan)</span>
            </div>
            <span className="text-[11px] font-mono text-rose-300">Red dot = Wicket</span>
          </div>

          <svg viewBox={`0 0 ${wW} ${wH}`} className="w-full h-auto overflow-visible">
            {[0, 0.5, 1].map((t, i) => {
              const y = padT + plotH * (1 - t);
              const val = Math.round(maxOverRuns * t);
              return (
                <g key={i}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={padL + plotW}
                    y2={y}
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill="#cbd5e1"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {Array.from({ length: maxOvers }, (_, i) => i + 1).map((ov) => {
              const groupW = plotW / maxOvers;
              const barW = Math.max(5, groupW * 0.36);
              const xBase = padL + (ov - 1) * groupW + groupW * 0.10;
              const o1 = inn1Map.get(ov);
              const o2 = inn2Map.get(ov);

              const h1 = o1 ? Math.max(3, (o1.runs / maxOverRuns) * plotH) : 0;
              const h2 = o2 ? Math.max(3, (o2.runs / maxOverRuns) * plotH) : 0;

              return (
                <g key={ov}>
                  {o1 && (
                    <>
                      <rect
                        x={xBase}
                        y={padT + plotH - h1}
                        width={barW}
                        height={h1}
                        rx="2"
                        fill={team1Color}
                        fillOpacity="0.92"
                      />
                      {o1.wickets > 0 && (
                        <circle
                          cx={xBase + barW / 2}
                          cy={Math.max(5, padT + plotH - h1 - 5.5)}
                          r="3.1"
                          fill="#f43f5e"
                        />
                      )}
                    </>
                  )}
                  {o2 && (
                    <>
                      <rect
                        x={xBase + barW + 2.5}
                        y={padT + plotH - h2}
                        width={barW}
                        height={h2}
                        rx="2"
                        fill={team2Color}
                        fillOpacity="0.92"
                      />
                      {o2.wickets > 0 && (
                        <circle
                          cx={xBase + barW + 2.5 + barW / 2}
                          cy={Math.max(5, padT + plotH - h2 - 5.5)}
                          r="3.1"
                          fill="#f43f5e"
                        />
                      )}
                    </>
                  )}
                  {(ov === 1 || ov % 5 === 0) && (
                    <text
                      x={padL + (ov - 0.5) * groupW}
                      y={padT + plotH + 18}
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {ov}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}
