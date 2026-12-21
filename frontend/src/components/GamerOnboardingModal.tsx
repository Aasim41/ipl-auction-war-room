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
    title: 'Swap & Keep Players',
    desc: 'Trade players with other teams, or let pricey players go to save budget.',
    icon: ArrowLeftRight,
    accent: 'text-sky-400 bg-sky-500/15 border-sky-500/30'
  },
  {
    step: '02',
    title: 'Buy New Players',
    desc: 'Bid in the auction until you have 18 to 25 players (max 8 Overseas).',
    icon: Gavel,
    accent: 'text-amber-400 bg-amber-500/15 border-amber-500/30'
  },
  {
    step: '03',
    title: 'Pick 12 & Play',
    desc: 'Choose 11 starters and 1 backup sub before each match.',
    icon: Swords,
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
  },
  {
    step: '04',
    title: 'Win the Cup',
    desc: 'Finish in the Top 4, win the Playoffs, and lift the IPL Trophy!',
    icon: Trophy,
    accent: 'text-rose-400 bg-rose-500/15 border-rose-500/30'
  }
]

const SCRATCH_GUIDE_CARDS = [
  {
    step: '01',
    title: 'Pick 3 Star Players',
    desc: 'Every team starts empty with ₹120 Cr. Pick 3 stars to start your team.',
    icon: ArrowLeftRight,
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
  },
  {
    step: '02',
    title: 'Big Team Auction',
    desc: 'Bid against 9 teams with your remaining money to reach 18–25 players.',
    icon: Gavel,
    accent: 'text-sky-400 bg-sky-500/15 border-sky-500/30'
  },
  {
    step: '03',
    title: 'Pick 12 & Play',
    desc: 'Choose 11 starters and 1 backup sub before each match.',
    icon: Swords,
    accent: 'text-amber-400 bg-amber-500/15 border-amber-500/30'
  },
  {
    step: '04',
    title: 'Win the Cup',
    desc: 'Finish in the Top 4, win the Playoffs, and lift the IPL Trophy!',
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
    ? ['₹120 Cr Budget', 'No Swaps Needed', 'Pick 3 Stars First', '18–25 Players • Max 8 Overseas']
    : ['₹125 Cr Budget', 'Real Team Squads', 'Swap & Keep Players', '18–25 Players • Max 8 Overseas']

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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/80 select-none">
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
                <h2 className="text-base font-black font-display text-white">
                  How to Play
                </h2>
                {teamShort && (
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-black text-slate-950 shrink-0"
                    style={{ backgroundColor: teamColor || '#f59e0b' }}
                  >
                    {teamShort}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 truncate">
                {teamName ? `${teamName} • ` : ''}
                {isScratch ? '3 simple steps to win the cup' : '4 simple steps to win the cup'}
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
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer game-tap shrink-0"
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
                    <span className="text-[11px] font-mono text-amber-300">{card.step}</span>
                    <span>{card.title}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-snug mt-0.5">
                    {card.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mode Rules Chips */}
        <div className="mb-4 p-2.5 rounded-xl bg-slate-900/80 border border-white/10">
          <div className="text-[11px] font-bold text-slate-200 mb-1.5">
            Team Rules (At least 2 Keepers • 5 Bowlers • 5 Batters)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {rulesSummary.map((rule) => (
              <span
                key={rule}
                className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold text-slate-100"
              >
                {rule}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleFinish}
          className={`w-full py-3 rounded-xl font-black text-sm uppercase tracking-wide flex items-center justify-center gap-1.5 cursor-pointer game-tap ${
            isScratch
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
          }`}
        >
          <span>{isScratch ? 'Start Picking Stars' : "Got It, Let's Play!"}</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}
