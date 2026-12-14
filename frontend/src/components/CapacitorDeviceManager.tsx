'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { lockOrientation } from '../lib/orientationManager'
import { setupNotificationChannels, scheduleRandomDailyNotifications } from '../lib/notificationService'
import { triggerGameHaptic } from '../lib/gameAudioAndHaptics'

export function CapacitorDeviceManager() {
  const router = useRouter()
  const pathname = usePathname()
  const lastBackPressRef = useRef<number>(0)
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [showExitToast, setShowExitToast] = useState(false)

  useEffect(() => {
    // 1. Maintain Portrait orientation across franchise dashboard and simulation arena
    lockOrientation('portrait')

    // 2. Initialize native push notification channel and schedule random IPL alerts to the phone
    const initNotifications = async () => {
      try {
        await setupNotificationChannels()
        await scheduleRandomDailyNotifications()
      } catch (e) {
        console.warn('[CapacitorDeviceManager] Notification scheduling error:', e)
      }
    }
    initNotifications()

    // 3. Root exit paths require 2 presses/swipes of phone back button within 2 seconds
    const isExitRootPath = (path: string) =>
      path === '/' || path === '/select-mode' || path === '/playing-xi'

    const promptOrAllowExit = (onConfirmedExit: () => void) => {
      const now = Date.now()
      if (now - lastBackPressRef.current < 2000) {
        if (exitTimerRef.current) clearTimeout(exitTimerRef.current)
        setShowExitToast(false)
        lastBackPressRef.current = 0
        onConfirmedExit()
        return true
      }

      lastBackPressRef.current = now
      triggerGameHaptic('light')
      setShowExitToast(true)
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current)
      exitTimerRef.current = setTimeout(() => {
        setShowExitToast(false)
      }, 2000)
      return false
    }

    // 4. Web / Mobile Browser hardware back button & edge-swipe guard
    let pushGuardActive = false
    if (typeof window !== 'undefined' && isExitRootPath(window.location.pathname)) {
      if (!window.history.state?.__iplManagerExitGuard) {
        window.history.pushState({ ...window.history.state, __iplManagerExitGuard: true }, '')
      }
      pushGuardActive = true
    }

    const handlePopState = () => {
      const currentPath = window.location.pathname
      if (!isExitRootPath(currentPath)) return

      const exited = promptOrAllowExit(() => {
        // Allow actual back navigation out of app on second press within 2s
        window.history.back()
      })
      if (!exited) {
        // Re-arm guard so user must swipe/press back a second time to exit
        window.history.pushState({ ...window.history.state, __iplManagerExitGuard: true }, '')
      }
    }

    window.addEventListener('popstate', handlePopState)

    // 5. Native Capacitor Android Lifecycle & Hardware Back Button listener
    let backListenerHandle: any = null
    let appStateListenerHandle: any = null

    const setupAppListeners = async () => {
      try {
        const { App: CapApp } = await import('@capacitor/app')

        appStateListenerHandle = await CapApp.addListener('appStateChange', (state) => {
          if (!state.isActive) {
            scheduleRandomDailyNotifications()
          }
        })

        backListenerHandle = await CapApp.addListener('backButton', ({ canGoBack }) => {
          const currentPath = window.location.pathname
          if (isExitRootPath(currentPath) || !canGoBack) {
            promptOrAllowExit(() => {
              CapApp.exitApp()
            })
          } else if (currentPath === '/trophies' || currentPath === '/stats' || currentPath === '/win-prob' || currentPath === '/hub') {
            router.push('/playing-xi')
          } else if (currentPath === '/auction') {
            let isScratch = false
            try {
              const raw = localStorage.getItem('auctionxi-user-campaign-v3')
              if (raw) {
                const parsed = JSON.parse(raw)
                const activeId = parsed?.state?.activeCampaignId
                isScratch = parsed?.state?.campaigns?.[activeId]?.mode === 'scratch_inception'
              }
            } catch {}
            router.push(isScratch ? '/draft' : '/squad')
          } else if (currentPath === '/select-team') {
            router.push('/select-mode')
          } else if (currentPath === '/draft') {
            router.push('/select-team')
          } else if (currentPath === '/squad') {
            router.push('/trade')
          } else if (currentPath === '/trade') {
            router.push('/select-team')
          } else {
            window.history.back()
          }
        })
      } catch {
        // Web / PWA fallback relies on popstate guard above
      }
    }
    setupAppListeners()

    return () => {
      window.removeEventListener('popstate', handlePopState)
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current)
      if (backListenerHandle && typeof backListenerHandle.remove === 'function') {
        backListenerHandle.remove()
      }
      if (appStateListenerHandle && typeof appStateListenerHandle.remove === 'function') {
        appStateListenerHandle.remove()
      }
      void pushGuardActive
    }
  }, [router, pathname])

  if (!showExitToast) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[10000] px-4 py-2 rounded-full bg-slate-900/95 border border-amber-400/50 text-white text-xs font-semibold shadow-2xl backdrop-blur-md pointer-events-none animate-fade-up whitespace-nowrap">
      Press or swipe back again to exit IPL Manager
    </div>
  )
}
