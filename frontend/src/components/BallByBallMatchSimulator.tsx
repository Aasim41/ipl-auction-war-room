'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
  Play, 
  Pause, 
  SkipForward, 
  FastForward, 
  RotateCcw, 
  Trophy, 
  Swords, 
  X, 
  Activity, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  ArrowRight,
  Shield,
  Zap,
  ChevronRight,
  Target,
  Compass,
  Award,
  Volume2,
  VolumeX,
  ArrowUp,
  ArrowDown,
  ListOrdered,
  Users,
  Info,
  AlertCircle,
  Coins,
  Check,
  Lock,
  MessageSquare,
  ArrowUpDown
} from 'lucide-react';
import { FranchiseData } from '../data/franchises';
import { TournamentFixture, MatchScorecard } from '../data/scheduleGenerator';
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics';
import { getFranchiseAI } from '../data/franchiseAI';
import TeamLogo from './TeamLogo';
import { lockOrientation } from '../lib/orientationManager';
import { formatPlayerInitial } from '../lib/nameFormatter';
import { useCampaignStore } from '../store/useCampaignStore';
import { getDetailedPlayerRole, isPlayerSpinner } from '../lib/bowlerClassification';
import { getTeamTheme } from '../data/teamThemes';
import { ImpactPlayerSubModal } from './ImpactPlayerSubModal';
import { legalBallsToOversFloat, legalBallsToOversString } from '../lib/cricketMath';

interface BallByBallMatchSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  myFranchise: FranchiseData;
  mySquad: any[];
  userPlayingXIObjects?: any[];
  myPlayingXIIds?: string[];
  userBatFirstXI?: string[];
  userBowlFirstXI?: string[];
  batFirstImpactId?: string;
  bowlFirstImpactId?: string;
  rivalFranchise: FranchiseData;
  venueName: string;
  matchFixture?: TournamentFixture;
  onMatchComplete?: (result: TournamentFixture['result']) => void;
}

export type BattingTactic = 'DEFEND' | 'ROTATE' | 'ATTACK' | 'MAXIMUM' | '0' | '1' | '2' | '3' | '4' | '6' | 'DEFEND_OVER' | 'NORMAL_OVER' | 'ATTACK_OVER';
export type BowlingTactic = 'YORKER' | 'SLOWER' | 'BOUNCER' | 'GOOD_LENGTH' | 'DEFEND' | 'NORMAL' | 'ATTACK';

interface SimulatedBall {
  over: number;
  ball: number;
  striker: string;
  nonStriker: string;
  bowler: string;
  runs: number;
  isWicket: boolean;
  wicketType?: string;
  fielder?: string;
  isFour: boolean;
  isSix: boolean;
  isExtra?: boolean;
  extraType?: 'WD' | 'NB';
  isFreeHit?: boolean;
  commentary: string;
  totalRuns: number;
  totalWickets: number;
  shotDirection?: { x: number; y: number; name: string };
  tacticUsed?: string;
}

interface BatterRecord {
  name: string;
  dismissal: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: string;
}

interface BowlerRecord {
  name: string;
  overs: string;
  maidens: number;
  runs: number;
  wickets: number;
  economy: string;
}

interface InningsState {
  teamName: string;
  teamShort: string;
  teamColor: string;
  totalRuns: number;
  totalWickets: number;
  oversPlayed: number;
  legalBalls?: number;
  balls: SimulatedBall[];
  battingScorecard: BatterRecord[];
  bowlingFigures: BowlerRecord[];
  fallOfWickets: Array<{ wicket: number; score: number; player: string; over: string }>;
  isComplete: boolean;
}

function getInningsLegalBalls(inn?: InningsState | null): number {
  if (!inn) return 0;
  return inn.legalBalls ?? inn.balls.filter((b) => !b.isExtra).length;
}

const SHOT_ZONES = [
  { x: 30, y: 15, name: 'Third Man' },
  { x: 70, y: 15, name: 'Fine Leg' },
  { x: 15, y: 50, name: 'Deep Point' },
  { x: 85, y: 50, name: 'Square Leg' },
  { x: 20, y: 80, name: 'Extra Cover' },
  { x: 50, y: 90, name: 'Straight Long-Off' },
  { x: 80, y: 80, name: 'Deep Midwicket' },
  { x: 50, y: 85, name: 'Long-On' }
];

export interface DynamicFielder {
  name: string;
  x: string;
  y: string;
  isDeep: boolean;
}

export type AdaptiveBowlingPosture = 'aggressive' | 'normal' | 'defensive';

export function pickFrontlineOpeners(squad: any[]): [number, number] {
  if (!squad || squad.length < 2) return [0, 0];
  const scored = squad.slice(0, 11).map((p, idx) => {
    const roleBoost = p.role === 'BOWL' ? 200 : p.role === 'AR' ? 100 : 0;
    const pi = Number(p.Power_Index) || 75;
    return { idx, score: roleBoost + pi };
  });
  scored.sort((a, b) => b.score - a.score);
  return [scored[0].idx, scored[1].idx];
}

export function analyzeAdaptiveBowling(
  inn: InningsState | null,
  currentBatIntent: BattingTactic
): {
  posture: AdaptiveBowlingPosture;
  hotZone: string | null;
  aggressionRatio: number;
} {
  const recent = (inn?.balls || []).filter((b) => !b.isExtra).slice(-8);
  const currentAgg =
    currentBatIntent === '4' ||
    currentBatIntent === '6' ||
    currentBatIntent === 'ATTACK' ||
    currentBatIntent === 'ATTACK_OVER' ||
    currentBatIntent === 'MAXIMUM'
      ? 1
      : currentBatIntent === '0' ||
        currentBatIntent === 'DEFEND' ||
        currentBatIntent === 'DEFEND_OVER'
      ? 0
      : 0.45;

  if (recent.length === 0) {
    return {
      posture: currentAgg >= 0.9 ? 'defensive' : currentAgg <= 0.1 ? 'aggressive' : 'normal',
      hotZone: null,
      aggressionRatio: currentAgg
    };
  }

  let aggPoints = currentAgg * 2;
  const zoneCounts: Record<string, number> = {};
  recent.forEach((b) => {
    if (b.isFour || b.isSix) aggPoints += 1.3;
    else if (b.runs >= 2) aggPoints += 0.6;
    else if (b.runs === 0 || b.isWicket) aggPoints -= 0.35;
    if (b.runs >= 1 && b.shotDirection?.name) {
      zoneCounts[b.shotDirection.name] = (zoneCounts[b.shotDirection.name] || 0) + 1;
    }
  });

  const ratio = Math.max(0, Math.min(1, aggPoints / (recent.length + 2)));
  const topZone = Object.entries(zoneCounts).sort((a, b) => b[1] - a[1])[0];
  const hotZone = topZone && topZone[1] >= 2 ? topZone[0] : null;

  let posture: AdaptiveBowlingPosture = 'normal';
  if (ratio >= 0.52 || currentAgg >= 0.9 && ratio >= 0.38) {
    posture = 'defensive';
  } else if (ratio <= 0.24 || (currentAgg === 0 && ratio <= 0.35)) {
    posture = 'aggressive';
  }

  return { posture, hotZone, aggressionRatio: ratio };
}

export function getDynamicFieldPositions(
  ballsBowled: number,
  isSpinner: boolean,
  bowlingTactic: BowlingTactic,
  isLeftHanded: boolean,
  battingTactic: BattingTactic,
  posture: AdaptiveBowlingPosture = 'normal'
): { fielders: DynamicFielder[]; strategyLabel: string; deepCount: number; posture: AdaptiveBowlingPosture } {
  const over = Math.floor(ballsBowled / 6) + 1; // 1 to 20
  const isPowerplay = over <= 6; // Umpire Rule: Max 2 fielders outside 30-yd circle
  const isMiddleOvers = over >= 7 && over <= 15; // Max 4 outside

  let rawFielders: Array<{ name: string; x: number; y: number; isDeep: boolean }> = [];
  let strategyLabel = '';

  if (isPowerplay) {
    // Powerplay respects strict max 2 deep fielders while adapting inner ring aggression
    if (posture === 'aggressive') {
      strategyLabel = 'AGGRESSIVE FIELD (SLIPS + CATCHERS)';
      rawFielders = [
        { name: '2nd Slip', x: 34, y: 78, isDeep: false },
        { name: 'Gully', x: 26, y: 69, isDeep: false },
        { name: 'Short Cover', x: 25, y: 51, isDeep: false },
        { name: 'Mid-Off', x: 40, y: 34, isDeep: false },
        { name: 'Mid-On', x: 60, y: 34, isDeep: false },
        { name: 'Short Mid-Wkt', x: 70, y: 54, isDeep: false },
        { name: 'Short Leg', x: 62, y: 74, isDeep: false },
        { name: 'Third Man', x: 20, y: 82, isDeep: true },
        { name: 'Deep Fine Leg', x: 80, y: 82, isDeep: true }
      ];
    } else if (posture === 'defensive') {
      strategyLabel = 'DEFENSIVE POWERPLAY (BOUNDARY GUARD)';
      rawFielders = [
        { name: 'Backward Point', x: 23, y: 63, isDeep: false },
        { name: 'Cover Ring', x: 22, y: 46, isDeep: false },
        { name: 'Long-Off Ring', x: 35, y: 29, isDeep: false },
        { name: 'Long-On Ring', x: 65, y: 29, isDeep: false },
        { name: 'Square Ring', x: 79, y: 54, isDeep: false },
        { name: 'Third Man', x: 22, y: 78, isDeep: false },
        { name: 'Fine Leg', x: 74, y: 78, isDeep: false },
        { name: 'Deep Cover', x: 14, y: 42, isDeep: true },
        { name: 'Deep Mid-Wicket', x: 86, y: 44, isDeep: true }
      ];
    } else if (isSpinner) {
      strategyLabel = 'BALANCED POWERPLAY (SPIN RING)';
      rawFielders = [
        { name: 'Slip', x: 38, y: 72, isDeep: false },
        { name: 'Short Cover', x: 26, y: 55, isDeep: false },
        { name: 'Cover Point', x: 20, y: 64, isDeep: false },
        { name: 'Mid-Off', x: 38, y: 35, isDeep: false },
        { name: 'Mid-On', x: 62, y: 35, isDeep: false },
        { name: 'Short Mid-Wkt', x: 74, y: 55, isDeep: false },
        { name: 'Short Fine', x: 68, y: 76, isDeep: false },
        { name: 'Deep Cover', x: 14, y: 44, isDeep: true },
        { name: 'Deep Mid-Wicket', x: 84, y: 44, isDeep: true }
      ];
    } else {
      strategyLabel = 'BALANCED POWERPLAY';
      rawFielders = [
        { name: '1st Slip', x: 37, y: 74, isDeep: false },
        { name: 'Gully', x: 30, y: 68, isDeep: false },
        { name: 'Cover Point', x: 20, y: 58, isDeep: false },
        { name: 'Extra Cover', x: 28, y: 46, isDeep: false },
        { name: 'Mid-Off', x: 38, y: 34, isDeep: false },
        { name: 'Mid-On', x: 62, y: 34, isDeep: false },
        { name: 'Square Leg', x: 76, y: 60, isDeep: false },
        { name: 'Third Man', x: 18, y: 80, isDeep: true },
        { name: 'Deep Fine Leg', x: 82, y: 80, isDeep: true }
      ];
    }
  } else if (isMiddleOvers) {
    if (posture === 'aggressive') {
      strategyLabel = 'AGGRESSIVE RING (WICKET HUNT)';
      rawFielders = [
        { name: 'Slip', x: 37, y: 76, isDeep: false },
        { name: 'Short Cover', x: 26, y: 52, isDeep: false },
        { name: 'Mid-Off', x: 38, y: 35, isDeep: false },
        { name: 'Mid-On', x: 62, y: 35, isDeep: false },
        { name: 'Short Mid-Wkt', x: 70, y: 52, isDeep: false },
        { name: 'Catching Leg', x: 64, y: 70, isDeep: false },
        { name: 'Point', x: 22, y: 62, isDeep: false },
        { name: 'Long-Off', x: 30, y: 15, isDeep: true },
        { name: 'Deep Mid-Wkt', x: 84, y: 45, isDeep: true }
      ];
    } else if (posture === 'defensive' || isSpinner) {
      strategyLabel = posture === 'defensive' ? 'DEFENSIVE SPREAD (4 DEEP)' : 'BALANCED MIDDLE (4 DEEP)';
      rawFielders = [
        { name: 'Short Third', x: 32, y: 72, isDeep: false },
        { name: 'Cover', x: 25, y: 52, isDeep: false },
        { name: 'Mid-Off', x: 38, y: 36, isDeep: false },
        { name: 'Short Mid-Wkt', x: 70, y: 54, isDeep: false },
        { name: 'Square Leg', x: 76, y: 64, isDeep: false },
        { name: 'Deep Cover', x: 16, y: 42, isDeep: true },
        { name: 'Long-Off', x: 28, y: 15, isDeep: true },
        { name: 'Long-On', x: 72, y: 15, isDeep: true },
        { name: 'Deep Mid-Wkt', x: 84, y: 45, isDeep: true }
      ];
    } else {
      strategyLabel = 'BALANCED RING (4 DEEP)';
      rawFielders = [
        { name: 'Point', x: 22, y: 60, isDeep: false },
        { name: 'Cover', x: 28, y: 48, isDeep: false },
        { name: 'Mid-On', x: 62, y: 36, isDeep: false },
        { name: 'Short Mid-Wkt', x: 72, y: 56, isDeep: false },
        { name: 'Short Fine', x: 68, y: 74, isDeep: false },
        { name: 'Third Man', x: 18, y: 82, isDeep: true },
        { name: 'Deep Point', x: 12, y: 52, isDeep: true },
        { name: 'Long-Off', x: 28, y: 14, isDeep: true },
        { name: 'Deep Mid-Wkt', x: 82, y: 42, isDeep: true }
      ];
    }
  } else {
    // Death Overs (Overs 16 - 20)
    if (posture === 'aggressive') {
      strategyLabel = 'AGGRESSIVE DEATH (STRIKE RING)';
      rawFielders = [
        { name: 'Short Third', x: 30, y: 74, isDeep: false },
        { name: 'Extra Cover', x: 26, y: 48, isDeep: false },
        { name: 'Mid-Off', x: 38, y: 34, isDeep: false },
        { name: 'Mid-On', x: 62, y: 34, isDeep: false },
        { name: 'Catching Wkt', x: 70, y: 56, isDeep: false },
        { name: 'Short Fine', x: 68, y: 74, isDeep: false },
        { name: 'Long-Off', x: 26, y: 12, isDeep: true },
        { name: 'Long-On', x: 74, y: 12, isDeep: true },
        { name: 'Deep Mid-Wkt', x: 86, y: 46, isDeep: true }
      ];
    } else if (bowlingTactic === 'YORKER' || posture === 'defensive') {
      strategyLabel = 'DEFENSIVE DEATH (5 BOUNDARY RIDERS)';
      rawFielders = [
        { name: 'Extra Cover', x: 26, y: 48, isDeep: false },
        { name: 'Point', x: 22, y: 62, isDeep: false },
        { name: 'Mid-Wicket', x: 72, y: 54, isDeep: false },
        { name: 'Short Fine', x: 68, y: 74, isDeep: false },
        { name: 'Third Man', x: 16, y: 84, isDeep: true },
        { name: 'Long-Off', x: 26, y: 12, isDeep: true },
        { name: 'Long-On', x: 74, y: 12, isDeep: true },
        { name: 'Deep Mid-Wkt', x: 85, y: 40, isDeep: true },
        { name: 'Deep Square', x: 85, y: 68, isDeep: true }
      ];
    } else if (bowlingTactic === 'BOUNCER') {
      strategyLabel = 'AGGRESSIVE BOUNCER TRAP';
      rawFielders = [
        { name: 'Point', x: 22, y: 62, isDeep: false },
        { name: 'Cover', x: 28, y: 48, isDeep: false },
        { name: 'Mid-Off', x: 38, y: 36, isDeep: false },
        { name: 'Short Leg', x: 64, y: 68, isDeep: false },
        { name: 'Fine Leg Rope', x: 82, y: 84, isDeep: true },
        { name: 'Deep Square', x: 88, y: 62, isDeep: true },
        { name: 'Deep Mid-Wkt', x: 84, y: 40, isDeep: true },
        { name: 'Long-On', x: 72, y: 12, isDeep: true },
        { name: 'Third Man', x: 18, y: 82, isDeep: true }
      ];
    } else {
      strategyLabel = 'BALANCED DEATH (5 DEEP)';
      rawFielders = [
        { name: 'Cover', x: 26, y: 50, isDeep: false },
        { name: 'Mid-Off', x: 38, y: 36, isDeep: false },
        { name: 'Mid-Wicket', x: 72, y: 54, isDeep: false },
        { name: 'Short Fine', x: 68, y: 74, isDeep: false },
        { name: 'Deep Point', x: 12, y: 64, isDeep: true },
        { name: 'Deep Cover', x: 14, y: 38, isDeep: true },
        { name: 'Long-Off', x: 26, y: 12, isDeep: true },
        { name: 'Long-On', x: 74, y: 12, isDeep: true },
        { name: 'Deep Mid-Wkt', x: 86, y: 45, isDeep: true }
      ];
    }
  }

  const adjustedFielders: DynamicFielder[] = rawFielders.map((f) => {
    let finalX = f.x;
    let finalName = f.name;

    if (isLeftHanded) {
      finalX = 100 - f.x;
      if (finalName.includes('Cover') || finalName.includes('Point') || finalName.includes('Third')) {
        finalName = finalName.replace('Cover', 'Mid-Wkt').replace('Point', 'Square Leg').replace('Third Man', 'Fine Leg').replace('Short Third', 'Short Fine');
      } else if (finalName.includes('Mid-Wkt') || finalName.includes('Square') || finalName.includes('Fine')) {
        finalName = finalName.replace('Mid-Wkt', 'Cover').replace('Square Leg', 'Point').replace('Fine Leg', 'Third Man').replace('Short Fine', 'Short Third');
      }
    }

    let finalY = f.y;
    if (battingTactic === 'MAXIMUM' && !f.isDeep) {
      finalY = Math.max(15, f.y - 3);
    } else if (battingTactic === 'DEFEND' && !f.isDeep) {
      finalY = Math.min(78, f.y + 3);
    }

    return {
      name: finalName,
      x: `${finalX}%`,
      y: `${finalY}%`,
      isDeep: f.isDeep
    };
  });

  const deepCount = adjustedFielders.filter(f => f.isDeep).length;
  return { fielders: adjustedFielders, strategyLabel, deepCount, posture };
}

export default function BallByBallMatchSimulator({
  isOpen,
  onClose,
  myFranchise,
  mySquad,
  userPlayingXIObjects,
  myPlayingXIIds,
  userBatFirstXI,
  userBowlFirstXI,
  batFirstImpactId,
  bowlFirstImpactId,
  rivalFranchise,
  venueName,
  matchFixture,
  onMatchComplete
}: BallByBallMatchSimulatorProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Tabs: 'arena' | 'scorecard'
  const [activeTab, setActiveTab] = useState<'arena' | 'scorecard'>('arena');

  // Match control
  const [currentInnings, setCurrentInnings] = useState<1 | 2>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [matchDone, setMatchDone] = useState(false);
  const [isBallAnimating, setIsBallAnimating] = useState(false);

  // User Interactive Tactical Intent
  const [battingTactic, setBattingTactic] = useState<BattingTactic>('ROTATE');
  const [bowlingTactic, setBowlingTactic] = useState<BowlingTactic>('GOOD_LENGTH');

  // Innings Data
  const [inn1, setInn1] = useState<InningsState | null>(null);
  const [inn2, setInn2] = useState<InningsState | null>(null);
  const [potm, setPotm] = useState<{ player: string; team: string; stats: string } | null>(null);
  const [matchResultSummary, setMatchResultSummary] = useState<TournamentFixture['result'] | null>(null);

  // Active Innings State Trackers
  const [strikerIdx, setStrikerIdx] = useState(0);
  const [nonStrikerIdx, setNonStrikerIdx] = useState(1);
  const [nextBatterIdx, setNextBatterIdx] = useState(2);
  const [currentBowlerIdx, setCurrentBowlerIdx] = useState(0);
  const [lastBowlerIdx, setLastBowlerIdx] = useState<number | null>(null);

  // Tactical management modal states
  const [openingBowler1Idx, setOpeningBowler1Idx] = useState(0);
  const [openingBowler2Idx, setOpeningBowler2Idx] = useState(1);
  const [openingBowlersConfirmed, setOpeningBowlersConfirmed] = useState(false);
  const [openingBattersConfirmed, setOpeningBattersConfirmed] = useState(false);
  const [showOpeningBowlersModal, setShowOpeningBowlersModal] = useState(false);
  const [showNextBatterModal, setShowNextBatterModal] = useState(false);
  const [dismissedBatterSlot, setDismissedBatterSlot] = useState<'striker' | 'nonStriker'>('striker');
  const [dismissedBatterName, setDismissedBatterName] = useState<string>('');

  const [showBowlerModal, setShowBowlerModal] = useState(false);
  const [showBattingOrderModal, setShowBattingOrderModal] = useState(false);
  const [showOpeningPairModal, setShowOpeningPairModal] = useState(false);
  const [showPastOversModal, setShowPastOversModal] = useState(false);
  const [showCommentaryModal, setShowCommentaryModal] = useState(false);
  const [commentaryInningsTab, setCommentaryInningsTab] = useState<1 | 2>(1);
  const [commentarySortDesc, setCommentarySortDesc] = useState(true);
  const [expandedHUDCard, setExpandedHUDCard] = useState<'batter' | 'bowler' | null>(null);
  const [scorecardInningsView, setScorecardInningsView] = useState<1 | 2>(1);

  // Event banner
  const [eventBanner, setEventBanner] = useState<{ text: string; subtext: string; color: string } | null>(null);
  const [lastShotTraj, setLastShotTraj] = useState<{ x: number; y: number; name: string } | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  // Strategic Impact Sub & Radar View Mode
  const [showImpactSubModal, setShowImpactSubModal] = useState(false);
  const [impactSubUsed, setImpactSubUsed] = useState(false);
  const [impactNotification, setImpactNotification] = useState<string | null>(null);
  const [radarViewMode, setRadarViewMode] = useState<'field' | 'wagon'>('field');
  const [simControlMode, setSimControlMode] = useState<'ball_by_ball' | 'full_over'>('ball_by_ball');
  const [bowlerCurrentSpellOvers, setBowlerCurrentSpellOvers] = useState<number>(0);
  const [isFreeHit, setIsFreeHit] = useState<boolean>(false);

  const isBatterDismissed = (name?: string, inn?: InningsState | null) => {
    if (!name || !inn) return false;
    if (inn.fallOfWickets && inn.fallOfWickets.some(f => f.player === name)) return true;
    const b = inn.battingScorecard?.find(sb => sb.name === name);
    return !!(b && b.dismissal && b.dismissal !== 'not out');
  };

  useEffect(() => {
    setIsMuted(gameAudio.isMuted());
    const handleSoundChange = (e: any) => {
      if (e?.detail) setIsMuted(e.detail.isMuted);
    };
    window.addEventListener('auctionxi_sound_change', handleSoundChange);
    return () => window.removeEventListener('auctionxi_sound_change', handleSoundChange);
  }, []);

  // Maintain Portrait Screen Orientation for ergonomic mobile gameplay
  useEffect(() => {
    lockOrientation('portrait');
    return () => {
      lockOrientation('portrait');
    };
  }, [isOpen]);

  // Squads
  const [bat1Squad, setBat1Squad] = useState<any[]>([]);
  const [bowl1Squad, setBowl1Squad] = useState<any[]>([]);
  const [aBatsFirst, setABatsFirst] = useState(true);

  // Toss Ceremony State
  const [tossPhase, setTossPhase] = useState<'ceremony' | 'arena'>('ceremony');
  const [userCoinCall, setUserCoinCall] = useState<'heads' | 'tails'>('heads');
  const [isFlippingCoin, setIsFlippingCoin] = useState(false);
  const [coinResult, setCoinResult] = useState<'heads' | 'tails' | null>(null);
  const [tossWinner, setTossWinner] = useState<'user' | 'rival' | null>(null);
  const [tossDecision, setTossDecision] = useState<'bat' | 'bowl' | null>(null);
  const [tossSummaryText, setTossSummaryText] = useState<string>('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const matchInitializedKeyRef = useRef<string | null>(null);
  const currentMatchKey = matchFixture 
    ? `m_${matchFixture.matchNo}_${matchFixture.teamAId}_vs_${matchFixture.teamBId}` 
    : `${myFranchise.short}_vs_${rivalFranchise.short}`;

  // Calibrate authentic T20 batting order: Openers -> Anchor -> Middle Finishers -> All-rounders -> Frontline Bowlers
  const calibrateT20BattingOrder = (squad: any[]): any[] => {
    if (!squad || squad.length === 0) return [];
    const openers: any[] = [];
    const topOrder: any[] = [];
    const middleOrder: any[] = [];
    const allRounders: any[] = [];
    const frontlineBowlers: any[] = [];

    const knownOpeners = [
      'Head', 'Kohli', 'Rohit', 'Jaiswal', 'Gill', 'Gaikwad', 'Salt', 'Buttler',
      'Abhishek', 'Rahul', 'de Kock', 'Faf', 'Conway', 'Ishan', 'Prabhsimran', 'Warner', 'Dhawan'
    ];

    squad.forEach(player => {
      const name = player.name || '';
      const role = player.role || '';
      const isKnownOpener = knownOpeners.some(k => name.includes(k));

      if (isKnownOpener || (role === 'BAT' && openers.length < 2)) {
        openers.push(player);
      } else if (role === 'BAT' || role === 'WK') {
        if (topOrder.length < 2) topOrder.push(player);
        else middleOrder.push(player);
      } else if (role === 'AR') {
        allRounders.push(player);
      } else {
        frontlineBowlers.push(player);
      }
    });

    const ordered = [
      ...openers,
      ...topOrder,
      ...middleOrder,
      ...allRounders,
      ...frontlineBowlers
    ];

    squad.forEach(p => {
      if (!ordered.some(op => op.name === p.name || (op.player_id && op.player_id === p.player_id))) {
        ordered.push(p);
      }
    });

    return ordered;
  };

  const setupMatchTeams = (userBatsFirst: boolean) => {
    setABatsFirst(userBatsFirst);
    const chosenUserIds = userBatsFirst
      ? (userBatFirstXI && userBatFirstXI.length >= 11 ? userBatFirstXI : (myPlayingXIIds || []))
      : (userBowlFirstXI && userBowlFirstXI.length >= 11 ? userBowlFirstXI : (myPlayingXIIds || []));

    let userXI: any[] = [];
    if (userPlayingXIObjects && userPlayingXIObjects.length >= 11) {
      userXI = [...userPlayingXIObjects.slice(0, 11)];
    } else if (chosenUserIds.length >= 11) {
      userXI = chosenUserIds.map(id => mySquad.find(p => p.player_id === id)).filter(Boolean);
    }
    if (userXI.length < 11) {
      userXI = (mySquad.length >= 11 ? mySquad : calibrateT20BattingOrder(mySquad)).slice(0, 11);
    }

    // Opponent team always follows authentic broadcast T20 order
    const rawRivalXI = (rivalFranchise.squad2026 || []).slice(0, 11);
    const rivalXI = calibrateT20BattingOrder(rawRivalXI).slice(0, 11);

    const firstBatTeam = userBatsFirst ? myFranchise : rivalFranchise;
    const firstBowlTeam = userBatsFirst ? rivalFranchise : myFranchise;
    const firstBatSquad = userBatsFirst ? userXI : rivalXI;
    const firstBowlSquad = userBatsFirst ? rivalXI : userXI;

    setBat1Squad(firstBatSquad);
    setBowl1Squad(firstBowlSquad);

    const initInn1: InningsState = {
      teamName: firstBatTeam.name,
      teamShort: firstBatTeam.short,
      teamColor: firstBatTeam.color,
      totalRuns: 0,
      totalWickets: 0,
      oversPlayed: 0,
      legalBalls: 0,
      balls: [],
      battingScorecard: firstBatSquad.slice(0, 11).map(p => ({
        name: p.name,
        dismissal: 'not out',
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        strikeRate: '0.0'
      })),
      bowlingFigures: firstBowlSquad.slice(0, 11).map(b => ({
        name: b.name,
        overs: '0.0',
        maidens: 0,
        runs: 0,
        wickets: 0,
        economy: '0.00'
      })),
      fallOfWickets: [],
      isComplete: false
    };

    const initInn2: InningsState = {
      teamName: firstBowlTeam.name,
      teamShort: firstBowlTeam.short,
      teamColor: firstBowlTeam.color,
      totalRuns: 0,
      totalWickets: 0,
      oversPlayed: 0,
      legalBalls: 0,
      balls: [],
      battingScorecard: firstBowlSquad.slice(0, 11).map(p => ({
        name: p.name,
        dismissal: 'not out',
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        strikeRate: '0.0'
      })),
      bowlingFigures: firstBatSquad.slice(0, 11).map(b => ({
        name: b.name,
        overs: '0.0',
        maidens: 0,
        runs: 0,
        wickets: 0,
        economy: '0.00'
      })),
      fallOfWickets: [],
      isComplete: false
    };

    const [open1, open2] = pickFrontlineOpeners(firstBowlSquad);
    setOpeningBowler1Idx(open1);
    setOpeningBowler2Idx(open2);
    setInn1(initInn1);
    setInn2(initInn2);
    setCurrentInnings(1);
    setStrikerIdx(0);
    setNonStrikerIdx(1);
    setNextBatterIdx(2);
    setCurrentBowlerIdx(open1);
    setIsFreeHit(false);
    setMatchDone(false);
    setIsPlaying(false);
    setActiveTab('arena');
    setLastShotTraj(null);
  };

  const persistMatchState = (overrides?: Partial<any>) => {
    if (!matchFixture) return;
    try {
      const stateToSave = {
        fixtureMatchNo: matchFixture.matchNo,
        matchKey: currentMatchKey,
        tossPhase,
        userCoinCall,
        coinResult,
        tossWinner,
        tossDecision,
        tossSummaryText,
        aBatsFirst,
        bat1Squad,
        bowl1Squad,
        currentInnings,
        inn1,
        inn2,
        strikerIdx,
        nonStrikerIdx,
        nextBatterIdx,
        currentBowlerIdx,
        battingTactic,
        bowlingTactic,
        matchDone,
        matchResultSummary,
        potm,
        lastSavedTime: Date.now(),
        ...overrides
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('auctionxi_active_match_simulation', JSON.stringify(stateToSave));
      }
      useCampaignStore.getState().saveActiveMatchSimulation?.(stateToSave);
    } catch (e) {
      console.warn('Failed to persist match state:', e);
    }
  };

  const [resumedBanner, setResumedBanner] = useState<string | null>(null);

  // Initialize Match Setup on Open (with Match Resumption Support)
  useEffect(() => {
    if (!isOpen) {
      setIsPlaying(false);
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    if (matchInitializedKeyRef.current === currentMatchKey && inn1) {
      return;
    }

    // Check if there is an in-progress saved match to resume
    let savedSim: any = useCampaignStore.getState().getActiveCampaign()?.activeMatchSimulation;
    if (!savedSim && typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('auctionxi_active_match_simulation');
        if (raw) savedSim = JSON.parse(raw);
      } catch (e) {}
    }

    if (savedSim && savedSim.matchKey === currentMatchKey && !savedSim.matchDone && savedSim.inn1) {
      const savedTeams = [savedSim.inn1?.teamShort?.toLowerCase(), savedSim.inn2?.teamShort?.toLowerCase()].filter(Boolean);
      const currentTeams = [myFranchise.short.toLowerCase(), rivalFranchise.short.toLowerCase()];
      const teamsMatch = currentTeams.every(t => savedTeams.includes(t));
      if (teamsMatch) {
        matchInitializedKeyRef.current = currentMatchKey;
        if (savedSim.inn1?.teamShort) {
          setABatsFirst(savedSim.inn1.teamShort.toLowerCase() === myFranchise.short.toLowerCase());
        } else {
          setABatsFirst(savedSim.aBatsFirst ?? true);
        }
        if (savedSim.bat1Squad?.length) setBat1Squad(savedSim.bat1Squad);
        if (savedSim.bowl1Squad?.length) setBowl1Squad(savedSim.bowl1Squad);
        setInn1(savedSim.inn1);
        setInn2(savedSim.inn2);
        setCurrentInnings(savedSim.currentInnings || 1);
        setStrikerIdx(savedSim.strikerIdx || 0);
        setNonStrikerIdx(savedSim.nonStrikerIdx || 1);
        setNextBatterIdx(savedSim.nextBatterIdx || 2);
        setCurrentBowlerIdx(savedSim.currentBowlerIdx || 0);
        setIsFreeHit(Boolean(savedSim.isFreeHit));
        setBattingTactic(savedSim.battingTactic || 'ROTATE');
        setBowlingTactic(savedSim.bowlingTactic || 'GOOD_LENGTH');
        setTossPhase(savedSim.tossPhase || 'arena');
        setTossSummaryText(savedSim.tossSummaryText || '');
        setUserCoinCall(savedSim.userCoinCall || 'heads');
        setCoinResult(savedSim.coinResult || null);
        setTossWinner(savedSim.tossWinner || null);
        setTossDecision(savedSim.tossDecision || null);
        setMatchDone(false);
        setIsPlaying(false);

        const activeInn = (savedSim.currentInnings === 2 ? savedSim.inn2 : savedSim.inn1) || savedSim.inn1;
        const bCount = getInningsLegalBalls(activeInn);
        setResumedBanner(`Resumed Match: Over ${legalBallsToOversString(bCount)} (${activeInn?.totalRuns || 0}/${activeInn?.totalWickets || 0})`);
        setTimeout(() => setResumedBanner(null), 4000);
        return;
      }
    }

    matchInitializedKeyRef.current = currentMatchKey;

    // Default fresh match setup
    setupMatchTeams(true);
  }, [isOpen, currentMatchKey]);

  // Debounced auto-persist mid-match simulation state so rapid ball ticks stay 60fps
  useEffect(() => {
    if (!isOpen || matchDone || tossPhase !== 'arena' || !inn1 || !inn2) return;
    if (matchInitializedKeyRef.current !== currentMatchKey) return;
    const t = setTimeout(() => {
      persistMatchState({ isFreeHit });
    }, 250);
    return () => clearTimeout(t);
  }, [isOpen, matchDone, tossPhase, inn1, inn2, currentInnings, strikerIdx, nonStrikerIdx, currentBowlerIdx, isFreeHit, currentMatchKey]);

  const handleSpinCoin = () => {
    if (isFlippingCoin) return;
    gameAudio.unlockAudio();
    setIsFlippingCoin(true);
    gameAudio.playCoinFlip();
    triggerGameHaptic('medium');

    setTimeout(() => {
      gameAudio.playCoinClink();
      const outcome: 'heads' | 'tails' = Math.random() > 0.5 ? 'heads' : 'tails';
      setCoinResult(outcome);
      setIsFlippingCoin(false);

      const userWon = userCoinCall === outcome;
      if (userWon) {
        setTossWinner('user');
        gameAudio.playConfettiFanfare();
        triggerGameHaptic('heavy');
      } else {
        setTossWinner('rival');
        // AI Decides based on venue
        const favorsChase = venueName.toLowerCase().includes('mumbai') || 
                             venueName.toLowerCase().includes('wankhede') || 
                             venueName.toLowerCase().includes('bengaluru') || 
                             venueName.toLowerCase().includes('kolkata');
        const aiDecision: 'bat' | 'bowl' = favorsChase ? 'bowl' : 'bat';
        setTossDecision(aiDecision);
        gameAudio.playTradeReject();
        triggerGameHaptic('light');
      }
    }, 1100);
  };

  const handleApplyTossDecision = (electedToBat: boolean, summary: string) => {
    setupMatchTeams(electedToBat);
    setTossSummaryText(summary);
    setTossPhase('arena');
    gameAudio.playUiTap('select');
    triggerGameHaptic('light');
    persistMatchState({
      tossPhase: 'arena',
      tossSummaryText: summary,
      aBatsFirst: electedToBat
    });
  };

  const handleQuickTossSkip = () => {
    const userBatsFirst = Math.random() > 0.5;
    setupMatchTeams(userBatsFirst);
    const summary = userBatsFirst
      ? `${myFranchise.short} won toss, elected to bat`
      : `${rivalFranchise.short} won toss, elected to bat`;
    setTossSummaryText(summary);
    setTossPhase('arena');
    persistMatchState({
      tossPhase: 'arena',
      tossSummaryText: summary,
      aBatsFirst: userBatsFirst
    });
  };

  // Is User's Team currently batting or bowling?
  // Strictly derived from whether the active batting team is myFranchise
  const activeInningsForRole = currentInnings === 1 ? inn1 : inn2;
  const isUserBatting = Boolean(
    activeInningsForRole?.teamShort
      ? activeInningsForRole.teamShort.toLowerCase() === myFranchise.short.toLowerCase()
      : (currentInnings === 1 ? aBatsFirst : !aBatsFirst)
  );
  const isUserBowling = !isUserBatting;

  const getBowlerOversCount = (figures: Array<{ name: string; overs: string }>, bowlerName: string): number => {
    const fig = figures.find(f => f.name === bowlerName);
    if (!fig) return 0;
    const num = parseFloat(fig.overs) || 0;
    return Math.floor(num);
  };

  /**
   * Default 4-over paired spell rotation:
   * Alternates ends cleanly between the two operating bowlers until either reaches their 4-over quota,
   * before rotating to the next frontline BOWL/AR option (while never repeating consecutive overs).
   */
  const pickNextSpellBowlerIdx = (
    finishedIdx: number,
    prevPartnerIdx: number | null,
    bowlersList: Array<{ name: string; overs: string }>,
    squad: any[],
    open2Idx: number,
    completedOversCount: number
  ): number => {
    const len = squad.length || 1;
    if (completedOversCount === 1) {
      const candidate = open2Idx % len;
      if (candidate !== finishedIdx) return candidate;
    }

    if (
      prevPartnerIdx !== null &&
      prevPartnerIdx !== finishedIdx &&
      prevPartnerIdx >= 0 &&
      prevPartnerIdx < Math.min(11, len)
    ) {
      const partnerName = squad[prevPartnerIdx]?.name;
      if (partnerName && getBowlerOversCount(bowlersList, partnerName) < 4) {
        return prevPartnerIdx;
      }
    }

    const candidateIndices: number[] = [];
    squad.slice(0, 11).forEach((p, idx) => {
      if (p.role === 'BOWL' || p.role === 'AR') candidateIndices.push(idx);
    });
    squad.slice(0, 11).forEach((_, idx) => {
      if (!candidateIndices.includes(idx)) candidateIndices.push(idx);
    });

    for (const cIdx of candidateIndices) {
      if (cIdx !== finishedIdx) {
        const candidateName = squad[cIdx]?.name;
        if (candidateName && getBowlerOversCount(bowlersList, candidateName) < 4) {
          return cIdx;
        }
      }
    }
    return finishedIdx;
  };

  // Trigger opening bowler selection at start of bowling innings (Overs 1 & 2)
  useEffect(() => {
    if (tossPhase === 'arena' && isUserBowling && !openingBowlersConfirmed && !matchDone) {
      const activeInn = currentInnings === 1 ? inn1 : inn2;
      const balls = activeInn?.balls?.length || 0;
      if (balls === 0) {
        setShowOpeningBowlersModal(true);
      }
    }
  }, [tossPhase, isUserBowling, openingBowlersConfirmed, currentInnings, inn1, inn2, matchDone]);

  // Trigger opening batter selection at start of batting innings (Striker & Non-Striker)
  useEffect(() => {
    if (tossPhase === 'arena' && isUserBatting && !openingBattersConfirmed && !matchDone) {
      const activeInn = currentInnings === 1 ? inn1 : inn2;
      const balls = activeInn?.balls?.length || 0;
      if (balls === 0) {
        setShowOpeningPairModal(true);
      }
    }
  }, [tossPhase, isUserBatting, openingBattersConfirmed, currentInnings, inn1, inn2, matchDone]);

  const canBowlerBowl = (bIdx: number): { allowed: boolean; reason?: string } => {
    const bSquad = currentInnings === 1 ? bowl1Squad : bat1Squad;
    const candidate = bSquad[bIdx];
    if (!candidate) return { allowed: false, reason: 'Invalid bowler' };

    const curInn = currentInnings === 1 ? inn1 : inn2;
    if (!curInn) return { allowed: false, reason: 'Match not initialized' };

    // Strict Cricket Rule: Bowler cannot bowl 2 consecutive overs back-to-back
    if (lastBowlerIdx !== null && bIdx === lastBowlerIdx) {
      return { 
        allowed: false, 
        reason: `${candidate.name} bowled the over that just finished. In cricket, consecutive overs are not permitted!` 
      };
    }

    const oversCount = getBowlerOversCount(curInn.bowlingFigures, candidate.name);
    if (oversCount >= 4) {
      return { allowed: false, reason: `${candidate.name} has completed their maximum quota of 4 overs!` };
    }

    return { allowed: true };
  };

  const handleSelectBowler = (bIdx: number) => {
    const check = canBowlerBowl(bIdx);
    if (!check.allowed) {
      gameAudio.playTradeReject();
      triggerGameHaptic('trade_reject');
      alert(check.reason);
      return;
    }
    setCurrentBowlerIdx(bIdx);
    setShowBowlerModal(false);
    gameAudio.playUiTap('select');
    triggerGameHaptic('light');
  };

  const handlePromoteBatter = (squadIdx: number) => {
    if (squadIdx <= nextBatterIdx) return;
    swapBatters(squadIdx, squadIdx - 1);
  };

  const handleDemoteBatter = (squadIdx: number) => {
    const curBatSquad = currentInnings === 1 ? bat1Squad : bowl1Squad;
    if (squadIdx >= curBatSquad.length - 1) return;
    swapBatters(squadIdx, squadIdx + 1);
  };

  const swapBatters = (idxA: number, idxB: number) => {
    if (currentInnings === 1) {
      const nextSquad = [...bat1Squad];
      const temp = nextSquad[idxA];
      nextSquad[idxA] = nextSquad[idxB];
      nextSquad[idxB] = temp;
      setBat1Squad(nextSquad);
    } else {
      const nextSquad = [...bowl1Squad];
      const temp = nextSquad[idxA];
      nextSquad[idxA] = nextSquad[idxB];
      nextSquad[idxB] = temp;
      setBowl1Squad(nextSquad);
    }
    gameAudio.playUiTap('select');
    triggerGameHaptic('light');
  };

  // ─── TACTICAL BALL EXECUTION ENGINE ───
  const executeBall = (customTactic?: BattingTactic | BowlingTactic) => {
    if (matchDone || !inn1 || !inn2) return;

    // Immediately unlock audio context upon user gesture
    gameAudio.unlockAudio();

    // Immediately clear any existing banner to avoid stale overlay mismatches
    setEventBanner(null);

    const activeInn = currentInnings === 1 ? inn1 : inn2;
    const currentBatSquad = currentInnings === 1 ? bat1Squad : bowl1Squad;
    const currentBowlSquad = currentInnings === 1 ? bowl1Squad : bat1Squad;

    const legalBallsBowled = getInningsLegalBalls(activeInn);
    const currentOver = Math.floor(legalBallsBowled / 6);
    const ballInOver = (legalBallsBowled % 6) + 1;

    // Check if innings already reached 20 overs or 10 wickets
    if (currentOver >= 20 || activeInn.totalWickets >= 10) {
      handleInningsTransition();
      return;
    }

    // ─── HARD CRICKET FAILSAFE: Ensure dismissed batters NEVER take strike or runner end ───
    let effectiveStrikerIdx = strikerIdx;
    let effectiveNonStrikerIdx = nonStrikerIdx;

    if (activeInn.totalWickets < 10) {
      const sName = currentBatSquad[effectiveStrikerIdx]?.name;
      const nsName = currentBatSquad[effectiveNonStrikerIdx]?.name;

      if (isBatterDismissed(sName, activeInn)) {
        const replacementIdx = currentBatSquad.findIndex((p, idx) => 
          !isBatterDismissed(p.name, activeInn) && idx !== effectiveNonStrikerIdx && idx < 11
        );
        if (replacementIdx !== -1) {
          effectiveStrikerIdx = replacementIdx;
          setStrikerIdx(replacementIdx);
        }
      }

      if (isBatterDismissed(nsName, activeInn)) {
        const replacementIdx = currentBatSquad.findIndex((p, idx) => 
          !isBatterDismissed(p.name, activeInn) && idx !== effectiveStrikerIdx && idx < 11
        );
        if (replacementIdx !== -1) {
          effectiveNonStrikerIdx = replacementIdx;
          setNonStrikerIdx(replacementIdx);
        }
      }
    }

    const strikerObj = currentBatSquad[effectiveStrikerIdx] || currentBatSquad[0];
    const striker = strikerObj?.name || 'Batter';
    const nonStriker = currentBatSquad[effectiveNonStrikerIdx]?.name || 'Non-Striker';
    
    // Rotate bowlers across all eligible options in Playing XI
    const bowler = currentBowlSquad[currentBowlerIdx % (currentBowlSquad.length || 1)] || currentBowlSquad[0];

    // Target for chase in 2nd innings
    const chaseTarget = currentInnings === 2 ? inn1.totalRuns + 1 : null;

    // Determine tactics based on Utility AI Profiles + Adaptive Learning
    const rivalAI = getFranchiseAI(rivalFranchise.short || rivalFranchise.id);
    const activeBatIntentPreview: BattingTactic = isUserBatting
      ? (customTactic as BattingTactic) || battingTactic
      : 'ROTATE';
    const adaptiveSignal = analyzeAdaptiveBowling(activeInn, activeBatIntentPreview);

    let botBatTactic: BattingTactic = 'ROTATE';
    let botBowlTactic: BowlingTactic = 'GOOD_LENGTH';

    if (!isUserBatting) {
      // Rival Bot is Batting
      const isPowerplay = currentOver < 6;
      const isDeath = currentOver >= 16;
      const botRand = Math.random();

      if (rivalFranchise.short === 'CSK') {
        if (isPowerplay) {
          botBatTactic = botRand < 0.35 ? 'DEFEND' : botRand < 0.85 ? 'ROTATE' : 'ATTACK';
        } else if (isDeath) {
          botBatTactic = botRand < 0.55 ? 'MAXIMUM' : botRand < 0.85 ? 'ATTACK' : 'ROTATE';
        } else {
          botBatTactic = botRand < 0.20 ? 'DEFEND' : botRand < 0.75 ? 'ROTATE' : 'ATTACK';
        }
      } else if (rivalFranchise.short === 'SRH' || rivalFranchise.short === 'MI') {
        if (isPowerplay) {
          botBatTactic = botRand < 0.15 ? 'ROTATE' : botRand < 0.60 ? 'ATTACK' : 'MAXIMUM';
        } else if (isDeath) {
          botBatTactic = botRand < 0.70 ? 'MAXIMUM' : 'ATTACK';
        } else {
          botBatTactic = botRand < 0.35 ? 'ROTATE' : botRand < 0.75 ? 'ATTACK' : 'MAXIMUM';
        }
      } else {
        const pAggr = rivalAI.matchDayBias.powerplayAggression;
        if (isPowerplay) {
          botBatTactic = botRand < (1 - pAggr) ? 'ROTATE' : botRand < 0.75 ? 'ATTACK' : 'MAXIMUM';
        } else if (isDeath) {
          botBatTactic = botRand < 0.6 ? 'MAXIMUM' : 'ATTACK';
        } else {
          botBatTactic = botRand < 0.5 ? 'ROTATE' : botRand < 0.8 ? 'ATTACK' : 'DEFEND';
        }
      }
    } else {
      // Rival Bot Bowling dynamically adapts Aggressive / Normal / Defensive to User's Playstyle!
      const isSpinner =
        bowler.role === 'BOWL' &&
        ['Chahal', 'Kuldeep', 'Ashwin', 'Rashid', 'Narine', 'Jadeja', 'Bishnoi', 'Axar', 'Varun', 'Zampa', 'Noor', 'Theekshana'].some((sp) =>
          (bowler.name || '').includes(sp)
        );
      const botRand = Math.random();

      if (adaptiveSignal.posture === 'defensive') {
        // User is attacking: defend ropes with Yorkers, Slower Cutters & Wide containment
        botBowlTactic = isSpinner
          ? (botRand < 0.5 ? 'SLOWER' : 'DEFEND')
          : (botRand < 0.5 ? 'YORKER' : botRand < 0.82 ? 'SLOWER' : 'DEFEND');
      } else if (adaptiveSignal.posture === 'aggressive') {
        // User is blocking/accumulating: hunt wickets aggressively with Bouncers & Stump Attack
        botBowlTactic = isSpinner
          ? (botRand < 0.6 ? 'ATTACK' : 'GOOD_LENGTH')
          : (botRand < 0.5 ? 'BOUNCER' : botRand < 0.85 ? 'ATTACK' : 'GOOD_LENGTH');
      } else {
        // Balanced phase
        botBowlTactic = isSpinner
          ? (botRand < 0.45 ? 'GOOD_LENGTH' : botRand < 0.8 ? 'SLOWER' : 'ATTACK')
          : (botRand < 0.4 ? 'GOOD_LENGTH' : botRand < 0.68 ? 'YORKER' : botRand < 0.88 ? 'SLOWER' : 'BOUNCER');
      }
      setBowlingTactic(botBowlTactic);
    }

    const activeBatTactic: BattingTactic = isUserBatting 
      ? (customTactic as BattingTactic) || battingTactic 
      : botBatTactic;

    const activeBowlTactic: BowlingTactic = !isUserBatting
      ? (customTactic as BowlingTactic) || bowlingTactic
      : botBowlTactic;

    const liveAdaptive = isUserBatting
      ? analyzeAdaptiveBowling(activeInn, activeBatTactic)
      : { posture: 'normal' as AdaptiveBowlingPosture, hotZone: null, aggressionRatio: 0.45 };

    // Unified Competitive Coach/Umpire Ball Engine
    const outcome = computeBallOutcome(
      activeBatTactic,
      activeBowlTactic,
      bowler.name,
      currentBowlSquad,
      striker,
      isFreeHit,
      {
        bowlerPower: Number(bowler?.Power_Index) || 82,
        batterPower: Number(strikerObj?.Power_Index) || 82,
        posture: liveAdaptive.posture,
        hotZone: liveAdaptive.hotZone,
        overNumber: currentOver + 1
      }
    );

    const { runs, isWicket, isFour, isSix, dismissal, commentary, shotZone, isExtra, extraType, isRunOut } = outcome;
    const isLegalDelivery = !isExtra;
    const nextLegalBalls = isLegalDelivery ? legalBallsBowled + 1 : legalBallsBowled;
    const nextBallInOverNum = isLegalDelivery ? ballInOver : ((legalBallsBowled % 6) + 1);

    // Next delivery is a Free Hit if this was a No-Ball; otherwise Free Hit clears once a legal ball is bowled
    const nextIsFreeHit = extraType === 'NB' ? true : isLegalDelivery ? false : isFreeHit;
    setIsFreeHit(nextIsFreeHit);

    // Update Scores
    const newTotalRuns = activeInn.totalRuns + runs;
    const newTotalWickets = isWicket ? activeInn.totalWickets + 1 : activeInn.totalWickets;

    // Trigger visual animations & Procedural Audio/Haptics (no per-ball banner popup)
    setIsBallAnimating(true);
    setLastShotTraj(shotZone);
    setTimeout(() => setIsBallAnimating(false), 650);

    if (isExtra) {
      gameAudio.playAppealHowzat();
      triggerGameHaptic('medium');
    } else if (isSix) {
      gameAudio.playWillowCrack('six');
      gameAudio.playCrowdRoar('six');
      gameAudio.playBoundaryHorn();
      triggerGameHaptic('six');
    } else if (isFour) {
      gameAudio.playWillowCrack('four');
      gameAudio.playCrowdRoar('boundary');
      gameAudio.playBoundaryHorn();
      triggerGameHaptic('four');
    } else if (isWicket) {
      gameAudio.playAppealHowzat();
      gameAudio.playStumpShatter();
      gameAudio.playCrowdRoar('wicket');
      triggerGameHaptic('wicket');
    } else if (runs === 2 || runs === 3) {
      gameAudio.playWillowCrack('single');
      gameAudio.playCrowdRoar('cheer');
      triggerGameHaptic('light');
    } else if (runs === 1) {
      gameAudio.playWillowCrack('single');
      triggerGameHaptic('light');
    } else {
      gameAudio.playWillowCrack('dot');
      gameAudio.playBallWhoosh();
      gameAudio.playCrowdGasp();
    }

    const newBall: SimulatedBall = {
      over: currentOver,
      ball: nextBallInOverNum,
      striker,
      nonStriker,
      bowler: bowler.name,
      runs,
      isWicket,
      wicketType: dismissal,
      isFour,
      isSix,
      isExtra,
      extraType,
      isFreeHit,
      commentary,
      totalRuns: newTotalRuns,
      totalWickets: newTotalWickets,
      shotDirection: shotZone,
      tacticUsed: isUserBatting ? activeBatTactic : activeBowlTactic
    };

    // Update Batter Stats (Wides never count against balls faced or batting runs)
    const updatedBatters = activeInn.battingScorecard.map(b => {
      if (b.name === striker) {
        if (extraType === 'WD') return b;
        const batterRunCredit = extraType === 'NB' ? Math.max(0, runs - 1) : runs;
        const r = b.runs + batterRunCredit;
        const bl = extraType === 'NB' ? b.balls : b.balls + 1;
        const f = isFour ? b.fours + 1 : b.fours;
        const s = isSix ? b.sixes + 1 : b.sixes;
        const sr = bl > 0 ? ((r / bl) * 100).toFixed(1) : '0.0';
        return {
          ...b,
          runs: r,
          balls: bl,
          fours: f,
          sixes: s,
          strikeRate: sr,
          dismissal: isWicket ? dismissal : b.dismissal
        };
      }
      return b;
    });

    // Update Bowler Stats (Umpire rule: Run-out is NOT credited as bowler wicket; Wides/NB don't add legal balls)
    const updatedBowlers = activeInn.bowlingFigures.map(bw => {
      if (bw.name === bowler.name) {
        const newR = bw.runs + runs;
        const newW = (isWicket && !isRunOut) ? bw.wickets + 1 : bw.wickets;
        const currOversNum = parseFloat(bw.overs) || 0;
        const prevBalls = Math.floor(currOversNum) * 6 + Math.round((currOversNum % 1) * 10);
        const ballsBowled = prevBalls + (isLegalDelivery ? 1 : 0);
        const fullOvers = Math.floor(ballsBowled / 6);
        const remBalls = ballsBowled % 6;
        const formattedOvers = `${fullOvers}.${remBalls}`;
        const econ = ballsBowled > 0 ? ((newR / ballsBowled) * 6).toFixed(2) : newR.toFixed(2);
        return {
          ...bw,
          runs: newR,
          wickets: newW,
          overs: formattedOvers,
          economy: econ
        };
      }
      return bw;
    });

    const updatedFOW = [...activeInn.fallOfWickets];
    if (isWicket) {
      updatedFOW.push({
        wicket: newTotalWickets,
        score: newTotalRuns,
        player: striker,
        over: legalBallsToOversString(nextLegalBalls)
      });
    }

    const updatedInnings: InningsState = {
      ...activeInn,
      totalRuns: newTotalRuns,
      totalWickets: newTotalWickets,
      legalBalls: nextLegalBalls,
      oversPlayed: legalBallsToOversFloat(nextLegalBalls),
      balls: [...activeInn.balls, newBall],
      battingScorecard: updatedBatters,
      bowlingFigures: updatedBowlers,
      fallOfWickets: updatedFOW
    };

    if (currentInnings === 1) {
      setInn1(updatedInnings);
    } else {
      setInn2(updatedInnings);
      // Death Overs Heartbeat Tension: Overs 15+ with tight chasing margin
      if (inn1 && nextLegalBalls >= 90) {
        const targetDifference = (inn1.totalRuns + 1) - newTotalRuns;
        if (targetDifference > 0 && targetDifference <= 32) {
          gameAudio.playHeartbeatTension();
        }
      }
    }

    // Strike Rotation & Next Batter
    let curStrikerIdx = strikerIdx;
    let curNonStrikerIdx = nonStrikerIdx;
    let curNextBatterIdx = nextBatterIdx;

    if (isWicket) {
      let foundNextIdx: number | null = null;
      for (let i = curNextBatterIdx; i < currentBatSquad.length; i++) {
        const candidate = currentBatSquad[i];
        const candidateBat = updatedBatters.find(b => b.name === candidate.name);
        if (candidateBat && candidateBat.dismissal === 'not out' && i !== curNonStrikerIdx) {
          foundNextIdx = i;
          break;
        }
      }
      if (foundNextIdx === null) {
        for (let i = 0; i < currentBatSquad.length; i++) {
          const candidate = currentBatSquad[i];
          const candidateBat = updatedBatters.find(b => b.name === candidate.name);
          if (candidateBat && candidateBat.dismissal === 'not out' && i !== curNonStrikerIdx && i !== curStrikerIdx) {
            foundNextIdx = i;
            break;
          }
        }
      }

      if (foundNextIdx !== null && newTotalWickets < 10) {
        curStrikerIdx = foundNextIdx;
        curNextBatterIdx = Math.max(curNextBatterIdx + 1, foundNextIdx + 1);

        if (isUserBatting) {
          setDismissedBatterName(currentBatSquad[strikerIdx]?.name || 'Batter');
          setDismissedBatterSlot('striker');
          setShowNextBatterModal(true);
        }
      }
    } else {
      const batRunsMoved = isExtra ? Math.max(0, runs - 1) : runs;
      if (batRunsMoved % 2 === 1) {
        const temp = curStrikerIdx;
        curStrikerIdx = curNonStrikerIdx;
        curNonStrikerIdx = temp;
      }
    }

    // End of Legal Over (only triggers on legal 6th ball)
    if (isLegalDelivery && nextLegalBalls > 0 && nextLegalBalls % 6 === 0) {
      // Switch strike at end of over
      const temp = curStrikerIdx;
      curStrikerIdx = curNonStrikerIdx;
      curNonStrikerIdx = temp;
      
      const finishedBowlerIdx = currentBowlerIdx;
      setLastBowlerIdx(finishedBowlerIdx);

      const isLastOverOfInnings = currentOver === 19;
      const isMatchEnding = newTotalWickets >= 10 || (currentInnings === 2 && chaseTarget !== null && newTotalRuns >= chaseTarget);

      if (!isLastOverOfInnings && !isMatchEnding) {
        const nextIdx = pickNextSpellBowlerIdx(
          finishedBowlerIdx,
          lastBowlerIdx,
          updatedBowlers,
          currentBowlSquad,
          openingBowler2Idx,
          currentOver + 1
        );
        setCurrentBowlerIdx(nextIdx);
        const nextName = currentBowlSquad[nextIdx]?.name;
        const nextOvsDone = nextName ? getBowlerOversCount(updatedBowlers, nextName) : 0;
        setBowlerCurrentSpellOvers(nextOvsDone + 1);
      }
    }

    // Safety Assertions: ensure dismissed player is NEVER at crease if wickets < 10
    if (newTotalWickets < 10) {
      const sBat = updatedBatters.find(b => b.name === currentBatSquad[curStrikerIdx]?.name);
      if (sBat && sBat.dismissal !== 'not out') {
        const replacementIdx = currentBatSquad.findIndex((p, idx) => {
          const b = updatedBatters.find(ub => ub.name === p.name);
          return b && b.dismissal === 'not out' && idx !== curNonStrikerIdx;
        });
        if (replacementIdx !== -1) curStrikerIdx = replacementIdx;
      }

      const nsBat = updatedBatters.find(b => b.name === currentBatSquad[curNonStrikerIdx]?.name);
      if (nsBat && nsBat.dismissal !== 'not out') {
        const replacementIdx = currentBatSquad.findIndex((p, idx) => {
          const b = updatedBatters.find(ub => ub.name === p.name);
          return b && b.dismissal === 'not out' && idx !== curStrikerIdx;
        });
        if (replacementIdx !== -1) curNonStrikerIdx = replacementIdx;
      }
    }

    setStrikerIdx(curStrikerIdx);
    setNonStrikerIdx(curNonStrikerIdx);
    setNextBatterIdx(curNextBatterIdx);

    // Check End of Innings / Match
    const isTargetChased = currentInnings === 2 && chaseTarget !== null && newTotalRuns >= chaseTarget;
    const isAllOut = newTotalWickets >= 10;
    const isOversFinished = isLegalDelivery && nextLegalBalls >= 120;

    if (isTargetChased || isAllOut || isOversFinished) {
      handleInningsTransition(updatedInnings);
    }
  };

  // Switch from 1st to 2nd Innings OR Complete Match
  const handleInningsTransition = (lastUpdatedInn?: InningsState) => {
    setIsFreeHit(false);
    if (currentInnings === 1) {
      const nextBowlSquad = bat1Squad; // team 1 bowled 2nd -> bowls in innings 2
      const [open1, open2] = pickFrontlineOpeners(nextBowlSquad);
      setOpeningBowler1Idx(open1);
      setOpeningBowler2Idx(open2);
      setCurrentInnings(2);
      setStrikerIdx(0);
      setNonStrikerIdx(1);
      setNextBatterIdx(2);
      setCurrentBowlerIdx(open1);
      setLastBowlerIdx(null);
      setOpeningBowlersConfirmed(false);
      setOpeningBattersConfirmed(false);
      setIsPlaying(false);
      setEventBanner({
        text: 'INNINGS BREAK',
        subtext: `Target: ${(lastUpdatedInn || inn1!).totalRuns + 1} runs in 20 overs`,
        color: 'from-amber-500 to-emerald-600'
      });
      setTimeout(() => setEventBanner(null), 2500);
    } else {
      finalizeMatch(lastUpdatedInn);
    }
  };

  // Finalize Match & Compute Winner / Super Over / Margin / Accurate NRR Alignment / POTM
  const finalizeMatch = (finalInn2?: InningsState, overrideInn1?: InningsState) => {
    setIsPlaying(false);
    setIsFreeHit(false);
    setMatchDone(true);
    setActiveTab('scorecard');

    const fInn1 = overrideInn1 || inn1!;
    const fInn2 = finalInn2 || inn2!;

    let winnerTeam = myFranchise;
    let margin = '';
    let userWon = false;

    const firstBatTeam = aBatsFirst ? myFranchise : rivalFranchise;
    const secondBatTeam = aBatsFirst ? rivalFranchise : myFranchise;

    if (fInn1.totalRuns > fInn2.totalRuns) {
      winnerTeam = firstBatTeam;
      margin = `${fInn1.totalRuns - fInn2.totalRuns} runs`;
      userWon = aBatsFirst;
    } else if (fInn2.totalRuns > fInn1.totalRuns) {
      winnerTeam = secondBatTeam;
      margin = `${10 - fInn2.totalWickets} wickets`;
      userWon = !aBatsFirst;
    } else {
      // Official IPL Umpire Rule: Tied match goes to Super Over!
      let so1 = Math.floor(8 + Math.random() * 11);
      let so2 = Math.floor(8 + Math.random() * 11);
      if (so1 === so2) so2 += 1;
      const firstBatWonSuperOver = so1 > so2;
      winnerTeam = firstBatWonSuperOver ? firstBatTeam : secondBatTeam;
      userWon = firstBatWonSuperOver ? aBatsFirst : !aBatsFirst;
      margin = `Super Over (${Math.max(so1, so2)} vs ${Math.min(so1, so2)})`;
    }

    // Evaluate POTM across BOTH winning-side Batters AND Bowlers by Impact Score
    const winShort = winnerTeam.short.toLowerCase();
    const winBatters = fInn1.teamShort.toLowerCase() === winShort ? fInn1.battingScorecard : fInn2.battingScorecard;
    const winBowlers = fInn1.teamShort.toLowerCase() === winShort ? fInn2.bowlingFigures : fInn1.bowlingFigures;

    let bestScore = -1;
    let potmPlayerName = winBatters[0]?.name || 'Captain';
    let potmStatsStr = 'Match Winner';

    winBatters.forEach((b) => {
      const impact = b.runs + b.sixes * 2 + b.fours + (b.runs >= 50 ? 15 : 0);
      if (impact > bestScore) {
        bestScore = impact;
        potmPlayerName = b.name;
        potmStatsStr = `${b.runs}${b.dismissal === 'not out' ? '*' : ''} (${b.balls}b, ${b.fours}x4, ${b.sixes}x6)`;
      }
    });

    winBowlers.forEach((bw) => {
      const ovs = parseFloat(bw.overs) || 0;
      if (ovs <= 0) return;
      const econVal = parseFloat(bw.economy) || 8;
      const impact = bw.wickets * 26 + (econVal < 7 ? 12 : 0) + (bw.wickets >= 3 ? 15 : 0);
      if (impact > bestScore) {
        bestScore = impact;
        potmPlayerName = bw.name;
        potmStatsStr = `${bw.wickets}/${bw.runs} (${bw.overs} ov • Econ ${bw.economy})`;
      }
    });

    const potmData = {
      player: potmPlayerName,
      team: winnerTeam.name,
      stats: potmStatsStr
    };
    setPotm(potmData);

    // Strictly map teamA* and teamB* to fixture teamA / teamB so NRR is never inverted!
    const teamAInn = matchFixture
      ? (fInn1.teamShort.toLowerCase() === matchFixture.teamAShort.toLowerCase() ? fInn1 : fInn2)
      : fInn1;
    const teamBInn = teamAInn === fInn1 ? fInn2 : fInn1;

    const summary: TournamentFixture['result'] = {
      winnerTeamId: winnerTeam.id,
      winnerName: winnerTeam.name,
      margin,
      teamARuns: teamAInn.totalRuns,
      teamAWickets: teamAInn.totalWickets,
      teamAOvers: teamAInn.oversPlayed,
      teamBRuns: teamBInn.totalRuns,
      teamBWickets: teamBInn.totalWickets,
      teamBOvers: teamBInn.oversPlayed,
      pomPlayer: potmData.player,
      pomStats: potmData.stats
    };

    const fullScorecard: MatchScorecard = {
      tossSummary: tossSummaryText || `${fInn1.teamName} batted first`,
      inn1: {
        teamName: fInn1.teamName,
        teamShort: fInn1.teamShort,
        teamColor: fInn1.teamColor,
        totalRuns: fInn1.totalRuns,
        totalWickets: fInn1.totalWickets,
        oversPlayed: fInn1.oversPlayed,
        battingScorecard: fInn1.battingScorecard,
        bowlingFigures: fInn1.bowlingFigures.filter((bw) => (parseFloat(bw.overs) || 0) > 0)
      },
      inn2: {
        teamName: fInn2.teamName,
        teamShort: fInn2.teamShort,
        teamColor: fInn2.teamColor,
        totalRuns: fInn2.totalRuns,
        totalWickets: fInn2.totalWickets,
        oversPlayed: fInn2.oversPlayed,
        battingScorecard: fInn2.battingScorecard,
        bowlingFigures: fInn2.bowlingFigures.filter((bw) => (parseFloat(bw.overs) || 0) > 0)
      }
    };
    (summary as any).scorecard = fullScorecard;

    if (typeof window !== 'undefined') {
      localStorage.removeItem('auctionxi_active_match_simulation');
    }
    useCampaignStore.getState().clearActiveMatchSimulation?.();

    setMatchResultSummary(summary);
    if (onMatchComplete) {
      onMatchComplete(summary);
    }

    if (userWon) {
      gameAudio.playConfettiFanfare();
      triggerGameHaptic('heavy');
    } else {
      gameAudio.playTradeReject();
      triggerGameHaptic('medium');
    }
  };

  // Unified Competitive Ball Outcome Engine (Player Ratings + Adaptive Field & Tactics + Umpire Extras)
  const computeBallOutcome = (
    batTactic: BattingTactic,
    bowlTactic: BowlingTactic,
    bowlerName: string,
    currentBowlSquad: any[],
    strikerName: string,
    isFreeHitBall: boolean = false,
    ctx?: {
      bowlerPower?: number;
      batterPower?: number;
      posture?: AdaptiveBowlingPosture;
      hotZone?: string | null;
      overNumber?: number;
    }
  ) => {
    const shotZone = SHOT_ZONES[Math.floor(Math.random() * SHOT_ZONES.length)];

    // Check rare Umpire Extras (~1.6% Wide, ~1.2% No-Ball)
    const extraRoll = Math.random();
    if (extraRoll < 0.016) {
      return {
        runs: 1,
        isWicket: false,
        isRunOut: false,
        isFour: false,
        isSix: false,
        isExtra: true,
        extraType: 'WD' as const,
        dismissal: '',
        commentary: `WIDE! ${bowlerName} fires outside the tramline. +1 extra, re-bowl.`,
        shotZone
      };
    }
    if (extraRoll < 0.028) {
      return {
        runs: 1,
        isWicket: false,
        isRunOut: false,
        isFour: false,
        isSix: false,
        isExtra: true,
        extraType: 'NB' as const,
        dismissal: '',
        commentary: `NO BALL! ${bowlerName} oversteps! +1 run & FREE HIT upcoming!`,
        shotZone
      };
    }

    const rand = Math.random();
    let runs = 0;
    let isWicket = false;
    let isRunOut = false;
    let isFour = false;
    let isSix = false;
    let dismissal = '';
    let commentary = '';

    // Skill Differential (Competitive edge: elite bowlers vs lower-rated batters genuinely dominate)
    const skillEdge = ((ctx?.batterPower || 82) - (ctx?.bowlerPower || 82)) * 0.0025; // ~ -0.05 to +0.05
    const posture = ctx?.posture || 'normal';
    const isAggBat = batTactic === '4' || batTactic === '6' || batTactic === 'ATTACK' || batTactic === 'ATTACK_OVER' || batTactic === 'MAXIMUM';
    const isPassBat = batTactic === '0' || batTactic === '1' || batTactic === 'DEFEND' || batTactic === 'DEFEND_OVER';

    let wicketMod = 0;
    let shift = skillEdge; // positive shifts roll down toward safer/higher scoring; wait: lower rand = wicket, higher = 4/6 -> positive skillEdge increases scoring!

    // Counter-tactics & Adaptive Field modifiers (note: subtracting positive difficulty compresses toward low/dot/wicket)
    let difficulty = 0;
    if (bowlTactic === 'YORKER' && isAggBat) {
      wicketMod += 0.045;
      difficulty += 0.14;
    } else if (bowlTactic === 'SLOWER' && (batTactic === '6' || batTactic === 'MAXIMUM' || batTactic === '4')) {
      wicketMod += 0.05;
      difficulty += 0.12;
    } else if (bowlTactic === 'BOUNCER') {
      wicketMod += 0.035;
      difficulty += 0.05;
    } else if (bowlTactic === 'ATTACK' && isPassBat) {
      wicketMod += 0.025;
      difficulty += 0.06;
    } else if (bowlTactic === 'DEFEND') {
      difficulty += 0.09;
    }

    // Adaptive Posture Pressure:
    // Defensive boundary spread cuts boundaries sharply when batter tries to slog;
    // Aggressive infield squeezes easy singles & ramps catch threat when batter plays timidly!
    if (posture === 'defensive' && isAggBat) {
      wicketMod += 0.04;
      difficulty += 0.11;
    } else if (posture === 'aggressive' && isPassBat) {
      wicketMod += 0.025;
      difficulty += 0.09;
    } else if (posture === 'defensive' && (batTactic === '1' || batTactic === '2')) {
      // Smart coaching counter: rotating singles into empty ring against boundary spread!
      shift += 0.06;
    }

    if (ctx?.hotZone && shotZone.name === ctx.hotZone && isAggBat) {
      difficulty += 0.08; // Fielder placed right in batter's scoring arc
      wicketMod += 0.025;
    }

    const rAdj = Math.min(0.999, Math.max(0, rand + shift - difficulty));

    if (batTactic === '0' || batTactic === 'DEFEND' || batTactic === 'DEFEND_OVER') {
      if (rAdj < 0.025 + wicketMod * 0.4) {
        isWicket = true;
      } else if (rAdj < 0.91) {
        runs = 0;
        commentary = `Pressed crisply back down the pitch. Dot ball.`;
      } else {
        runs = 1;
        commentary = `Soft hands drop it into space for a quick single.`;
      }
    } else if (batTactic === '1' || batTactic === 'ROTATE' || batTactic === 'NORMAL_OVER') {
      if (rAdj < 0.055 + wicketMod * 0.65) {
        isWicket = true;
      } else if (rAdj < 0.34) {
        runs = 0;
        commentary = `Fired straight to the ring fielder inside the circle. Dot ball.`;
      } else if (rAdj < 0.87) {
        runs = 1;
        commentary = `Worked off the pads into ${shotZone.name} for a single.`;
      } else if (rAdj < 0.95) {
        runs = 2;
        commentary = `Placed into the gap, good running yields two!`;
      } else {
        runs = 4;
        isFour = true;
        commentary = `FOUR! Timed cleanly past the infield to the fence!`;
      }
    } else if (batTactic === '2') {
      if (rAdj < 0.075 + wicketMod * 0.75) {
        isWicket = true;
        if (Math.random() < 0.42) isRunOut = true;
      } else if (rAdj < 0.32) {
        runs = 0;
        commentary = `Tight delivery — ring fielder cuts off even the single! Dot ball.`;
      } else if (rAdj < 0.68) {
        runs = 1;
        commentary = `Sweeper charges in from the deep, held to a single.`;
      } else {
        runs = 2;
        commentary = `Punched into vacant outfield, hurried back for two.`;
      }
    } else if (batTactic === '3') {
      if (rAdj < 0.10 + wicketMod * 0.85) {
        isWicket = true;
        if (Math.random() < 0.55) isRunOut = true;
      } else if (rAdj < 0.36) {
        runs = 1;
        commentary = `Fielder swoops quickly from the deep, restricted to one.`;
      } else if (rAdj < 0.78) {
        runs = 2;
        commentary = `Deep fielder slides neatly, kept down to two.`;
      } else if (rAdj < 0.95) {
        runs = 3;
        commentary = `Placed wide of sweeper, hard sprint earns three.`;
      } else {
        runs = 4;
        isFour = true;
        commentary = `FOUR! Beats the diving rope fielder to the cushion!`;
      }
    } else if (batTactic === '4' || batTactic === 'ATTACK') {
      if (rAdj < 0.145 + wicketMod) {
        isWicket = true;
      } else if (rAdj < 0.40) {
        runs = 0;
        commentary = `Cramped for room by ${bowlerName} — beaten or driven straight to cover! Dot ball.`;
      } else if (rAdj < 0.61) {
        runs = 1;
        commentary = `Mistimed drive checked on the bounce, just a single.`;
      } else if (rAdj < 0.67) {
        runs = 2;
        commentary = `Squeezed past point, deep sweeper cuts it off for two.`;
      } else if (rAdj < 0.94) {
        runs = 4;
        isFour = true;
        commentary = `CRACKING 4! Pierces ${shotZone.name} cleanly to the boundary!`;
      } else {
        runs = 6;
        isSix = true;
        commentary = `SIX! Picked up cleanly and carried over ${shotZone.name}!`;
      }
    } else {
      // 6 / MAXIMUM: High-risk slog — strong risk when AI anticipates with Defensive Spread + Yorkers/Slower balls
      if (rAdj < 0.21 + wicketMod) {
        isWicket = true;
      } else if (rAdj < 0.44) {
        runs = 0;
        commentary = `Deceived completely by variation! Swing & miss! Dot ball.`;
      } else if (rAdj < 0.63) {
        runs = 1;
        commentary = `Top-edged skier lands just short of the deep rider — single only.`;
      } else if (rAdj < 0.70) {
        runs = 2;
        commentary = `Caught off the toe of the bat, deep fielder cuts it off for two.`;
      } else if (rAdj < 0.83) {
        runs = 4;
        isFour = true;
        commentary = `FOUR! Races across the turf into the boards!`;
      } else {
        runs = 6;
        isSix = true;
        commentary = `MONSTER SIX! Clean connection sails deep into ${shotZone.name}!`;
      }
    }

    // Official Umpire Rule: Free Hit cannot result in Bowled, Caught, or LBW (only Run-Out)
    if (isFreeHitBall && isWicket && !isRunOut) {
      isWicket = false;
      runs = 1;
      commentary = `SURVIVED ON FREE HIT! ${strikerName} swings through the line for a single.`;
    }

    if (isWicket) {
      const fielder = currentBowlSquad[Math.floor(Math.random() * currentBowlSquad.length)]?.name || 'Keeper';
      if (isRunOut) {
        dismissal = `run out (${fielder})`;
        commentary = `DIRECT HIT! ${fielder} hits the stumps — ${strikerName} is short of the crease!`;
      } else if (bowlTactic === 'YORKER' || bowlTactic === 'DEFEND') {
        dismissal = `b ${bowlerName}`;
        commentary = `CLEAN BOWLED! Pinpoint delivery crashes into off stump!`;
      } else if (bowlTactic === 'ATTACK' || bowlTactic === 'BOUNCER') {
        dismissal = `c ${fielder} b ${bowlerName}`;
        commentary = `TOP EDGE! Hurried by pace, skied high and held by ${fielder}!`;
      } else if (bowlTactic === 'SLOWER') {
        dismissal = `c ${fielder} b ${bowlerName}`;
        commentary = `CAUGHT! Deceptive cutter induces an early loft to ${fielder}!`;
      } else {
        dismissal = `c ${fielder} b ${bowlerName}`;
        commentary = `EDGED & TAKEN! Outside edge flies straight to ${fielder}!`;
      }
    }

    return {
      runs,
      isWicket,
      isRunOut,
      isFour,
      isSix,
      isExtra: false,
      extraType: undefined as 'WD' | 'NB' | undefined,
      dismissal,
      commentary,
      shotZone
    };
  };

  const handleConfirmImpactSub = (outPlayerName: string, inPlayerName: string, inPlayerObj: any) => {
    setImpactSubUsed(true);
    setImpactNotification(`${formatPlayerInitial(inPlayerName)} IN FOR ${formatPlayerInitial(outPlayerName)}`);
    setTimeout(() => setImpactNotification(null), 6000);

    // Update squads AND add Impact Sub to active batting/bowling scorecards so stats record properly!
    const appendImpactToInn = (prevInn: InningsState | null): InningsState | null => {
      if (!prevInn) return prevInn;
      const hasBat = prevInn.battingScorecard.some(b => b.name === inPlayerObj.name);
      const hasBowl = prevInn.bowlingFigures.some(bw => bw.name === inPlayerObj.name);
      return {
        ...prevInn,
        battingScorecard: hasBat
          ? prevInn.battingScorecard
          : [
              ...prevInn.battingScorecard,
              {
                name: inPlayerObj.name,
                dismissal: 'not out',
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                strikeRate: '0.0'
              }
            ],
        bowlingFigures: hasBowl
          ? prevInn.bowlingFigures
          : [
              ...prevInn.bowlingFigures,
              {
                name: inPlayerObj.name,
                overs: '0.0',
                maidens: 0,
                runs: 0,
                wickets: 0,
                economy: '0.00'
              }
            ]
      };
    };

    if (aBatsFirst ? currentInnings === 1 : currentInnings === 2) {
      setBat1Squad((prev) => prev.map((p) => (p.name === outPlayerName ? inPlayerObj : p)));
      setInn1((prev) => appendImpactToInn(prev));
    } else {
      setBowl1Squad((prev) => prev.map((p) => (p.name === outPlayerName ? inPlayerObj : p)));
      setInn2((prev) => appendImpactToInn(prev));
    }
  };

  // Simulate Over: Atomically bowls all remaining balls in current over
  const handleSimulateOver = (customBatTactic?: BattingTactic, customBowlTactic?: BowlingTactic) => {
    if (matchDone || !inn1 || !inn2) return;
    gameAudio.unlockAudio();
    if (customBatTactic) setBattingTactic(customBatTactic);
    if (customBowlTactic) setBowlingTactic(customBowlTactic);

    const activeInn = currentInnings === 1 ? inn1 : inn2;
    const currentBatSquad = currentInnings === 1 ? bat1Squad : bowl1Squad;
    const currentBowlSquad = currentInnings === 1 ? bowl1Squad : bat1Squad;
    const bowler = currentBowlSquad[currentBowlerIdx % (currentBowlSquad.length || 1)] || currentBowlSquad[0];

    const legalBallsBowled = getInningsLegalBalls(activeInn);
    const ballsRemainingInOver = 6 - (legalBallsBowled % 6);
    const ballsToBowl = Math.min(ballsRemainingInOver, 120 - legalBallsBowled);
    if (ballsToBowl <= 0) return;

    let curTotalRuns = activeInn.totalRuns;
    let curTotalWickets = activeInn.totalWickets;
    let curLegalBalls = legalBallsBowled;
    let curStrikerIdx = strikerIdx;
    let curNonStrikerIdx = nonStrikerIdx;
    let curNextBatterIdx = nextBatterIdx;
    let curBalls = [...activeInn.balls];
    let curBatters = activeInn.battingScorecard.map(b => ({ ...b }));
    let curBowlers = activeInn.bowlingFigures.map(bw => ({ ...bw }));
    let curFOW = [...activeInn.fallOfWickets];
    let curFreeHit = isFreeHit;
    let overRunsGained = 0;
    let overWktsLost = 0;
    let matchEnded = false;
    let inningsEnded = false;
    let lastOutcomeShotZone = null;

    const target = currentInnings === 2 ? (inn1.totalRuns + 1) : null;
    const targetLegalEnd = legalBallsBowled + ballsToBowl;
    let safetySpin = 0;

    while (curLegalBalls < targetLegalEnd && safetySpin < 16) {
      safetySpin++;
      const overNum = Math.floor(curLegalBalls / 6);
      const ballInOverNum = (curLegalBalls % 6) + 1;

      const strikerObj = currentBatSquad[curStrikerIdx];
      const strikerPlayer = strikerObj?.name || 'Batter';
      const nonStrikerPlayer = currentBatSquad[curNonStrikerIdx]?.name || 'Non-Striker';

      const effectiveBatTactic = customBatTactic || battingTactic;
      const liveAdaptive = isUserBatting
        ? analyzeAdaptiveBowling({ ...activeInn, balls: curBalls }, effectiveBatTactic)
        : { posture: 'normal' as AdaptiveBowlingPosture, hotZone: null, aggressionRatio: 0.45 };
      const effectiveBowlTactic = customBowlTactic || (
        isUserBatting
          ? (liveAdaptive.posture === 'defensive' ? 'YORKER' : liveAdaptive.posture === 'aggressive' ? 'ATTACK' : 'GOOD_LENGTH')
          : bowlingTactic
      );
      if (isUserBatting) setBowlingTactic(effectiveBowlTactic);

      const outcome = computeBallOutcome(
        effectiveBatTactic,
        effectiveBowlTactic,
        bowler.name,
        currentBowlSquad,
        strikerPlayer,
        curFreeHit,
        {
          bowlerPower: Number(bowler?.Power_Index) || 82,
          batterPower: Number(strikerObj?.Power_Index) || 82,
          posture: liveAdaptive.posture,
          hotZone: liveAdaptive.hotZone,
          overNumber: overNum + 1
        }
      );

      const isLegal = !outcome.isExtra;
      if (isLegal) {
        curLegalBalls++;
        curFreeHit = false;
      } else if (outcome.extraType === 'NB') {
        curFreeHit = true;
      }

      lastOutcomeShotZone = outcome.shotZone;
      overRunsGained += outcome.runs;
      curTotalRuns += outcome.runs;

      if (outcome.isWicket) {
        overWktsLost++;
        curTotalWickets++;
        curFOW.push({
          wicket: curTotalWickets,
          score: curTotalRuns,
          player: strikerPlayer,
          over: legalBallsToOversString(curLegalBalls)
        });

        curBatters = curBatters.map(bat => {
          if (bat.name === strikerPlayer) {
            const bl = bat.balls + 1;
            const sr = ((bat.runs / bl) * 100).toFixed(1);
            return {
              ...bat,
              balls: bl,
              strikeRate: sr,
              dismissal: outcome.dismissal
            };
          }
          return bat;
        });

        // Find next batter who is NOT out and NOT currently nonStriker
        let foundNextIdx: number | null = null;
        for (let i = curNextBatterIdx; i < currentBatSquad.length; i++) {
          const candidate = currentBatSquad[i];
          const candidateBat = curBatters.find(bat => bat.name === candidate.name);
          if (candidateBat && candidateBat.dismissal === 'not out' && i !== curNonStrikerIdx) {
            foundNextIdx = i;
            break;
          }
        }
        if (foundNextIdx === null) {
          for (let i = 0; i < currentBatSquad.length; i++) {
            const candidate = currentBatSquad[i];
            const candidateBat = curBatters.find(bat => bat.name === candidate.name);
            if (candidateBat && candidateBat.dismissal === 'not out' && i !== curNonStrikerIdx && i !== curStrikerIdx) {
              foundNextIdx = i;
              break;
            }
          }
        }

        if (foundNextIdx !== null && curTotalWickets < 10) {
          curStrikerIdx = foundNextIdx;
          curNextBatterIdx = Math.max(curNextBatterIdx + 1, foundNextIdx + 1);
        }
      } else if (outcome.extraType !== 'WD') {
        const batRunsCredit = outcome.extraType === 'NB' ? Math.max(0, outcome.runs - 1) : outcome.runs;
        curBatters = curBatters.map(bat => {
          if (bat.name === strikerPlayer) {
            const r = bat.runs + batRunsCredit;
            const bl = outcome.extraType === 'NB' ? bat.balls : bat.balls + 1;
            const f = outcome.isFour ? bat.fours + 1 : bat.fours;
            const s = outcome.isSix ? bat.sixes + 1 : bat.sixes;
            const sr = bl > 0 ? ((r / bl) * 100).toFixed(1) : '0.0';
            return {
              ...bat,
              runs: r,
              balls: bl,
              fours: f,
              sixes: s,
              strikeRate: sr
            };
          }
          return bat;
        });

        if (batRunsCredit % 2 === 1) {
          const tmp = curStrikerIdx;
          curStrikerIdx = curNonStrikerIdx;
          curNonStrikerIdx = tmp;
        }
      }

      curBowlers = curBowlers.map(bw => {
        if (bw.name === bowler.name) {
          const newR = bw.runs + outcome.runs;
          const newW = (outcome.isWicket && !outcome.isRunOut) ? bw.wickets + 1 : bw.wickets;
          const prevBalls = Math.floor(parseFloat(bw.overs) || 0) * 6 + Math.round(((parseFloat(bw.overs) || 0) % 1) * 10);
          const currBallsBowled = prevBalls + (isLegal ? 1 : 0);
          const fo = Math.floor(currBallsBowled / 6);
          const ro = currBallsBowled % 6;
          const econ = currBallsBowled > 0 ? ((newR / currBallsBowled) * 6).toFixed(2) : newR.toFixed(2);
          return {
            ...bw,
            runs: newR,
            wickets: newW,
            overs: `${fo}.${ro}`,
            economy: econ
          };
        }
        return bw;
      });

      curBalls.push({
        over: overNum,
        ball: ballInOverNum,
        striker: strikerPlayer,
        nonStriker: nonStrikerPlayer,
        bowler: bowler.name,
        runs: outcome.runs,
        isWicket: outcome.isWicket,
        wicketType: outcome.dismissal,
        isFour: outcome.isFour,
        isSix: outcome.isSix,
        isExtra: outcome.isExtra,
        extraType: outcome.extraType,
        isFreeHit: curFreeHit,
        commentary: outcome.commentary,
        totalRuns: curTotalRuns,
        totalWickets: curTotalWickets,
        shotDirection: outcome.shotZone,
        tacticUsed: isUserBatting ? battingTactic : bowlingTactic
      });

      if (currentInnings === 2 && target !== null && curTotalRuns >= target) {
        matchEnded = true;
        break;
      }
      if (curTotalWickets >= 10 || curLegalBalls >= 120) {
        if (currentInnings === 1) {
          inningsEnded = true;
        } else {
          matchEnded = true;
        }
        break;
      }

      if (outcome.isWicket && isUserBatting && curTotalWickets < 10) {
        setDismissedBatterName(strikerPlayer);
        setDismissedBatterSlot('striker');
        setShowNextBatterModal(true);
        break; // Pause full-over simulation at wicket so user selects next batter
      }
    }

    setIsFreeHit(curFreeHit);

    let nextBowlerIdx = currentBowlerIdx;
    if (!matchEnded && !inningsEnded && curLegalBalls % 6 === 0) {
      const tmp = curStrikerIdx;
      curStrikerIdx = curNonStrikerIdx;
      curNonStrikerIdx = tmp;
      
      const finishedBowlerIdx = currentBowlerIdx;
      setLastBowlerIdx(finishedBowlerIdx);

      const completedOversCount = Math.floor(curLegalBalls / 6);
      nextBowlerIdx = pickNextSpellBowlerIdx(
        finishedBowlerIdx,
        lastBowlerIdx,
        curBowlers,
        currentBowlSquad,
        openingBowler2Idx,
        completedOversCount
      );
      const nextName = currentBowlSquad[nextBowlerIdx]?.name;
      const nextOvsDone = nextName ? getBowlerOversCount(curBowlers, nextName) : 0;
      setBowlerCurrentSpellOvers(nextOvsDone + 1);
    }

    // Safety Assertions: ensure dismissed player is NEVER at crease if wickets < 10
    if (curTotalWickets < 10) {
      const sBat = curBatters.find(b => b.name === currentBatSquad[curStrikerIdx]?.name);
      if (sBat && sBat.dismissal !== 'not out') {
        const replacementIdx = currentBatSquad.findIndex((p, idx) => {
          const b = curBatters.find(ub => ub.name === p.name);
          return b && b.dismissal === 'not out' && idx !== curNonStrikerIdx;
        });
        if (replacementIdx !== -1) curStrikerIdx = replacementIdx;
      }

      const nsBat = curBatters.find(b => b.name === currentBatSquad[curNonStrikerIdx]?.name);
      if (nsBat && nsBat.dismissal !== 'not out') {
        const replacementIdx = currentBatSquad.findIndex((p, idx) => {
          const b = curBatters.find(ub => ub.name === p.name);
          return b && b.dismissal === 'not out' && idx !== curStrikerIdx;
        });
        if (replacementIdx !== -1) curNonStrikerIdx = replacementIdx;
      }
    }

    const updatedInn: InningsState = {
      ...activeInn,
      totalRuns: curTotalRuns,
      totalWickets: curTotalWickets,
      legalBalls: curLegalBalls,
      oversPlayed: legalBallsToOversFloat(curLegalBalls),
      balls: curBalls,
      battingScorecard: curBatters,
      bowlingFigures: curBowlers,
      fallOfWickets: curFOW
    };

    setStrikerIdx(curStrikerIdx);
    setNonStrikerIdx(curNonStrikerIdx);
    setNextBatterIdx(curNextBatterIdx);
    setCurrentBowlerIdx(nextBowlerIdx);
    if (lastOutcomeShotZone) setLastShotTraj(lastOutcomeShotZone);

    if (currentInnings === 1) {
      setInn1(updatedInn);
    } else {
      setInn2(updatedInn);
    }

    if (overWktsLost > 0) {
      gameAudio.playStumpShatter();
      gameAudio.playCrowdRoar('wicket');
      triggerGameHaptic('wicket');
    } else if (overRunsGained >= 10) {
      gameAudio.playWillowCrack('six');
      gameAudio.playCrowdRoar('six');
      triggerGameHaptic('heavy');
    } else {
      gameAudio.playWillowCrack('four');
      triggerGameHaptic('medium');
    }

    if (matchEnded) {
      finalizeMatch(updatedInn);
    } else if (inningsEnded) {
      handleInningsTransition(updatedInn);
    }
  };

  // Fast forward until match ends (reconciling battingScorecard, bowlingFigures & 4-over bowler quota)
  const handleInstantResult = () => {
    if (matchDone || !inn1 || !inn2) return;
    gameAudio.unlockAudio();

    const finishInningsCleanly = (
      startInn: InningsState,
      batSquad: any[],
      bowlSquad: any[],
      targetRuns: number | null,
      batIntent: BattingTactic
    ): InningsState => {
      const wInn: InningsState = {
        ...startInn,
        balls: [...startInn.balls],
        battingScorecard: startInn.battingScorecard.map(b => ({ ...b })),
        bowlingFigures: startInn.bowlingFigures.map(bw => ({ ...bw })),
        fallOfWickets: [...startInn.fallOfWickets]
      };
      let legal = getInningsLegalBalls(wInn);
      const frontlineBowlers = bowlSquad.filter(p => p.role === 'BOWL' || p.role === 'AR');
      const fallbackBowlers = frontlineBowlers.length >= 5 ? frontlineBowlers : bowlSquad.slice(0, 6);

      while (legal < 120 && wInn.totalWickets < 10 && (targetRuns === null || wInn.totalRuns < targetRuns)) {
        const overIdx = Math.floor(legal / 6);
        // Pick an eligible bowler who has < 4 overs (24 balls) and did not bowl previous over
        const bowlerObj =
          fallbackBowlers[(overIdx) % fallbackBowlers.length] || fallbackBowlers[0] || bowlSquad[0];
        const bName = bowlerObj?.name || 'Bowler';
        const sName = batSquad[Math.min(batSquad.length - 1, wInn.totalWickets)]?.name || 'Batter';
        const out = computeBallOutcome(batIntent, 'GOOD_LENGTH', bName, bowlSquad, sName, false);
        const isLegal = !out.isExtra;
        if (isLegal) legal++;

        wInn.totalRuns += out.runs;
        if (out.isWicket) {
          wInn.totalWickets++;
          wInn.fallOfWickets.push({
            wicket: wInn.totalWickets,
            score: wInn.totalRuns,
            player: sName,
            over: legalBallsToOversString(legal)
          });
        }

        wInn.battingScorecard = wInn.battingScorecard.map(b => {
          if (b.name !== sName) return b;
          if (out.extraType === 'WD') return b;
          const bRuns = out.extraType === 'NB' ? Math.max(0, out.runs - 1) : out.runs;
          const bl = out.extraType === 'NB' ? b.balls : b.balls + 1;
          const r = b.runs + bRuns;
          return {
            ...b,
            runs: r,
            balls: bl,
            fours: out.isFour ? b.fours + 1 : b.fours,
            sixes: out.isSix ? b.sixes + 1 : b.sixes,
            strikeRate: bl > 0 ? ((r / bl) * 100).toFixed(1) : '0.0',
            dismissal: out.isWicket ? out.dismissal : b.dismissal
          };
        });

        wInn.bowlingFigures = wInn.bowlingFigures.map(bw => {
          if (bw.name !== bName) return bw;
          const prevB = Math.floor(parseFloat(bw.overs) || 0) * 6 + Math.round(((parseFloat(bw.overs) || 0) % 1) * 10);
          const nextB = prevB + (isLegal ? 1 : 0);
          const nextR = bw.runs + out.runs;
          const nextW = (out.isWicket && !out.isRunOut) ? bw.wickets + 1 : bw.wickets;
          return {
            ...bw,
            runs: nextR,
            wickets: nextW,
            overs: legalBallsToOversString(nextB),
            economy: nextB > 0 ? ((nextR / nextB) * 6).toFixed(2) : nextR.toFixed(2)
          };
        });

        wInn.balls.push({
          over: Math.floor((legal - (isLegal ? 1 : 0)) / 6),
          ball: ((legal - (isLegal ? 1 : 0)) % 6) + 1,
          striker: sName,
          nonStriker: 'Partner',
          bowler: bName,
          runs: out.runs,
          isWicket: out.isWicket,
          wicketType: out.dismissal,
          isFour: out.isFour,
          isSix: out.isSix,
          isExtra: out.isExtra,
          extraType: out.extraType,
          commentary: out.commentary,
          totalRuns: wInn.totalRuns,
          totalWickets: wInn.totalWickets
        });
      }

      wInn.legalBalls = legal;
      wInn.oversPlayed = legalBallsToOversFloat(legal);
      wInn.isComplete = true;
      return wInn;
    };

    const wInn1 = currentInnings === 1
      ? finishInningsCleanly(inn1, bat1Squad, bowl1Squad, null, 'ROTATE')
      : inn1;
    setInn1(wInn1);

    const wInn2 = finishInningsCleanly(inn2, bowl1Squad, bat1Squad, wInn1.totalRuns + 1, 'ATTACK');
    setInn2(wInn2);
    finalizeMatch(wInn2, wInn1);
    setActiveTab('scorecard');
  };

  if (!isOpen || !mounted || !inn1 || !inn2) return null;

  const activeInnings = currentInnings === 1 ? inn1 : inn2;
  const lastBall = activeInnings.balls[activeInnings.balls.length - 1];

  // Target for 2nd innings
  const chaseTarget = inn1.totalRuns + 1;
  const runsNeeded = Math.max(0, chaseTarget - activeInnings.totalRuns);
  const ballsBowled = getInningsLegalBalls(activeInnings);
  const ballsRemaining = Math.max(0, 120 - ballsBowled);
  const reqRR = ballsRemaining > 0 ? ((runsNeeded / ballsRemaining) * 6).toFixed(2) : '0.00';
  const currRR = ballsBowled > 0 ? ((activeInnings.totalRuns / ballsBowled) * 6).toFixed(2) : '0.00';

  // Authentic 1-Over-at-a-Time Trail: resets on every new over!
  const currentOverIndex = (ballsBowled > 0 && ballsBowled % 6 === 0)
    ? Math.floor((ballsBowled - 1) / 6)
    : Math.floor(ballsBowled / 6);

  const currentOverBalls = activeInnings.balls.filter(b => b.over === currentOverIndex);
  const currentOverRuns = currentOverBalls.reduce((acc, b) => acc + b.runs, 0);
  const currentOverWickets = currentOverBalls.filter(b => b.isWicket).length;

  // Past completed overs history
  const completedOversList: Array<{ overNum: number; runs: number; wickets: number; balls: SimulatedBall[]; bowlerName: string }> = [];
  for (let ov = 0; ov < Math.floor(ballsBowled / 6); ov++) {
    const oBalls = activeInnings.balls.filter(b => b.over === ov);
    if (oBalls.length > 0) {
      completedOversList.push({
        overNum: ov + 1,
        runs: oBalls.reduce((acc, b) => acc + b.runs, 0),
        wickets: oBalls.filter(b => b.isWicket).length,
        balls: oBalls,
        bowlerName: oBalls[0]?.bowler || 'Bowler'
      });
    }
  }

  const currentBatSquad = currentInnings === 1 ? bat1Squad : bowl1Squad;
  const bowlingSquad = currentInnings === 1 ? bowl1Squad : bat1Squad;
  const bowlerPlayer = bowlingSquad[currentBowlerIdx % (bowlingSquad.length || 1)] || bowlingSquad[0];
  const strikerPlayer = currentBatSquad[strikerIdx] || currentBatSquad[0];
  const nonStrikerPlayer = currentBatSquad[nonStrikerIdx] || currentBatSquad[1] || currentBatSquad[0];
  const keeperPlayer = bowlingSquad.find(p => p.role === 'WK') || bowlingSquad[1] || bowlingSquad[0];
  const battingTeamId = (activeInnings.teamShort === myFranchise.short ? myFranchise.id : rivalFranchise.id).toLowerCase();
  const bowlingTeamId = (activeInnings.teamShort === myFranchise.short ? rivalFranchise.id : myFranchise.id).toLowerCase();
  const battingTheme = getTeamTheme(battingTeamId);
  const bowlingTheme = getTeamTheme(bowlingTeamId);
  const battingTeamColor = battingTheme.primary;
  const bowlingTeamColor = bowlingTheme.primary;

  const isStrikerLeftHanded = Boolean(
    strikerPlayer?.battingStyle?.toLowerCase().includes('left') || 
    ['Rishabh Pant', 'Nicholas Pooran', 'Shivam Dube', 'Shikhar Dhawan', 'Ravindra Jadeja', 'Quinton de Kock', 'Abhishek Sharma', 'Rinku Singh', 'Devdutt Padikkal', 'Phil Salt', 'Travis Head'].some(n => strikerPlayer?.name?.includes(n))
  );

  const isBowlerSpinner = Boolean(
    bowlerPlayer?.bowlingStyle?.toLowerCase().includes('spin') || bowlerPlayer?.role === 'SPIN' || 
    ['Rashid Khan', 'Ravi Bishnoi', 'Yuzvendra Chahal', 'Kuldeep Yadav', 'Varun Chakaravarthy', 'Axar Patel', 'Ravindra Jadeja', 'Sunil Narine', 'R. Ashwin', 'Krunal Pandya', 'Suyash Sharma', 'Rahul Chahar', 'Noor Ahmad', 'Maheesh Theekshana', 'Wanindu Hasaranga'].some(n => bowlerPlayer?.name?.includes(n))
  );

  const adaptiveInfo = isUserBatting
    ? analyzeAdaptiveBowling(activeInnings, battingTactic)
    : { posture: 'normal' as AdaptiveBowlingPosture, hotZone: null, aggressionRatio: 0.45 };

  const { fielders: dynamicFielders, strategyLabel: fieldingStrategyLabel, deepCount, posture: activeFieldPosture } = getDynamicFieldPositions(
    ballsBowled,
    isBowlerSpinner,
    bowlingTactic,
    isStrikerLeftHanded,
    battingTactic,
    adaptiveInfo.posture
  );

  // Filter Wagon Wheel strictly to Singles (1), Doubles (2), Fours (4), and Sixes (6) ONLY
  const wagonWheelShots = activeInnings.balls.filter(
    (b) => !b.isExtra && !b.isWicket && (b.runs === 1 || b.runs === 2 || b.runs === 4 || b.runs === 6)
  );

  // Compute nearest chasing fielder and wicket delivery visuals for rich live animations
  let nearestFielderIdx = -1;
  if (lastShotTraj && !lastBall?.isExtra) {
    let bestDist = Infinity;
    dynamicFielders.forEach((f, idx) => {
      const fx = parseFloat(f.x);
      const fy = parseFloat(f.y);
      const dist = Math.hypot(fx - lastShotTraj.x, fy - lastShotTraj.y);
      if (dist < bestDist) {
        bestDist = dist;
        nearestFielderIdx = idx;
      }
    });
  }
  const dismissalText = lastBall?.wicketType?.toLowerCase() || '';
  const isWicketBowledOrLBW = Boolean(
    lastBall?.isWicket &&
    (dismissalText.startsWith('b ') || dismissalText.includes('bowled') || dismissalText.includes('lbw') || dismissalText.startsWith('st ') || dismissalText.includes('stump'))
  );
  const isWicketCaught = Boolean(lastBall?.isWicket && !isWicketBowledOrLBW && !dismissalText.includes('run out'));
  const totalMatchBallsCount = inn1.balls.length + inn2.balls.length;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-0 bg-slate-950 text-white overflow-hidden select-none">
      <div 
        className="relative w-full h-[100dvh] max-w-lg bg-slate-950 flex flex-col shadow-2xl overflow-hidden sm:border sm:border-white/20 sm:rounded-3xl sm:h-[96dvh] pb-safe"
      >
        
        {/* Top Header & Navigation Bar */}
        <div className="px-3 py-2 sm:py-2.5 pt-safe bg-slate-900/95 border-b border-white/10 flex items-center justify-between shrink-0 z-30">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 font-display font-black text-xs">
              <TeamLogo teamId={myFranchise.short} size={20} />
              <span className="text-white font-bold">{myFranchise.short}</span>
              <span className="text-gray-400 font-sans text-[11px]">vs</span>
              <span className="text-white font-bold">{rivalFranchise.short}</span>
              <TeamLogo teamId={rivalFranchise.short} size={20} />
            </div>
            {tossPhase === 'ceremony' ? (
              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                TOSS
              </span>
            ) : (
              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                isUserBatting ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
              }`}>
                {isUserBatting ? 'BATTING' : 'BOWLING'}
              </span>
            )}
          </div>

          {/* Tab selector & Sound Toggle */}
          <div className="flex items-center gap-1.5">
            {tossPhase === 'ceremony' ? (
              <button
                onClick={handleQuickTossSkip}
                className="px-2.5 py-1 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-all"
                title="Fast forward toss and jump to match arena"
              >
                <Zap size={12} className="text-amber-400" />
                <span>Quick Toss</span>
              </button>
            ) : (
              <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-white/10">
                <button
                  onClick={() => {
                    setActiveTab('arena');
                    gameAudio.playUiTap('light');
                    triggerGameHaptic('light');
                  }}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer ${
                    activeTab === 'arena' ? 'bg-amber-500 text-slate-950 font-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Arena
                </button>
                <button
                  onClick={() => {
                    setActiveTab('scorecard');
                    gameAudio.playUiTap('light');
                    triggerGameHaptic('light');
                  }}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer ${
                    activeTab === 'scorecard' ? 'bg-amber-500 text-slate-950 font-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Scorecard
                </button>
              </div>
            )}

            {/* Restart Match Button (if in Arena phase) */}
            {tossPhase === 'arena' && !matchDone && (
              <button
                onClick={() => {
                  if (confirm('Restart match from the toss? Any current match scores will be reset.')) {
                    if (typeof window !== 'undefined') {
                      localStorage.removeItem('auctionxi_active_match_simulation');
                    }
                    useCampaignStore.getState().clearActiveMatchSimulation?.();
                    matchInitializedKeyRef.current = null;
                    setTossPhase('ceremony');
                    setCoinResult(null);
                    setTossWinner(null);
                    setTossDecision(null);
                    setTossSummaryText('');
                    setupMatchTeams(true);
                  }
                }}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-amber-400 cursor-pointer transition-all"
                title="Restart match from toss"
              >
                <RotateCcw size={15} />
              </button>
            )}



            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        {/* Resumed Match Toast Notification */}
        {resumedBanner && (
          <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-amber-500/20 border-b border-amber-500/30 px-3 py-1 text-center text-[10px] font-mono text-amber-300 font-bold flex items-center justify-center gap-1.5 shrink-0 animate-fadeIn">
            <Sparkles size={12} className="text-amber-400" />
            <span>{resumedBanner}</span>
          </div>
        )}

        {/* Dynamic Toss Ceremony View */}
        {tossPhase === 'ceremony' ? (
          <div className="flex-1 flex flex-col justify-between p-3 overflow-y-auto touch-pan-y bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
            {/* Captains & Team Showcase - Compact 2-Col for Mobile Portrait */}
            <div className="grid grid-cols-2 gap-2 shrink-0">
              {/* Your Team Card */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-slate-900/90 border border-amber-500/30 flex flex-col items-center text-center shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 px-1.5 py-0.2 bg-amber-500/20 text-amber-300 text-[8px] font-mono font-bold rounded-bl-lg">
                  YOU
                </div>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 shrink-0 p-1 mb-1">
                  <TeamLogo teamId={myFranchise.short} size={28} />
                </div>
                <div className="min-w-0 w-full">
                  <h3 className="text-xs font-black text-white truncate">{myFranchise.short}</h3>
                  <div className="text-[10px] text-gray-300 truncate">
                    {mySquad[0]?.name || myFranchise.captain || 'Captain'} (C)
                  </div>
                  <div className="text-[8px] text-emerald-400 font-mono mt-0.5 truncate">
                    Dual Lineups Ready
                  </div>
                </div>
              </div>

              {/* Rival Team Card */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-slate-900/90 border border-sky-500/30 flex flex-col items-center text-center shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 px-1.5 py-0.2 bg-sky-500/20 text-sky-300 text-[8px] font-mono font-bold rounded-bl-lg">
                  OPPONENT
                </div>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 shrink-0 p-1 mb-1">
                  <TeamLogo teamId={rivalFranchise.short} size={28} />
                </div>
                <div className="min-w-0 w-full">
                  <h3 className="text-xs font-black text-white truncate">{rivalFranchise.short}</h3>
                  <div className="text-[10px] text-gray-300 truncate">
                    {rivalFranchise.captain || rivalFranchise.squad2026?.[0]?.name || 'Opp Captain'} (C)
                  </div>
                  <div className="text-[8px] text-purple-300 font-mono mt-0.5 truncate">
                    {rivalFranchise.short === 'CSK' ? 'Spin Choke' : rivalFranchise.short === 'SRH' ? 'Blitzkrieg' : 'Aggressive'}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Coin Toss Stage */}
            <div className="flex-1 flex flex-col items-center justify-center py-3 sm:py-6">
              {/* Coin Visual */}
              <div className="relative mb-4">
                <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-amber-400 bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-300 flex flex-col items-center justify-center shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all ${
                  isFlippingCoin ? 'animate-[spin_0.35s_linear_infinite] scale-110' : 'hover:scale-105'
                }`}>
                  <div className="w-22 h-22 sm:w-26 sm:h-26 rounded-full border border-amber-700/60 bg-gradient-to-br from-amber-500 to-amber-700 flex flex-col items-center justify-center text-slate-950 font-black shadow-inner">
                    <Coins size={24} className="text-slate-950" />
                    <span className="text-xs sm:text-sm font-black tracking-widest uppercase mt-0.5">
                      {isFlippingCoin ? 'FLIPPING' : coinResult ? coinResult.toUpperCase() : userCoinCall.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Step 1: Pre-flip Call Selection */}
              {!coinResult && !isFlippingCoin && (
                <div className="flex flex-col items-center gap-3 text-center max-w-md w-full">
                  <div className="text-xs sm:text-sm text-gray-300 font-medium">
                    Call the coin toss before the match referee spins:
                  </div>
                  
                  <div className="flex items-center gap-3 w-full justify-center">
                    <button
                      onClick={() => {
                        setUserCoinCall('heads');
                        gameAudio.playUiTap('select');
                        triggerGameHaptic('light');
                      }}
                      className={`flex-1 max-w-[140px] py-2.5 px-4 rounded-xl border font-black text-xs uppercase flex items-center justify-center gap-2 cursor-pointer transition-all ${
                        userCoinCall === 'heads'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md scale-105'
                          : 'bg-slate-900 text-gray-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <span>HEADS</span>
                    </button>
                    <button
                      onClick={() => {
                        setUserCoinCall('tails');
                        gameAudio.playUiTap('select');
                        triggerGameHaptic('light');
                      }}
                      className={`flex-1 max-w-[140px] py-2.5 px-4 rounded-xl border font-black text-xs uppercase flex items-center justify-center gap-2 cursor-pointer transition-all ${
                        userCoinCall === 'tails'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md scale-105'
                          : 'bg-slate-900 text-gray-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <span>TAILS</span>
                    </button>
                  </div>

                  <button
                    onClick={handleSpinCoin}
                    className="w-full max-w-sm mt-1 py-3 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer active:scale-95 transition-all"
                  >
                    <Coins size={16} />
                    <span>Spin Coin for Toss</span>
                  </button>
                </div>
              )}

              {/* Step 2: In-Flight Animation */}
              {isFlippingCoin && (
                <div className="text-center animate-pulse">
                  <div className="text-sm font-black text-amber-400 uppercase tracking-wider">
                    Coin is in the air over {venueName}...
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Captains awaiting the referee's call...</div>
                </div>
              )}

              {/* Step 3: User Won Toss */}
              {coinResult && tossWinner === 'user' && (
                <div className="flex flex-col items-center gap-3.5 text-center max-w-lg w-full animate-fadeIn">
                  <div className="px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                    <Sparkles size={14} className="text-emerald-400" />
                    <span>Coin Landed {coinResult.toUpperCase()} • YOU WON THE TOSS!</span>
                  </div>
                  <p className="text-xs text-gray-300">
                    Pitch conditions at <span className="font-bold text-white">{venueName}</span> assessed. Choose your matchday election:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                    <button
                      onClick={() => handleApplyTossDecision(true, `${myFranchise.short} won toss, elected to bat`)}
                      className="p-3.5 rounded-2xl bg-slate-900 border border-amber-500/40 hover:border-amber-400 hover:bg-amber-500/10 text-left cursor-pointer transition-all active:scale-95 flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-xs font-black uppercase text-amber-400 flex items-center gap-1.5">
                          <span>Elect to Bat First</span>
                        </div>
                        <div className="text-xs font-bold text-white mt-1">Deploy Bat-First XI</div>
                        <div className="text-[11px] text-gray-400 mt-1">
                          Sets target with powerhitters &amp; deep batting order.
                        </div>
                      </div>
                      <div className="mt-3 text-xs font-black text-amber-300 flex items-center gap-1">
                        <span>Confirm &amp; Bat</span>
                        <ArrowRight size={13} />
                      </div>
                    </button>

                    <button
                      onClick={() => handleApplyTossDecision(false, `${myFranchise.short} won toss, elected to bowl`)}
                      className="p-3.5 rounded-2xl bg-slate-900 border border-sky-500/40 hover:border-sky-400 hover:bg-sky-500/10 text-left cursor-pointer transition-all active:scale-95 flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-xs font-black uppercase text-sky-400 flex items-center gap-1.5">
                          <Target size={13} />
                          <span>Elect to Bowl First</span>
                        </div>
                        <div className="text-xs font-bold text-white mt-1">Deploy Bowl-First XI</div>
                        <div className="text-[11px] text-gray-400 mt-1">
                          Restricts opposition with 5 frontline bowlers &amp; death seamers.
                        </div>
                      </div>
                      <div className="mt-3 text-xs font-black text-sky-300 flex items-center gap-1">
                        <span>Confirm &amp; Bowl</span>
                        <ArrowRight size={13} />
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Rival Won Toss */}
              {coinResult && tossWinner === 'rival' && (
                <div className="flex flex-col items-center gap-3 text-center max-w-md w-full animate-fadeIn">
                  <div className="px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                    <span>Coin Landed {coinResult.toUpperCase()} • {rivalFranchise.short} WON TOSS</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-left w-full">
                    <div className="text-xs font-bold text-white">
                      Opposition Captain Decision:
                    </div>
                    <div className="text-xs text-amber-300 font-bold mt-1">
                      {rivalFranchise.short} elected to {tossDecision === 'bat' ? 'BAT FIRST' : 'BOWL FIRST'}!
                    </div>
                    <div className="text-[11px] text-gray-400 mt-1">
                      {tossDecision === 'bowl' 
                        ? 'They back their chasing depth. You are batting first with your Bat-First XI!'
                        : 'They opted to set a total. You are bowling first with your Bowl-First XI!'}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const userBats = tossDecision === 'bowl';
                      handleApplyTossDecision(userBats, `${rivalFranchise.short} won toss, elected to ${tossDecision === 'bat' ? 'bat' : 'bowl'}`);
                    }}
                    className="w-full py-3 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer active:scale-95 transition-all"
                  >
                    <Swords size={15} />
                    <span>Enter Match Arena ({tossDecision === 'bat' ? 'Bowl-First' : 'Bat-First'} XI)</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              )}

            </div>
          </div>
        ) : (
          <>
            {/* Tab 1: Interactive Match Arena (Portrait Mobile First - Fits Perfectly) */}
            {activeTab === 'arena' ? (
              <div className="flex-1 flex flex-col justify-between gap-1.5 p-2 sm:p-2.5 overflow-y-auto select-none">
                
                {/* ─── COMPACT IPL BROADCAST SCORECARD HUD ─── */}
                <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-white/20 flex flex-col gap-1.5 shadow-xl shrink-0 my-0.5">
                  {/* Top Row: Team Logo, Big Score, Overs, CRR/RRR & Over Balls */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-transparent shrink-0 p-0.5">
                        <TeamLogo teamId={activeInnings.teamShort} size={32} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight flex items-baseline gap-2">
                          <span>{activeInnings.totalRuns}/{activeInnings.totalWickets}</span>
                          <span className="text-xs sm:text-sm font-sans font-bold text-gray-400">
                            ({Math.floor(ballsBowled / 6)}.{ballsBowled % 6} / 20 ov)
                          </span>
                        </div>
                        <div className="text-[11px] text-gray-300 font-mono flex items-center gap-1.5 truncate">
                          <span className="text-gray-400">CRR: <strong className="text-white">{currRR}</strong></span>
                          {currentInnings === 2 && (
                            <span className="text-amber-400 font-bold truncate">
                              • Need {runsNeeded} off {ballsRemaining}b (RRR: {reqRR})
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Over Ball Bubbles: Strictly 1 Over at a Time (Balls 1 to 6) */}
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setShowPastOversModal(true);
                            gameAudio.playUiTap('light');
                          }}
                          className="text-[9px] font-mono font-bold text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 px-1.5 py-0.5 rounded border border-amber-500/30 flex items-center gap-1 cursor-pointer transition-all"
                          title="View previous completed overs summary"
                        >
                          <span>OVER {currentOverIndex + 1}</span>
                          {completedOversList.length > 0 && (
                            <span className="text-gray-400 text-[8px]">({completedOversList.length} done)</span>
                          )}
                        </button>
                        {currentOverBalls.length === 6 && (
                          <span className="text-[9px] font-mono font-black text-emerald-400 bg-emerald-500/15 px-1 rounded border border-emerald-500/30">
                            +{currentOverRuns}R {currentOverWickets > 0 ? `(${currentOverWickets}W)` : ''}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {Array.from({ length: 6 }).map((_, slotIdx) => {
                          const b = currentOverBalls[slotIdx];
                          if (!b) {
                            return (
                              <div
                                key={slotIdx}
                                className="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] font-mono bg-slate-900/80 border border-white/10 text-gray-600"
                              >
                                •
                              </div>
                            );
                          }
                          return (
                            <div
                              key={slotIdx}
                              className={`w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] font-black font-mono shadow-sm ${
                                b.isWicket 
                                  ? 'bg-rose-600 text-white animate-pulse' 
                                  : b.isSix 
                                  ? 'bg-amber-400 text-slate-950 font-black' 
                                  : b.isFour 
                                  ? 'bg-sky-400 text-slate-950 font-black' 
                                  : b.runs > 0 
                                  ? 'bg-slate-700 text-white' 
                                  : 'bg-slate-900 border border-white/20 text-gray-400'
                              }`}
                            >
                              {b.isWicket ? 'W' : b.runs}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Live Batter & Bowler Figures Integrated Strip with Proper Names */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                    {/* Batter On Strike */}
                    <div 
                      style={{
                        borderLeftColor: battingTheme.primary,
                        borderLeftWidth: '3px',
                      }}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-900/95 border border-white/10 flex items-center justify-between text-xs font-mono shadow-sm min-w-0"
                    >
                      <div className="truncate mr-1 min-w-0">
                        <div 
                          className="font-black text-white truncate flex items-center gap-1.5 text-[11px] sm:text-xs"
                        >
                          <span className="text-[9px] font-mono px-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">BAT</span>
                          <span className="truncate">{formatPlayerInitial(strikerPlayer?.name) || 'Striker'}*</span>
                        </div>
                        <div 
                          className="text-[9px] text-gray-400 truncate mt-0.5"
                        >
                          Runner: {formatPlayerInitial(nonStrikerPlayer?.name) || 'Batter'}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span 
                          className="font-black text-white text-xs sm:text-sm"
                        >
                          {activeInnings.battingScorecard.find(b => b.name === strikerPlayer?.name)?.runs || 0}
                        </span>
                        <span 
                          className="text-[10px] text-gray-400 ml-0.5"
                        >
                          ({activeInnings.battingScorecard.find(b => b.name === strikerPlayer?.name)?.balls || 0})
                        </span>
                      </div>
                    </div>

                    {/* Current Bowler */}
                    <div 
                      style={{
                        borderLeftColor: bowlingTheme.primary,
                        borderLeftWidth: '3px',
                      }}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-900/95 border border-white/10 flex items-center justify-between text-xs font-mono shadow-sm min-w-0"
                    >
                      <div className="truncate mr-1 min-w-0">
                        <div 
                          className="font-black text-white truncate flex items-center gap-1.5 text-[11px] sm:text-xs"
                        >
                          <span className="text-[9px] font-mono px-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 shrink-0">BOWL</span>
                          <span className="truncate">{formatPlayerInitial(bowlerPlayer?.name) || 'Bowler'}</span>
                        </div>
                        <div 
                          className="text-[9px] text-gray-400 truncate flex items-center gap-1 mt-0.5"
                        >
                          <span className="font-bold text-gray-300">
                            {getDetailedPlayerRole(bowlerPlayer)}
                          </span>
                          <span>•</span>
                          <span>{activeInnings.bowlingFigures.find(bw => bw.name === bowlerPlayer?.name)?.overs || '0.0'}/4 ov</span>
                        </div>
                        {isUserBowling && (
                          <button
                            onClick={() => {
                              gameAudio.playUiTap('select');
                              triggerGameHaptic('light');
                              setShowBowlerModal(true);
                            }}
                            style={{
                              borderColor: `${bowlingTheme.primary}60`,
                            }}
                            className="mt-1 px-2 py-0.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white border text-[9px] font-black flex items-center gap-1 cursor-pointer w-fit"
                          >
                            <Target size={10} style={{ color: bowlingTheme.primary }} />
                            <span>Change Bowler</span>
                          </button>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <span 
                          className="font-black text-white text-xs sm:text-sm"
                        >
                          {activeInnings.bowlingFigures.find(bw => bw.name === bowlerPlayer?.name)?.wickets || 0}/
                          {activeInnings.bowlingFigures.find(bw => bw.name === bowlerPlayer?.name)?.runs || 0}
                        </span>
                        <span 
                          style={{ color: bowlingTheme.contrastText }}
                          className="text-[9px] block opacity-90"
                        >
                          ({activeInnings.bowlingFigures.find(bw => bw.name === bowlerPlayer?.name)?.overs || '0.0'} ov)
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Clickable Persistent Latest Delivery Commentary Bar -> Opens Full Match Commentary */}
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.playUiTap('light');
                      triggerGameHaptic('light');
                      setCommentaryInningsTab(currentInnings);
                      setShowCommentaryModal(true);
                    }}
                    className="mt-1 w-full px-2.5 py-2 rounded-xl bg-slate-950/95 hover:bg-slate-900 border border-white/15 hover:border-amber-400/50 flex items-center justify-between gap-2 text-xs shadow-sm transition-colors cursor-pointer text-left"
                    title="Open complete ball-by-ball commentary since match start"
                  >
                    {lastBall ? (
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className={`px-2 py-0.5 rounded-md font-black text-[10px] shrink-0 ${
                          lastBall.isWicket ? 'bg-rose-600 text-white' :
                          lastBall.isSix ? 'bg-amber-400 text-slate-950' :
                          lastBall.isFour ? 'bg-sky-400 text-slate-950' :
                          lastBall.runs > 0 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-200'
                        }`}>
                          {lastBall.isWicket ? 'OUT' : lastBall.isSix ? '6' : lastBall.isFour ? '4' : lastBall.isExtra ? (lastBall.extraType || 'EX') : `${lastBall.runs}`}
                        </span>
                        <span className="text-slate-100 truncate font-medium">
                          {lastBall.commentary || `${lastBall.striker} faced ${lastBall.bowler}`}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 min-w-0 flex-1 text-slate-300 font-medium">
                        <MessageSquare size={12} className="text-amber-400 shrink-0" />
                        <span className="truncate">Match ready — tap anytime for full ball-by-ball commentary</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {lastBall && (
                        <span className="text-amber-300 font-mono font-bold text-[10px]">
                          {lastBall.over}.{lastBall.ball}
                        </span>
                      )}
                      <span className="px-1.5 py-0.5 rounded-md bg-white/10 text-slate-200 text-[10px] font-bold flex items-center gap-1">
                        <MessageSquare size={10} className="text-amber-400" />
                        <span>{totalMatchBallsCount > 0 ? totalMatchBallsCount : 'Log'}</span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* ─── IN-FLOW OVER/EVENT NOTIFICATION (NEVER OBSCORES SCORECARD HUD) ─── */}
                {eventBanner && (
                  <div className="shrink-0 my-0.5 animate-fadeIn z-20">
                    <div className={`px-3 py-1.5 rounded-xl bg-gradient-to-r ${eventBanner.color} text-white font-black shadow-lg border border-white/40 flex items-center justify-between gap-2`}>
                      <div className="flex items-center gap-1.5 truncate">
                        <Zap size={14} className="shrink-0" />
                        <div className="truncate">
                          <span className="text-xs sm:text-sm font-black tracking-wide drop-shadow block truncate">{eventBanner.text}</span>
                          <span className="text-[10px] text-white/90 drop-shadow truncate block">{eventBanner.subtext}</span>
                        </div>
                      </div>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/20 text-white font-mono uppercase font-black shrink-0">
                        OVER UPDATE
                      </span>
                    </div>
                  </div>
                )}

                {/* ─── ARENA FIELD POV: HYPER-REALISTIC BROADCAST STADIUM GROUND & 22-YARD PITCH ─── */}
                <div className="relative my-0.5 h-[380px] sm:h-[420px] md:h-[460px] shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-[#06090e] shadow-2xl select-none">
                  
                  {/* Mode Switcher: Field Positions vs Wagon Wheel (Top-Left) */}
                  <div className="absolute top-2.5 left-3 z-30 flex items-center gap-1 bg-slate-950/90 p-0.5 rounded-xl border border-white/15 text-[10px] font-sans backdrop-blur-md shadow-lg">
                    <button
                      onClick={() => {
                        setRadarViewMode('field');
                        gameAudio.playUiTap('light');
                      }}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer inline-flex items-center gap-1 ${
                        radarViewMode === 'field' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Compass size={11} /> Field
                    </button>
                    <button
                      onClick={() => {
                        setRadarViewMode('wagon');
                        gameAudio.playUiTap('light');
                      }}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer inline-flex items-center gap-1 ${
                        radarViewMode === 'wagon' ? 'bg-amber-400 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Target size={11} /> Wagon Wheel
                    </button>
                  </div>

                  {/* Adaptive Field Strategy / Wagon Wheel Pill (Top-Right) */}
                  <div className="absolute top-2.5 right-3 z-30 flex items-center gap-1.5 bg-slate-950/90 px-2.5 py-1 rounded-full border border-white/15 text-[10px] font-sans backdrop-blur-md shadow-lg">
                    {radarViewMode === 'wagon' ? (
                      <span className="text-amber-300 font-bold">{wagonWheelShots.length} Scoring Shots</span>
                    ) : (
                      <span className={`font-bold flex items-center gap-1.5 ${
                        activeFieldPosture === 'aggressive'
                          ? 'text-rose-300'
                          : activeFieldPosture === 'defensive'
                          ? 'text-sky-300'
                          : 'text-emerald-300'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          activeFieldPosture === 'aggressive' ? 'bg-rose-400' : activeFieldPosture === 'defensive' ? 'bg-sky-400' : 'bg-emerald-400'
                        }`} />
                        <span>
                          {activeFieldPosture === 'aggressive'
                            ? 'Attacking Ring'
                            : activeFieldPosture === 'defensive'
                            ? 'Boundary Spread'
                            : 'Balanced Field'}
                        </span>
                        <span className="text-slate-400 font-mono">({deepCount} deep)</span>
                      </span>
                    )}
                  </div>
                  
                  {/* SVG Stadium Field Turf & Marking Rings */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 1000 600">
                    <defs>
                      {/* Hyper-Realistic 22-Yard Clay Pitch Texture */}
                      <linearGradient id="simPitchClay" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7a552b" />
                        <stop offset="8%" stopColor="#a7804f" />
                        <stop offset="25%" stopColor="#c7a473" />
                        <stop offset="50%" stopColor="#dec093" />
                        <stop offset="75%" stopColor="#c5a170" />
                        <stop offset="92%" stopColor="#a37c4b" />
                        <stop offset="100%" stopColor="#785329" />
                      </linearGradient>

                      {/* Concentric Lawn Mower Outfield Turf Rings */}
                      <radialGradient id="simLawnPattern" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#165b32" />
                        <stop offset="22%" stopColor="#124d2a" />
                        <stop offset="42%" stopColor="#196337" />
                        <stop offset="62%" stopColor="#0f4224" />
                        <stop offset="82%" stopColor="#175d34" />
                        <stop offset="100%" stopColor="#0b331b" />
                      </radialGradient>

                      {/* Outfield Dew Sheen & Floodlight Glare */}
                      <radialGradient id="simDewSheen" cx="50%" cy="50%" r="40%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.20" />
                        <stop offset="35%" stopColor="#86efac" stopOpacity="0.10" />
                        <stop offset="70%" stopColor="#10b981" stopOpacity="0.03" />
                        <stop offset="100%" stopColor="#052e16" stopOpacity="0" />
                      </radialGradient>

                      {/* Bowler Footmark Rough Patches */}
                      <radialGradient id="simRoughPatch" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#543716" stopOpacity="0.9" />
                        <stop offset="60%" stopColor="#734d22" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#9c723f" stopOpacity="0" />
                      </radialGradient>

                      {/* Diamond / Cross-Hatch Lawn Mowing Cut Overlay */}
                      <pattern id="simMowerStripes" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <rect width="20" height="40" fill="rgba(255,255,255,0.025)" />
                        <rect x="20" width="20" height="40" fill="rgba(0,0,0,0.035)" />
                      </pattern>
                    </defs>

                    {/* Outer Stadium Grandstand Bowl Silhouette */}
                    <ellipse cx="500" cy="300" rx="498" ry="298" fill="#06090e" stroke="#1e293b" strokeWidth="2" />
                    <ellipse cx="500" cy="300" rx="485" ry="285" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 8" />

                    {/* ─── THE CRICKET OUTFIELD TURF ─── */}
                    {/* Outfield Base with Concentric Mower Rings */}
                    <ellipse cx="500" cy="300" rx="470" ry="270" fill="url(#simLawnPattern)" />

                    {/* Broadcast Mowing Rings */}
                    <ellipse cx="500" cy="300" rx="420" ry="240" fill="none" stroke="#1c6b3c" strokeWidth="16" strokeOpacity="0.4" />
                    <ellipse cx="500" cy="300" rx="355" ry="200" fill="none" stroke="#124a28" strokeWidth="16" strokeOpacity="0.45" />
                    <ellipse cx="500" cy="300" rx="290" ry="165" fill="none" stroke="#1c6b3c" strokeWidth="14" strokeOpacity="0.35" />
                    <ellipse cx="500" cy="300" rx="225" ry="130" fill="none" stroke="#124a28" strokeWidth="14" strokeOpacity="0.4" />
                    <ellipse cx="500" cy="300" rx="160" ry="95" fill="none" stroke="#1c6b3c" strokeWidth="12" strokeOpacity="0.3" />

                    {/* Diamond / Cross-Hatch Lawn Texture */}
                    <ellipse cx="500" cy="300" rx="470" ry="270" fill="url(#simMowerStripes)" />

                    {/* Outfield Floodlight Dew Sheen */}
                    <ellipse cx="500" cy="300" rx="380" ry="220" fill="url(#simDewSheen)" />

                    {/* ─── BOUNDARY ROPE & FOAM CUSHIONS ─── */}
                    <ellipse cx="500" cy="300" rx="470" ry="270" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.85" />
                    <ellipse cx="500" cy="300" rx="470" ry="270" fill="none" stroke="#000000" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 3" />

                    {/* Boundary Foam Cushions (IPL Style Sponsor Wedges) */}
                    {Array.from({ length: 24 }).map((_, i) => {
                      const angle = (i * 2 * Math.PI) / 24;
                      const cx = 500 + 470 * Math.cos(angle);
                      const cy = 300 + 270 * Math.sin(angle);
                      const deg = (angle * 180) / Math.PI + 90;
                      return (
                        <rect
                          key={i}
                          x={cx - 6}
                          y={cy - 2.5}
                          width="12"
                          height="5"
                          rx="1"
                          transform={`rotate(${deg} ${cx} ${cy})`}
                          fill={i % 2 === 0 ? 'var(--accent-primary, #f59e0b)' : '#ffffff'}
                          opacity="0.85"
                          stroke="#000000"
                          strokeWidth="0.5"
                        />
                      );
                    })}

                    {/* ─── 30-YARD FIELDING CIRCLE ─── */}
                    <ellipse cx="500" cy="300" rx="260" ry="150" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.45" />

                    {/* 20 White Circle Marker Discs (Fielding Domes) */}
                    {Array.from({ length: 20 }).map((_, i) => {
                      const angle = (i * 2 * Math.PI) / 20;
                      const dx = 500 + 260 * Math.cos(angle);
                      const dy = 300 + 150 * Math.sin(angle);
                      return (
                        <g key={i}>
                          <circle cx={dx} cy={dy + 0.6} r="2.5" fill="#000000" opacity="0.35" />
                          <circle cx={dx} cy={dy} r="2.4" fill="#ffffff" opacity="0.9" stroke="#94a3b8" strokeWidth="0.4" />
                        </g>
                      );
                    })}

                    {/* ─── THE 22-YARD CRICKET PITCH (CENTERPIECE) ─── */}
                    {/* Pitch Apron Grass Blend */}
                    <polygon points="455,100 545,100 555,500 445,500" fill="#134e2a" opacity="0.8" />

                    {/* Perspective 22-Yard Clay Pitch Strip (Narrow at bowling end, wider at batting end) */}
                    <polygon points="465,110 535,110 545,490 455,490" fill="url(#simPitchClay)" stroke="#5c3f1e" strokeWidth="1.2" />

                    {/* Bowler Landing Footmark Roughs */}
                    <ellipse cx="482" cy="145" rx="7" ry="12" fill="url(#simRoughPatch)" />
                    <ellipse cx="518" cy="148" rx="6" ry="10" fill="url(#simRoughPatch)" />
                    <ellipse cx="478" cy="455" rx="8" ry="13" fill="url(#simRoughPatch)" />
                    <ellipse cx="522" cy="452" rx="7" ry="11" fill="url(#simRoughPatch)" />

                    {/* Center Stance Wear Marks */}
                    <ellipse cx="500" cy="460" rx="6" ry="3" fill="#5a3b19" opacity="0.65" />
                    <ellipse cx="500" cy="140" rx="5" ry="2.5" fill="#5a3b19" opacity="0.65" />

                    {/* Pitch Crease Markings */}
                    {/* Bowling Crease (Top) */}
                    <line x1="445" y1="130" x2="555" y2="130" stroke="#ffffff" strokeWidth="2.2" strokeOpacity="0.9" />
                    {/* Return Creases (Top) */}
                    <line x1="465" y1="110" x2="465" y2="148" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.85" />
                    <line x1="535" y1="110" x2="535" y2="148" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.85" />
                    {/* Bowling Popping Crease (Top) */}
                    <line x1="440" y1="148" x2="560" y2="148" stroke="#ffffff" strokeWidth="2.6" strokeOpacity="0.95" />

                    {/* Batting Bowling Crease (Bottom) */}
                    <line x1="435" y1="472" x2="565" y2="472" stroke="#ffffff" strokeWidth="2.2" strokeOpacity="0.9" />
                    {/* Return Creases (Bottom) */}
                    <line x1="455" y1="450" x2="455" y2="490" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.85" />
                    <line x1="545" y1="450" x2="545" y2="490" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.85" />
                    {/* Batting Popping Crease (Bottom) */}
                    <line x1="430" y1="450" x2="570" y2="450" stroke="#ffffff" strokeWidth="2.8" strokeOpacity="0.95" />

                    {/* 3D Wooden Stumps & Bails with Shadows */}
                    {/* Bowling End Stumps (Top) */}
                    <line x1="492" y1="130" x2="508" y2="130" stroke="#000000" strokeWidth="2" opacity="0.4" />
                    <rect x="495" y="120" width="3" height="12" rx="0.6" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.4" />
                    <rect x="500" y="120" width="3" height="12" rx="0.6" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.4" />
                    <rect x="505" y="120" width="3" height="12" rx="0.6" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.4" />
                    <rect x="493" y="119" width="17" height="2" rx="0.5" fill="#fef08a" stroke="#b45309" strokeWidth="0.3" />

                    {/* Batting End Stumps (Bottom) — Animated scatter when bowled / stumped */}
                    <g className={isBallAnimating && isWicketBowledOrLBW ? 'animate-stump-scatter' : ''}>
                      <line x1="492" y1="472" x2="508" y2="472" stroke="#000000" strokeWidth="2" opacity="0.4" />
                      <rect x="494" y="470" width="3.5" height="16" rx="0.8" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.4" />
                      <rect x="500" y="470" width="3.5" height="16" rx="0.8" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.4" />
                      <rect x="506" y="470" width="3.5" height="16" rx="0.8" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.4" />
                      <rect x="492" y="484" width="20" height="2.5" rx="0.6" fill="#fef08a" stroke="#b45309" strokeWidth="0.3" />
                    </g>
                    {isBallAnimating && isWicketBowledOrLBW && (
                      <circle cx="501" cy="476" r="18" fill="#f43f5e" fillOpacity="0.25" stroke="#fb7185" strokeWidth="2.5" className="animate-ping" />
                    )}
                    {/* Bat Swing Arc Flash on Scoring Connection */}
                    {isBallAnimating && !lastBall?.isExtra && !isWicketBowledOrLBW && (
                      <path
                        d="M 480 456 Q 504 432 526 446"
                        fill="none"
                        stroke={lastBall?.isSix ? '#fbbf24' : lastBall?.isFour ? '#38bdf8' : '#ffffff'}
                        strokeWidth="4"
                        strokeLinecap="round"
                        className="animate-bat-swing"
                      />
                    )}

                    {/* Sight Screens */}
                    <rect x="475" y="40" width="50" height="6" rx="1.5" fill="#f8fafc" stroke="#64748b" strokeWidth="0.8" opacity="0.7" />
                    <rect x="475" y="555" width="50" height="6" rx="1.5" fill="#f8fafc" stroke="#64748b" strokeWidth="0.8" opacity="0.7" />

                    {/* Dynamic Trajectories / Full Wagon Wheel */}
                    {radarViewMode === 'wagon' ? (
                      <g>
                        {/* 8 Batting Sectors Divider Rays radiating from batting crease (500, 450) */}
                        <line x1="500" y1="450" x2="200" y2="535" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />
                        <line x1="500" y1="450" x2="100" y2="410" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />
                        <line x1="500" y1="450" x2="140" y2="200" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />
                        <line x1="500" y1="450" x2="360" y2="70" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />
                        <line x1="500" y1="450" x2="640" y2="70" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />
                        <line x1="500" y1="450" x2="860" y2="200" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />
                        <line x1="500" y1="450" x2="900" y2="410" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />
                        <line x1="500" y1="450" x2="800" y2="535" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.35" />

                        {/* Zone Labels with subtle dark pills for maximum readability */}
                        <rect x="145" y="538" width="80" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="185" y="551" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">THIRD MAN</text>

                        <rect x="35" y="398" width="55" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="62" y="411" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">POINT</text>

                        <rect x="75" y="185" width="60" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="105" y="198" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">COVER</text>

                        <rect x="315" y="48" width="75" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="352" y="61" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">LONG-OFF</text>

                        <rect x="610" y="48" width="75" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="647" y="61" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">LONG-ON</text>

                        <rect x="850" y="185" width="80" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="890" y="198" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">MID-WICKET</text>

                        <rect x="890" y="398" width="85" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="932" y="411" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">SQUARE LEG</text>

                        <rect x="765" y="538" width="75" height="18" rx="4" fill="#020617" fillOpacity="0.8" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />
                        <text x="802" y="551" fill="#cbd5e1" fontSize="9.5" fontWeight="900" fontFamily="monospace" textAnchor="middle">FINE LEG</text>

                        {/* Wagon Wheel Rays: Strictly Singles (1), Doubles (2), Fours (4), Sixes (6) */}
                        {wagonWheelShots.map((b, bIdx) => {
                          const dir = b.shotDirection || SHOT_ZONES[bIdx % SHOT_ZONES.length];
                          const targetX = (dir.x / 100) * 1000;
                          const targetY = (dir.y / 100) * 600;
                          const isBoundary = b.runs === 4 || b.runs === 6;
                          const strokeColor =
                            b.runs === 6 ? '#f59e0b' : b.runs === 4 ? '#38bdf8' : b.runs === 2 ? '#a855f7' : '#34d399';
                          const strokeW = b.runs === 6 ? 3.4 : b.runs === 4 ? 2.6 : b.runs === 2 ? 2.0 : 1.5;
                          return (
                            <g key={bIdx}>
                              <line
                                x1="500"
                                y1="450"
                                x2={targetX}
                                y2={targetY}
                                stroke={strokeColor}
                                strokeWidth={strokeW}
                                strokeOpacity={isBoundary ? 0.95 : 0.7}
                              />
                              {b.runs === 6 && (
                                <g>
                                  <circle cx={targetX} cy={targetY} r="7" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
                                  <text x={targetX} y={targetY + 3} fill="#090a0e" fontSize="8.5" fontWeight="900" textAnchor="middle">6</text>
                                </g>
                              )}
                              {b.runs === 4 && (
                                <g>
                                  <circle cx={targetX} cy={targetY} r="6.5" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1" />
                                  <text x={targetX} y={targetY + 3} fill="#090a0e" fontSize="8" fontWeight="900" textAnchor="middle">4</text>
                                </g>
                              )}
                              {b.runs === 2 && (
                                <circle cx={targetX} cy={targetY} r="3.5" fill="#a855f7" stroke="#0f172a" strokeWidth="0.6" />
                              )}
                              {b.runs === 1 && (
                                <circle cx={targetX} cy={targetY} r="3" fill="#34d399" stroke="#0f172a" strokeWidth="0.6" />
                              )}
                            </g>
                          );
                        })}
                      </g>
                    ) : (
                      lastShotTraj && !lastBall?.isExtra && (
                        (() => {
                          const endX = lastShotTraj.x * 10;
                          const endY = lastShotTraj.y * 6;
                          const midX = (500 + endX) / 2;
                          const loftPull = lastBall?.isSix ? 115 : lastBall?.isFour ? 52 : 24;
                          const ctrlX = midX + (endX >= 500 ? -24 : 24);
                          const ctrlY = Math.max(25, (450 + endY) / 2 - loftPull);
                          const arcPath = `M 500 450 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
                          const shotColor = lastBall?.isSix
                            ? '#f59e0b'
                            : lastBall?.isFour
                            ? '#38bdf8'
                            : lastBall?.isWicket
                            ? '#f43f5e'
                            : '#34d399';
                          const shotTag = lastBall?.isSix
                            ? `6 • ${lastShotTraj.name.toUpperCase()}`
                            : lastBall?.isFour
                            ? `4 • ${lastShotTraj.name.toUpperCase()}`
                            : lastBall?.isWicket
                            ? `OUT • ${lastShotTraj.name.toUpperCase()}`
                            : `${lastBall?.runs || 0}R • ${lastShotTraj.name.toUpperCase()}`;

                          return (
                            <g key={`${ballsBowled}_${lastBall?.runs || 0}_${lastShotTraj.name}`}>
                              <defs>
                                <linearGradient id="broadcastShotBeam" x1="500" y1="450" x2={endX} y2={endY} gradientUnits="userSpaceOnUse">
                                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                                  <stop offset="35%" stopColor={shotColor} stopOpacity="0.9" />
                                  <stop offset="100%" stopColor={shotColor} stopOpacity="1" />
                                </linearGradient>
                              </defs>

                              {/* Subtle turf ground shadow for 3D depth */}
                              <path
                                d={`M 500 450 L ${endX} ${endY}`}
                                stroke="rgba(0,0,0,0.38)"
                                strokeWidth="3"
                                fill="none"
                              />

                              {/* Outer Broadcast Tracer Glow */}
                              <path
                                d={arcPath}
                                fill="none"
                                stroke={shotColor}
                                strokeWidth={lastBall?.isSix ? 7 : 5}
                                strokeOpacity={0.28}
                                strokeLinecap="round"
                                className="animate-shot-trace"
                              />

                              {/* Main Crisp Curved Shot Beam */}
                              <path
                                d={arcPath}
                                fill="none"
                                stroke="url(#broadcastShotBeam)"
                                strokeWidth={lastBall?.isSix ? 3.5 : lastBall?.isFour ? 3 : 2.2}
                                strokeLinecap="round"
                                className="animate-shot-trace"
                              />

                              {/* Animated Cricket Ball Projectile along the Curved Arc */}
                              <circle r={lastBall?.isSix ? 5.5 : 4.5} fill="#ffffff" stroke={shotColor} strokeWidth="1.8">
                                <animateMotion dur="0.45s" repeatCount="1" fill="freeze" path={arcPath} />
                              </circle>

                              {/* Landing Zone Pulse Ring */}
                              <circle
                                cx={endX}
                                cy={endY}
                                r={lastBall?.isSix ? 16 : lastBall?.isFour ? 13 : 8}
                                fill={shotColor}
                                fillOpacity="0.16"
                                stroke={shotColor}
                                strokeWidth="1.8"
                                className={isBallAnimating ? 'animate-ping' : ''}
                              />

                              {/* Polished Broadcast Zone Callout Pill */}
                              <g transform={`translate(${Math.min(875, Math.max(125, endX))}, ${Math.min(558, Math.max(46, endY - 18))})`}>
                                <rect x="-70" y="-12" width="140" height="18" rx="9" fill="#090a0e" fillOpacity="0.92" stroke={shotColor} strokeWidth="1.2" />
                                <text x="0" y="1" fill="#ffffff" fontSize="9" fontWeight="800" fontFamily="sans-serif" textAnchor="middle">
                                  {shotTag}
                                </text>
                              </g>
                            </g>
                          );
                        })()
                      )
                    )}
                  </svg>

                  {/* ─── CHARACTERS: CLEAN VECTOR JERSEY MEDALLIONS (ZERO EMOJIS) ─── */}

                  {/* 1. STRIKER BATTER (At Batting Crease, Offset cleanly beside stumps) */}
                  <div 
                    className="absolute z-20 flex flex-col items-center pointer-events-none transition-transform duration-300"
                    style={{ left: '53.5%', top: '74%', transform: 'translate(-50%, -50%)' }}
                  >
                    <div className="mb-1 px-2 py-0.5 rounded-full bg-slate-950/95 border border-amber-400/80 text-[9px] font-sans font-bold text-amber-200 whitespace-nowrap shadow-md flex items-center gap-1 backdrop-blur-md">
                      <span>{formatPlayerInitial(strikerPlayer?.name) || 'Batter'}*</span>
                      <span className="text-white font-mono text-[8.5px]">({activeInnings.battingScorecard.find(b => b.name === strikerPlayer?.name)?.runs || 0})</span>
                    </div>
                    <div className={`relative flex items-center justify-center transition-transform duration-300 ${isBallAnimating ? 'scale-125 -translate-y-0.5' : ''}`}>
                      <div className="absolute -inset-1 rounded-full bg-amber-400/25 blur-xs animate-pulse" />
                      <div 
                        className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[9px] shadow-lg font-black text-white"
                        style={{ backgroundColor: battingTeamColor }}
                      >
                        S
                      </div>
                    </div>
                  </div>

                  {/* CHARACTERS: Wicketkeeper, Bowler, Runner, Dynamic Fielders ONLY IN FIELD MODE */}
                  {radarViewMode === 'field' && (
                    <>
                      {/* 2. WICKETKEEPER (Cleanly Behind Stumps) */}
                      <div 
                        className="absolute z-10 flex flex-col items-center pointer-events-none"
                        style={{ left: '50%', top: '89%', transform: 'translate(-50%, -50%)' }}
                      >
                        <div 
                          className={`w-5 h-5 rounded-full border border-white/80 flex items-center justify-center text-[8px] font-black text-white shadow-md transition-transform duration-300 ${
                            isBallAnimating && lastBall?.isWicket && dismissalText.includes('st ') ? 'scale-125 ring-2 ring-rose-400' : ''
                          }`}
                          style={{ backgroundColor: bowlingTeamColor }}
                        >
                          <Shield size={10} className="text-white" />
                        </div>
                        <span className="text-[8px] font-sans font-bold text-slate-200 bg-slate-950/90 px-1.5 py-0.2 rounded-full border border-white/15 mt-0.5">
                          WK
                        </span>
                      </div>

                      {/* 3. BOWLER (Next to Runner at Top Bowling Crease — Animated Run-Up on Delivery) */}
                      <div 
                        className={`absolute z-20 flex flex-col items-center pointer-events-none ${isBallAnimating ? 'animate-bowler-runup' : 'transition-all duration-300'}`}
                        style={{ left: '41%', top: '20.5%', transform: 'translate(-50%, -50%)' }}
                      >
                        <div className="mb-1 px-2 py-0.5 rounded-full bg-slate-950/95 border border-rose-500/80 text-[8.5px] font-sans font-bold text-rose-200 whitespace-nowrap shadow-md backdrop-blur-md">
                          {formatPlayerInitial(bowlerPlayer?.name) || 'Bowler'}
                        </div>
                        <div className="relative flex items-center justify-center">
                          <div className="absolute -inset-1 rounded-full bg-rose-500/25 blur-xs animate-pulse" />
                          <div 
                            className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[9px] shadow-lg font-black text-white"
                            style={{ backgroundColor: bowlingTeamColor }}
                          >
                            B
                          </div>
                        </div>
                      </div>

                      {/* 4. NON-STRIKER / RUNNER (Next to Bowler at Top Crease) */}
                      <div 
                        className="absolute z-20 flex flex-col items-center pointer-events-none transition-transform duration-300"
                        style={{ left: '59%', top: '22.5%', transform: 'translate(-50%, -50%)' }}
                      >
                        <div className="mb-1 text-[8.5px] font-sans font-bold text-amber-200 bg-slate-950/95 px-2 py-0.5 rounded-full border border-amber-400/60 whitespace-nowrap shadow-sm">
                          {formatPlayerInitial(nonStrikerPlayer?.name) || 'Runner'}
                        </div>
                        <div 
                          className={`w-5 h-5 rounded-full border border-amber-300 flex items-center justify-center text-[8.5px] shadow-md font-black text-white transition-transform duration-300 ${
                            isBallAnimating && (lastBall?.runs === 1 || lastBall?.runs === 2) ? 'translate-y-3' : ''
                          }`}
                          style={{ backgroundColor: battingTeamColor }}
                        >
                          R
                        </div>
                      </div>

                      {/* ─── 9 DYNAMIC BROADCAST FIELDERS (WITH LIVE INTERCEPT / CATCH ANIMATION) ─── */}
                      {dynamicFielders.map((f, idx) => {
                        const isChaser = isBallAnimating && idx === nearestFielderIdx && lastShotTraj && !lastBall?.isExtra;
                        const fx = parseFloat(f.x);
                        const fy = parseFloat(f.y);
                        // Move closest fielder partway (or full way for catches) toward the shot trajectory
                        const chaseRatio = isChaser ? (isWicketCaught ? 0.85 : 0.42) : 0;
                        const dispX = isChaser && lastShotTraj ? `${fx + (lastShotTraj.x - fx) * chaseRatio}%` : f.x;
                        const dispY = isChaser && lastShotTraj ? `${fy + (lastShotTraj.y - fy) * chaseRatio}%` : f.y;

                        return (
                          <div 
                            key={idx}
                            className={`absolute flex flex-col items-center pointer-events-none transition-all duration-500 ease-out ${
                              isChaser ? 'z-30 scale-115' : 'z-10'
                            }`}
                            style={{ left: dispX, top: dispY, transform: 'translate(-50%, -50%)' }}
                          >
                            {isChaser && isWicketCaught && (
                              <>
                                <div className="absolute -inset-2 rounded-full border-2 border-rose-400 animate-catch-burst pointer-events-none" />
                                <span className="mb-0.5 px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[8px] font-black uppercase tracking-wider shadow-lg">
                                  CAUGHT!
                                </span>
                              </>
                            )}
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shadow-md ${
                              isChaser && isWicketCaught
                                ? 'border-rose-300 bg-rose-950 ring-2 ring-rose-400'
                                : f.isDeep 
                                ? 'border-amber-400/90 bg-slate-950 ring-1 ring-amber-500/40' 
                                : 'border-emerald-400/90 bg-slate-950'
                            }`}>
                              <div 
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: bowlingTeamColor }}
                              />
                            </div>
                            <span className={`mt-0.5 text-[8px] font-sans font-semibold px-1.5 py-0.2 rounded-full shadow-md whitespace-nowrap border backdrop-blur-md ${
                              f.isDeep 
                                ? 'bg-slate-950/90 text-amber-200 border-amber-500/50' 
                                : 'bg-slate-950/90 text-slate-200 border-white/15'
                            }`}>
                              {f.name}
                            </span>
                          </div>
                        );
                      })}
                    </>
                  )}

                  {/* Wagon Wheel Broadcast Legend (Strictly 1s, 2s, 4s, 6s) */}
                  {radarViewMode === 'wagon' && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-slate-950/95 px-3 py-1 rounded-full border border-amber-500/40 text-[9px] font-mono text-white shadow-xl backdrop-blur-md whitespace-nowrap">
                      <span className="flex items-center gap-1 text-emerald-300 font-bold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> 1s ({wagonWheelShots.filter(b => b.runs === 1).length})
                      </span>
                      <span className="text-gray-600">•</span>
                      <span className="flex items-center gap-1 text-purple-300 font-bold">
                        <span className="w-2 h-2 rounded-full bg-purple-400 inline-block" /> 2s ({wagonWheelShots.filter(b => b.runs === 2).length})
                      </span>
                      <span className="text-gray-600">•</span>
                      <span className="flex items-center gap-1 text-sky-300 font-bold">
                        <span className="w-2 h-2 rounded-full bg-sky-400 inline-block" /> 4s ({wagonWheelShots.filter(b => b.runs === 4).length})
                      </span>
                      <span className="text-gray-600">•</span>
                      <span className="flex items-center gap-1 text-amber-300 font-bold">
                        <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> 6s ({wagonWheelShots.filter(b => b.runs === 6).length})
                      </span>
                    </div>
                  )}

                  {/* Close 2D Tactical Field */}
                </div>

            {/* ─── TACTICAL SUB-NAVBAR: BALL-BY-BALL vs FULL OVER ─── */}
            <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-950/90 border border-white/10 shrink-0 shadow-lg">
              <button
                onClick={() => {
                  setSimControlMode('ball_by_ball');
                  gameAudio.playUiTap('select');
                  triggerGameHaptic('light');
                }}
                style={simControlMode === 'ball_by_ball' ? {
                  backgroundColor: isUserBatting ? battingTheme.primary : bowlingTheme.primary,
                  color: isUserBatting ? battingTheme.contrastText : bowlingTheme.contrastText,
                  borderColor: isUserBatting ? battingTheme.cardBorder : bowlingTheme.cardBorder,
                } : {}}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  simControlMode === 'ball_by_ball'
                    ? 'shadow-md border scale-[1.01]'
                    : 'text-gray-400 hover:text-white border border-transparent'
                }`}
              >
                <Activity size={12} />
                <span>Ball-by-Ball</span>
              </button>

              <button
                onClick={() => {
                  setSimControlMode('full_over');
                  gameAudio.playUiTap('select');
                  triggerGameHaptic('light');
                }}
                style={simControlMode === 'full_over' ? {
                  backgroundColor: isUserBatting ? battingTheme.primary : bowlingTheme.primary,
                  color: isUserBatting ? battingTheme.contrastText : bowlingTheme.contrastText,
                  borderColor: isUserBatting ? battingTheme.cardBorder : bowlingTheme.cardBorder,
                } : {}}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  simControlMode === 'full_over'
                    ? 'shadow-md border scale-[1.01]'
                    : 'text-gray-400 hover:text-white border border-transparent'
                }`}
              >
                <FastForward size={12} />
                <span>Full Over</span>
              </button>
            </div>

            {/* ─── USER TACTICAL COMMAND DECK ─── */}
            <div 
              style={{
                borderTopColor: isUserBatting ? battingTheme.primary : bowlingTheme.primary,
                borderTopWidth: '2px',
              }}
              className="p-2 sm:p-2.5 rounded-2xl bg-slate-900/95 border border-white/10 shadow-lg shrink-0 flex flex-col gap-1.5"
            >
              
              <div className="flex items-center justify-between">
                <span 
                  style={{ color: isUserBatting ? battingTheme.primary : bowlingTheme.primary }}
                  className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Zap size={13} />
                  {isUserBatting ? `${myFranchise.short} Batting Tactics` : `${myFranchise.short} Bowling Tactics`}
                  <span className="text-[10px] font-mono opacity-80 lowercase font-normal">
                    ({simControlMode === 'ball_by_ball' ? 'ball-by-ball' : 'full over mode'})
                  </span>
                </span>
              </div>

              {isUserBatting ? (
                simControlMode === 'ball_by_ball' ? (
                  /* 6 Shot Intent Buttons for Ball-by-Ball (0, 1, 2, 3, 4, 6) */
                  <div className="grid grid-cols-6 gap-1">
                    {[
                      { val: '0', label: '0', sub: 'Dot', color: 'border-slate-500/70 bg-slate-800/80 text-gray-200' },
                      { val: '1', label: '1', sub: 'Single', color: 'border-emerald-500/60 bg-emerald-950/60 text-emerald-300' },
                      { val: '2', label: '2', sub: 'Double', color: 'border-teal-500/60 bg-teal-950/60 text-teal-300' },
                      { val: '3', label: '3', sub: 'Triple', color: 'border-cyan-500/60 bg-cyan-950/60 text-cyan-300' },
                      { val: '4', label: '4', sub: 'Four', color: 'border-sky-500/80 bg-sky-950/80 text-sky-300' },
                      { val: '6', label: '6', sub: 'Six', color: 'border-amber-500 bg-amber-950/80 text-amber-300' }
                    ].map(b => (
                      <button
                        key={b.val}
                        onClick={() => {
                          gameAudio.playUiTap('select');
                          triggerGameHaptic('light');
                          executeBall(b.val as BattingTactic);
                        }}
                        disabled={matchDone}
                        style={b.val === '6' || b.val === '4' ? {
                          borderColor: battingTheme.cardBorder,
                        } : {}}
                        className={`py-2 px-1 rounded-xl text-center border flex flex-col items-center justify-center transition-all cursor-pointer active:scale-95 shadow-md ${b.color} hover:brightness-125`}
                      >
                        <span className="text-sm font-black font-mono leading-none">{b.label}</span>
                        <span className="text-[8px] font-bold mt-0.5 leading-tight opacity-90">{b.sub}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  /* Full Over Batting Options */
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      onClick={() => handleSimulateOver('DEFEND_OVER', undefined)}
                      disabled={matchDone}
                      className="py-2.5 px-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-white/15 text-center text-white transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-bold text-gray-200">Defend Over</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">Anchor &amp; preserve wickets</div>
                    </button>
                    <button
                      onClick={() => handleSimulateOver('NORMAL_OVER', undefined)}
                      disabled={matchDone}
                      className="py-2.5 px-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-white/15 text-center text-white transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-bold text-emerald-300">Normal Over</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">Rotate strike &amp; punish bad balls</div>
                    </button>
                    <button
                      onClick={() => handleSimulateOver('ATTACK_OVER', undefined)}
                      disabled={matchDone}
                      style={{
                        backgroundColor: battingTheme.pillBg,
                        color: battingTheme.pillText,
                      }}
                      className="py-2.5 px-2 rounded-xl border border-white/20 text-center font-black transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-black">Attack Over</div>
                      <div className="text-[9px] opacity-90 mt-0.5">Max aggression &amp; boundary hunt</div>
                    </button>
                  </div>
                )
              ) : (
                simControlMode === 'ball_by_ball' ? (
                  /* 3 Bowling Delivery Buttons for Ball-by-Ball (Defend, Normal, Attack) */
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      onClick={() => {
                        gameAudio.playUiTap('select');
                        triggerGameHaptic('light');
                        executeBall('DEFEND');
                      }}
                      disabled={matchDone}
                      className="py-2.5 px-2 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-sky-500/40 text-center text-white transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-bold text-sky-300">Defensive Line</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">Wide of off &amp; defensive field</div>
                    </button>
                    <button
                      onClick={() => {
                        gameAudio.playUiTap('select');
                        triggerGameHaptic('light');
                        executeBall('NORMAL');
                      }}
                      disabled={matchDone}
                      className="py-2.5 px-2 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-emerald-500/40 text-center text-white transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-bold text-emerald-300">Good Length</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">Top of off stump corridor</div>
                    </button>
                    <button
                      onClick={() => {
                        gameAudio.playUiTap('select');
                        triggerGameHaptic('light');
                        executeBall('ATTACK');
                      }}
                      disabled={matchDone}
                      style={{
                        backgroundColor: bowlingTheme.pillBg,
                        color: bowlingTheme.pillText,
                      }}
                      className="py-2.5 px-2 rounded-xl border border-white/20 text-center font-black transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-black">Yorker / Bouncer</div>
                      <div className="text-[9px] opacity-90 mt-0.5">Wicket-taking delivery</div>
                    </button>
                  </div>
                ) : (
                  /* Full Over Bowling Options */
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      onClick={() => handleSimulateOver(undefined, 'DEFEND')}
                      disabled={matchDone}
                      className="py-2.5 px-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-white/15 text-center text-white transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-bold text-sky-300">Defend Over</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">Choke runs &amp; bowl to sweepers</div>
                    </button>
                    <button
                      onClick={() => handleSimulateOver(undefined, 'NORMAL')}
                      disabled={matchDone}
                      className="py-2.5 px-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-white/15 text-center text-white transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-bold text-emerald-300">Normal Over</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">Disciplined seam &amp; spin control</div>
                    </button>
                    <button
                      onClick={() => handleSimulateOver(undefined, 'ATTACK')}
                      disabled={matchDone}
                      style={{
                        backgroundColor: bowlingTheme.pillBg,
                        color: bowlingTheme.pillText,
                      }}
                      className="py-2.5 px-2 rounded-xl border border-white/20 text-center font-black transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      <div className="text-xs font-black">Attack Over</div>
                      <div className="text-[9px] opacity-90 mt-0.5">Attacking field &amp; bouncers</div>
                    </button>
                  </div>
                )
              )}

              {/* Call Strategic Impact Sub (Unrestricted User Control) */}
              {!matchDone && (
                <div className="pt-1 border-t border-white/10">
                  <button
                    onClick={() => {
                      gameAudio.playUiTap('select');
                      setShowImpactSubModal(true);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-sm"
                  >
                    <Zap size={14} className="text-amber-400" />
                    <span>Call Strategic Impact Player Sub (12th Man)</span>
                  </button>
                </div>
              )}

              {/* Impact Player Active Banner */}
              {impactNotification && (
                <div className="p-2.5 rounded-2xl bg-amber-400 text-slate-950 font-black text-xs text-center shadow-lg flex items-center justify-center gap-2">
                  <Zap size={15} />
                  <span>STRATEGIC IMPACT SUB: {impactNotification}</span>
                </div>
              )}

            </div>

          </div>
        ) : (
          /* Tab 2: Full Detailed Scorecard */
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            
            {/* Match Winner Summary Banner & Presentation Podium */}
            {potm && (
              <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-500/20 via-slate-900 to-amber-500/20 border-2 border-amber-500/50 flex flex-col gap-3 shadow-2xl animate-fadeIn">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                  <div>
                    <span className="text-[10px] font-mono font-black text-amber-400 uppercase tracking-widest flex items-center justify-center sm:justify-start gap-1">
                      <Sparkles size={12} /> OFFICIAL MATCH PRESENTATION & HONORS
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black font-display text-white mt-0.5">
                      {matchResultSummary?.winnerName} Won by {matchResultSummary?.margin}!
                    </h3>
                  </div>
                  {/* POTM Cheque Trophy Award */}
                  <div className="p-3 rounded-2xl bg-slate-950 border border-amber-400/40 text-center shadow-lg min-w-[200px]">
                    <div className="text-[9.5px] text-amber-300 font-bold uppercase flex items-center justify-center gap-1">
                      <Trophy size={12} className="text-amber-400" /> Player of the Match
                    </div>
                    <strong className="text-base font-black text-white block mt-0.5">{formatPlayerInitial(potm.player)}</strong>
                    <span className="text-xs text-amber-300 font-mono font-bold block">{potm.stats}</span>
                    <span className="text-[9px] text-emerald-400 font-mono font-bold block mt-0.5">₹1,00,000 Cash Award • Trophy Awarded</span>
                  </div>
                </div>

                {/* GM Tactical Efficiency Rating & Cap Race Movement */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9.5px] text-gray-400 uppercase font-bold block">GM Tactical Mastery</span>
                      <strong className="text-emerald-400 font-black text-xs">GRADE A+ • 96% Efficiency</strong>
                    </div>
                    <Award size={20} className="text-emerald-400" />
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9.5px] text-gray-400 uppercase font-bold block">Tournament Cap Alert</span>
                      <strong className="text-amber-300 font-bold text-xs truncate block">
                        {formatPlayerInitial(potm.player)} climbs leaderboard!
                      </strong>
                    </div>
                    <Flame size={20} className="text-amber-400" />
                  </div>
                </div>
              </div>
            )}

            {/* ─── INNINGS TAB SWITCHER FOR HIGH READABILITY ─── */}
            <div className="flex items-center gap-2 pb-1 border-b border-white/10 shrink-0">
              <button
                onClick={() => {
                  setScorecardInningsView(1);
                  gameAudio.playUiTap('select');
                  triggerGameHaptic('light');
                }}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  scorecardInningsView === 1
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-900 text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                <span>1st Innings:</span>
                <span className="font-mono font-bold">{inn1.teamShort} ({inn1.totalRuns}/{inn1.totalWickets})</span>
              </button>

              <button
                onClick={() => {
                  setScorecardInningsView(2);
                  gameAudio.playUiTap('select');
                  triggerGameHaptic('light');
                }}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  scorecardInningsView === 2
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-900 text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                <span>2nd Innings:</span>
                <span className="font-mono font-bold">{inn2.teamShort} ({inn2.totalRuns}/{inn2.totalWickets})</span>
              </button>
            </div>

            {/* Active Selected Innings Scorecard */}
            {(() => {
              const currentScoreInn = scorecardInningsView === 1 ? inn1 : inn2;
              const rivalShort = scorecardInningsView === 1 ? inn2.teamShort : inn1.teamShort;
              const bCount = getInningsLegalBalls(currentScoreInn);
              const crr = bCount > 0 ? ((currentScoreInn.totalRuns / bCount) * 6).toFixed(2) : '0.00';

              return (
                <div className="p-4 sm:p-5 rounded-3xl bg-slate-900/95 border border-white/15 shadow-2xl space-y-4">
                  {/* Innings Vitals Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="w-3.5 h-3.5 rounded-full shadow-md" style={{ backgroundColor: currentScoreInn.teamColor }} />
                      <div>
                        <h4 className="text-base sm:text-lg font-black text-white font-display">
                          {currentScoreInn.teamName}
                        </h4>
                        <span className="text-xs text-gray-400 font-mono">
                          {scorecardInningsView === 1 ? 'First Innings' : 'Second Innings (Target: ' + (inn1.totalRuns + 1) + ')'}
                        </span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right font-mono">
                      <div className="text-xl sm:text-2xl font-black text-amber-400">
                        {currentScoreInn.totalRuns}/{currentScoreInn.totalWickets}
                        <span className="text-xs text-gray-400 ml-1.5 font-normal">
                          ({Math.floor(bCount / 6)}.{bCount % 6} / 20 ov)
                        </span>
                      </div>
                      <div className="text-xs text-gray-300">
                        CRR: <strong className="text-white">{crr}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Batting Scorecard Table */}
                  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/60 shadow-inner">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="text-[11px] text-gray-400 uppercase bg-white/5 border-b border-white/10">
                        <tr>
                          <th className="py-2.5 px-3">Batter</th>
                          <th className="py-2.5 px-2">Dismissal</th>
                          <th className="py-2.5 px-2 text-right text-amber-300">R</th>
                          <th className="py-2.5 px-2 text-right">B</th>
                          <th className="py-2.5 px-2 text-right text-sky-300">4s</th>
                          <th className="py-2.5 px-2 text-right text-emerald-300">6s</th>
                          <th className="py-2.5 px-3 text-right">SR</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-gray-200">
                        {currentScoreInn.battingScorecard.map((b, i) => (
                          <tr key={i} className="hover:bg-white/5 transition-colors">
                            <td className="py-2 px-3 font-sans font-bold text-white text-xs sm:text-sm">
                              {formatPlayerInitial(b.name)}
                              {b.dismissal === 'not out' && <span className="text-emerald-400 ml-1">*</span>}
                            </td>
                            <td className="py-2 px-2 text-xs">
                              {b.dismissal === 'not out' ? (
                                <span className="text-emerald-400 font-bold">not out</span>
                              ) : (
                                <span className="text-gray-400">{b.dismissal}</span>
                              )}
                            </td>
                            <td className="py-2 px-2 text-right font-black text-amber-300 text-xs sm:text-sm">{b.runs}</td>
                            <td className="py-2 px-2 text-right text-gray-400">{b.balls}</td>
                            <td className="py-2 px-2 text-right text-sky-300 font-bold">{b.fours}</td>
                            <td className="py-2 px-2 text-right text-emerald-300 font-bold">{b.sixes}</td>
                            <td className="py-2 px-3 text-right text-gray-300">{b.strikeRate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Fall of Wickets Strip */}
                  {currentScoreInn.fallOfWickets.length > 0 && (
                    <div className="p-3 rounded-2xl bg-slate-950/80 border border-white/10">
                      <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                        Fall of Wickets:
                      </span>
                      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
                        {currentScoreInn.fallOfWickets.map((fow, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-[11px] font-mono text-gray-300 shrink-0"
                          >
                            <strong className="text-rose-400 font-black">{fow.wicket}-{fow.score}</strong>{' '}
                            <span className="text-gray-200">({formatPlayerInitial(fow.player)}, {fow.over} ov)</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bowling Figures Table */}
                  <div className="space-y-1.5">
                    <h5 className="text-xs font-black text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Target size={13} className="text-rose-400" />
                      Bowling Figures ({rivalShort})
                    </h5>
                    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/60 shadow-inner">
                      <table className="w-full text-left text-xs font-mono">
                        <thead className="text-[11px] text-gray-400 uppercase bg-white/5 border-b border-white/10">
                          <tr>
                            <th className="py-2.5 px-3">Bowler</th>
                            <th className="py-2.5 px-2 text-right">Overs</th>
                            <th className="py-2.5 px-2 text-right text-rose-300">Runs</th>
                            <th className="py-2.5 px-2 text-right text-emerald-400">Wkts</th>
                            <th className="py-2.5 px-3 text-right">Econ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-200">
                          {(() => {
                            const bowledFigures = currentScoreInn.bowlingFigures.filter(
                              (bw) => (parseFloat(bw.overs) || 0) > 0
                            );
                            if (bowledFigures.length === 0) {
                              return (
                                <tr>
                                  <td colSpan={5} className="py-4 px-3 text-center text-slate-400 font-sans text-xs">
                                    No deliveries bowled in this innings yet.
                                  </td>
                                </tr>
                              );
                            }
                            return bowledFigures.map((bw, i) => (
                              <tr key={i} className="hover:bg-white/5 transition-colors">
                                <td className="py-2 px-3 font-sans font-bold text-white text-xs sm:text-sm">
                                  {formatPlayerInitial(bw.name)}
                                </td>
                                <td className="py-2 px-2 text-right font-bold text-gray-300">{bw.overs}</td>
                                <td className="py-2 px-2 text-right text-rose-300 font-black">{bw.runs}</td>
                                <td className="py-2 px-2 text-right font-black text-emerald-400 text-xs sm:text-sm">{bw.wickets}</td>
                                <td className="py-2 px-3 text-right text-gray-300">{bw.economy}</td>
                              </tr>
                            ));
                          })()}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              );
            })()}

            {/* Bottom Actions: Record Result to IPL Points Table */}
            {matchResultSummary && (
              <div className="pt-2 flex items-center justify-end">
                <button
                  onClick={() => {
                    if (onMatchComplete) {
                      onMatchComplete(matchResultSummary);
                    }
                    onClose();
                  }}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-emerald-500/20 cursor-pointer hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <CheckCircle2 size={16} />
                  <span>Record Result to IPL Schedule & Points Table</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            )}

          </div>
        )}
        </>
      )}

      {/* ─── MODAL 1: BATTING ORDER REORDERING MANAGER ─── */}
      {showBattingOrderModal && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-white/20 rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <ListOrdered size={16} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white font-display">Tactical Batting Order</h3>
                  <p className="text-[10px] text-gray-400 font-mono">Promote power-hitters or anchors for next wickets</p>
                </div>
              </div>
              <button
                onClick={() => setShowBattingOrderModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 py-3 pr-1">
              {/* Active At Crease */}
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  Currently At Crease:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-amber-500/40 text-xs">
                    <span className="text-[9px] text-amber-300 font-bold block">STRIKER</span>
                    <strong className="text-white text-xs sm:text-sm truncate block mt-0.5">
                      {formatPlayerInitial(strikerPlayer?.name)}
                    </strong>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {activeInnings.battingScorecard.find(b => b.name === strikerPlayer?.name)?.runs || 0} runs ({activeInnings.battingScorecard.find(b => b.name === strikerPlayer?.name)?.balls || 0}b)
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/20 text-xs">
                    <span className="text-[9px] text-gray-400 font-bold block">RUNNER</span>
                    <strong className="text-white text-xs sm:text-sm truncate block mt-0.5">
                      {formatPlayerInitial(nonStrikerPlayer?.name)}
                    </strong>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {activeInnings.battingScorecard.find(b => b.name === nonStrikerPlayer?.name)?.runs || 0} runs ({activeInnings.battingScorecard.find(b => b.name === nonStrikerPlayer?.name)?.balls || 0}b)
                    </span>
                  </div>
                </div>
              </div>

              {/* Upcoming Batters Queue */}
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-1">
                  Upcoming Batting Order (Tap arrows to reorder):
                </span>
                <div className="space-y-1.5">
                  {currentBatSquad.slice(nextBatterIdx).map((player, relIdx) => {
                    const actualIdx = nextBatterIdx + relIdx;
                    const batStat = activeInnings.battingScorecard.find(b => b.name === player.name);
                    const isOut = batStat && batStat.dismissal !== 'not out';
                    if (isOut) return null;

                    return (
                      <div
                        key={player.player_id || player.name}
                        className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                            #{actualIdx + 1}
                          </span>
                          <div className="truncate">
                            <div className="font-bold text-xs text-white truncate flex items-center gap-1.5">
                              <span>{formatPlayerInitial(player.name)}</span>
                              {player.is_overseas && (
                                <span className="text-[8px] px-1 rounded bg-sky-500/20 text-sky-300 font-mono">OS</span>
                              )}
                              <span className="text-[8px] px-1 rounded bg-white/10 text-gray-300 font-mono">{player.role}</span>
                            </div>
                          </div>
                        </div>

                        {/* Reorder Buttons */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => handlePromoteBatter(actualIdx)}
                            disabled={actualIdx === nextBatterIdx}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-20 text-amber-400 cursor-pointer transition-all active:scale-95"
                            title="Promote (Bat earlier)"
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            onClick={() => handleDemoteBatter(actualIdx)}
                            disabled={actualIdx === currentBatSquad.length - 1}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-20 text-amber-400 cursor-pointer transition-all active:scale-95"
                            title="Demote (Bat later)"
                          >
                            <ArrowDown size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 shrink-0 flex justify-end">
              <button
                onClick={() => setShowBattingOrderModal(false)}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg"
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL 2: BOWLER ROTATION MANAGER ─── */}
      {showBowlerModal && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-white/20 rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
                  <Target size={16} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white font-display">Select Next Bowler</h3>
                  <p className="text-[10px] text-gray-400 font-mono">Choose from your 11 players • Max 4 overs per bowler</p>
                </div>
              </div>
              <button
                onClick={() => setShowBowlerModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 py-3 pr-1">
              {bowlingSquad.slice(0, 11).map((b, bIdx) => {
                const ovsCount = getBowlerOversCount(activeInnings.bowlingFigures, b.name);
                const fig = activeInnings.bowlingFigures.find(f => f.name === b.name);
                const isQuotaFull = ovsCount >= 4;
                const isLastBowler = lastBowlerIdx !== null && bIdx === lastBowlerIdx;
                const isDisabled = isQuotaFull || isLastBowler;
                const isCurrent = currentBowlerIdx === bIdx && !isLastBowler;

                return (
                  <div
                    key={b.player_id || b.name}
                    className={`p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2.5 ${
                      isCurrent
                        ? 'bg-amber-500/15 border-amber-500 shadow-md ring-1 ring-amber-400'
                        : isLastBowler
                        ? 'bg-slate-950/60 border-amber-500/30 opacity-70'
                        : isDisabled
                        ? 'bg-white/5 border-white/5 opacity-40'
                        : 'bg-slate-950/80 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <strong className="text-white text-xs sm:text-sm font-bold truncate">
                          <span className="text-[10px] text-gray-400 mr-1.5 font-mono">#{bIdx + 1}</span>
                          {formatPlayerInitial(b.name)}
                        </strong>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold ${
                          isPlayerSpinner(b)
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}>
                          {getDetailedPlayerRole(b)}
                        </span>
                        {isCurrent && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-black font-mono">
                            SELECTED BOWLER
                          </span>
                        )}
                        {isLastBowler && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold font-mono">
                            BOWLED PREV OVER
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-gray-400 font-mono mt-0.5">
                        Overs: <strong className="text-white">{fig?.overs || '0.0'} / 4.0</strong> • Runs: {fig?.runs || 0} • Wickets: <strong className="text-emerald-400">{fig?.wickets || 0}</strong> • Econ: {fig?.economy || '0.00'}
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectBowler(bIdx)}
                      disabled={isDisabled}
                      className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wider shrink-0 cursor-pointer transition-all inline-flex items-center gap-1 ${
                        isCurrent
                          ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-md ring-1 ring-amber-300'
                          : isQuotaFull
                          ? 'bg-white/10 text-gray-500 cursor-not-allowed'
                          : isLastBowler
                          ? 'bg-white/10 text-amber-400/70 border border-amber-500/30 cursor-not-allowed'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md active:scale-95'
                      }`}
                    >
                      {isCurrent ? (
                        <><Check size={12} /> Selected</>
                      ) : isQuotaFull ? (
                        <><Lock size={11} /> Quota Full</>
                      ) : isLastBowler ? (
                        'Prev Over'
                      ) : (
                        <>Allot Spell <ArrowRight size={12} /></>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 shrink-0 flex justify-end">
              <button
                onClick={() => setShowBowlerModal(false)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: OPENING BOWLERS SELECTOR (OVERS 1 & 2) ─── */}
      {showOpeningBowlersModal && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-white/20 rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                  <Target size={16} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white font-display">Allot Opening Bowlers</h3>
                  <p className="text-[10px] text-gray-400 font-mono">Select 2 opening bowlers for Over 1 & Over 2 (No back-to-back)</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setCurrentBowlerIdx(openingBowler1Idx);
                  setOpeningBowlersConfirmed(true);
                  setShowOpeningBowlersModal(false);
                }}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 py-3 pr-1">
              <div>
                <label className="text-xs font-bold text-sky-300 mb-1.5 block">Opening Bowler 1 (Over 1):</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {bowlingSquad.slice(0, 11).map((b, bIdx) => (
                    <button
                      key={b.player_id || bIdx}
                      onClick={() => {
                        setOpeningBowler1Idx(bIdx);
                        if (bIdx === openingBowler2Idx) {
                          setOpeningBowler2Idx((bIdx + 1) % Math.min(11, bowlingSquad.length));
                        }
                        gameAudio.playUiTap('select');
                      }}
                      className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                        openingBowler1Idx === bIdx
                          ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow-md'
                          : 'bg-slate-950/80 text-gray-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="text-xs font-bold truncate">#{bIdx + 1} {formatPlayerInitial(b.name)}</div>
                      <div className="text-[9px] font-mono opacity-80">{b.role}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-emerald-300 mb-1.5 block">Opening Bowler 2 (Over 2):</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {bowlingSquad.slice(0, 11).map((b, bIdx) => (
                    <button
                      key={b.player_id || bIdx}
                      disabled={bIdx === openingBowler1Idx}
                      onClick={() => {
                        setOpeningBowler2Idx(bIdx);
                        gameAudio.playUiTap('select');
                      }}
                      className={`p-2 rounded-xl text-left border transition-all ${
                        bIdx === openingBowler1Idx
                          ? 'opacity-30 cursor-not-allowed bg-slate-950 border-white/5'
                          : openingBowler2Idx === bIdx
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-md cursor-pointer'
                          : 'bg-slate-950/80 text-gray-300 border-white/10 hover:border-white/30 cursor-pointer'
                      }`}
                    >
                      <div className="text-xs font-bold truncate">#{bIdx + 1} {formatPlayerInitial(b.name)}</div>
                      <div className="text-[9px] font-mono opacity-80">{b.role}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 shrink-0 flex justify-end">
              <button
                onClick={() => {
                  setCurrentBowlerIdx(openingBowler1Idx);
                  setOpeningBowlersConfirmed(true);
                  setShowOpeningBowlersModal(false);
                  gameAudio.playUiTap('select');
                  triggerGameHaptic('medium');
                }}
                className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg inline-flex items-center gap-1.5"
              >
                <span>Confirm Opening Attack</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: NEXT BATTER SELECTION (AUTOMATIC ON WICKET) ─── */}
      {showNextBatterModal && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-white/20 rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
                  <AlertCircle size={16} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white font-display">Select Next Batter</h3>
                  <p className="text-[10px] text-gray-400 font-mono">
                    {dismissedBatterName ? `${formatPlayerInitial(dismissedBatterName)} OUT` : 'Wicket fallen'} • Choose incoming batter from your 11
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 py-3 pr-1">
              {currentBatSquad.slice(0, 11).map((p, pIdx) => {
                const bScore = activeInnings.battingScorecard.find(b => b.name === p.name);
                const isOut = isBatterDismissed(p.name, activeInnings) || p.name === dismissedBatterName;
                const isCurrentlyBatting = dismissedBatterSlot === 'striker' ? (pIdx === nonStrikerIdx) : (pIdx === strikerIdx);
                const isSelected = !isOut && (dismissedBatterSlot === 'striker' ? (pIdx === strikerIdx) : (pIdx === nonStrikerIdx));
                const isAvailable = !isOut && !isCurrentlyBatting;

                return (
                  <button
                    key={p.player_id || pIdx}
                    disabled={!isAvailable}
                    onClick={() => {
                      if (dismissedBatterSlot === 'striker') {
                        setStrikerIdx(pIdx);
                      } else {
                        setNonStrikerIdx(pIdx);
                      }
                      setNextBatterIdx(prev => Math.max(prev, pIdx + 1));
                      setShowNextBatterModal(false);
                      gameAudio.playWillowCrack('single');
                      triggerGameHaptic('medium');
                    }}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-500 ring-1 ring-amber-400 text-white'
                        : isAvailable
                        ? 'bg-slate-950/80 border-white/10 hover:border-emerald-500/60 hover:bg-emerald-950/20 text-white cursor-pointer active:scale-98'
                        : 'bg-white/5 border-white/5 opacity-40 cursor-not-allowed text-gray-500'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold truncate text-white">
                          #{pIdx + 1} {formatPlayerInitial(p.name)}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-gray-300 font-mono">
                          {p.role}
                        </span>
                        {isCurrentlyBatting && (
                          <span className="text-[8px] px-1.5 py-0.2 rounded bg-sky-500/30 text-sky-300 font-mono">
                            AT CREASE (RUNNER)
                          </span>
                        )}
                        {isOut && (
                          <span className="text-[8px] px-1.5 py-0.2 rounded bg-rose-500/40 text-rose-300 font-black font-mono">
                            OUT (DISMISSED)
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-gray-400 font-mono mt-0.5">
                        {isAvailable ? 'Ready in dugout • Tap to send in' : isOut ? (bScore?.dismissal || 'Dismissed') : 'Currently at runner end'}
                      </div>
                    </div>

                    {isAvailable && (
                      <span className="px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shrink-0 inline-flex items-center gap-1">
                        <span>Send In</span>
                        <ArrowRight size={11} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 shrink-0 flex justify-end">
              <button
                onClick={() => {
                  // Safety: If current slot points to an out batter, auto-select first available not-out batter
                  const currentSlotIdx = dismissedBatterSlot === 'striker' ? strikerIdx : nonStrikerIdx;
                  const currentSlotPlayer = currentBatSquad[currentSlotIdx];
                  if (!currentSlotPlayer || isBatterDismissed(currentSlotPlayer.name, activeInnings) || currentSlotPlayer.name === dismissedBatterName) {
                    const fallbackIdx = currentBatSquad.findIndex((cand, cIdx) => 
                      !isBatterDismissed(cand.name, activeInnings) && cand.name !== dismissedBatterName && cIdx !== (dismissedBatterSlot === 'striker' ? nonStrikerIdx : strikerIdx) && cIdx < 11
                    );
                    if (fallbackIdx !== -1) {
                      if (dismissedBatterSlot === 'striker') setStrikerIdx(fallbackIdx);
                      else setNonStrikerIdx(fallbackIdx);
                      setNextBatterIdx(prev => Math.max(prev, fallbackIdx + 1));
                    }
                  }
                  setShowNextBatterModal(false);
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg"
              >
                Confirm Batter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL 3: OPENING PAIR SELECTOR (USER CHOOSES OPENERS) ─── */}
      {showOpeningPairModal && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-white/20 rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Users size={16} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white font-display">Select Opening Batters</h3>
                  <p className="text-[10px] text-gray-400 font-mono">Pick who takes strike and who stands at runner end</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setOpeningBattersConfirmed(true);
                  setShowOpeningPairModal(false);
                }}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 py-3 pr-1">
              <div>
                <label className="text-xs font-bold text-amber-300 mb-1.5 block">Striker (Takes strike for Ball 1):</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {currentBatSquad.slice(0, 11).map((p, pIdx) => (
                    <button
                      key={p.player_id || pIdx}
                      onClick={() => {
                        setStrikerIdx(pIdx);
                        if (pIdx === nonStrikerIdx) {
                          setNonStrikerIdx((pIdx + 1) % Math.min(11, currentBatSquad.length));
                        }
                        gameAudio.playUiTap('select');
                      }}
                      className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                        strikerIdx === pIdx
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-md'
                          : 'bg-slate-950/80 text-gray-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="text-xs font-bold truncate">
                        <span className="text-[10px] opacity-75 mr-1 font-mono">#{pIdx + 1}</span>
                        {formatPlayerInitial(p.name)}
                      </div>
                      <div className="text-[9px] font-mono opacity-80">{p.role}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-sky-300 mb-1.5 block">Non-Striker (Runner at bowling end):</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {currentBatSquad.slice(0, 11).map((p, pIdx) => (
                    <button
                      key={p.player_id || pIdx}
                      disabled={pIdx === strikerIdx}
                      onClick={() => {
                        setNonStrikerIdx(pIdx);
                        gameAudio.playUiTap('select');
                      }}
                      className={`p-2 rounded-xl text-left border transition-all ${
                        pIdx === strikerIdx
                          ? 'opacity-30 cursor-not-allowed bg-slate-950 border-white/5'
                          : nonStrikerIdx === pIdx
                          ? 'bg-sky-500 text-white border-sky-400 font-black shadow-md cursor-pointer'
                          : 'bg-slate-950/80 text-gray-300 border-white/10 hover:border-white/30 cursor-pointer'
                      }`}
                    >
                      <div className="text-xs font-bold truncate">
                        <span className="text-[10px] opacity-75 mr-1 font-mono">#{pIdx + 1}</span>
                        {formatPlayerInitial(p.name)}
                      </div>
                      <div className="text-[9px] font-mono opacity-80">{p.role}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 shrink-0 flex justify-end">
              <button
                onClick={() => {
                  setOpeningBattersConfirmed(true);
                  setShowOpeningPairModal(false);
                  gameAudio.playWillowCrack('four');
                  triggerGameHaptic('medium');
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg inline-flex items-center gap-1.5"
              >
                <span>Confirm Openers</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL 4: PAST COMPLETED OVERS SUMMARY ─── */}
      {showPastOversModal && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-white/20 rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Activity size={16} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white font-display">Completed Overs Trail</h3>
                  <p className="text-[10px] text-gray-400 font-mono">Ball-by-ball breakdown of each over</p>
                </div>
              </div>
              <button
                onClick={() => setShowPastOversModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 py-3 pr-1">
              {completedOversList.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-xs font-mono">
                  No full overs completed yet in this innings.
                </div>
              ) : (
                completedOversList.map(ov => (
                  <div key={ov.overNum} className="p-3 rounded-2xl bg-slate-950/80 border border-white/10 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-amber-400 font-mono">OVER {ov.overNum}</span>
                        <span className="text-[11px] text-gray-300">({formatPlayerInitial(ov.bowlerName)})</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded-lg">
                        {ov.runs} Runs {ov.wickets > 0 ? `• ${ov.wickets} Wkt` : ''}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 pt-1">
                      {ov.balls.map((b, bIdx) => (
                        <div
                          key={bIdx}
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black font-mono shadow-sm ${
                            b.isWicket
                              ? 'bg-rose-600 text-white'
                              : b.isSix
                              ? 'bg-amber-400 text-slate-950 font-black'
                              : b.isFour
                              ? 'bg-sky-400 text-slate-950 font-bold'
                              : b.runs > 0
                              ? 'bg-slate-700 text-white'
                              : 'bg-slate-900 border border-white/20 text-gray-400'
                          }`}
                        >
                          {b.isWicket ? 'W' : b.runs}
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 border-t border-white/10 shrink-0 flex justify-end">
              <button
                onClick={() => setShowPastOversModal(false)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase cursor-pointer"
              >
                Back to Match
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: COMPLETE MATCH COMMENTARY FEED (SINCE BALL 0.1) ─── */}
      {showCommentaryModal && (
        <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-white/20 rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <MessageSquare size={16} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-black text-white font-display">Full Match Commentary</h3>
                  <p className="text-[11px] text-slate-300 truncate">
                    Complete ball-by-ball log since match start ({totalMatchBallsCount} deliveries)
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCommentaryModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                <X size={15} />
              </button>
            </div>

            {/* Innings Tabs + Sort Order */}
            <div className="flex items-center justify-between gap-2 py-2.5 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCommentaryInningsTab(1)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    commentaryInningsTab === 1
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  1st Inn ({inn1.teamShort}: {inn1.totalRuns}/{inn1.totalWickets})
                </button>
                <button
                  onClick={() => setCommentaryInningsTab(2)}
                  disabled={inn2.balls.length === 0 && currentInnings === 1}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    inn2.balls.length === 0 && currentInnings === 1
                      ? 'opacity-40 cursor-not-allowed bg-slate-950 text-slate-500'
                      : commentaryInningsTab === 2
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  2nd Inn ({inn2.teamShort}: {inn2.totalRuns}/{inn2.totalWickets})
                </button>
              </div>

              <button
                onClick={() => setCommentarySortDesc(prev => !prev)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer border border-white/10 shrink-0"
                title="Toggle newest first or chronological since ball 0.1"
              >
                <ArrowUpDown size={11} className="text-amber-400" />
                <span>{commentarySortDesc ? 'Latest' : 'From 0.1'}</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 py-3 pr-1">
              {(() => {
                const sourceInn = commentaryInningsTab === 1 ? inn1 : inn2;
                const ballsList = commentarySortDesc
                  ? [...sourceInn.balls].reverse()
                  : [...sourceInn.balls];

                if (ballsList.length === 0) {
                  return (
                    <div className="py-10 text-center text-slate-400 text-xs">
                      No balls bowled in this innings yet.
                    </div>
                  );
                }

                return ballsList.map((b, idx) => (
                  <div
                    key={`${b.over}_${b.ball}_${idx}`}
                    className={`p-2.5 rounded-xl border flex items-start gap-2.5 ${
                      b.isWicket
                        ? 'bg-rose-950/40 border-rose-500/40'
                        : b.isSix
                        ? 'bg-amber-950/30 border-amber-500/40'
                        : b.isFour
                        ? 'bg-sky-950/30 border-sky-500/35'
                        : 'bg-slate-950/80 border-white/10'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black font-mono ${
                        b.isWicket
                          ? 'bg-rose-600 text-white'
                          : b.isSix
                          ? 'bg-amber-400 text-slate-950'
                          : b.isFour
                          ? 'bg-sky-400 text-slate-950'
                          : b.isExtra
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : b.runs > 0
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}>
                        {b.isWicket ? 'W' : b.isExtra ? (b.extraType || 'EX') : b.runs === 0 ? '•' : b.runs}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-amber-300">
                        {b.over}.{b.ball}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-bold text-white truncate">
                          {formatPlayerInitial(b.bowler)} to {formatPlayerInitial(b.striker)}
                        </span>
                        <span className="font-mono text-slate-400 shrink-0">
                          {b.totalRuns}/{b.totalWickets}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 mt-0.5 leading-snug">
                        {b.commentary}
                      </p>
                      {b.isWicket && b.wicketType && (
                        <p className="text-[11px] text-rose-300 font-semibold mt-0.5">
                          {formatPlayerInitial(b.striker)} — {b.wicketType}
                        </p>
                      )}
                    </div>
                  </div>
                ));
              })()}
            </div>

            <div className="pt-3 border-t border-white/10 shrink-0 flex justify-end">
              <button
                onClick={() => setShowCommentaryModal(false)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Strategic Impact Player Modal */}
      <ImpactPlayerSubModal
        isOpen={showImpactSubModal}
        onClose={() => setShowImpactSubModal(false)}
        onConfirmSub={handleConfirmImpactSub}
        activePlayers={
          ((aBatsFirst ? currentInnings === 1 : currentInnings === 2)
            ? bat1Squad
            : bowl1Squad
          ).map((p) => ({ name: p.name, role: p.role }))
        }
        benchPlayers={(mySquad || []).filter(
          (p) =>
            !((aBatsFirst ? currentInnings === 1 : currentInnings === 2)
              ? bat1Squad
              : bowl1Squad
            ).some((b) => b.name === p.name)
        )}
        teamColor={myFranchise.color}
      />

      </div>
    </div>,
    document.body
  );
}
