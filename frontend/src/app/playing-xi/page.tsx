'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Users,
  MapPin,
  Zap,
  Sparkles,
  Activity,
  AlertCircle,
  Swords,
  Calendar,
  Trophy,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  CheckCircle2,
  Award,
  Play,
  X
} from 'lucide-react';
import { useCampaignStore, CampaignPlayer, computeOptimalPlayingXI } from '../../store/useCampaignStore';
import { getFranchise } from '../../data/franchises';
import { getTeamTheme } from '../../data/teamThemes';
import BallByBallMatchSimulator from '../../components/BallByBallMatchSimulator';
import MatchScorecardModal from '../../components/MatchScorecardModal';
import TeamLogo from '../../components/TeamLogo';
import { TournamentFixture } from '../../data/scheduleGenerator';
import { formatPlayerInitial } from '../../lib/nameFormatter';
import { getDetailedPlayerRole, getCompactRoleBadge } from '../../lib/bowlerClassification';
import { gameAudio, triggerGameHaptic } from '../../lib/gameAudioAndHaptics';
import { useSwipeTabs, SwipeableTabPanel } from '../../components/SwipeableTabPanel';
import {
  computeTournamentLeaderboards,
  getPlayoffBracket
} from '../../lib/tournamentLeaderboards';
import { legalBallsToOversString } from '../../lib/cricketMath';

const VENUE_INSIGHTS: Record<string, { title: string; behavior: string; boost: string; hint: string; favRole: string }> = {
  Chennai: {
    title: 'M.A. Chidambaram Stadium (Chepauk)',
    behavior: 'Spin Paradise & Slow Turning Track',
    boost: '+25% Boost to Spin Bowlers & Slow Anchors',
    hint: 'Pack your XI with finger and wrist spinners. High friction surface rewards flight and turn.',
    favRole: 'Spin Bowling & Tactical Anchors'
  },
  Mumbai: {
    title: 'Wankhede Stadium',
    behavior: 'Pace & High-Scoring Dew Track',
    boost: '+20% Boost to Powerhitters & Express Pacers',
    hint: 'Short boundaries and dew in second innings. Prioritize 140+ km/h seamers and aggressive openers.',
    favRole: 'Power Hitters & Fast Bowlers'
  },
  Kolkata: {
    title: 'Eden Gardens',
    behavior: 'True Bounce & Outfield Paradise',
    boost: '+15% Boost to Mystery Spin & Middle Order Hitters',
    hint: 'Lush outfield with quick boundaries. Balanced track with late dew factor.',
    favRole: 'All-Rounders & Spinners'
  },
  Bengaluru: {
    title: 'M. Chinnaswamy Stadium',
    behavior: 'High Altitude & Small Boundaries',
    boost: '+30% Boost to Batting Strike Rate',
    hint: 'Highest scoring ground in IPL. Boundary-clearing ability is paramount.',
    favRole: 'Aggressors & Death Bowlers'
  },
  Hyderabad: {
    title: 'Rajiv Gandhi International Stadium',
    behavior: 'Balanced Sporting Deck',
    boost: '+15% Boost to Seam All-Rounders',
    hint: 'Good carry early on, settles into a steady batting deck as the game progresses.',
    favRole: 'Pace All-Rounders'
  },
  Delhi: {
    title: 'Arun Jaitley Stadium',
    behavior: 'Slow & Low Friction Surface',
    boost: '+20% Boost to Slow Left-Arm & Off-Spinners',
    hint: 'Low bounce requires batsmen with good footwork and spinners who hit the pitch hard.',
    favRole: 'Spin Bowlers & Accumulators'
  },
  Jaipur: {
    title: 'Sawai Mansingh Stadium',
    behavior: 'Large Outfield Dimensions',
    boost: '+15% Boost to Fit Runners & Control Bowlers',
    hint: 'Big square boundaries reward two-running and economical spell bowling.',
    favRole: 'Control Bowlers & Fit Batters'
  },
  Lucknow: {
    title: 'BRSABV Ekana Cricket Stadium',
    behavior: 'Gripping Black Soil Track',
    boost: '+25% Boost to Off-Cutters & Spinners',
    hint: 'Extremely slow surface where 140-150 is a winning score.',
    favRole: 'Spinners & Slower Ball Specialists'
  },
  Ahmedabad: {
    title: 'Narendra Modi Stadium',
    behavior: 'Pace, Bounce & Red/Black Soil Variation',
    boost: '+20% Boost to Tall Express Seamers',
    hint: 'Generous bounce early on gives fast bowlers a distinct edge in powerplay.',
    favRole: 'Express Pacers & Top Order'
  },
  Dharamsala: {
    title: 'HPCA Stadium',
    behavior: 'High Altitude Swing & Seam Track',
    boost: '+25% Boost to Swing Bowlers',
    hint: 'Cool mountain air generates high lateral movement with the new ball.',
    favRole: 'Swing Bowlers'
  },
  Mullanpur: {
    title: 'Maharaja Yadavindra Singh Stadium',
    behavior: 'Fresh Hard Surface & Pace Bounce',
    boost: '+20% Boost to Hit-the-Deck Seamers',
    hint: 'Crisp carry makes fast bowlers threatening throughout the first 10 overs.',
    favRole: 'Pace Bowlers & Stroke Makers'
  }
};

const TEAM_HOME_CITY: Record<string, string> = {
  rcb: 'Bengaluru',
  csk: 'Chennai',
  mi: 'Mumbai',
  kkr: 'Kolkata',
  srh: 'Hyderabad',
  dc: 'Delhi',
  rr: 'Jaipur',
  lsg: 'Lucknow',
  gt: 'Ahmedabad',
  pbks: 'Mullanpur'
};

function getPlayerTacticalBadge(player: CampaignPlayer, slotIndex: number): string {
  if (player.role === 'BOWL') {
    const detailed = getDetailedPlayerRole(player);
    if (detailed.includes('Spin')) return 'Specialist Spinner';
    return 'Strike Bowler';
  }
  if (player.role === 'WK') {
    if (slotIndex <= 1) return 'Wicketkeeper / Opener';
    if (slotIndex <= 3) return 'Wicketkeeper / Top Order';
    return 'Wicketkeeper / Finisher';
  }
  if (player.role === 'AR') {
    const s = (player.statsSummary || '').toLowerCase();
    if (s.includes('spin')) return 'Spin Bowling All-Rounder';
    if (s.includes('pace') || s.includes('seam') || s.includes('fast')) return 'Fast Bowling All-Rounder';
    if (slotIndex <= 2) return 'Top-Order All-Rounder';
    if (slotIndex <= 4) return 'Match-Winning All-Rounder';
    return 'Finisher All-Rounder';
  }
  const s = (player.statsSummary || '').toLowerCase();
  if (s.includes('open') || slotIndex <= 1) return 'Explosive Opener';
  if (s.includes('anchor') || slotIndex <= 3) return 'Top-Order Anchor';
  if (s.includes('finish') || slotIndex >= 5) return 'Power Finisher';
  return 'Middle-Order Anchor';
}

function getFixtureMatchKey(f?: TournamentFixture | null): string {
  if (!f) return '';
  return `m_${f.matchNo}_${f.teamAId}_vs_${f.teamBId}`;
}

export default function PlayingXIPage() {
  const router = useRouter();
  const {
    getActiveCampaign,
    setPlayingXI,
    autoOptimizePlayingXI,
    recordMatchResult,
    simulateScheduleMatch
  } = useCampaignStore();

  const [mounted, setMounted] = useState(false);
  // Strictly 3 Play Screen Tabs: Schedule, Points Table, Caps & Trophies
  const [activeTab, setActiveTab] = useState<'schedule' | 'points' | 'caps_trophies'>('schedule');
  const playTabsSwipe = useSwipeTabs<'schedule' | 'points' | 'caps_trophies'>(
    ['schedule', 'points', 'caps_trophies'],
    activeTab,
    setActiveTab
  );
  const [scheduleFilter, setScheduleFilter] = useState<'all' | 'mine'>('all');

  // Separate Pre-Match "Select 12 Playing" Screen State
  const [preMatchFixture, setPreMatchFixture] = useState<TournamentFixture | null>(null);
  const [lineupMode, setLineupMode] = useState<'bat_first' | 'bowl_first'>('bat_first');
  const [strategyToast, setStrategyToast] = useState<string | null>(null);
  const [isAiSweeping, setIsAiSweeping] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);
  const [showSimulator, setShowSimulator] = useState(false);
  const [selectedFixtureForMatch, setSelectedFixtureForMatch] = useState<TournamentFixture | null>(null);
  const [viewingScorecardFixture, setViewingScorecardFixture] = useState<TournamentFixture | null>(null);
  const [benchDrawerSlotIndex, setBenchDrawerSlotIndex] = useState<number | null>(null);
  const [expandedPlayerId, setExpandedPlayerId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const campaign = mounted ? getActiveCampaign() : null;
  const venue = selectedVenue || (preMatchFixture?.venueCity) || (campaign && TEAM_HOME_CITY[campaign.teamId]) || 'Bengaluru';

  const franchise = campaign ? getFranchise(campaign.teamId) : getFranchise('rcb');
  const myTheme = getTeamTheme(franchise.id);
  const activeSquad = campaign ? campaign.squad.filter(p => !p.is_released) : [];

  // Resolve active Playing XI IDs based on lineupMode
  const activeLineupIds = campaign
    ? (lineupMode === 'bat_first'
      ? (campaign.batFirstXI && campaign.batFirstXI.length >= 11 ? campaign.batFirstXI : campaign.playingXI)
      : (campaign.bowlFirstXI && campaign.bowlFirstXI.length >= 11 ? campaign.bowlFirstXI : campaign.playingXI))
    : [];

  const activeImpactId = campaign
    ? (lineupMode === 'bat_first'
      ? (campaign.batFirstImpactId || campaign.impactPlayerId)
      : (campaign.bowlFirstImpactId || campaign.impactPlayerId))
    : undefined;

  const playingXIObjects: CampaignPlayer[] = (activeLineupIds || [])
    .map(id => activeSquad.find(p => p.player_id === id))
    .filter(Boolean) as CampaignPlayer[];

  let fullPlayingXI: CampaignPlayer[] = [...playingXIObjects];
  if (fullPlayingXI.length < 11 && activeSquad.length >= 11) {
    const autoXI = computeOptimalPlayingXI(activeSquad, { venueCity: venue, mode: lineupMode });
    fullPlayingXI = autoXI.xiIds
      .map(id => activeSquad.find(p => p.player_id === id))
      .filter(Boolean) as CampaignPlayer[];
  } else if (fullPlayingXI.length < 11) {
    activeSquad.forEach(p => {
      if (fullPlayingXI.length < 11 && !fullPlayingXI.some(x => x.player_id === p.player_id)) {
        fullPlayingXI.push(p);
      }
    });
  }

  const benchPlayers = activeSquad.filter(p => !fullPlayingXI.some(x => x.player_id === p.player_id));
  const impactPlayer =
    (activeImpactId && benchPlayers.find(p => p.player_id === activeImpactId)) ||
    benchPlayers[0];

  // BCCI Compliance Checks for Pre-Match Playing XII Screen
  const overseasInXI = fullPlayingXI.filter(p => p.is_overseas).length;
  const wkInXI = fullPlayingXI.filter(p => p.role === 'WK').length;
  const bowlersInXI = fullPlayingXI.filter(p => p.role === 'BOWL' || p.role === 'AR').length;
  const isCompliant = fullPlayingXI.length === 11 && overseasInXI <= 4 && wkInXI >= 1 && bowlersInXI >= 5;

  const currentInsight = VENUE_INSIGHTS[venue] || VENUE_INSIGHTS['Bengaluru'];

  // Single CURRENT Match & Match-Specific Resume Check
  const schedule = campaign?.schedule || [];
  const myFixtures = schedule.filter(f => f.isMyMatch || f.stage !== 'League');
  const currentMatch =
    schedule.find(f => f.status === 'CURRENT') ||
    myFixtures.find(f => f.status !== 'COMPLETED') ||
    myFixtures[0];

  const activeSim = campaign?.activeMatchSimulation as any;
  const hasAnyActiveSim = Boolean(activeSim && !activeSim.matchDone);
  const activeSimMatchKey: string = activeSim?.matchKey || '';
  const activeInn = hasAnyActiveSim ? (activeSim?.innIndex === 2 || activeSim?.currentInnings === 2 ? activeSim?.inn2 : activeSim?.inn1) : null;
  const activeLegalBalls =
    activeInn?.legalBalls ??
    (Array.isArray(activeInn?.balls) ? activeInn.balls.filter((b: any) => !b.isExtra).length : 0);
  const activeOversStr = legalBallsToOversString(activeLegalBalls);

  const isFixtureResumable = (fixture?: TournamentFixture | null): boolean => {
    if (!hasAnyActiveSim || !fixture) return false;
    return activeSimMatchKey === getFixtureMatchKey(fixture);
  };

  const isHeaderMatchResumable = isFixtureResumable(currentMatch);

  const pointsTable = campaign?.pointsTable || [];

  const activeMatchFixture = selectedFixtureForMatch || preMatchFixture || currentMatch;
  const isUserPlayingInFixture = activeMatchFixture
    ? (activeMatchFixture.teamAId === campaign?.teamId || activeMatchFixture.teamBId === campaign?.teamId)
    : true;

  let simMyFranchise = franchise;
  let simRivalFranchise = getFranchise(
    currentMatch ? (currentMatch.teamAId === campaign?.teamId ? currentMatch.teamBId : currentMatch.teamAId) : 'csk'
  );
  let simMySquad: any[] = activeSquad;

  if (activeMatchFixture) {
    if (isUserPlayingInFixture) {
      simMyFranchise = franchise;
      const rivalId = activeMatchFixture.teamAId === campaign?.teamId ? activeMatchFixture.teamBId : activeMatchFixture.teamAId;
      simRivalFranchise = getFranchise(rivalId);
      simMySquad = activeSquad;
    } else {
      simMyFranchise = getFranchise(activeMatchFixture.teamAId);
      simRivalFranchise = getFranchise(activeMatchFixture.teamBId);
      simMySquad = simMyFranchise.squad2026 || [];
    }
  }

  useEffect(() => {
    if (campaign && fullPlayingXI.length >= 11) {
      const currentIds = lineupMode === 'bat_first' ? campaign.batFirstXI : campaign.bowlFirstXI;
      if (!currentIds || currentIds.length < 11) {
        setPlayingXI(fullPlayingXI.map(p => p.player_id), impactPlayer?.player_id, lineupMode);
      }
    }
  }, [campaign?.id, lineupMode, fullPlayingXI.length]);

  const handleLaunchMatch = (fixture?: TournamentFixture) => {
    const targetFixture = fixture || currentMatch;
    if (!targetFixture) return;

    const isResume = isFixtureResumable(targetFixture);
    if (isResume) {
      // Mid-match active session -> jump straight back to simulator
      gameAudio.playMatchStartWhistle();
      triggerGameHaptic('heavy');
      setSelectedFixtureForMatch(targetFixture);
      setPreMatchFixture(null);
      setShowSimulator(true);
      return;
    }

    // Fresh match start -> open the dedicated Select 12 Playing screen first
    const userInFixture = targetFixture.teamAId === campaign?.teamId || targetFixture.teamBId === campaign?.teamId;
    if (!userInFixture) {
      gameAudio.playMatchStartWhistle();
      triggerGameHaptic('medium');
      setSelectedFixtureForMatch(targetFixture);
      setShowSimulator(true);
      return;
    }

    gameAudio.playTabSwitch();
    triggerGameHaptic('medium');
    setSelectedVenue(targetFixture.venueCity || null);
    setPreMatchFixture(targetFixture);
  };

  const handleConfirmXIIAndStartMatch = () => {
    if (!preMatchFixture) return;
    if (!isCompliant) {
      gameAudio.playTradeReject();
      triggerGameHaptic('trade_reject');
      setStrategyToast(
        overseasInXI > 4
          ? 'Rule Violation: Max 4 Overseas players permitted in Starting XI.'
          : wkInXI < 1
          ? 'Rule Violation: Include at least 1 Wicketkeeper in Starting XI.'
          : 'Rule Violation: Include at least 5 Bowling options (BOWL + AR).'
      );
      return;
    }

    // Save final 12 right before opening match simulator
    setPlayingXI(fullPlayingXI.map(p => p.player_id), impactPlayer?.player_id, lineupMode);
    gameAudio.playMatchStartWhistle();
    triggerGameHaptic('heavy');
    setSelectedFixtureForMatch(preMatchFixture);
    setPreMatchFixture(null);
    setShowSimulator(true);
  };

  const handleAutoOptimizeXII = () => {
    if (!preMatchFixture) return;
    const rivalId = preMatchFixture.teamAId === campaign?.teamId ? preMatchFixture.teamBId : preMatchFixture.teamAId;
    setIsAiSweeping(true);
    setTimeout(() => setIsAiSweeping(false), 750);
    gameAudio.playPhaseLock();
    triggerGameHaptic('lock');
    const res = autoOptimizePlayingXI(venue, rivalId, lineupMode);
    if (res?.strategySummary) {
      setStrategyToast(res.strategySummary);
      setTimeout(() => setStrategyToast(null), 5000);
    }
  };

  const handleMoveSlot = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target >= 0 && target < fullPlayingXI.length) {
      gameAudio.playCardSwap();
      triggerGameHaptic('light');
      const newXI = [...fullPlayingXI];
      const temp = newXI[index];
      newXI[index] = newXI[target];
      newXI[target] = temp;
      setPlayingXI(newXI.map(p => p.player_id), impactPlayer?.player_id, lineupMode);
    }
  };

  const leaderboards = useMemo(() => computeTournamentLeaderboards(schedule), [schedule]);
  const playoffBracket = useMemo(() => getPlayoffBracket(schedule), [schedule]);

  const finalFixture = schedule.find(f => f.matchNo === 74);
  const userWonFinal = Boolean(
    finalFixture?.status === 'COMPLETED' && finalFixture.result?.winnerTeamId === campaign?.teamId
  );

  const displayedSchedule = useMemo(() => {
    if (scheduleFilter === 'mine') {
      return schedule.filter(f => f.isMyMatch || f.stage !== 'League');
    }
    return schedule;
  }, [schedule, scheduleFilter]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex items-center gap-2.5 text-xs font-mono text-gray-400">
          <Activity className="animate-spin text-amber-400" size={18} />
          <span>Loading Matchday Arena...</span>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white text-center">
        <div className="p-8 rounded-3xl bg-slate-900 border border-white/10 max-w-md shadow-2xl animate-scale-in">
          <AlertCircle size={36} className="mx-auto text-amber-400 mb-3" />
          <h3 className="text-lg font-black font-display mb-2">No Active Campaign Found</h3>
          <p className="text-xs text-slate-300 mb-4">Please select your franchise to continue in IPL Manager.</p>
          <button
            onClick={() => {
              gameAudio.playUiTap('select');
              triggerGameHaptic('light');
              router.push('/select-team');
            }}
            className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs uppercase cursor-pointer hover:bg-amber-400 game-tap"
          >
            Select Team
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-transparent text-white flex flex-col safe-page-top pb-4 w-full max-w-full overflow-x-hidden select-none">
      <main className="w-full max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-3 flex flex-col gap-3">

        {/* ════════════════════════════════════════════════════════════════════ */}
        {/* SEPARATE SCREEN: SELECT THE 12 PLAYING (Shown when Match Starts)     */}
        {/* ════════════════════════════════════════════════════════════════════ */}
        {preMatchFixture ? (
          <div className="flex flex-col gap-4 animate-screen-in">
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playUiTap('light');
                    triggerGameHaptic('light');
                    setPreMatchFixture(null);
                  }}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer game-tap shrink-0"
                  aria-label="Back to Schedule"
                >
                  <ArrowLeft size={16} />
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-amber-400 uppercase font-black">
                    <span>Match #{preMatchFixture.matchNo}</span>
                    <span>•</span>
                    <span className="truncate">{preMatchFixture.stadiumName}</span>
                  </div>
                  <h1 className="text-sm sm:text-base font-black text-white flex items-center gap-1.5 truncate">
                    <TeamLogo teamId={preMatchFixture.teamAShort} size={18} />
                    <span>{preMatchFixture.teamAShort}</span>
                    <span className="text-gray-400 font-normal text-xs">vs</span>
                    <span>{preMatchFixture.teamBShort}</span>
                    <TeamLogo teamId={preMatchFixture.teamBShort} size={18} />
                  </h1>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmXIIAndStartMatch}
                style={{
                  backgroundColor: isCompliant ? myTheme.pillBg : '#475569',
                  color: isCompliant ? myTheme.pillText : '#cbd5e1',
                  boxShadow: isCompliant ? `0 0 16px ${myTheme.primary}80` : undefined
                }}
                className="px-4 py-2 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer game-tap shadow-lg shrink-0"
              >
                <Play size={13} fill="currentColor" />
                <span>Confirm 12 &amp; Start Match</span>
              </button>
            </div>

            {strategyToast && (
              <div className="p-3 rounded-2xl bg-slate-900 border border-amber-500/40 text-amber-200 text-xs font-medium flex items-center justify-between gap-2 shadow-lg animate-badge-pop">
                <div className="flex items-center gap-2">
                  <Sparkles size={15} className="text-amber-400 shrink-0" />
                  <span>{strategyToast}</span>
                </div>
                <button
                  onClick={() => setStrategyToast(null)}
                  className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Controls Strip */}
            <div
              style={{ borderTopColor: myTheme.primary, borderTopWidth: '2px' }}
              className={`p-3 rounded-2xl bg-slate-900/95 border border-white/10 flex flex-col gap-2.5 shadow-lg ${
                isAiSweeping ? 'animate-magic-sweep' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-xl border border-white/10 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setLineupMode('bat_first');
                      gameAudio.playTabSwitch();
                      triggerGameHaptic('light');
                    }}
                    style={lineupMode === 'bat_first' ? { backgroundColor: myTheme.pillBg, color: myTheme.pillText } : {}}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold game-tap cursor-pointer ${
                      lineupMode === 'bat_first' ? 'font-black shadow-sm' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Bat-First XII
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLineupMode('bowl_first');
                      gameAudio.playTabSwitch();
                      triggerGameHaptic('light');
                    }}
                    style={lineupMode === 'bowl_first' ? { backgroundColor: myTheme.pillBg, color: myTheme.pillText } : {}}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold game-tap cursor-pointer ${
                      lineupMode === 'bowl_first' ? 'font-black shadow-sm' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Bowl-First XII
                  </button>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleAutoOptimizeXII}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-[11px] font-black flex items-center gap-1.5 cursor-pointer game-tap"
                  >
                    <Sparkles size={12} />
                    <span>Auto-Pick Best XII</span>
                  </button>

                  <span
                    className={`px-2.5 py-1 rounded-xl border text-[10px] font-mono font-bold ${
                      isCompliant
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                        : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                    }`}
                  >
                    {overseasInXI}/4 OS • {wkInXI} WK • {bowlersInXI} Bowl
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/75 border border-white/10 text-[11px] font-mono">
                <MapPin size={12} style={{ color: myTheme.primary }} className="shrink-0" />
                <span style={{ color: myTheme.primary }} className="font-bold shrink-0">
                  {currentInsight.title.split('(')[0].trim()}:
                </span>
                <span className="text-white font-bold truncate">{currentInsight.boost}</span>
              </div>
            </div>

            {/* 11 Starting XI + 12th Impact Player Card */}
            <div
              style={{ borderTopColor: myTheme.primary, borderTopWidth: '2px' }}
              className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/95 border border-white/10 shadow-lg flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
                <span style={{ color: myTheme.primary }} className="text-xs font-black uppercase font-mono tracking-wider">
                  Select 12 Playing (11 + Impact Sub)
                </span>
                <span
                  style={{ backgroundColor: myTheme.pillBg, color: myTheme.pillText }}
                  className="text-[11px] font-mono font-black px-2 py-0.5 rounded-lg flex items-center gap-1"
                >
                  <CheckCircle2 size={12} />
                  <span>{fullPlayingXI.length + (impactPlayer ? 1 : 0)} / 12 Selected</span>
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-1.5">
                {fullPlayingXI.map((player, index) => {
                  const isExpanded = expandedPlayerId === player.player_id;
                  return (
                    <div
                      key={player.player_id}
                      style={{
                        borderLeftColor: myTheme.primary,
                        borderLeftWidth: '3px',
                        animationDelay: `${Math.min(index * 20, 200)}ms`
                      }}
                      className="rounded-xl bg-slate-950/85 border border-white/10 hover:border-white/25 transition-all overflow-hidden animate-card-deal"
                    >
                      <div
                        onClick={() => {
                          setExpandedPlayerId(isExpanded ? null : player.player_id);
                          gameAudio.playUiTap('light');
                          triggerGameHaptic('light');
                        }}
                        className="py-1.5 px-2.5 flex items-center justify-between gap-2 cursor-pointer hover:bg-white/[0.03]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            style={{ backgroundColor: myTheme.pillBg, color: myTheme.pillText }}
                            className="w-6 h-6 rounded-md font-mono font-black text-xs flex items-center justify-center shrink-0"
                          >
                            {index + 1}
                          </div>
                          <div className="min-w-0">
                            <div className="font-black text-xs sm:text-sm text-white flex items-center gap-1.5 truncate">
                              <span className="truncate">{formatPlayerInitial(player.name)}</span>
                              {player.is_overseas && (
                                <span className="text-[8.5px] px-1.5 py-0.2 rounded bg-slate-800 text-sky-300 border border-white/20 font-black font-mono shrink-0">
                                  OS
                                </span>
                              )}
                              {player.role === 'WK' && (
                                <span className="text-[8.5px] px-1.5 py-0.2 rounded bg-slate-800 text-amber-300 border border-white/20 font-black font-mono shrink-0">
                                  WK
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] font-mono truncate font-bold text-gray-400 mt-0.5">
                              <span>#{index + 1} {getPlayerTacticalBadge(player, index)}</span> •{' '}
                              <span>{getDetailedPlayerRole(player)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleMoveSlot(index, 'up')}
                            disabled={index === 0}
                            className="p-1.5 rounded-lg bg-slate-900 border border-white/20 text-white disabled:opacity-20 cursor-pointer game-tap"
                            title="Move Up"
                            aria-label="Move Up"
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            onClick={() => handleMoveSlot(index, 'down')}
                            disabled={index === fullPlayingXI.length - 1}
                            className="p-1.5 rounded-lg bg-slate-900 border border-white/20 text-white disabled:opacity-20 cursor-pointer game-tap"
                            title="Move Down"
                            aria-label="Move Down"
                          >
                            <ArrowDown size={13} />
                          </button>
                          <button
                            onClick={() => {
                              setBenchDrawerSlotIndex(index);
                              gameAudio.playUiTap('select');
                              triggerGameHaptic('light');
                            }}
                            className="p-1.5 rounded-lg bg-slate-900 border border-white/20 text-amber-300 cursor-pointer game-tap"
                            title="Swap with Bench"
                          >
                            <Users size={12} />
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="px-3 py-2 bg-slate-900/90 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono animate-tab-enter">
                          <div className="p-1.5 rounded-lg bg-white/5 border border-white/5">
                            <span className="text-[10px] text-gray-400 block">Price</span>
                            <span className="text-amber-300 font-bold">₹{Number(player.price || 2).toFixed(2)} Cr</span>
                          </div>
                          <div className="p-1.5 rounded-lg bg-white/5 border border-white/5">
                            <span className="text-[10px] text-gray-400 block">Batting</span>
                            <span className="text-white font-bold truncate block">{(player as any).battingStyle || 'Right Hand'}</span>
                          </div>
                          <div className="p-1.5 rounded-lg bg-white/5 border border-white/5">
                            <span className="text-[10px] text-gray-400 block">Bowling</span>
                            <span className="text-gray-300 font-bold truncate block">{(player as any).bowlingStyle || 'Part-time'}</span>
                          </div>
                          <div className="p-1.5 rounded-lg bg-white/5 border border-white/5">
                            <span className="text-[10px] text-gray-400 block">Power Index</span>
                            <span className="text-emerald-400 font-bold">{player.Power_Index || 82}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Slot #12: Impact Player Sub */}
                <div
                  onClick={() => {
                    setBenchDrawerSlotIndex(11);
                    gameAudio.playUiTap('select');
                    triggerGameHaptic('light');
                  }}
                  className="mt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/40 hover:border-amber-400 flex items-center justify-between gap-2 cursor-pointer game-tap"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-md bg-amber-500 text-slate-950 font-mono font-black text-xs flex items-center justify-center shrink-0">
                      12
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-black text-white flex items-center gap-1.5 truncate">
                        <span>{impactPlayer ? formatPlayerInitial(impactPlayer.name) : 'Select Impact Sub'}</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono uppercase border border-amber-500/30">
                          IMPACT SUB
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-gray-300 truncate">
                        {impactPlayer ? `${getDetailedPlayerRole(impactPlayer)} (${getCompactRoleBadge(impactPlayer)})` : 'Tap to pick your 12th player'}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-black text-amber-300 px-2.5 py-1 rounded-lg bg-white/10 shrink-0">
                    Change Sub
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmXIIAndStartMatch}
                style={{
                  backgroundColor: isCompliant ? myTheme.pillBg : '#475569',
                  color: isCompliant ? myTheme.pillText : '#cbd5e1'
                }}
                className="mt-2 w-full py-3 rounded-xl font-display font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer game-tap shadow-lg"
              >
                <Swords size={15} />
                <span>Confirm 12 &amp; Start Match</span>
              </button>
            </div>
          </div>
        ) : (
          /* ════════════════════════════════════════════════════════════════════ */
          /* PLAY SCREEN HUB: 3 TABS (Schedule, Points Table, Caps & Trophies)    */
          /* ════════════════════════════════════════════════════════════════════ */
          <>
            {/* Compact Header & Primary Match CTA */}
            <div className="flex flex-col gap-2 pb-2.5 border-b border-white/10 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <TeamLogo teamId={franchise.id} size={26} />
                  <div className="flex items-baseline gap-1.5 min-w-0 truncate">
                    <h1 style={{ color: myTheme.primary }} className="text-base sm:text-lg font-black font-mono truncate">
                      {franchise.name}
                    </h1>
                    <span className="text-[11px] text-gray-300 font-mono shrink-0">
                      Match #{currentMatch?.matchNo || 1}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleLaunchMatch(currentMatch)}
                  style={{
                    backgroundColor: myTheme.pillBg,
                    color: myTheme.pillText,
                    boxShadow: `0 0 14px ${myTheme.primary}60`
                  }}
                  className="px-3.5 py-1.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer game-tap shadow-md shrink-0"
                >
                  {isHeaderMatchResumable ? <Play size={12} fill="currentColor" /> : <Swords size={12} />}
                  <span>{isHeaderMatchResumable ? `Resume (${activeOversStr} ov)` : 'Play Match'}</span>
                </button>
              </div>

              {/* 3 Tabs: Schedule, Points Table, Caps & Trophies */}
              <div className="grid grid-cols-3 gap-1.5 bg-slate-900/95 p-1.5 rounded-2xl border border-white/15 w-full shrink-0 shadow-lg">
                <button
                  onClick={() => {
                    gameAudio.playTabSwitch();
                    triggerGameHaptic('light');
                    setActiveTab('schedule');
                  }}
                  style={
                    activeTab === 'schedule'
                      ? { backgroundColor: myTheme.pillBg, color: myTheme.pillText, boxShadow: `0 0 12px ${myTheme.primary}60` }
                      : { backgroundColor: '#1e293b', color: '#cbd5e1', border: '1px solid rgba(255, 255, 255, 0.12)' }
                  }
                  className={`py-1.5 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer game-tap ${
                    activeTab === 'schedule' ? 'scale-[1.01]' : 'hover:text-white'
                  }`}
                >
                  <Calendar size={13} />
                  <span>Schedule</span>
                </button>

                <button
                  onClick={() => {
                    gameAudio.playTabSwitch();
                    triggerGameHaptic('light');
                    setActiveTab('points');
                  }}
                  style={
                    activeTab === 'points'
                      ? { backgroundColor: myTheme.pillBg, color: myTheme.pillText, boxShadow: `0 0 12px ${myTheme.primary}60` }
                      : { backgroundColor: '#1e293b', color: '#cbd5e1', border: '1px solid rgba(255, 255, 255, 0.12)' }
                  }
                  className={`py-1.5 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer game-tap ${
                    activeTab === 'points' ? 'scale-[1.01]' : 'hover:text-white'
                  }`}
                >
                  <Award size={13} />
                  <span>Points Table</span>
                </button>

                <button
                  onClick={() => {
                    gameAudio.playTabSwitch();
                    triggerGameHaptic('light');
                    setActiveTab('caps_trophies');
                  }}
                  style={
                    activeTab === 'caps_trophies'
                      ? { backgroundColor: myTheme.pillBg, color: myTheme.pillText, boxShadow: `0 0 12px ${myTheme.primary}60` }
                      : { backgroundColor: '#1e293b', color: '#cbd5e1', border: '1px solid rgba(255, 255, 255, 0.12)' }
                  }
                  className={`py-1.5 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer game-tap ${
                    activeTab === 'caps_trophies' ? 'scale-[1.01]' : 'hover:text-white'
                  }`}
                >
                  <Trophy size={13} />
                  <span>Caps &amp; Trophies</span>
                </button>
              </div>
            </div>

            <SwipeableTabPanel tabKey={activeTab} controller={playTabsSwipe}>
            {/* ─── TAB 1: SCHEDULE ─── */}
            {activeTab === 'schedule' && (
              <div className="p-3.5 sm:p-4 rounded-3xl bg-slate-900/90 border border-white/10 shadow-xl flex flex-col gap-3 animate-tab-enter">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                      <Calendar size={14} className="text-amber-400" />
                      IPL 2027 Schedule (74 Matches)
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      70 League Matches + 4 Playoff Knockouts (#71 – #74)
                    </p>
                  </div>

                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/15">
                    <button
                      type="button"
                      onClick={() => {
                        gameAudio.playUiTap('light');
                        triggerGameHaptic('light');
                        setScheduleFilter('all');
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer game-tap ${
                        scheduleFilter === 'all' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      All (74)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        gameAudio.playUiTap('light');
                        triggerGameHaptic('light');
                        setScheduleFilter('mine');
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer game-tap ${
                        scheduleFilter === 'mine' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      My Team
                    </button>
                  </div>
                </div>

                <div className="space-y-2 max-h-[calc(100dvh-13.5rem)] min-h-[260px] overflow-y-auto overscroll-contain touch-pan-y pr-1">
                  {displayedSchedule.map((fixture) => {
                    const isCurrent = fixture.status === 'CURRENT';
                    const isDone = fixture.status === 'COMPLETED';
                    const isPlayoff = fixture.stage !== 'League';
                    const isThisMatchResume = isFixtureResumable(fixture);

                    return (
                      <div
                        key={fixture.matchNo}
                        className={`cv-auto p-2.5 sm:p-3 rounded-2xl border transition-all ${
                          isCurrent
                            ? 'bg-slate-900 border-amber-500/70 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30'
                            : isDone
                            ? 'bg-slate-950/70 border-white/5 opacity-85'
                            : isPlayoff
                            ? 'bg-slate-900/90 border-amber-500/35'
                            : 'bg-slate-950/90 border-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl font-mono font-black text-xs flex items-center justify-center shrink-0 ${
                                isPlayoff
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                  : isCurrent
                                  ? 'bg-amber-400 text-slate-950 font-black'
                                  : 'bg-white/10 text-white'
                              }`}
                            >
                              #{fixture.matchNo}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-black text-white flex items-center gap-1.5 flex-wrap">
                                <div className="flex items-center gap-1 shrink-0">
                                  <TeamLogo teamId={fixture.teamAShort} size={16} />
                                  <span style={{ color: fixture.teamAColor }} className="font-bold">
                                    {fixture.teamAShort}
                                  </span>
                                </div>
                                <span className="text-gray-400 font-normal text-xs">vs</span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <span style={{ color: fixture.teamBColor }} className="font-bold">
                                    {fixture.teamBShort}
                                  </span>
                                  <TeamLogo teamId={fixture.teamBShort} size={16} />
                                </div>
                                {isPlayoff && (
                                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono uppercase font-black border border-amber-500/30">
                                    {fixture.stage}
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] sm:text-[11px] text-gray-400 font-mono truncate mt-0.5">
                                {isPlayoff
                                  ? `${fixture.stage} • ${fixture.stadiumName}`
                                  : `Round ${fixture.round} • ${fixture.stadiumName}`}
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center gap-1.5">
                            {isCurrent ? (
                              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] tracking-wider uppercase shadow-sm animate-badge-pop">
                                {isThisMatchResume ? 'IN PROGRESS' : 'LIVE NEXT'}
                              </span>
                            ) : isDone ? (
                              <div className="flex items-center gap-1.5">
                                <div className="text-right">
                                  <span
                                    className={`text-[10px] font-black uppercase px-1.5 py-0.5 rounded ${
                                      fixture.result?.winnerTeamId === franchise.id
                                        ? 'bg-emerald-500/20 text-emerald-300'
                                        : 'bg-white/10 text-gray-300'
                                    }`}
                                  >
                                    {getFranchise(fixture.result?.winnerTeamId || '').short} Won
                                  </span>
                                  <div className="text-[9px] text-gray-400 mt-0.5 font-mono">
                                    by {fixture.result?.margin}
                                  </div>
                                </div>
                                <button
                                  onClick={() => {
                                    gameAudio.playUiTap('select');
                                    triggerGameHaptic('light');
                                    setViewingScorecardFixture(fixture);
                                  }}
                                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold flex items-center gap-1 border border-white/15 cursor-pointer game-tap shrink-0"
                                >
                                  <Award size={11} className="text-amber-400" />
                                  <span>Scorecard</span>
                                </button>
                              </div>
                            ) : (
                              <span className="text-[9px] font-mono text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                                UPCOMING
                              </span>
                            )}
                          </div>
                        </div>

                        {isCurrent && (
                          <div className="grid grid-cols-2 gap-2 pt-2 mt-2 border-t border-white/10">
                            <button
                              onClick={() => handleLaunchMatch(fixture)}
                              className={`py-1.5 px-3 rounded-xl font-black text-[11px] uppercase flex items-center justify-center gap-1.5 shadow-md cursor-pointer game-tap ${
                                isThisMatchResume
                                  ? 'bg-emerald-400 text-slate-950 shadow-emerald-500/30'
                                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30'
                              }`}
                            >
                              {isThisMatchResume ? <Play size={12} className="fill-slate-950" /> : <Swords size={12} />}
                              <span>{isThisMatchResume ? `Resume (${activeOversStr} ov)` : 'Play Match'}</span>
                            </button>
                            <button
                              onClick={() => {
                                gameAudio.playWillowCrack('four');
                                triggerGameHaptic('medium');
                                simulateScheduleMatch(fixture.matchNo);
                              }}
                              className="py-1.5 px-2.5 rounded-xl font-black text-[11px] uppercase flex items-center justify-center gap-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 shadow-sm cursor-pointer game-tap"
                            >
                              <Zap size={11} className="text-amber-400 fill-amber-400" />
                              <span>Instant Result</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ─── TAB 2: POINTS TABLE & PLAYOFFS ─── */}
            {activeTab === 'points' && (
              <div className="flex flex-col gap-4 animate-tab-enter">
                <div className="p-3.5 sm:p-4 rounded-3xl bg-slate-900/90 border border-white/10 shadow-xl flex flex-col gap-3">
                  <div className="pb-2 border-b border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                        <Trophy size={14} className="text-amber-400" />
                        IPL 2027 Standings
                      </h3>
                      <p className="text-[11px] text-gray-400">Top 4 qualify for IPL Playoffs</p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="text-[10px] text-gray-400 uppercase border-b border-white/10">
                        <tr>
                          <th className="py-2">Pos</th>
                          <th className="py-2">Team</th>
                          <th className="py-2 text-center">P</th>
                          <th className="py-2 text-center">W</th>
                          <th className="py-2 text-center">L</th>
                          <th className="py-2 text-right">NRR</th>
                          <th className="py-2 text-right font-black text-amber-300">Pts</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-gray-200">
                        {pointsTable.map((row, idx) => {
                          const isMyTeam = row.teamId === franchise.id;
                          const isTop4 = idx < 4;

                          return (
                            <tr
                              key={row.teamId}
                              className={`hover:bg-white/5 transition-colors ${
                                isMyTeam ? 'bg-amber-500/15 font-bold text-amber-200' : ''
                              } ${idx === 3 ? 'border-b-2 border-amber-500/40' : ''}`}
                            >
                              <td className="py-2.5">
                                <span
                                  className={`w-5 h-5 rounded-md inline-flex items-center justify-center text-[10px] font-bold ${
                                    isTop4 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-gray-500'
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                              </td>
                              <td className="py-2.5 font-sans flex items-center gap-2 truncate">
                                <TeamLogo teamId={row.shortName} size={20} />
                                <span className="font-bold truncate">{row.shortName}</span>
                              </td>
                              <td className="py-2.5 text-center text-gray-400">{row.played}</td>
                              <td className="py-2.5 text-center text-emerald-400 font-bold">{row.won}</td>
                              <td className="py-2.5 text-center text-rose-400 font-bold">{row.lost}</td>
                              <td className="py-2.5 text-right text-[11px] text-gray-300">
                                {row.nrr > 0 ? `+${row.nrr.toFixed(3)}` : row.nrr.toFixed(3)}
                              </td>
                              <td className="py-2.5 text-right font-black text-amber-300">{row.points}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Playoff Knockouts Road */}
                {playoffBracket && playoffBracket.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {playoffBracket.map((node) => (
                      <div
                        key={node.matchNo}
                        className="p-3 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col gap-1.5"
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="font-black text-amber-400 uppercase">{node.title}</span>
                          <span className="text-gray-400">#{node.matchNo}</span>
                        </div>
                        <div className="text-xs font-bold text-white">
                          {node.teamA?.short || 'TBD'} vs {node.teamB?.short || 'TBD'}
                        </div>
                        <div className="text-[10px] font-mono text-gray-400">
                          {node.status === 'COMPLETED' && node.winnerId
                            ? `${getFranchise(node.winnerId).short} won`
                            : node.stadium}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ─── TAB 3: CAPS & TROPHIES ─── */}
            {activeTab === 'caps_trophies' && (
              <div className="flex flex-col gap-5 animate-tab-enter">
                <div
                  style={{
                    borderColor: userWonFinal ? '#fbbf24' : 'rgba(255, 255, 255, 0.15)'
                  }}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-900/95 border-2 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
                      <Trophy size={26} className="text-amber-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase font-black tracking-widest text-amber-300">
                        {userWonFinal ? 'Champions of India' : `${franchise.name} Trophy Cabinet`}
                      </span>
                      <h2 className="text-base sm:text-xl font-black text-white font-display">
                        {userWonFinal
                          ? `${franchise.name.toUpperCase()} ARE THE IPL 2027 CHAMPIONS!`
                          : `${franchise.name} Season Honors`}
                      </h2>
                    </div>
                  </div>

                  <Link
                    href="/trophies"
                    onClick={() => {
                      gameAudio.playUiTap('select');
                      triggerGameHaptic('light');
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg game-tap cursor-pointer"
                  >
                    <Trophy size={14} />
                    <span>Open Trophy Room</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* ORANGE CAP (Official IPL Orange Theme) */}
                  <div className="p-4 rounded-2xl bg-slate-900/90 border-2 border-orange-500/50 shadow-xl">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center font-black shadow-md shadow-orange-500/30">
                          <Award size={16} />
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-orange-400 font-display uppercase tracking-wider">
                            Orange Cap Leaderboard
                          </h3>
                          <span className="text-[10px] text-slate-300 font-sans font-medium">Most Runs</span>
                        </div>
                      </div>
                      {leaderboards.orangeCapLeader && (
                        <span className="text-xs font-mono font-black text-orange-300 px-2.5 py-0.5 rounded-md bg-orange-500/20 border border-orange-500/40">
                          {leaderboards.orangeCapLeader.runs} Runs
                        </span>
                      )}
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs font-mono">
                        <thead>
                          <tr className="text-slate-400 border-b border-white/10 text-[10px]">
                            <th className="py-1">Rank</th>
                            <th className="py-1">Player</th>
                            <th className="py-1 text-center">Mat</th>
                            <th className="py-1 text-right font-black text-orange-300">Runs</th>
                            <th className="py-1 text-right">SR</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-200">
                          {leaderboards.orangeCapList.slice(0, 10).map((b, idx) => (
                            <tr key={b.name} className="hover:bg-white/5 transition-colors">
                              <td className="py-1.5 text-gray-400 font-bold">#{idx + 1}</td>
                              <td className="py-1.5 font-sans font-bold flex items-center gap-1.5 truncate">
                                <span className="truncate">{formatPlayerInitial(b.name)}</span>
                                <span
                                  style={{ backgroundColor: b.teamColor }}
                                  className="text-[8px] px-1 rounded text-white font-mono shrink-0"
                                >
                                  {b.teamShort}
                                </span>
                              </td>
                              <td className="py-1.5 text-center text-gray-400">{b.matches}</td>
                              <td className="py-1.5 text-right font-black text-orange-400">{b.runs}</td>
                              <td className="py-1.5 text-right text-gray-300">{b.strikeRate}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* PURPLE CAP (Official IPL Purple Theme) */}
                  <div className="p-4 rounded-2xl bg-slate-900/90 border-2 border-purple-500/50 shadow-xl">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-purple-500 text-white flex items-center justify-center font-black shadow-md shadow-purple-500/30">
                          <Award size={16} />
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-purple-400 font-display uppercase tracking-wider">
                            Purple Cap Leaderboard
                          </h3>
                          <span className="text-[10px] text-slate-300 font-sans font-medium">Most Wickets</span>
                        </div>
                      </div>
                      {leaderboards.purpleCapLeader && (
                        <span className="text-xs font-mono font-black text-purple-300 px-2.5 py-0.5 rounded-md bg-purple-500/20 border border-purple-500/40">
                          {leaderboards.purpleCapLeader.wickets} Wkts
                        </span>
                      )}
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs font-mono">
                        <thead>
                          <tr className="text-slate-400 border-b border-white/10 text-[10px]">
                            <th className="py-1">Rank</th>
                            <th className="py-1">Player</th>
                            <th className="py-1 text-center">Mat</th>
                            <th className="py-1 text-right font-black text-purple-300">Wkts</th>
                            <th className="py-1 text-right">Econ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-200">
                          {leaderboards.purpleCapList.slice(0, 10).map((bw, idx) => (
                            <tr key={bw.name} className="hover:bg-white/5 transition-colors">
                              <td className="py-1.5 text-gray-400 font-bold">#{idx + 1}</td>
                              <td className="py-1.5 font-sans font-bold flex items-center gap-1.5 truncate">
                                <span className="truncate">{formatPlayerInitial(bw.name)}</span>
                                <span
                                  style={{ backgroundColor: bw.teamColor }}
                                  className="text-[8px] px-1 rounded text-white font-mono shrink-0"
                                >
                                  {bw.teamShort}
                                </span>
                              </td>
                              <td className="py-1.5 text-center text-gray-400">{bw.matches}</td>
                              <td className="py-1.5 text-right font-black text-purple-400">{bw.wickets}</td>
                              <td className="py-1.5 text-right text-gray-300">{bw.economy}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
            </SwipeableTabPanel>
          </>
        )}
      </main>

      {/* Bench Drawer Modal */}
      {benchDrawerSlotIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-slate-950 border border-white/20 rounded-3xl p-5 max-w-lg w-full shadow-2xl text-white max-h-[85vh] flex flex-col justify-between animate-scale-in">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div>
                  <h3 className="text-sm font-black text-white">
                    {benchDrawerSlotIndex === 11
                      ? 'Select Impact Player Sub (#12)'
                      : `Swap into Slot #${benchDrawerSlotIndex + 1}`}
                  </h3>
                  <p className="text-xs text-gray-400">Pick from your bench reserves</p>
                </div>
                <button
                  onClick={() => {
                    gameAudio.playUiTap('light');
                    setBenchDrawerSlotIndex(null);
                  }}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-1.5 overflow-y-auto max-h-[380px] pr-1">
                {benchPlayers.length === 0 ? (
                  <div className="py-8 text-center text-xs text-gray-400">No reserves on the bench.</div>
                ) : (
                  benchPlayers.map((bp) => (
                    <div
                      key={bp.player_id}
                      onClick={() => {
                        gameAudio.playCardSwap();
                        triggerGameHaptic('medium');
                        if (benchDrawerSlotIndex === 11) {
                          setPlayingXI(fullPlayingXI.map(p => p.player_id), bp.player_id, lineupMode);
                        } else if (benchDrawerSlotIndex !== null) {
                          const newXI = [...fullPlayingXI];
                          newXI[benchDrawerSlotIndex] = bp;
                          setPlayingXI(newXI.map(p => p.player_id), impactPlayer?.player_id, lineupMode);
                        }
                        setBenchDrawerSlotIndex(null);
                      }}
                      className="p-2.5 rounded-2xl bg-slate-900 border border-white/10 hover:border-amber-400/50 flex items-center justify-between cursor-pointer game-tap hover:bg-white/10"
                    >
                      <div>
                        <div className="font-bold text-xs text-white flex items-center gap-1.5">
                          <span>{formatPlayerInitial(bp.name)}</span>
                          {bp.is_overseas && <span className="text-[9px] px-1 rounded bg-sky-500/20 text-sky-300">OS</span>}
                          {bp.role === 'WK' && <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-300">WK</span>}
                        </div>
                        <div className="text-[11px] text-gray-400 font-mono">
                          {getDetailedPlayerRole(bp)} • ₹{bp.price} Cr
                        </div>
                      </div>
                      <span className="text-[10px] text-amber-400 font-bold">Select</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <button
              onClick={() => {
                gameAudio.playUiTap('light');
                setBenchDrawerSlotIndex(null);
              }}
              className="mt-3 w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-gray-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {viewingScorecardFixture && (
        <MatchScorecardModal
          isOpen={viewingScorecardFixture !== null}
          onClose={() => setViewingScorecardFixture(null)}
          fixture={viewingScorecardFixture}
        />
      )}

      {showSimulator && (
        <BallByBallMatchSimulator
          isOpen={showSimulator}
          onClose={() => {
            setShowSimulator(false);
            setSelectedFixtureForMatch(null);
          }}
          myFranchise={simMyFranchise}
          mySquad={simMySquad}
          userPlayingXIObjects={isUserPlayingInFixture ? fullPlayingXI : undefined}
          myPlayingXIIds={isUserPlayingInFixture ? campaign.playingXI : undefined}
          userBatFirstXI={isUserPlayingInFixture ? (campaign.batFirstXI || campaign.playingXI) : undefined}
          userBowlFirstXI={isUserPlayingInFixture ? (campaign.bowlFirstXI || campaign.playingXI) : undefined}
          batFirstImpactId={isUserPlayingInFixture ? (campaign.batFirstImpactId || campaign.impactPlayerId) : undefined}
          bowlFirstImpactId={isUserPlayingInFixture ? (campaign.bowlFirstImpactId || campaign.impactPlayerId) : undefined}
          rivalFranchise={simRivalFranchise}
          venueName={activeMatchFixture ? activeMatchFixture.stadiumName : currentInsight.title}
          matchFixture={activeMatchFixture}
          onMatchComplete={(res) => {
            if (res) {
              recordMatchResult(
                activeMatchFixture?.matchNo || 1,
                res,
                (res as any).scorecard
              );
              if (activeMatchFixture?.matchNo === 74 && res.winnerTeamId === campaign.teamId) {
                setActiveTab('caps_trophies');
              }
            }
          }}
        />
      )}
    </div>
  );
}
