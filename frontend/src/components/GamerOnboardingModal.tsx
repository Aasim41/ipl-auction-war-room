'use client'

import React from 'react'
import {
  ArrowLeftRight,
  Gavel,
  Swords,
  Trophy,
  ArrowRight,
  X,
  BookOpen
} from 'lucide-react'
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics'

interface GamerOnboardingModalProps {
  isOpen: boolean
  onClose: () => void
  onCompleteToTeamSelect?: () => void
  mode?: 'official_season' | 'scratch_inception'
  teamName?: string
  teamShort?: string
  teamColor?: string
}

const OFFICIAL_GUIDE_CARDS = [
  {
    step: '01',
    title: 'Trade & Retain',
    desc: 'Swap players with rivals & release pricey stars to free auction purse.',
    icon: ArrowLeftRight,
    accent: 'text-sky-400 bg-sky-500/15 border-sky-500/30'
  },
  {
    step: '02',
    title: 'Mini Auction',
    desc: 'Bid smart to build an 18–25 player squad (max 8 Overseas, ₹125 Cr cap).',
    icon: Gavel,
    accent: 'text-amber-400 bg-amber-500/15 border-amber-500/30'
  },
  {
    step: '03',
    title: 'Select 12 & Play',
    desc: 'Pick your Playing XI + Impact Sub before kickoff & call match tactics.',
    icon: Swords,
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
  },
  {
    step: '04',
    title: 'Playoffs & Trophy',
    desc: 'Finish Top 4 after 70 league games and win the Final to lift the cup.',
    icon: Trophy,
    accent: 'text-rose-400 bg-rose-500/15 border-rose-500/30'
  }
]

const SCRATCH_GUIDE_CARDS = [
  {
    step: '01',
    title: 'Foundation Draft',
    desc: 'Start with 0 players & ₹120 Cr. Pick 1 Icon (₹18 Cr), 1 Marquee (₹14 Cr) & 1 Anchor (₹11 Cr).',
    icon: ArrowLeftRight,
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
  },
  {
    step: '02',
    title: '₹120 Cr Mega Auction',
    desc: 'Outbid 9 rivals with empty rosters to build a full 18–25 squad (~₹77 Cr remaining).',
    icon: Gavel,
    accent: 'text-sky-400 bg-sky-500/15 border-sky-500/30'
  },
  {
    step: '03',
    title: 'Select 12 & Play',
    desc: 'Pick your Playing XI + Impact Sub before kickoff & call match tactics.',
    icon: Swords,
    accent: 'text-amber-400 bg-amber-500/15 border-amber-500/30'
  },
  {
    step: '04',
    title: 'Playoffs & Trophy',
    desc: 'Finish Top 4 after 70 league games and win the Final to lift the cup.',
    icon: Trophy,
    accent: 'text-rose-400 bg-rose-500/15 border-rose-500/30'
  }
]

export function GamerOnboardingModal({
  isOpen,
  onClose,
  onCompleteToTeamSelect,
  mode = 'official_season',
  teamName,
  teamShort,
  teamColor
}: GamerOnboardingModalProps) {
  if (!isOpen) return null

  const isScratch = mode === 'scratch_inception'
  const cards = isScratch ? SCRATCH_GUIDE_CARDS : OFFICIAL_GUIDE_CARDS
  const rulesSummary = isScratch
    ? ['₹120.0 Cr Cap', 'No Trade / No Retain Needed', '3 Draft Picks (-₹43 Cr)', '18–25 Squad • Max 8 OS']
    : ['₹125.0 Cr Cap', 'Official 2026/27 Squads', 'Trade + Retain Refunds', '18–25 Squad • Max 8 OS']

  const handleFinish = () => {
    gameAudio.playTradeDealSuccess()
    triggerGameHaptic('medium')
    if (onCompleteToTeamSelect) {
      onCompleteToTeamSelect()
    } else {
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-lg bg-slate-950 border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl text-white animate-scale-in">
        {/* Minimal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
              isScratch
                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
            }`}>
              <BookOpen size={15} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-black font-display text-white">
                  {isScratch ? 'New Team Draft Guide' : 'Official Season Guide'}
                </h2>
                {teamShort && (
                  <span
                    className="px-1.5 py-0.5 rounded text-[9px] font-black text-slate-950 shrink-0"
                    style={{ backgroundColor: teamColor || '#f59e0b' }}
                  >
                    {teamShort}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-400 truncate">
                {teamName ? `${teamName} • ` : ''}
                {isScratch ? 'Build from scratch in 3 phases' : '4 steps from trade desk to trophy'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              gameAudio.playUiTap('light')
              triggerGameHaptic('light')
              onClose()
            }}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer game-tap shrink-0"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* 4 Minimal Small Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
          {cards.map((card, idx) => {
            const Icon = card.icon
            return (
              <div
                key={card.step}
                style={{ animationDelay: `${idx * 60}ms` }}
                className="p-3 rounded-xl bg-slate-900/90 border border-white/10 flex items-start gap-2.5 animate-card-deal"
              >
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${card.accent}`}>
                  <Icon size={15} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-black text-white flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-gray-400">{card.step}</span>
                    <span>{card.title}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-snug mt-0.5">
                    {card.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mode Rules Chips */}
        <div className="mb-4 p-2.5 rounded-xl bg-slate-900/80 border border-white/10">
          <div className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-gray-400 mb-1.5">
            {isScratch ? 'New Team Draft Rules' : 'Official Squad Rules'} (Min 2 WK • 5 Bowl • 5 Bat)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {rulesSummary.map((rule) => (
              <span
                key={rule}
                className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-gray-200"
              >
                {rule}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleFinish}
          className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer game-tap ${
            isScratch
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
          }`}
        >
          <span>{isScratch ? 'Got It, Enter Draft' : "Got It, Let's Play"}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
