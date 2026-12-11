'use client'

import React from 'react'

/**
 * Neutral Obsidian Graphite Backdrop across all 4 game screens.
 * Designed so none of the 10 IPL franchise colors ever camouflage with the UI surface.
 */
export function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255, 255, 255, 0.045) 0%, transparent 65%), linear-gradient(180deg, #101219 0%, #0a0b10 55%, #06070a 100%)'
      }}
      aria-hidden="true"
    />
  )
}
