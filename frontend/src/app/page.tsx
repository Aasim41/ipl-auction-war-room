'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  Trophy, 
  MapPin, 
  Users, 
  Shield, 
  Compass, 
  Zap, 
  Sparkles, 
  Gavel, 
  ArrowRight,
  TrendingUp,
  Activity,
  Flame,
  CheckCircle2,
  Play,
  ChevronRight,
  User,
  Lightbulb,
  Star,
  BookOpen
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { useCampaignStore } from '../store/useCampaignStore'
import { STADIUMS, getStadiumForTeam } from '../data/stadiums'
import { getFranchise, IPL_FRANCHISES } from '../data/franchises'
import { getFranchiseAI } from '../data/franchiseAI'
import { OnboardingAuthModal } from '../components/OnboardingAuthModal'
import { GameLoadingScreen } from '../components/GameLoadingScreen'
import { GamerOnboardingModal } from '../components/GamerOnboardingModal'
import GameModeSelectionModal from '../components/GameModeSelectionModal'
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics'
import TeamLogo from '../components/TeamLogo'

const TEAMS = [
  { id: 'csk',  name: 'Chennai Super Kings',         short: 'CSK',  color: '#fbbf24', emoji: '🦁', titles: '5x Champions', stadium: 'Chepauk (M. A. Chidambaram)', city: 'Chennai' },
  { id: 'mi',   name: 'Mumbai Indians',              short: 'MI',   color: '#2563eb', emoji: '🏏', titles: '5x Champions', stadium: 'Wankhede Stadium', city: 'Mumbai' },
  { id: 'rcb',  name: 'Royal Challengers Bengaluru', short: 'RCB',  color: '#dc2626', emoji: '👑', titles: 'Bold Army', stadium: 'M. Chinnaswamy Stadium', city: 'Bengaluru' },
  { id: 'kkr',  name: 'Kolkata Knight Riders',       short: 'KKR',  color: '#7c3aed', emoji: '⚔️', titles: '3x Champions', stadium: 'Eden Gardens', city: 'Kolkata' },
  { id: 'srh',  name: 'Sunrisers Hyderabad',         short: 'SRH',  color: '#ea580c', emoji: '🌅', titles: '2x Champions', stadium: 'Rajiv Gandhi Stadium', city: 'Hyderabad' },
  { id: 'rr',   name: 'Rajasthan Royals',            short: 'RR',   color: '#db2777', emoji: '💎', titles: 'Inaugural Champions', stadium: 'Sawai Mansingh Stadium', city: 'Jaipur' },
  { id: 'dc',   name: 'Delhi Capitals',              short: 'DC',   color: '#0284c7', emoji: '🦅', titles: 'Roar Macha', stadium: 'Arun Jaitley Stadium', city: 'Delhi' },
  { id: 'pbks', name: 'Punjab Kings',                short: 'PBKS', color: '#b91c1c', emoji: '🗡️', titles: 'Sadda Punjab', stadium: 'Maharaja Yadavindra Stadium', city: 'Mullanpur' },
  { id: 'lsg',  name: 'Lucknow Super Giants',        short: 'LSG',  color: '#0891b2', emoji: '🐘', titles: 'Adab Se', stadium: 'BRSABV Ekana Stadium', city: 'Lucknow' },
  { id: 'gt',   name: 'Gujarat Titans',              short: 'GT',   color: '#0d9488', emoji: '🛡️', titles: '2022 Champions', stadium: 'Narendra Modi Arena', city: 'Ahmedabad' },
]

export default function UnifiedTeamSelectHomePage() {
  const router = useRouter()
  const { theme, setTheme } = useStore()
  const { 
    campaigns, 
    getActiveCampaign, 
    createCampaign, 
    switchCampaign, 
    currentUser,
    createScratchCampaign
  } = useCampaignStore()

  const [mounted, setMounted] = useState(false)
  const [selectedTeamId, setSelectedTeamId] = useState<string>('rcb')
  const [selectedGameMode, setSelectedGameMode] = useState<'official_season' | 'scratch_inception'>('official_season')
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authModalTab, setAuthModalTab] = useState<'profile' | 'saves' | 'create' | 'switch'>('saves')
  const [showLoading, setShowLoading] = useState(true)
  const [showGameModeModal, setShowGameModeModal] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [expandedFortress, setExpandedFortress] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Check active campaign safely with localStorage fallback for hydration resilience
    let activeCamp = getActiveCampaign()
    if (!activeCamp && typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('auctionxi-user-campaign-v3')
        if (raw) {
          const parsed = JSON.parse(raw)
          const cId = parsed.state?.activeCampaignId
          const camps = parsed.state?.campaigns
          if (cId && camps && camps[cId]) {
            activeCamp = camps[cId]
          } else if (camps && Object.values(camps).length > 0) {
            const sorted = (Object.values(camps) as any[]).sort((a: any, b: any) => new Date(b.lastSaved).getTime() - new Date(a.lastSaved).getTime())
            activeCamp = sorted[0]
          }
        }
      } catch (e) {}
    }

    const hasSessionLoaded = typeof window !== 'undefined' ? sessionStorage.getItem('auctionxi_session_loaded') : null
    const isSeasonDone = activeCamp?.schedule?.length ? activeCamp.schedule.every(f => f.status === 'COMPLETED') : false
    const hasBooted = typeof window !== 'undefined' ? localStorage.getItem('auctionxi_boot_complete') : null
    const savedMode = typeof window !== 'undefined' ? (localStorage.getItem('auctionxi_game_mode_selected') || localStorage.getItem('auctionxi_preferred_game_mode')) as any : null

    if (savedMode === 'scratch_inception' || savedMode === 'official_season') {
      setSelectedGameMode(savedMode)
    }

    if (hasSessionLoaded) {
      setShowLoading(false)
      if (activeCamp && !isSeasonDone) {
        setSelectedTeamId(activeCamp.teamId)
        setTheme(activeCamp.teamId)
        if (activeCamp.mode) {
          setSelectedGameMode(activeCamp.mode)
        }
        setShowGameModeModal(false)
        const isPlayingStage = activeCamp.currentPhase === 'playing_xi' ||
          activeCamp.currentPhase === 'match' ||
          Boolean(activeCamp.schedule && activeCamp.schedule.some((f: any) => f.status === 'COMPLETED'));
        const targetUrl = isPlayingStage
          ? '/playing-xi'
          : activeCamp.currentPhase === 'mini_auction'
          ? '/auction'
          : activeCamp.mode === 'scratch_inception' || activeCamp.currentPhase === 'draft'
          ? '/draft'
          : activeCamp.currentPhase === 'retain_release'
          ? '/squad'
          : '/trade'
        router.replace(targetUrl)
        return
      }

      if (isSeasonDone || !hasBooted || !savedMode) {
        setShowGameModeModal(true)
      } else if (theme) {
        setSelectedTeamId(theme)
      }
    } else {
      // First boot of the session: let GameLoadingScreen play first!
      setShowLoading(true)
      setShowGameModeModal(false)
      if (theme) {
        setSelectedTeamId(theme)
      }
    }
  }, [])

  const handleSelectTeamTab = (teamId: string) => {
    setSelectedTeamId(teamId)
    setTheme(teamId)
    const matchingCamp = Object.values(campaigns).find(c => c.userId === currentUser.id && c.teamId === teamId)
    if (matchingCamp) {
      switchCampaign(matchingCamp.id)
    }
    gameAudio.playUiTap('select')
    triggerGameHaptic('light')
  }

  const handleLaunchFranchise = (teamId: string) => {
    setTheme(teamId)

    if (selectedGameMode === 'scratch_inception') {
      gameAudio.playConfettiFanfare()
      triggerGameHaptic('heavy')
      const scratchCampaignId = `${currentUser.id}_${teamId}_scratch`
      if (campaigns[scratchCampaignId] && campaigns[scratchCampaignId].userId === currentUser.id) {
        switchCampaign(scratchCampaignId)
        const c = campaigns[scratchCampaignId]
        const targetUrl = (c.currentPhase === 'playing_xi' || c.currentPhase === 'match')
          ? '/playing-xi'
          : c.currentPhase === 'mini_auction'
          ? '/auction'
          : '/draft'
        router.push(targetUrl)
      } else {
        createScratchCampaign(teamId)
        router.push('/draft')
      }
    } else {
      gameAudio.playTradeDealSuccess()
      triggerGameHaptic('heavy')
      const officialCampaignId = `${currentUser.id}_${teamId}_2027`
      const existing = (campaigns[officialCampaignId] && campaigns[officialCampaignId].userId === currentUser.id)
        ? campaigns[officialCampaignId]
        : Object.values(campaigns).find(c => c.userId === currentUser.id && c.teamId === teamId && c.mode !== 'scratch_inception')
      if (existing) {
        switchCampaign(existing.id)
        if (existing.activeMatchSimulation && !existing.activeMatchSimulation.matchDone) {
          router.push('/playing-xi')
          return
        }
        const targetUrl = existing.currentPhase === 'playing_xi' || existing.currentPhase === 'match'
          ? '/playing-xi'
          : existing.currentPhase === 'mini_auction'
          ? '/auction'
          : existing.currentPhase === 'retain_release'
          ? '/squad'
          : '/trade'
        router.push(targetUrl)
      } else {
        createCampaign(teamId)
        router.push('/trade')
      }
    }
  }

  const activeTeam = TEAMS.find(t => t.id === selectedTeamId) || TEAMS[2]
  const activeStadium = STADIUMS[activeTeam.id] || STADIUMS.rcb
  const activeFranchiseAI = getFranchiseAI(activeTeam.id)
  const activeFranchise = getFranchise(activeTeam.id)
  const existingCampaign = mounted
    ? selectedGameMode === 'scratch_inception'
      ? Object.values(campaigns).find(c => c.userId === currentUser.id && c.teamId === activeTeam.id && c.mode === 'scratch_inception')
      : Object.values(campaigns).find(c => c.userId === currentUser.id && c.teamId === activeTeam.id && c.mode !== 'scratch_inception')
    : undefined

  if (!mounted) {
    return <div className="min-h-screen bg-slate-950" />
  }

  return (
    <div className="min-h-[100dvh] relative overflow-x-hidden flex flex-col justify-between text-white bg-transparent safe-page-top pb-4 touch-manipulation select-none">
      
      {/* Optional Cinematic Loading Screen */}
      {showLoading && (
        <GameLoadingScreen
          onComplete={() => {
            setShowLoading(false)
            if (typeof window !== 'undefined') {
              sessionStorage.setItem('auctionxi_session_loaded', 'true')
              localStorage.setItem('auctionxi_boot_complete', 'true')
            }
            
            let activeCamp = getActiveCampaign()
            if (!activeCamp && typeof window !== 'undefined') {
              try {
                const raw = localStorage.getItem('auctionxi-user-campaign-v3')
                if (raw) {
                  const parsed = JSON.parse(raw)
                  const cId = parsed.state?.activeCampaignId
                  const camps = parsed.state?.campaigns
                  if (cId && camps && camps[cId]) {
                    activeCamp = camps[cId]
                  } else if (camps && Object.values(camps).length > 0) {
                    const sorted = (Object.values(camps) as any[]).sort((a: any, b: any) => new Date(b.lastSaved).getTime() - new Date(a.lastSaved).getTime())
                    activeCamp = sorted[0]
                  }
                }
              } catch (e) {}
            }

            const isSeasonDone = activeCamp?.schedule?.length ? activeCamp.schedule.every(f => f.status === 'COMPLETED') : false

            if (activeCamp && !isSeasonDone) {
              const targetUrl = (activeCamp.currentPhase === 'playing_xi' || activeCamp.currentPhase === 'match')
                ? '/playing-xi'
                : activeCamp.currentPhase === 'mini_auction'
                ? '/auction'
                : activeCamp.mode === 'scratch_inception' || activeCamp.currentPhase === 'draft'
                ? '/draft'
                : activeCamp.currentPhase === 'retain_release'
                ? '/squad'
                : '/trade'
              router.replace(targetUrl)
            } else {
              if (!currentUser.isCustom) {
                setAuthModalTab('create')
                setShowAuthModal(true)
              } else {
                setShowGameModeModal(true)
              }
            }
          }}
        />
      )}

      {/* Main Container */}
      <main className="max-w-5xl mx-auto w-full px-3 sm:px-4 py-3 sm:py-4 flex-1 flex flex-col justify-between overflow-x-hidden gap-3">
        
        {/* Minimal Broadcast Header */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-black uppercase tracking-wider">
                IPL 2027 SEASON
              </span>
              <span className="text-[11px] text-gray-400 font-mono hidden sm:inline">10 Franchises • ₹125 Cr Cap</span>
            </div>
            <h1 className="text-base sm:text-lg font-black font-display text-white mt-0.5">
              Select Your Franchise
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                gameAudio.playUiTap('light')
                triggerGameHaptic('light')
                setShowOnboarding(true)
              }}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 game-tap text-amber-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer border border-amber-500/30 shrink-0"
              title="Guide & Rules for Selected Mode"
            >
              <BookOpen size={13} className="text-amber-400" />
              <span className="hidden sm:inline">Guide</span>
            </button>

            <button
              onClick={() => {
                gameAudio.playUiTap('light')
                triggerGameHaptic('light')
                setAuthModalTab('switch')
                setShowAuthModal(true)
              }}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 game-tap text-gray-200 font-bold text-xs flex items-center gap-2 cursor-pointer border border-white/10 shrink-0"
              title="Accounts & Saves"
            >
              <div className="w-6 h-6 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                <User size={13} />
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="truncate max-w-[90px] text-[11px] font-black text-amber-300">{currentUser.gamerTag}</span>
                <span className="text-[9px] text-gray-400 font-mono">Account</span>
              </div>
            </button>
          </div>
        </div>

        {/* Mode Switcher Bar: Official Squads vs New Team Draft */}
        <div className="grid grid-cols-2 gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSelectedGameMode('official_season')
              if (typeof window !== 'undefined') {
                localStorage.setItem('auctionxi_preferred_game_mode', 'official_season')
              }
              gameAudio.playUiTap('select')
              triggerGameHaptic('light')
            }}
            className={`p-2 sm:p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
              selectedGameMode === 'official_season'
                ? 'bg-amber-500/15 border-amber-400 shadow-md'
                : 'bg-slate-900/80 border-white/10 hover:border-white/25'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-black text-white flex items-center gap-1.5">
                <Trophy size={13} className="text-amber-400 shrink-0" />
                <span className="truncate">Official Squads</span>
              </div>
              <div className="text-[10px] text-gray-400 font-mono truncate">Trade • Retain • Mini-Auction</div>
            </div>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 shrink-0">₹125Cr</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedGameMode('scratch_inception')
              if (typeof window !== 'undefined') {
                localStorage.setItem('auctionxi_preferred_game_mode', 'scratch_inception')
              }
              gameAudio.playUiTap('select')
              triggerGameHaptic('light')
            }}
            className={`p-2 sm:p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
              selectedGameMode === 'scratch_inception'
                ? 'bg-emerald-500/15 border-emerald-400 shadow-md'
                : 'bg-slate-900/80 border-white/10 hover:border-white/25'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-black text-white flex items-center gap-1.5">
                <Sparkles size={13} className="text-emerald-400 shrink-0" />
                <span className="truncate">New Team Draft</span>
              </div>
              <div className="text-[10px] text-gray-400 font-mono truncate">3-Round Draft • Mega Auction</div>
            </div>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 shrink-0">₹120Cr</span>
          </button>
        </div>

        {/* 10-Team Fast Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1 shrink-0">
          {TEAMS.map((t) => {
            const isSelected = t.id === activeTeam.id
            const hasSave = Object.values(campaigns).some(c => c.userId === currentUser.id && c.teamId === t.id)
            return (
              <button
                key={t.id}
                onClick={() => handleSelectTeamTab(t.id)}
                className={`px-2.5 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all cursor-pointer shrink-0 border ${
                  isSelected
                    ? 'scale-[1.04] shadow-lg text-slate-950 font-black'
                    : 'bg-slate-900/80 text-gray-300 hover:text-white border-white/10 hover:bg-white/10'
                }`}
                style={{
                  backgroundColor: isSelected ? t.color : undefined,
                  borderColor: isSelected ? t.color : undefined,
                  boxShadow: isSelected ? `0 0 16px ${t.color}60` : undefined
                }}
              >
                <TeamLogo teamId={t.id} size={16} />
                <span>{t.short}</span>
                {hasSave && (
                  <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-slate-950 animate-ping' : 'bg-emerald-400'}`} />
                )}
              </button>
            )
          })}
        </div>

        {/* Minimal Hero Franchise Card */}
        <div 
          className="p-3 sm:p-4 rounded-3xl bg-slate-900/90 border border-white/10 shadow-xl flex flex-col justify-between gap-3 relative overflow-hidden flex-1"
        >
          <div>
            {/* Header: Crest & Team Name */}
            <div className="flex items-start justify-between pb-2.5 border-b border-white/10 gap-3">
              <div className="flex items-center gap-3">
                <div 
                  className="w-11 h-11 rounded-2xl flex items-center justify-center p-1 border shrink-0"
                  style={{
                    backgroundColor: `${activeTeam.color}20`,
                    borderColor: `${activeTeam.color}40`
                  }}
                >
                  <TeamLogo teamId={activeTeam.id} size={32} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-black font-mono text-white">{activeTeam.short}</h2>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-mono mt-0.5">
                    <Link
                      href="/trophies"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        gameAudio.playUiTap('select');
                        triggerGameHaptic('light');
                      }}
                      className="text-amber-400 font-bold flex items-center gap-1 hover:underline cursor-pointer bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded-md border border-white/10 transition-all text-[11px]"
                      title="View Franchise Trophy Cabinet"
                    >
                      <Trophy size={11} className="text-amber-400" /> {activeTeam.titles}
                    </Link>
                    <span>•</span>
                    <span className="text-[11px]">
                      Salary Cap: {selectedGameMode === 'scratch_inception' ? '₹120.0 Cr (New Draft)' : '₹125.0 Cr'}
                    </span>
                  </div>
                </div>
              </div>

              {existingCampaign && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9.5px] font-mono font-bold uppercase shrink-0">
                  Save: {existingCampaign.currentPhase.replace('_', ' ')}
                </span>
              )}
            </div>

            {/* Active Match Resumption Quick-Launch Banner */}
            {existingCampaign?.activeMatchSimulation && !existingCampaign.activeMatchSimulation.matchDone && (
              <div 
                onClick={() => router.push('/playing-xi')}
                className="my-2.5 p-2.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-between cursor-pointer shadow-lg hover:border-emerald-400 transition-all active:scale-[0.99] group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0">
                    <Play size={15} className="fill-slate-950" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-black uppercase text-emerald-400 block tracking-wider">
                      MATCH IN PROGRESS
                    </span>
                    <span className="text-xs font-bold text-white">
                      Resume Active Match
                    </span>
                  </div>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs uppercase flex items-center gap-1 group-hover:bg-emerald-400 transition-colors shadow">
                  <span>Resume</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            )}

            {/* 4 Clean Key Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 my-2.5">
              <div className="p-2 rounded-xl bg-slate-950/70 border border-white/5 min-w-0">
                <span className="text-[9px] font-mono text-gray-400 uppercase block">Home Ground</span>
                <span className="text-[11px] font-bold text-white block truncate" title={activeStadium.name}>
                  {activeStadium.shortName || activeStadium.name.replace(' Stadium', '')}
                </span>
                <span className="text-[9px] font-mono text-emerald-400">Par {activeStadium.avgFirstInnings}</span>
              </div>

              <div className="p-2 rounded-xl bg-slate-950/70 border border-white/5 min-w-0">
                <span className="text-[9px] font-mono text-gray-400 uppercase block">Pitch Type</span>
                <span className="text-[11px] font-bold text-amber-300 block truncate" title={activeStadium.pitchType}>{activeStadium.pitchType}</span>
                <span className="text-[9px] font-mono text-gray-400 truncate block">{activeStadium.boundarySize}</span>
              </div>

              <div className="p-2 rounded-xl bg-slate-950/70 border border-white/5 min-w-0">
                <span className="text-[9px] font-mono text-gray-400 uppercase block">Play Style</span>
                <span className="text-[11px] font-bold text-sky-300 block truncate" title={activeFranchiseAI.personality || 'Tactical'}>{activeFranchiseAI.personality || 'Tactical'}</span>
                <span className="text-[9px] font-mono text-gray-400">Approach</span>
              </div>

              <div className="p-2 rounded-xl bg-slate-950/70 border border-white/5 min-w-0">
                <span className="text-[9px] font-mono text-gray-400 uppercase block">Squad</span>
                <span className="text-[11px] font-bold text-white block">
                  {selectedGameMode === 'scratch_inception' ? '0 Starting • 3 Draft' : `${activeFranchise.squad2026.length} Players`}
                </span>
                <span className="text-[9px] font-mono text-amber-300 truncate block" title={`Captain: ${activeFranchise.captain}`}>
                  {selectedGameMode === 'scratch_inception' ? 'Empty Roster Rebuild' : `C: ${activeFranchise.captain}`}
                </span>
              </div>
            </div>

            {/* Marquee Core Stars / Mode Info & Trophy Room Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedGameMode === 'scratch_inception' ? (
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-emerald-500/20">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1 flex items-center gap-1">
                    <Sparkles size={11} />
                    <span>New Team Draft Flow</span>
                  </span>
                  <p className="text-[11px] text-gray-300 leading-snug">
                    No Trade Desk or Retain/Release. Pick 3 stars in the Draft, then sign your squad from the full DB Mega Auction.
                  </p>
                </div>
              ) : (
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-white/5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1 flex items-center gap-1">
                    <Shield size={11} className="text-amber-400" />
                    <span>Key Retained Stars</span>
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {activeFranchiseAI.untouchables.map((star, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10.5px] font-bold text-white flex items-center gap-1"
                      >
                        <Star size={9} className="text-amber-400 fill-amber-400" /> {star}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Link
                href="/trophies"
                onClick={() => {
                  gameAudio.playUiTap('select');
                  triggerGameHaptic('light');
                }}
                className="p-2.5 rounded-xl bg-slate-950/80 border border-white/10 hover:border-amber-500/40 flex items-center justify-between cursor-pointer game-tap group"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/30 shrink-0">
                    <Trophy size={14} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-black text-white truncate">Trophy Cabinet</div>
                    <div className="text-[10px] text-gray-400 truncate">Titles, Caps &amp; Honors</div>
                  </div>
                </div>
                <ChevronRight size={13} className="text-gray-400 group-hover:text-amber-400 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Single High-Impact Primary CTA */}
          <button
            onClick={() => handleLaunchFranchise(activeTeam.id)}
            className="w-full py-3 rounded-xl font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer hover:brightness-105 active:scale-[0.99] transition-all text-slate-950"
            style={{
              backgroundColor: activeTeam.color
            }}
          >
            {existingCampaign?.activeMatchSimulation && !existingCampaign.activeMatchSimulation.matchDone ? (
              <>
                <Play size={16} className="fill-slate-950" />
                <span>Resume Match</span>
                <ArrowRight size={15} />
              </>
            ) : selectedGameMode === 'scratch_inception' ? (
              <>
                <Sparkles size={15} />
                <span>{existingCampaign ? `Resume ${activeTeam.short} Draft` : `Enter Draft with ${activeTeam.short}`}</span>
                <ArrowRight size={15} />
              </>
            ) : (
              <>
                <span>{existingCampaign ? `Resume ${activeTeam.short}` : `Start with ${activeTeam.short}`}</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </div>

      </main>

      {/* Modals */}
      <GameModeSelectionModal
        isOpen={showGameModeModal}
        onSelectMode={(mode) => {
          setSelectedGameMode(mode)
          setShowGameModeModal(false)
          if (typeof window !== 'undefined' && !localStorage.getItem('auctionxi_guide_seen_v1')) {
            localStorage.setItem('auctionxi_guide_seen_v1', '1')
            setShowOnboarding(true)
          }
        }}
        onClose={() => setShowGameModeModal(false)}
      />

      <OnboardingAuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
        initialTab={authModalTab}
      />

      <GamerOnboardingModal
        isOpen={showOnboarding}
        mode={selectedGameMode}
        teamName={activeTeam.name}
        teamShort={activeTeam.short}
        teamColor={activeTeam.color}
        onClose={() => setShowOnboarding(false)}
        onCompleteToTeamSelect={() => setShowOnboarding(false)}
      />
    </div>
  )
}
