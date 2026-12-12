'use client'

import { useStore } from '../../store/useStore'
import { useCampaignStore } from '../../store/useCampaignStore'
import { useRouter } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { ChevronRight, Trophy, MapPin, Users, Shield, ArrowRight, ArrowLeft, Check, Zap, Gavel, BookOpen, Sparkles } from 'lucide-react'
import { STADIUMS } from '../../data/stadiums'
import gsap from 'gsap'
import { gameAudio, triggerGameHaptic } from '../../lib/gameAudioAndHaptics'
import TeamLogo from '../../components/TeamLogo'
import { GamerOnboardingModal } from '../../components/GamerOnboardingModal'

const teams = [
  { id: 'csk',  name: 'Chennai Super Kings',         short: 'CSK',  color: '#fbbf24', emoji: '🦁', titles: '5x Champions', stadium: 'Chepauk (M. A. Chidambaram)', city: 'Chennai' },
  { id: 'mi',   name: 'Mumbai Indians',              short: 'MI',   color: '#2563eb', emoji: '🏏', titles: '5x Champions', stadium: 'Wankhede Stadium', city: 'Mumbai' },
  { id: 'rcb',  name: 'Royal Challengers Bengaluru',    short: 'RCB',  color: '#dc2626', emoji: '👑', titles: 'Bold Army', stadium: 'M. Chinnaswamy Stadium', city: 'Bengaluru' },
  { id: 'kkr',  name: 'Kolkata Knight Riders',        short: 'KKR',  color: '#7c3aed', emoji: '⚔️', titles: '3x Champions', stadium: 'Eden Gardens', city: 'Kolkata' },
  { id: 'srh',  name: 'Sunrisers Hyderabad',         short: 'SRH',  color: '#ea580c', emoji: '🌅', titles: '2x Champions', stadium: 'Rajiv Gandhi Stadium', city: 'Hyderabad' },
  { id: 'rr',   name: 'Rajasthan Royals',            short: 'RR',   color: '#db2777', emoji: '💎', titles: 'Inaugural Champions', stadium: 'Sawai Mansingh Stadium', city: 'Jaipur' },
  { id: 'dc',   name: 'Delhi Capitals',              short: 'DC',   color: '#0284c7', emoji: '🦅', titles: 'Roar Macha', stadium: 'Arun Jaitley Stadium', city: 'Delhi' },
  { id: 'pbks', name: 'Punjab Kings',                short: 'PBKS', color: '#b91c1c', emoji: '🗡️', titles: 'Sadda Punjab', stadium: 'Maharaja Yadavindra Stadium', city: 'Mullanpur' },
  { id: 'lsg',  name: 'Lucknow Super Giants',        short: 'LSG',  color: '#0891b2', emoji: '🐘', titles: 'Adab Se', stadium: 'BRSABV Ekana Stadium', city: 'Lucknow' },
  { id: 'gt',   name: 'Gujarat Titans',              short: 'GT',   color: '#0d9488', emoji: '🛡️', titles: '2022 Champions', stadium: 'Narendra Modi Arena', city: 'Ahmedabad' },
]

export default function SelectTeamPage() {
  const { setTheme } = useStore()
  const router = useRouter()
  const [hoveredTeam, setHoveredTeam] = useState<string | null>(null)
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null)
  const [gameMode, setGameMode] = useState<'official_season' | 'scratch_inception'>('official_season')
  const [mounted, setMounted] = useState(false)
  const [showAutoGuide, setShowAutoGuide] = useState(false)
  const [pendingOnboardingGuide, setPendingOnboardingGuide] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('auctionxi_preferred_game_mode')
      if (savedMode === 'scratch_inception' || savedMode === 'official_season') {
        setGameMode(savedMode)
      }
      if (sessionStorage.getItem('auctionxi_show_guide_after_onboarding') === '1') {
        sessionStorage.removeItem('auctionxi_show_guide_after_onboarding')
        localStorage.setItem('auctionxi_guide_seen_v1', '1')
        setPendingOnboardingGuide(true)
      }
    }
  }, [])

  // GSAP Entrance
  useEffect(() => {
    if (!mounted) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-team-card',
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [mounted])

  const activeTeam = teams.find(t => t.id === (hoveredTeam || selectedTeam)) || null
  const activeStadium = activeTeam ? (STADIUMS[activeTeam.id] || STADIUMS.rcb) : null
  const confirmedTeam = teams.find(t => t.id === selectedTeam) || null

  const { createCampaign, createScratchCampaign, switchCampaign, campaigns, currentUserId } = useCampaignStore()

  const handleSelectMode = (mode: 'official_season' | 'scratch_inception') => {
    setGameMode(mode)
    if (typeof window !== 'undefined') {
      localStorage.setItem('auctionxi_preferred_game_mode', mode)
      sessionStorage.setItem('auctionxi_game_mode_selected', mode)
    }
    gameAudio.playUiTap('select')
    triggerGameHaptic('light')
  }

  // Step 1: Clicking a team card ONLY previews/highlights it without proceeding
  const handleSelectCard = (teamId: string) => {
    setSelectedTeam(teamId)
    gameAudio.playUiTap('select')
    triggerGameHaptic('light')
  }

  const launchSelectedCampaign = () => {
    if (!selectedTeam) return
    setTheme(selectedTeam)
    gameAudio.playTradeDealSuccess()
    triggerGameHaptic('heavy')

    if (gameMode === 'scratch_inception') {
      const scratchId = `${currentUserId}_${selectedTeam}_scratch`
      const existingScratch =
        campaigns[scratchId]?.userId === currentUserId
          ? campaigns[scratchId]
          : Object.values(campaigns).find(
              c => c.teamId === selectedTeam && c.userId === currentUserId && c.mode === 'scratch_inception'
            )

      if (existingScratch) {
        switchCampaign(existingScratch.id)
        const target =
          existingScratch.currentPhase === 'playing_xi' || existingScratch.currentPhase === 'match'
            ? '/playing-xi'
            : existingScratch.currentPhase === 'mini_auction'
            ? '/auction'
            : '/draft'
        router.push(target)
      } else {
        createScratchCampaign(selectedTeam)
        router.push('/draft')
      }
      return
    }

    const officialId = `${currentUserId}_${selectedTeam}_2027`
    const existingOfficial =
      campaigns[officialId]?.userId === currentUserId
        ? campaigns[officialId]
        : Object.values(campaigns).find(
            c => c.teamId === selectedTeam && c.userId === currentUserId && c.mode !== 'scratch_inception'
          )

    if (existingOfficial) {
      switchCampaign(existingOfficial.id)
      const target =
        existingOfficial.currentPhase === 'playing_xi' || existingOfficial.currentPhase === 'match'
          ? '/playing-xi'
          : existingOfficial.currentPhase === 'mini_auction'
          ? '/auction'
          : existingOfficial.currentPhase === 'retain_release'
          ? '/squad'
          : '/trade'
      router.push(target)
    } else {
      createCampaign(selectedTeam)
      router.push('/trade')
    }
  }

  // Step 2: Bottom Confirm CTA commits mode + franchise (or displays tailored onboarding guide first)
  const handleConfirmProceed = () => {
    if (!selectedTeam) return
    if (pendingOnboardingGuide) {
      setPendingOnboardingGuide(false)
      setShowAutoGuide(true)
      return
    }
    launchSelectedCampaign()
  }

  if (!mounted) return null

  const isScratch = gameMode === 'scratch_inception'

  return (
    <div ref={containerRef} className="min-h-[100dvh] relative overflow-x-hidden touch-pan-y p-3 sm:p-5 pt-[calc(max(env(safe-area-inset-top,0px),12px)+2.8rem)] pb-6 flex flex-col justify-between text-white w-full max-w-full">

      {/* Top Left Back Button */}
      <button
        onClick={() => router.push('/')}
        className="fixed top-[max(env(safe-area-inset-top,0px),14px)] left-[max(env(safe-area-inset-left,0px),14px)] z-40 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 border border-white/20 cursor-pointer shadow-xl backdrop-blur-md"
        title="Return to Home Screen"
      >
        <ArrowLeft size={14} className="text-amber-400" />
        <span>Back</span>
      </button>

      {/* Top Right Mode Guide & Rules Button */}
      <button
        type="button"
        onClick={() => {
          gameAudio.playUiTap('light')
          triggerGameHaptic('light')
          setShowAutoGuide(true)
        }}
        className="fixed top-[max(env(safe-area-inset-top,0px),14px)] right-[max(env(safe-area-inset-right,0px),14px)] z-40 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 active:scale-95 text-amber-300 font-bold text-xs flex items-center gap-1.5 border border-amber-500/30 cursor-pointer shadow-xl backdrop-blur-md"
        title="View Guide & Rules for Selected Mode"
      >
        <BookOpen size={13} className="text-amber-400" />
        <span>Guide &amp; Rules</span>
      </button>

      <div className="relative z-10 max-w-6xl mx-auto w-full text-center">
        
        {/* Header */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] sm:text-xs font-semibold text-gray-300 mb-2 tracking-wider uppercase">
            <Shield size={12} className="text-amber-400" />
            <span>CHOOSE YOUR GAME MODE &amp; FRANCHISE</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mb-1.5">
            SELECT YOUR <span style={{ color: activeTeam?.color || (isScratch ? '#10b981' : '#f59e0b') }} className="transition-colors duration-300">FRANCHISE</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto font-light">
            Pick between official 2026/27 squads or building a new team from scratch via the 3-round Foundation Draft.
          </p>
        </div>

        {/* Mode Selector: Official Squads vs New Team Draft */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-3xl mx-auto mb-3.5 text-left">
          <button
            type="button"
            onClick={() => handleSelectMode('official_season')}
            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
              !isScratch
                ? 'bg-amber-500/15 border-amber-400 shadow-lg ring-1 ring-amber-400/40'
                : 'bg-slate-900/85 border-white/10 hover:border-white/25'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                !isScratch ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-amber-400'
              }`}>
                <Trophy size={17} />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5">
                  <span>Official Squads</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono">₹125 Cr</span>
                </div>
                <div className="text-[10.5px] text-gray-400 truncate">Trade • Retain &amp; Release • Mini-Auction</div>
              </div>
            </div>
            {!isScratch && <Check size={16} className="text-amber-400 shrink-0" />}
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('scratch_inception')}
            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
              isScratch
                ? 'bg-emerald-500/15 border-emerald-400 shadow-lg ring-1 ring-emerald-400/40'
                : 'bg-slate-900/85 border-white/10 hover:border-white/25'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                isScratch ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-emerald-400'
              }`}>
                <Sparkles size={17} />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5">
                  <span>New Team Draft</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono">₹120 Cr</span>
                </div>
                <div className="text-[10.5px] text-gray-400 truncate">No Trade / Retain • 3-Round Draft → Mega Auction</div>
              </div>
            </div>
            {isScratch && <Check size={16} className="text-emerald-400 shrink-0" />}
          </button>
        </div>

        {/* Dynamic Selection Guide & Rules Strip (Updates Live Based on Mode + Franchise Selection) */}
        <div className="mb-4 p-3 rounded-2xl border border-white/10 bg-slate-900/90 max-w-3xl mx-auto text-left flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-black text-white">
              <BookOpen size={13} className={isScratch ? 'text-emerald-400' : 'text-amber-400'} />
              <span>
                {isScratch ? 'New Team Draft Guide & Rules' : 'Official Season Guide & Rules'}
                {activeTeam ? ` • ${activeTeam.short}` : ''}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-200">
                {isScratch ? '₹120 Cr Cap • 0 Retained' : '₹125 Cr Cap • Retained Stars'}
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-200">
                18–25 Squad • Max 8 OS
              </span>
            </div>
          </div>
          <div className="text-[11px] text-gray-300 leading-snug">
            {isScratch
              ? 'No Trade Desk & No Retain/Release: 1. Foundation Draft (pick Icon ₹18 Cr, Marquee ₹14 Cr, Anchor ₹11 Cr) → 2. ₹120 Cr Mega Auction → 3. Pick 12 & Play.'
              : '1. Trade Desk (swap/buy stars) → 2. Retain & Release (reclaim purse) → 3. Mini-Auction → 4. Pick 12 & Play.'}
          </div>
        </div>

        {/* Active Fortress Preview Strip */}
        {activeTeam && activeStadium ? (
          <div className="mb-4 p-3 rounded-2xl border border-white/10 bg-slate-900/90 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-left transition-all duration-300">
            <div className="flex items-center gap-3.5">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center border p-1 shrink-0"
                style={{
                  backgroundColor: `${activeTeam.color}20`,
                  borderColor: `${activeTeam.color}60`,
                }}
              >
                <TeamLogo teamId={activeTeam.id} size={32} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-xl font-bold text-white">{activeTeam.name}</span>
                  <span className="text-xs px-2 py-0.5 rounded font-bold text-black" style={{ backgroundColor: activeTeam.color }}>
                    {activeTeam.short}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                  <MapPin size={12} className="text-amber-400" />
                  <span>{activeStadium.name} ({activeStadium.city})</span>
                  <span>•</span>
                  <span className="text-amber-400 font-semibold">{activeStadium.soilType}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono shrink-0">
              <div>
                <span className="text-gray-500 block text-[10px]">CAPACITY</span>
                <span className="text-white font-bold">{activeStadium.capacity}</span>
              </div>
              <div>
                <span className="text-gray-500 block text-[10px]">PAR SCORE</span>
                <span className="text-emerald-400 font-bold">{activeStadium.avgFirstInnings}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-4 p-3 rounded-2xl border border-white/10 bg-slate-900/80 max-w-3xl mx-auto text-center text-xs text-gray-400 font-mono">
            Tap any franchise below to inspect its home ground, then confirm at the bottom to start.
          </div>
        )}

        {/* 10 Franchises Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {teams.map((team) => {
            const isSelected = selectedTeam === team.id
            const stadium = STADIUMS[team.id] || STADIUMS.rcb
            const existingCampaign = Object.values(campaigns).find(
              c =>
                c.teamId === team.id &&
                c.userId === currentUserId &&
                (isScratch ? c.mode === 'scratch_inception' : c.mode !== 'scratch_inception')
            )

            return (
              <div
                key={team.id}
                onMouseEnter={() => setHoveredTeam(team.id)}
                onMouseLeave={() => setHoveredTeam(null)}
                onClick={() => handleSelectCard(team.id)}
                className={`gsap-team-card relative p-3 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left flex flex-col justify-between group hover:-translate-y-1 game-tap ${
                  isSelected
                    ? 'bg-slate-800 shadow-2xl scale-[1.02]'
                    : 'border-white/10 bg-slate-900/90 hover:border-white/30 hover:bg-slate-800/80'
                }`}
                style={{
                  boxShadow: isSelected ? `0 10px 30px -10px ${team.color}80` : 'none',
                  borderColor: isSelected ? team.color : undefined,
                }}
              >
                {/* Active Selection Checkmark Badge */}
                {isSelected && (
                  <div
                    className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-black z-20 shadow-lg"
                    style={{ backgroundColor: team.color }}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                )}

                <div>
                  {/* Top Icon & Short code */}
                  <div className="flex items-center justify-between mb-2">
                    <TeamLogo teamId={team.id} size={28} />
                    <div className="flex items-center gap-1">
                      {existingCampaign && (
                        <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[8px] font-black uppercase border border-amber-500/40">
                          {existingCampaign.currentPhase.replace('_', ' ')}
                        </span>
                      )}
                      <span 
                        className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider"
                        style={{
                          backgroundColor: `${team.color}25`,
                          color: team.color,
                          border: `1px solid ${team.color}50`
                        }}
                      >
                        {team.short}
                      </span>
                    </div>
                  </div>

                  {/* Team Name */}
                  <h3 className="font-bold text-sm text-white leading-tight mb-1 group-hover:text-amber-300 transition-colors">
                    {team.name}
                  </h3>

                  {/* Honors */}
                  <div className="text-[11px] font-medium text-gray-400 mb-3 flex items-center gap-1">
                    <Trophy size={11} className="text-amber-400" />
                    {team.titles}
                  </div>
                </div>

                {/* Stadium Fortress Footnote */}
                <div className="pt-2.5 border-t border-white/5 text-[11px] text-gray-400">
                  <div className="flex items-center gap-1 text-gray-300 font-semibold truncate">
                    <MapPin size={10} className="text-emerald-400 shrink-0" />
                    <span className="truncate">{stadium.shortName}</span>
                  </div>
                  <div className="text-[10px] text-gray-500 mt-0.5 truncate">
                    {stadium.soilType} • {stadium.capacity}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Enter Squad War Room or New Team Draft Button */}
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            disabled={!confirmedTeam}
            onClick={handleConfirmProceed}
            className={`px-10 py-3.5 rounded-2xl font-display text-base sm:text-lg font-bold tracking-wider flex items-center gap-3 game-tap shadow-2xl ${
              confirmedTeam
                ? 'text-black cursor-pointer'
                : 'bg-slate-800 text-gray-500 border border-white/10 cursor-not-allowed'
            }`}
            style={confirmedTeam ? {
              backgroundColor: confirmedTeam.color,
              boxShadow: `0 10px 30px ${confirmedTeam.color}55`,
            } : undefined}
          >
            <span>
              {confirmedTeam
                ? isScratch
                  ? `CONFIRM & ENTER DRAFT (${confirmedTeam.short})`
                  : `CONFIRM & MANAGE ${confirmedTeam.short}`
                : 'SELECT A FRANCHISE TO CONTINUE'}
            </span>
            <ArrowRight size={20} />
          </button>
        </div>

      </div>

      <div />

      <GamerOnboardingModal
        isOpen={showAutoGuide}
        mode={gameMode}
        teamName={confirmedTeam?.name || activeTeam?.name}
        teamShort={confirmedTeam?.short || activeTeam?.short}
        teamColor={confirmedTeam?.color || activeTeam?.color}
        onClose={() => setShowAutoGuide(false)}
        onCompleteToTeamSelect={() => {
          setShowAutoGuide(false)
          if (confirmedTeam) {
            launchSelectedCampaign()
          }
        }}
      />
    </div>
  )
}
