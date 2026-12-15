'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, User } from 'lucide-react'
import { useStore } from '../store/useStore'
import { useCampaignStore } from '../store/useCampaignStore'
import { OnboardingAuthModal } from '../components/OnboardingAuthModal'
import { GameLoadingScreen } from '../components/GameLoadingScreen'
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics'

function resolveActiveCampaignUrl(activeCamp: any): string {
  const isPlayingStage =
    activeCamp?.currentPhase === 'playing_xi' ||
    activeCamp?.currentPhase === 'match' ||
    Boolean(activeCamp?.schedule && activeCamp.schedule.some((f: any) => f.status === 'COMPLETED'))

  if (isPlayingStage) return '/playing-xi'
  if (activeCamp?.currentPhase === 'mini_auction') return '/auction'
  if (activeCamp?.mode === 'scratch_inception' || activeCamp?.currentPhase === 'draft') return '/draft'
  if (activeCamp?.currentPhase === 'retain_release') return '/squad'
  return '/trade'
}

export default function EntrySplashPage() {
  const router = useRouter()
  const { setTheme } = useStore()
  const { getActiveCampaign, currentUser } = useCampaignStore()

  const [mounted, setMounted] = useState(false)
  const [showLoading, setShowLoading] = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authModalTab, setAuthModalTab] = useState<'profile' | 'saves' | 'create' | 'switch'>('create')

  const getHydratedActiveCampaign = () => {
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
            const sorted = (Object.values(camps) as any[]).sort(
              (a: any, b: any) => new Date(b.lastSaved).getTime() - new Date(a.lastSaved).getTime()
            )
            activeCamp = sorted[0]
          }
        }
      } catch {}
    }
    return activeCamp
  }

  const routeAfterLoading = () => {
    const activeCamp = getHydratedActiveCampaign()
    const isSeasonDone = activeCamp?.schedule?.length
      ? activeCamp.schedule.every((f: any) => f.status === 'COMPLETED')
      : false

    if (activeCamp && !isSeasonDone) {
      setTheme(activeCamp.teamId)
      router.replace(resolveActiveCampaignUrl(activeCamp))
      return
    }

    if (!currentUser.isCustom) {
      setAuthModalTab('create')
      setShowAuthModal(true)
      return
    }

    router.replace('/select-mode')
  }

  useEffect(() => {
    setMounted(true)

    const hasSessionLoaded =
      typeof window !== 'undefined' ? sessionStorage.getItem('auctionxi_session_loaded') : null

    if (hasSessionLoaded) {
      setShowLoading(false)
      routeAfterLoading()
    } else {
      setShowLoading(true)
    }
  }, [])

  if (!mounted) {
    return <div className="min-h-screen bg-slate-950" />
  }

  return (
    <div className="min-h-[100dvh] bg-slate-950 text-white flex flex-col items-center justify-center p-4 select-none">
      {showLoading && (
        <GameLoadingScreen
          onComplete={() => {
            setShowLoading(false)
            if (typeof window !== 'undefined') {
              sessionStorage.setItem('auctionxi_session_loaded', 'true')
              localStorage.setItem('auctionxi_boot_complete', 'true')
            }
            routeAfterLoading()
          }}
        />
      )}

      {!showLoading && (
        <div className="max-w-sm w-full text-center space-y-5">
          <img
            src="/ipl-manager-logo.png"
            alt="IPL Manager Logo"
            className="w-28 h-28 mx-auto object-contain drop-shadow-[0_10px_24px_rgba(245,158,11,0.38)]"
          />
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-black tracking-tight text-white">IPL Manager</h1>
            <p className="text-xs text-gray-400">
              {!currentUser.isCustom
                ? 'Create your manager profile to continue.'
                : 'Entering Game Mode selection...'}
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            {!currentUser.isCustom && (
              <button
                type="button"
                onClick={() => {
                  gameAudio.playUiTap('select')
                  triggerGameHaptic('light')
                  setAuthModalTab('create')
                  setShowAuthModal(true)
                }}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <User size={14} />
                <span>Create Manager Profile</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                gameAudio.playUiTap('medium')
                triggerGameHaptic('light')
                router.push('/select-mode')
              }}
              className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Choose Game Mode</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      <OnboardingAuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialTab={authModalTab}
      />
    </div>
  )
}
