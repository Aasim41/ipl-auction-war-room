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
}

const GUIDE_CARDS = [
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

export function GamerOnboardingModal({
  isOpen,
  onClose,
  onCompleteToTeamSelect
}: GamerOnboardingModalProps) {
  if (!isOpen) return null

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
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <BookOpen size={15} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black font-display text-white">
                How To Play
              </h2>
              <p className="text-[11px] text-gray-400">4 quick steps to win the title</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              gameAudio.playUiTap('light')
              triggerGameHaptic('light')
              onClose()
            }}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer game-tap"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* 4 Minimal Small Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
          {GUIDE_CARDS.map((card, idx) => {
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

        <button
          type="button"
          onClick={handleFinish}
          className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer game-tap"
        >
          <span>Got It, Let&apos;s Play</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
