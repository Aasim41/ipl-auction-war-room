'use client'

import React, { useMemo } from 'react'
import { usePathname } from 'next/navigation'
import { useStore } from '../store/useStore'
import { useCampaignStore } from '../store/useCampaignStore'
import { getTeamTheme } from '../data/teamThemes'

export function AmbientBackground() {
  const pathname = usePathname()
  const storeTheme = useStore((state) => state.theme)
  const activeCampaign = useCampaignStore((state) => {
    const activeId = state.activeCampaignId
    return activeId ? state.campaigns[activeId] : null
  })

  // If on home ('/'), allow immediate preview of whatever team tab the user clicked in storeTheme
  // On all other pages (e.g. playing-xi, auction, match), prioritize the active campaign's team
  const currentTeamId = useMemo(() => {
    if (pathname === '/' || !activeCampaign?.teamId) {
      return (storeTheme || activeCampaign?.teamId || 'rcb').toLowerCase()
    }
    return (activeCampaign.teamId || storeTheme || 'rcb').toLowerCase()
  }, [pathname, storeTheme, activeCampaign?.teamId])

  const t = getTeamTheme(currentTeamId)

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-700 ease-out"
      style={{ backgroundColor: t.bgDeep }}
      aria-hidden="true"
    >
      {/* Stadium Pitch Ground */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none transition-all duration-700 ease-out"
        style={{
          backgroundImage: `url('/stadium-pitch-ground.jpg')`,
          filter: 'brightness(0.62) contrast(1.08)',
        }}
      />

      {/* Clean Franchise Scrim for Legibility (No glowing blobs or dot grids) */}
      <div 
        className="absolute inset-0 transition-all duration-700 ease-out pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${t.bgDeep}e8 0%, rgba(3, 7, 18, 0.55) 35%, rgba(3, 7, 18, 0.72) 75%, #030712fa 100%)`
        }}
      />
    </div>
  )
}
