import { getEffectiveBattingSkill, getEffectiveBowlingSkill } from './bowlerClassification';

export interface SimBatterRow {
  name: string;
  dismissal: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: string;
}

export interface SimBowlerRow {
  name: string;
  overs: string;
  maidens: number;
  runs: number;
  wickets: number;
  economy: string;
}

export interface SimInningsLike {
  teamName: string;
  teamShort: string;
  teamColor: string;
  totalRuns: number;
  totalWickets: number;
  oversPlayed: number;
  legalBalls?: number;
  balls: any[];
  battingScorecard: SimBatterRow[];
  bowlingFigures: SimBowlerRow[];
  fallOfWickets: Array<{ wicket: number; score: number; player: string; over: string }>;
  isComplete: boolean;
}

export interface OpponentImpactDecision {
  outPlayer: any;
  inPlayer: any;
  reason: string;
}

/**
 * Evaluates whether the opponent AI should automatically deploy its 12th Man Impact Player
 * based on live match situation, role deficits, and BCCI 4-overseas XI limits.
 */
export function evaluateOpponentImpactSub(params: {
  isOpponentBatting: boolean;
  activeXI: any[];
  fullRivalSquad: any[];
  activeInn: SimInningsLike;
  currentInnings: 1 | 2;
  targetRuns: number | null;
  strikerName?: string;
  nonStrikerName?: string;
  currentBowlerName?: string;
}): OpponentImpactDecision | null {
  const {
    isOpponentBatting,
    activeXI,
    fullRivalSquad,
    activeInn,
    currentInnings,
    targetRuns,
    strikerName,
    nonStrikerName,
    currentBowlerName,
  } = params;

  if (!activeXI?.length || !fullRivalSquad?.length) return null;

  const xiNames = new Set(activeXI.slice(0, 11).map((p) => p.name));
  const bench = fullRivalSquad.filter((p) => p?.name && !xiNames.has(p.name));
  if (bench.length === 0) return null;

  const legalBalls = activeInn.legalBalls ?? activeInn.balls.filter((b) => !b.isExtra).length;
  const oversCompleted = Math.floor(legalBalls / 6);
  const wkts = activeInn.totalWickets || 0;
  const overseasCount = activeXI.slice(0, 11).filter((p) => Boolean(p?.is_overseas)).length;

  const isDismissed = (nm: string) => {
    if (activeInn.fallOfWickets?.some((f) => f.player === nm)) return true;
    const row = activeInn.battingScorecard?.find((b) => b.name === nm);
    return Boolean(row && row.dismissal && row.dismissal !== 'not out');
  };

  if (isOpponentBatting) {
    const chaseUrgent =
      currentInnings === 2 && targetRuns !== null && targetRuns - activeInn.totalRuns > (120 - legalBalls) * 1.45;
    const battingNeed =
      (wkts >= 3 && legalBalls >= 24 && legalBalls <= 114) ||
      (oversCompleted >= 13 && legalBalls <= 114) ||
      (chaseUrgent && wkts >= 2);

    if (!battingNeed) return null;

    // Candidate to Sub OUT: non-crease, not dismissed, ideally specialist BOWL (not top/middle batter)
    const outCandidates = activeXI
      .slice(0, 11)
      .filter((p) => p.name !== strikerName && p.name !== nonStrikerName && !isDismissed(p.name))
      .sort((a, b) => {
        const scoreA = (a.role === 'BOWL' ? 0 : a.role === 'AR' ? 40 : 90) + getEffectiveBattingSkill(a);
        const scoreB = (b.role === 'BOWL' ? 0 : b.role === 'AR' ? 40 : 90) + getEffectiveBattingSkill(b);
        return scoreA - scoreB;
      });

    if (outCandidates.length === 0) return null;

    for (const outP of outCandidates) {
      const canBringOverseas = overseasCount - (outP.is_overseas ? 1 : 0) + 1 <= 4;
      const inCandidates = bench
        .filter((bp) => (canBringOverseas || !bp.is_overseas) && (bp.role === 'BAT' || bp.role === 'WK' || bp.role === 'AR'))
        .sort((a, b) => getEffectiveBattingSkill(b) - getEffectiveBattingSkill(a));

      const bestIn = inCandidates[0];
      if (bestIn && getEffectiveBattingSkill(bestIn) > getEffectiveBattingSkill(outP) + 4) {
        return {
          outPlayer: outP,
          inPlayer: bestIn,
          reason: wkts >= 3 ? 'Middle-Order Reinforcement' : 'Death-Overs Firepower Boost',
        };
      }
    }
    return null;
  } else {
    // Opponent is Bowling: trigger cleanly at over breaks after Powerplay when needing wicket/containment
    if (legalBalls % 6 !== 0 || oversCompleted < 5 || oversCompleted >= 19) return null;
    const currRR = legalBalls > 0 ? (activeInn.totalRuns / legalBalls) * 6 : 0;
    const bowlingNeed =
      (oversCompleted >= 6 && currRR >= 8.4) ||
      (oversCompleted >= 10 && wkts <= 2) ||
      oversCompleted >= 13;

    if (!bowlingNeed) return null;

    // Candidate to Sub OUT: pure BAT/WK (who hasn't bowled if possible), never active mid-over bowler
    const outCandidates = activeXI
      .slice(0, 11)
      .filter((p) => {
        if (legalBalls % 6 !== 0 && p.name === currentBowlerName) return false;
        return true;
      })
      .sort((a, b) => {
        const figA = activeInn.bowlingFigures?.find((bw) => bw.name === a.name);
        const figB = activeInn.bowlingFigures?.find((bw) => bw.name === b.name);
        const ovA = parseFloat(figA?.overs || '0') || 0;
        const ovB = parseFloat(figB?.overs || '0') || 0;
        const roleRank = (r?: string) => (r === 'BAT' || r === 'WK' ? 0 : r === 'AR' ? 40 : 90);
        const scoreA = roleRank(a.role) + ovA * 18 + getEffectiveBowlingSkill(a);
        const scoreB = roleRank(b.role) + ovB * 18 + getEffectiveBowlingSkill(b);
        return scoreA - scoreB;
      });

    if (outCandidates.length === 0) return null;

    for (const outP of outCandidates) {
      const canBringOverseas = overseasCount - (outP.is_overseas ? 1 : 0) + 1 <= 4;
      const inCandidates = bench
        .filter((bp) => (canBringOverseas || !bp.is_overseas) && (bp.role === 'BOWL' || bp.role === 'AR'))
        .sort((a, b) => getEffectiveBowlingSkill(b) - getEffectiveBowlingSkill(a));

      const bestIn = inCandidates[0];
      if (bestIn && getEffectiveBowlingSkill(bestIn) > getEffectiveBowlingSkill(outP) + 4) {
        return {
          outPlayer: outP,
          inPlayer: bestIn,
          reason: currRR >= 8.5 ? 'Run-Rate Containment Specialist' : 'Strike Bowling Breakthrough Sub',
        };
      }
    }
    return null;
  }
}

/**
 * Applies an Impact Player substitution to ONLY the target team's squad array (bat1Squad or bowl1Squad)
 * and registers the incoming player in BOTH innings scorecards/bowling figures so batting & bowling
 * stats/quotas always stay synchronized regardless of which innings or role is active.
 */
export function applyImpactSubToMatchState<TInn extends SimInningsLike>(params: {
  forUser: boolean;
  aBatsFirst: boolean;
  bat1Squad: any[];
  bowl1Squad: any[];
  inn1: TInn;
  inn2: TInn;
  outPlayerName: string;
  inPlayerObj: any;
}): {
  nextBat1Squad: any[];
  nextBowl1Squad: any[];
  nextInn1: TInn;
  nextInn2: TInn;
} {
  const { forUser, aBatsFirst, bat1Squad, bowl1Squad, inn1, inn2, outPlayerName, inPlayerObj } = params;
  const targetIsBat1 = forUser ? aBatsFirst : !aBatsFirst;

  const replaceInSquad = (squad: any[]) =>
    squad.map((p) => (p.name === outPlayerName ? inPlayerObj : p));

  const appendIfMissing = (inn: TInn): TInn => {
    const hasBat = inn.battingScorecard.some((b) => b.name === inPlayerObj.name);
    const hasBowl = inn.bowlingFigures.some((bw) => bw.name === inPlayerObj.name);
    if (hasBat && hasBowl) return inn;
    return {
      ...inn,
      battingScorecard: hasBat
        ? inn.battingScorecard
        : [
            ...inn.battingScorecard,
            {
              name: inPlayerObj.name,
              dismissal: 'not out',
              runs: 0,
              balls: 0,
              fours: 0,
              sixes: 0,
              strikeRate: '0.0',
            },
          ],
      bowlingFigures: hasBowl
        ? inn.bowlingFigures
        : [
            ...inn.bowlingFigures,
            {
              name: inPlayerObj.name,
              overs: '0.0',
              maidens: 0,
              runs: 0,
              wickets: 0,
              economy: '0.00',
            },
          ],
    };
  };

  return {
    nextBat1Squad: targetIsBat1 ? replaceInSquad(bat1Squad) : bat1Squad,
    nextBowl1Squad: targetIsBat1 ? bowl1Squad : replaceInSquad(bowl1Squad),
    nextInn1: appendIfMissing(inn1),
    nextInn2: appendIfMissing(inn2),
  };
}

/**
 * Guarantees that after a user picks an incoming batter in NextBatterModal,
 * the surviving NOT-OUT partner remains anchored on the crease and can never be overwritten.
 */
export function resolveCreaseAfterBatterChoice(params: {
  batSquad: any[];
  chosenIdx: number;
  dismissedSlot: 'striker' | 'nonStriker';
  survivingBatterName: string;
  currentStrikerIdx: number;
  currentNonStrikerIdx: number;
}): { strikerIdx: number; nonStrikerIdx: number } {
  const {
    batSquad,
    chosenIdx,
    dismissedSlot,
    survivingBatterName,
    currentStrikerIdx,
    currentNonStrikerIdx,
  } = params;

  const survivingIdx = survivingBatterName
    ? batSquad.findIndex((p, idx) => idx < 11 && p.name === survivingBatterName)
    : -1;

  if (dismissedSlot === 'striker') {
    const anchoredNonStriker =
      survivingIdx !== -1 && survivingIdx !== chosenIdx ? survivingIdx : currentNonStrikerIdx;
    return {
      strikerIdx: chosenIdx,
      nonStrikerIdx: anchoredNonStriker,
    };
  } else {
    const anchoredStriker =
      survivingIdx !== -1 && survivingIdx !== chosenIdx ? survivingIdx : currentStrikerIdx;
    return {
      strikerIdx: anchoredStriker,
      nonStrikerIdx: chosenIdx,
    };
  }
}
