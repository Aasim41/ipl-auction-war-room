import { IPL_FRANCHISES, FranchiseData, getFranchise } from './franchises';
import { formatPlayerInitial } from '../lib/nameFormatter';
import { selectBalancedT20PlayingXI, selectTopBowlersForMatch, getEffectiveBattingSkill, getEffectiveBowlingSkill } from '../lib/bowlerClassification';
import type { InningsAnalyticsData } from '../components/MatchAnalyticsCharts';

export interface MatchInningsScorecard {
  teamName: string;
  teamShort: string;
  teamColor: string;
  totalRuns: number;
  totalWickets: number;
  oversPlayed: number;
  battingScorecard: Array<{
    name: string;
    dismissal: string;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    strikeRate: string;
  }>;
  bowlingFigures: Array<{
    name: string;
    overs: string;
    maidens: number;
    runs: number;
    wickets: number;
    economy: string;
  }>;
}

export interface MatchScorecard {
  inn1: MatchInningsScorecard;
  inn2: MatchInningsScorecard;
  tossSummary?: string;
  analytics?: {
    inn1: InningsAnalyticsData;
    inn2: InningsAnalyticsData;
  };
}

export interface TournamentFixture {
  matchNo: number; // 1 to 74
  round: number; // 1 to 14 (or 15 for Playoffs)
  stage: 'League' | 'Qualifier 1' | 'Eliminator' | 'Qualifier 2' | 'Final';
  teamAId: string;
  teamAName: string;
  teamAShort: string;
  teamAColor: string;
  teamAEmoji: string;
  teamBId: string;
  teamBName: string;
  teamBShort: string;
  teamBColor: string;
  teamBEmoji: string;
  venueCity: string;
  stadiumName: string;
  isMyMatch: boolean;
  status: 'UPCOMING' | 'CURRENT' | 'COMPLETED';
  result?: {
    winnerTeamId: string;
    winnerName: string;
    margin: string;
    teamARuns: number;
    teamAWickets: number;
    teamAOvers: number;
    teamBRuns: number;
    teamBWickets: number;
    teamBOvers: number;
    pomPlayer: string;
    pomStats: string;
  };
  scorecard?: MatchScorecard;
}

export interface TournamentPointsEntry {
  teamId: string;
  teamName: string;
  shortName: string;
  color: string;
  emoji: string;
  played: number;
  won: number;
  lost: number;
  nrr: number;
  points: number;
}

export const ALL_TEAM_IDS = ['rcb', 'csk', 'mi', 'kkr', 'srh', 'rr', 'dc', 'pbks', 'lsg', 'gt'];

// Generate the 70 Official League Matches (14 Rounds x 5 Matches/Round) + 4 Playoff Matches = 74 Matches
export function generateTournamentSchedule(myTeamId: string): TournamentFixture[] {
  const teams = [...ALL_TEAM_IDS];
  const rounds: Array<Array<[string, string]>> = [];

  // Circle algorithm for 10 teams -> 9 rounds of single round-robin
  const fixed = teams[0];
  let rotating = teams.slice(1);

  for (let r = 0; r < 9; r++) {
    const curr = [fixed, ...rotating];
    const pairs: Array<[string, string]> = [];
    for (let i = 0; i < 5; i++) {
      // Alternate home/away to maintain balance
      if ((r + i) % 2 === 0) {
        pairs.push([curr[i], curr[9 - i]]);
      } else {
        pairs.push([curr[9 - i], curr[i]]);
      }
    }
    rounds.push(pairs);
    rotating = [rotating[rotating.length - 1], ...rotating.slice(0, rotating.length - 1)];
  }

  // Orient the 4 non-rematch rounds (rounds[5..8], a 4-regular graph) via Eulerian traversal
  // so every team plays exactly 2 Home and 2 Away in rounds[5..8].
  // Combined with rounds[0..4] + reversed rounds[0..4] (5H/5A each), every team finishes with exactly 7H/7A!
  const adj: Record<string, Array<{ neighbor: string; rIdx: number; pIdx: number; edgeId: number }>> = {};
  ALL_TEAM_IDS.forEach((t) => { adj[t] = []; });
  let edgeCounter = 0;
  for (let r = 5; r < 9; r++) {
    rounds[r].forEach(([u, v], pIdx) => {
      const edgeId = edgeCounter++;
      adj[u].push({ neighbor: v, rIdx: r, pIdx, edgeId });
      adj[v].push({ neighbor: u, rIdx: r, pIdx, edgeId });
    });
  }
  const usedEdge = new Set<number>();
  const orientEdge = (u: string, v: string, rIdx: number, pIdx: number) => {
    rounds[rIdx][pIdx] = [u, v];
  };
  for (const start of ALL_TEAM_IDS) {
    const stack: string[] = [start];
    while (stack.length > 0) {
      const u = stack[stack.length - 1];
      const next = adj[u].find((e) => !usedEdge.has(e.edgeId));
      if (next) {
        usedEdge.add(next.edgeId);
        orientEdge(u, next.neighbor, next.rIdx, next.pIdx);
        stack.push(next.neighbor);
      } else {
        stack.pop();
      }
    }
  }

  // Rounds 10 to 14 (5 more rounds): rematch pairings with reversed home/away
  for (let r = 0; r < 5; r++) {
    const reversePairs: Array<[string, string]> = rounds[r].map(([a, b]) => [b, a]);
    rounds.push(reversePairs);
  }

  const fixtures: TournamentFixture[] = [];
  let matchCounter = 1;

  // Build 70 League Stage Matches
  for (let rIdx = 0; rIdx < rounds.length; rIdx++) {
    const roundNumber = rIdx + 1;
    const roundPairs = rounds[rIdx];

    // Put user's match first in the round for high visibility
    const sortedPairs = [...roundPairs].sort((a, b) => {
      const aIsMy = a[0] === myTeamId || a[1] === myTeamId;
      const bIsMy = b[0] === myTeamId || b[1] === myTeamId;
      return aIsMy ? -1 : bIsMy ? 1 : 0;
    });

    for (const [teamAId, teamBId] of sortedPairs) {
      const fA = getFranchise(teamAId);
      const fB = getFranchise(teamBId);
      const isMy = teamAId === myTeamId || teamBId === myTeamId;

      fixtures.push({
        matchNo: matchCounter,
        round: roundNumber,
        stage: 'League',
        teamAId,
        teamAName: fA.name,
        teamAShort: fA.short,
        teamAColor: fA.color,
        teamAEmoji: fA.emoji,
        teamBId,
        teamBName: fB.name,
        teamBShort: fB.short,
        teamBColor: fB.color,
        teamBEmoji: fB.emoji,
        venueCity: fA.stadiumCity || 'Bengaluru',
        stadiumName: fA.stadiumName || 'M. Chinnaswamy Stadium',
        isMyMatch: isMy,
        status: isMy && roundNumber === 1 ? 'CURRENT' : 'UPCOMING'
      });

      matchCounter++;
    }
  }

  // Matches 71 to 74: The 4 Playoff Matches
  // Qualifier 1
  fixtures.push({
    matchNo: 71,
    round: 15,
    stage: 'Qualifier 1',
    teamAId: 'rank1',
    teamAName: 'League Leader (Rank 1)',
    teamAShort: 'Rank 1',
    teamAColor: '#f59e0b',
    teamAEmoji: '👑',
    teamBId: 'rank2',
    teamBName: 'Runner Up (Rank 2)',
    teamBShort: 'Rank 2',
    teamBColor: '#3b82f6',
    teamBEmoji: '🥈',
    venueCity: 'Ahmedabad',
    stadiumName: 'Narendra Modi Stadium',
    isMyMatch: false,
    status: 'UPCOMING'
  });

  // Eliminator
  fixtures.push({
    matchNo: 72,
    round: 15,
    stage: 'Eliminator',
    teamAId: 'rank3',
    teamAName: 'Third Place (Rank 3)',
    teamAShort: 'Rank 3',
    teamAColor: '#10b981',
    teamAEmoji: '🥉',
    teamBId: 'rank4',
    teamBName: 'Fourth Place (Rank 4)',
    teamBShort: 'Rank 4',
    teamBColor: '#ec4899',
    teamBEmoji: '⚔️',
    venueCity: 'Chennai',
    stadiumName: 'M.A. Chidambaram Stadium',
    isMyMatch: false,
    status: 'UPCOMING'
  });

  // Qualifier 2
  fixtures.push({
    matchNo: 73,
    round: 15,
    stage: 'Qualifier 2',
    teamAId: 'q1_loser',
    teamAName: 'Loser of Qualifier 1',
    teamAShort: 'Q1 Loser',
    teamAColor: '#f97316',
    teamAEmoji: '🔥',
    teamBId: 'elim_winner',
    teamBName: 'Winner of Eliminator',
    teamBShort: 'Elim Winner',
    teamBColor: '#8b5cf6',
    teamBEmoji: '⚡',
    venueCity: 'Ahmedabad',
    stadiumName: 'Narendra Modi Stadium',
    isMyMatch: false,
    status: 'UPCOMING'
  });

  // Grand Final
  fixtures.push({
    matchNo: 74,
    round: 15,
    stage: 'Final',
    teamAId: 'q1_winner',
    teamAName: 'Winner of Qualifier 1',
    teamAShort: 'Finalist 1',
    teamAColor: '#eab308',
    teamAEmoji: '🏆',
    teamBId: 'q2_winner',
    teamBName: 'Winner of Qualifier 2',
    teamBShort: 'Finalist 2',
    teamBColor: '#eab308',
    teamBEmoji: '🏆',
    venueCity: 'Ahmedabad',
    stadiumName: 'Narendra Modi Stadium (IPL Grand Final)',
    isMyMatch: false,
    status: 'UPCOMING'
  });

  return fixtures;
}

export function generateInitialPointsTable(): TournamentPointsEntry[] {
  return ALL_TEAM_IDS.map(tId => {
    const f = getFranchise(tId);
    return {
      teamId: tId,
      teamName: f.name,
      shortName: f.short,
      color: f.color,
      emoji: f.emoji,
      played: 0,
      won: 0,
      lost: 0,
      nrr: 0.00,
      points: 0
    };
  });
}

// Quick AI Simulation for other round fixtures with full realistic IPL broadcast scorecards
export function simulateAIMatch(fixture: TournamentFixture): {
  result: NonNullable<TournamentFixture['result']>;
  scorecard: MatchScorecard;
} {
  const fA = getFranchise(fixture.teamAId);
  const fB = getFranchise(fixture.teamBId);

  const squadA = selectBalancedT20PlayingXI(fA.squad2026 || []);
  const squadB = selectBalancedT20PlayingXI(fB.squad2026 || []);

  const avgPowerA = squadA.reduce((s, p) => s + (Number(p.Power_Index) || 80), 0) / Math.max(1, squadA.length || 1);
  const avgPowerB = squadB.reduce((s, p) => s + (Number(p.Power_Index) || 80), 0) / Math.max(1, squadB.length || 1);

  // Generate realistic IPL 20-over totals (145 - 225)
  const runsA = Math.floor(155 + (avgPowerA - 80) * 2.5 + (Math.random() * 32));
  const wktsA = Math.min(10, Math.floor(3 + Math.random() * 6));
  const oversA = 20.0;

  // Team B chases
  const aWon = Math.random() > (avgPowerB / (avgPowerA + avgPowerB));
  let runsB: number;
  let wktsB: number;
  let oversB: number;
  let chaseBalls = 120;

  if (aWon) {
    // Team A defended
    const marginRuns = Math.floor(6 + Math.random() * 32);
    runsB = Math.max(90, runsA - marginRuns);
    wktsB = Math.min(10, Math.floor(4 + Math.random() * 7));
    if (wktsB === 10) {
      chaseBalls = Math.floor(96 + Math.random() * 23);
      oversB = Math.round((Math.floor(chaseBalls / 6) + (chaseBalls % 6) * 0.1) * 10) / 10;
    } else {
      chaseBalls = 120;
      oversB = 20.0;
    }
  } else {
    // Team B successfully chased (cannot exceed runsA + 6 on last shot)
    runsB = runsA + Math.floor(1 + Math.random() * 4);
    wktsB = Math.min(9, Math.floor(2 + Math.random() * 6));
    chaseBalls = Math.floor(104 + Math.random() * 15); // between 17.2 and 19.5 overs
    oversB = Math.round((Math.floor(chaseBalls / 6) + (chaseBalls % 6) * 0.1) * 10) / 10;
  }

  const margin = aWon ? `${runsA - runsB} runs` : `${10 - wktsB} wickets`;
  const winner = aWon ? fA : fB;

  const distributeTeamBatting = (battersList: any[], targetRuns: number, wkts: number, totalLegalBalls: number, opposingSquad: any[], opposingBowlers: any[]) => {
    const activeBattersCount = Math.min(11, wkts === 10 ? 11 : wkts + 2);
    const outBatters = new Set<number>();
    for (let i = 0; i < Math.min(wkts, activeBattersCount); i++) {
      outBatters.add(i);
    }

    const minBallsForExactRuns = (r: number): number => {
      if (r <= 0) return 1;
      if (r <= 4 || r === 6) return 1;
      const k = Math.ceil(r / 6);
      return r % 6 === 5 ? k + 1 : k;
    };

    // Weight run distribution by batting position & true role batting skill (BOWL tails cap tightly)
    const rawWeights = battersList.slice(0, activeBattersCount).map((p, idx) => {
      const role = (p.role || 'BAT').toUpperCase();
      const posFactor = idx === 0 ? 1.38 : idx === 1 ? 1.28 : idx === 2 ? 1.15 : idx === 3 ? 0.96 : idx === 4 ? 0.78 : idx === 5 ? 0.58 : idx === 6 ? 0.40 : 0.20;
      const roleFactor = role === 'BOWL' ? 0.22 : role === 'AR' ? (getEffectiveBattingSkill(p) >= 82 ? 0.92 : 0.62) : 1.0;
      const skillFactor = getEffectiveBattingSkill(p) / 80;
      return Math.max(0.06, posFactor * roleFactor * skillFactor * (0.72 + Math.random() * 0.56));
    });
    const weightTotal = rawWeights.reduce((a, b) => a + b, 0) || 1;
    const allocatedRuns = rawWeights.map((w, idx) => {
      const p = battersList[idx];
      const role = (p?.role || 'BAT').toUpperCase();
      const r = Math.round((w / weightTotal) * targetRuns);
      return role === 'BOWL' ? Math.min(16, r) : r;
    });

    // Assign any remainder strictly onto the strongest non-bowler batters who batted
    let diffRuns = targetRuns - allocatedRuns.reduce((a, b) => a + b, 0);
    if (diffRuns !== 0) {
      const absorbOrder = battersList
        .slice(0, activeBattersCount)
        .map((p, idx) => ({ idx, role: (p.role || 'BAT').toUpperCase(), skill: getEffectiveBattingSkill(p) }))
        .sort((a, b) => {
          if ((a.role === 'BOWL') !== (b.role === 'BOWL')) return a.role === 'BOWL' ? 1 : -1;
          return b.skill - a.skill;
        });
      let ptr = 0;
      while (diffRuns !== 0 && ptr < 300) {
        const targetIdx = absorbOrder[ptr % absorbOrder.length]?.idx ?? 0;
        if (diffRuns > 0) {
          allocatedRuns[targetIdx] += 1;
          diffRuns -= 1;
        } else if (allocatedRuns[targetIdx] > 0) {
          allocatedRuns[targetIdx] -= 1;
          diffRuns += 1;
        }
        ptr++;
      }
    }

    // Allocate balls so every batter's balls >= minBallsForExactRuns(runs) and total sum === totalLegalBalls
    const safeTotalBalls = Math.max(activeBattersCount, totalLegalBalls);
    const allocatedBalls = allocatedRuns.map((runs, idx) => {
      const p = battersList[idx];
      const sr = (p?.role === 'BOWL' ? 108 : 126) + Math.floor(Math.random() * 42);
      const realisticFloor = runs >= 8 ? Math.max(minBallsForExactRuns(runs), Math.ceil(runs / 3.2)) : minBallsForExactRuns(runs);
      return Math.max(realisticFloor, Math.round((runs / sr) * 100));
    });

    const minAllowed = allocatedRuns.map((r) => minBallsForExactRuns(r));
    let curBallSum = allocatedBalls.reduce((a, b) => a + b, 0);

    // Trim excess balls from batters with largest slack above physical minimum
    let guard = 0;
    while (curBallSum > safeTotalBalls && guard < 1000) {
      guard++;
      let bestIdx = -1;
      let maxSlack = 0;
      for (let i = 0; i < allocatedBalls.length; i++) {
        const slack = allocatedBalls[i] - minAllowed[i];
        if (slack > maxSlack) {
          maxSlack = slack;
          bestIdx = i;
        }
      }
      if (bestIdx === -1) break;
      allocatedBalls[bestIdx] -= 1;
      curBallSum -= 1;
    }

    // Add missing balls preferentially to high-SR / middle-order batters so no 1-ball absurdities occur
    guard = 0;
    while (curBallSum < safeTotalBalls && guard < 1000) {
      guard++;
      let bestIdx = 0;
      let highestSR = -1;
      for (let i = 0; i < allocatedBalls.length; i++) {
        const srVal = allocatedRuns[i] / Math.max(1, allocatedBalls[i]);
        if (srVal > highestSR) {
          highestSR = srVal;
          bestIdx = i;
        }
      }
      allocatedBalls[bestIdx] += 1;
      curBallSum += 1;
    }

    // Guarantee exact legal boundary decomposition (6s, 4s) for every batter's (runs, balls)
    const buildLegalBoundaries = (runs: number, balls: number): { fours: number; sixes: number } => {
      let sixes = Math.min(balls, Math.floor(runs / 6), Math.floor(runs / 14));
      let fours = Math.min(balls - sixes, Math.floor((runs - sixes * 6) / 5));

      let upgradeGuard = 0;
      while (runs - (sixes * 6 + fours * 4) > (balls - sixes - fours) * 3 && upgradeGuard < 60) {
        upgradeGuard++;
        const remRuns = runs - (sixes * 6 + fours * 4);
        if (remRuns >= 6 && sixes + fours < balls && (remRuns - 6 !== 5 || balls - sixes - fours - 1 >= 2)) {
          sixes++;
        } else if (remRuns >= 4 && sixes + fours < balls) {
          fours++;
        } else if (fours > 0 && remRuns >= 2) {
          fours--;
          sixes++;
        } else {
          break;
        }
      }

      // Deterministic guaranteed legal fallback if random draw fell off
      if (runs - (sixes * 6 + fours * 4) > (balls - sixes - fours) * 3 || sixes * 6 + fours * 4 > runs) {
        sixes = Math.min(balls, Math.floor(runs / 6));
        let rem = runs - sixes * 6;
        if (rem === 5 && sixes > 0) {
          sixes--;
          rem += 6;
        }
        fours = Math.min(balls - sixes, Math.floor(rem / 4));
      }

      return { fours, sixes };
    };

    return battersList.map((p, idx) => {
      const formattedName = formatPlayerInitial(p.name);
      if (idx >= activeBattersCount) {
        return {
          name: formattedName,
          dismissal: 'did not bat',
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          strikeRate: '0.0'
        };
      }

      const isOut = outBatters.has(idx);
      const runs = allocatedRuns[idx] || 0;
      const balls = allocatedBalls[idx] || 1;
      const { fours, sixes } = buildLegalBoundaries(runs, balls);

      const bowlerObj = opposingBowlers[idx % Math.max(1, opposingBowlers.length)];
      const fielderObj = opposingSquad[(idx + 1) % Math.max(1, opposingSquad.length)];
      const dismissal = isOut
        ? (idx % 3 === 0 ? 'b ' + formatPlayerInitial(bowlerObj?.name || 'Bowler')
           : idx % 3 === 1 ? 'c ' + formatPlayerInitial(fielderObj?.name || 'Fielder') + ' b ' + formatPlayerInitial(bowlerObj?.name || 'Bowler')
           : 'lbw b ' + formatPlayerInitial(bowlerObj?.name || 'Bowler'))
        : 'not out';

      return {
        name: formattedName,
        dismissal,
        runs,
        balls,
        fours,
        sixes,
        strikeRate: balls > 0 ? ((runs / balls) * 100).toFixed(1) : '0.0'
      };
    });
  };

  const distributeTeamBowling = (bowlersList: any[], targetRuns: number, wkts: number, totalLegalBalls: number) => {
    const safeBowlers = bowlersList.slice(0, 5);
    const numBowlers = Math.max(1, safeBowlers.length);

    // Allocate legal balls strictly <= 24 per bowler and summing EXACTLY to totalLegalBalls
    const safeBallsTotal = Math.min(numBowlers * 24, Math.max(numBowlers, totalLegalBalls));
    const ballAlloc = Array.from({ length: numBowlers }, (_, i) => {
      const base = Math.floor(safeBallsTotal / 6) >= numBowlers ? 18 : 6;
      return Math.min(24, base + (i < 3 ? 6 : 0));
    });
    let ballSum = ballAlloc.reduce((a, b) => a + b, 0);
    while (ballSum > safeBallsTotal) {
      let maxIdx = 0;
      for (let i = 1; i < ballAlloc.length; i++) {
        if (ballAlloc[i] > ballAlloc[maxIdx]) maxIdx = i;
      }
      if (ballAlloc[maxIdx] <= 1) break;
      ballAlloc[maxIdx] -= 1;
      ballSum -= 1;
    }
    while (ballSum < safeBallsTotal) {
      let minIdx = -1;
      let minVal = 99;
      for (let i = 0; i < ballAlloc.length; i++) {
        if (ballAlloc[i] < 24 && ballAlloc[i] < minVal) {
          minVal = ballAlloc[i];
          minIdx = i;
        }
      }
      if (minIdx === -1) break;
      ballAlloc[minIdx] += 1;
      ballSum += 1;
    }

    // Weight conceded runs slightly inversely by bowling skill, summing EXACTLY to targetRuns
    const rawRunWeights = safeBowlers.map((b, i) => {
      const skill = getEffectiveBowlingSkill(b);
      const econAdj = Math.max(0.75, 1.35 - (skill - 70) * 0.012);
      return Math.max(1, ballAlloc[i] * econAdj * (0.85 + Math.random() * 0.3));
    });
    const runWtSum = rawRunWeights.reduce((a, b) => a + b, 0) || 1;
    const runAlloc = rawRunWeights.map((wt) => Math.max(1, Math.round((wt / runWtSum) * targetRuns)));
    let runDiff = targetRuns - runAlloc.reduce((a, b) => a + b, 0);
    let rPtr = 0;
    while (runDiff !== 0 && rPtr < 300) {
      const idx = rPtr % numBowlers;
      if (runDiff > 0) {
        runAlloc[idx] += 1;
        runDiff -= 1;
      } else if (runAlloc[idx] > 1) {
        runAlloc[idx] -= 1;
        runDiff += 1;
      }
      rPtr++;
    }

    // Distribute wickets weighted toward higher bowling skill, summing EXACTLY to wkts
    const wktAlloc = Array(numBowlers).fill(0);
    let remW = Math.max(0, wkts);
    while (remW > 0) {
      const scores = safeBowlers.map((b, i) => Math.max(1, getEffectiveBowlingSkill(b) - 60) * (0.5 + Math.random()) / (1 + wktAlloc[i] * 0.6));
      let bestI = 0;
      for (let i = 1; i < scores.length; i++) {
        if (scores[i] > scores[bestI]) bestI = i;
      }
      wktAlloc[bestI] += 1;
      remW -= 1;
    }

    return safeBowlers.map((b, idx) => {
      const balls = ballAlloc[idx];
      const r = runAlloc[idx];
      const w = wktAlloc[idx];
      const oversStr = `${Math.floor(balls / 6)}.${balls % 6}`;
      const econ = balls > 0 ? ((r / balls) * 6).toFixed(2) : '0.00';

      return {
        name: formatPlayerInitial(b.name),
        overs: oversStr,
        maidens: balls >= 24 && r < 18 ? 1 : 0,
        runs: r,
        wickets: w,
        economy: econ
      };
    });
  };

  // squadA & squadB are already calibrated in authentic T20 #1-#11 order with <=4 overseas players
  const inn1Batters = squadA.length >= 11 ? squadA : [
    { name: `${fA.short} Opener 1`, role: 'BAT' },
    { name: `${fA.short} Opener 2`, role: 'BAT' },
    { name: `${fA.short} Top Order 3`, role: 'BAT' },
    { name: `${fA.short} Middle Order 4`, role: 'BAT' },
    { name: `${fA.short} All-Rounder 5`, role: 'AR' },
    { name: `${fA.short} Finisher 6`, role: 'BAT' },
    { name: `${fA.short} Wicket-Keeper 7`, role: 'WK' },
    { name: `${fA.short} Spinner 8`, role: 'BOWL' },
    { name: `${fA.short} Pacer 9`, role: 'BOWL' },
    { name: `${fA.short} Strike Bowler 10`, role: 'BOWL' },
    { name: `${fA.short} Tailender 11`, role: 'BOWL' },
  ];

  const inn2Bowlers = selectTopBowlersForMatch(squadB, 5);

  const batting1 = distributeTeamBatting(inn1Batters, runsA, wktsA, 120, squadB, inn2Bowlers);
  const bowling1 = distributeTeamBowling(inn2Bowlers, runsA, wktsA, 120);

  // Build Innings 2 Batting & Bowling Figures (Team B bats vs Team A bowls)
  const inn2Batters = squadB.length >= 11 ? squadB : [
    { name: `${fB.short} Opener 1`, role: 'BAT' },
    { name: `${fB.short} Opener 2`, role: 'BAT' },
    { name: `${fB.short} Top Order 3`, role: 'BAT' },
    { name: `${fB.short} Middle Order 4`, role: 'BAT' },
    { name: `${fB.short} All-Rounder 5`, role: 'AR' },
    { name: `${fB.short} Finisher 6`, role: 'BAT' },
    { name: `${fB.short} Wicket-Keeper 7`, role: 'WK' },
    { name: `${fB.short} Spinner 8`, role: 'BOWL' },
    { name: `${fB.short} Pacer 9`, role: 'BOWL' },
    { name: `${fB.short} Strike Bowler 10`, role: 'BOWL' },
    { name: `${fB.short} Tailender 11`, role: 'BOWL' },
  ];

  const inn1Bowlers = selectTopBowlersForMatch(squadA, 5);

  const batting2 = distributeTeamBatting(inn2Batters, runsB, wktsB, chaseBalls, squadA, inn1Bowlers);
  const bowling2 = distributeTeamBowling(inn1Bowlers, runsB, wktsB, chaseBalls);

  // Pick Player of the Match from the winning team
  let pomPlayer = '';
  let pomStats = '';
  if (aWon) {
    // Check if best bowler took 3+ wickets
    const topWicketBowler = [...bowling2].sort((x, y) => y.wickets - x.wickets)[0];
    const topRunBatter = [...batting1].sort((x, y) => y.runs - x.runs)[0];
    if (topWicketBowler && topWicketBowler.wickets >= 3) {
      pomPlayer = topWicketBowler.name;
      pomStats = `${topWicketBowler.wickets}/${topWicketBowler.runs} (${topWicketBowler.overs} ov)`;
    } else if (topRunBatter) {
      pomPlayer = topRunBatter.name;
      pomStats = `${topRunBatter.runs} runs (${topRunBatter.balls}b • ${topRunBatter.fours}x4, ${topRunBatter.sixes}x6)`;
    } else {
      pomPlayer = formatPlayerInitial(squadA[0]?.name || `${fA.short} Captain`);
      pomStats = 'Match Winning Captaincy & 42 runs';
    }
  } else {
    const topRunBatter = [...batting2].sort((x, y) => y.runs - x.runs)[0];
    const topWicketBowler = [...bowling1].sort((x, y) => y.wickets - x.wickets)[0];
    if (topRunBatter && topRunBatter.runs >= 45) {
      pomPlayer = topRunBatter.name;
      pomStats = `${topRunBatter.runs}* runs (${topRunBatter.balls}b • ${topRunBatter.fours}x4, ${topRunBatter.sixes}x6)`;
    } else if (topWicketBowler && topWicketBowler.wickets >= 3) {
      pomPlayer = topWicketBowler.name;
      pomStats = `${topWicketBowler.wickets}/${topWicketBowler.runs} (${topWicketBowler.overs} ov)`;
    } else {
      pomPlayer = formatPlayerInitial(squadB[0]?.name || `${fB.short} Star`);
      pomStats = '52* runs off 31 balls';
    }
  }

  const resultData: NonNullable<TournamentFixture['result']> = {
    winnerTeamId: winner.short.toLowerCase(),
    winnerName: winner.name,
    margin,
    teamARuns: runsA,
    teamAWickets: wktsA,
    teamAOvers: oversA,
    teamBRuns: runsB,
    teamBWickets: wktsB,
    teamBOvers: oversB,
    pomPlayer,
    pomStats
  };

  const scorecard: MatchScorecard = {
    tossSummary: `${fA.name} won the toss and elected to bat first`,
    inn1: {
      teamName: fA.name,
      teamShort: fA.short,
      teamColor: fA.color,
      totalRuns: runsA,
      totalWickets: wktsA,
      oversPlayed: oversA,
      battingScorecard: batting1,
      bowlingFigures: bowling1
    },
    inn2: {
      teamName: fB.name,
      teamShort: fB.short,
      teamColor: fB.color,
      totalRuns: runsB,
      totalWickets: wktsB,
      oversPlayed: oversB,
      battingScorecard: batting2,
      bowlingFigures: bowling2
    }
  };

  return {
    result: resultData,
    scorecard
  };
}
