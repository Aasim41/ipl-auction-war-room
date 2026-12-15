'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Check, Sparkles, Trophy, User } from 'lucide-react'
import { useCampaignStore } from '../../store/useCampaignStore'
import { OnboardingAuthModal } from '../../components/OnboardingAuthModal'
import { gameAudio, triggerGameHaptic } from '../../lib/gameAudioAndHaptics'

type GameMode = 'official_season' | 'scratch_inception'

export default function SelectModePage() {
  const router = useRouter()
  const { currentUser } = useCampaignStore()

  const [mounted, setMounted] = useState(false)
  const [selectedMode, setSelectedMode] = useState<GameMode>('official_season')
  const [showAuthModal, setShowAuthModal] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      const saved =
        sessionStorage.getItem('auctionxi_game_mode_selected') ||
        localStorage.getItem('auctionxi_preferred_game_mode')
      if (saved === 'scratch_inception' || saved === 'official_season') {
        setSelectedMode(saved)
      }
    }
  }, [])

  const handleChooseCard = (mode: GameMode) => {
    setSelectedMode(mode)
    gameAudio.playUiTap('select')
    triggerGameHaptic('light')
  }

  const handleContinue = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auctionxi_preferred_game_mode', selectedMode)
      sessionStorage.setItem('auctionxi_game_mode_selected', selectedMode)
    }
    gameAudio.playUiTap('medium')
    triggerGameHaptic('medium')
    router.push('/select-team')
  }

  if (!mounted) return <div className="min-h-screen bg-slate-950" />

  const isScratch = selectedMode === 'scratch_inception'

  return (
    <div className="min-h-[100dvh] relative overflow-x-hidden flex flex-col justify-between p-4 sm:p-6 pt-[max(env(safe-area-inset-top,0px),18px)] pb-[max(env(safe-area-inset-bottom,0px),20px)] text-white bg-slate-950 select-none">
      {/* Top Bar: App Title & Account Switcher */}
      <header className="max-w-3xl w-full mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src="/ipl-manager-logo.png"
            alt="IPL Manager Logo"
            className="w-10 h-10 object-contain drop-shadow-[0_4px_10px_rgba(245,158,11,0.35)] shrink-0"
          />
          <span className="font-display text-sm sm:text-base font-black tracking-wide text-white">
            IPL Manager
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            gameAudio.playUiTap('light')
            triggerGameHaptic('light')
            setShowAuthModal(true)
          }}
          className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/15 flex items-center gap-1.5 text-xs font-bold text-gray-200 cursor-pointer active:scale-95 transition-all"
          title="Accounts & Saves"
        >
          <User size={13} className="text-amber-400 shrink-0" />
          <span className="truncate max-w-[96px] text-amber-300">{currentUser?.gamerTag}</span>
        </button>
      </header>

      {/* Center Content: Minimal Two-Mode Choice */}
      <main className="max-w-3xl w-full mx-auto my-auto py-6 flex flex-col gap-5">
        <div className="text-center space-y-1.5">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-gray-300">
            Step 1 of 2
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-black tracking-tight text-white">
            Choose Game Mode
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto">
            Pick how you want to start your team.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Official Squads */}
          <button
            type="button"
            onClick={() => handleChooseCard('official_season')}
            className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 game-tap ${
              !isScratch
                ? 'bg-slate-900 border-amber-400 shadow-lg ring-1 ring-amber-400/40'
                : 'bg-slate-900/60 border-white/10 hover:border-white/25'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    !isScratch ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-amber-400'
                  }`}
                >
                  <Trophy size={19} />
                </div>
                {!isScratch && (
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-display text-lg font-black text-white">Official Squads</h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold">
                    ₹125 Cr
                  </span>
                </div>
                <p className="text-xs text-gray-300 mt-1.5 leading-relaxed">
                  Play with real team squads. Swap players, release extras, and bid in a Mini-Auction.
                </p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-white/10 text-[11px] text-amber-300/90 font-medium">
              Trade → Retain → Mini-Auction → Matchday
            </div>
          </button>

          {/* New Team Draft */}
          <button
            type="button"
            onClick={() => handleChooseCard('scratch_inception')}
            className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 game-tap ${
              isScratch
                ? 'bg-slate-900 border-emerald-400 shadow-lg ring-1 ring-emerald-400/40'
                : 'bg-slate-900/60 border-white/10 hover:border-white/25'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isScratch ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-emerald-400'
                  }`}
                >
                  <Sparkles size={19} />
                </div>
                {isScratch && (
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-display text-lg font-black text-white">New Team Draft</h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                    ₹120 Cr
                  </span>
                </div>
                <p className="text-xs text-gray-300 mt-1.5 leading-relaxed">
                  All teams start empty. Draft 3 star players first, then build your squad from scratch.
                </p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-white/10 text-[11px] text-emerald-300/90 font-medium">
              3-Pick Draft → Mega Auction → Matchday
            </div>
          </button>
        </div>
      </main>

      {/* Bottom Continue CTA */}
      <footer className="max-w-3xl w-full mx-auto flex justify-center">
        <button
          type="button"
          onClick={handleContinue}
          className={`w-full sm:w-auto px-8 py-3.5 rounded-2xl font-display text-sm sm:text-base font-bold tracking-wide flex items-center justify-center gap-2 shadow-2xl cursor-pointer transition-all game-tap ${
            isScratch
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/30'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30'
          }`}
        >
          <span>Continue to Team Selection</span>
          <ArrowRight size={17} />
        </button>
      </footer>

      <OnboardingAuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialTab="switch"
      />
    </div>
  )
}
