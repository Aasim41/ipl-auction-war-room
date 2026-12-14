'use client'

import { useEffect, useCallback, useMemo } from 'react'
import { useStore } from '../store/useStore'
import { IPL_FRANCHISES, RELEASED_AUCTION_POOL } from '../data/franchises'
import { EXTRA_DB_PLAYERS } from '../data/dbPlayersPool'
import { UPCOMING_AUCTION_2027_POOL } from '../data/upcomingAuction2027'
import { getPlayerCareerStats } from '../data/playerStatsDB'
import { getDetailedPlayerRole } from './bowlerClassification'

export interface Player {
  player_id: string
  name: string
  role: string
  specific_role?: string
  team_name?: string
  nationality: string
  is_overseas: boolean
  base_price: number
  predicted_price: number
  Power_Index: number
  is_retained?: boolean
  capped_status?: string
  seasons_played?: number
  batting_sr?: number | null
  batting_avg?: number | null
  bowling_econ?: number | null
  bowling_wpm?: number | null
  statsSummary?: string
}

let CACHED_BUNDLED_POOL: Player[] | null = null

// Generate complete offline master player pool (cached once in memory)
export function getBundledPlayerPool(): Player[] {
  if (CACHED_BUNDLED_POOL) return CACHED_BUNDLED_POOL
  const all: Player[] = []
  const seen = new Set<string>()
  const seenStatsRefs = new Set<object>()
  const registerAdded = (rawName: string) => {
    const lower = rawName.trim().toLowerCase()
    if (seen.has(lower)) return false
    const stRef = getPlayerCareerStats(rawName)
    if (stRef && !stRef.uncappedProspect && seenStatsRefs.has(stRef)) return false
    seen.add(lower)
    if (stRef && !stRef.uncappedProspect) seenStatsRefs.add(stRef)
    return true
  }

  // 1. Add all players from all 10 franchise rosters
  Object.values(IPL_FRANCHISES).forEach((franchise) => {
    franchise.squad2026.forEach((p, idx) => {
      if (registerAdded(p.name)) {
        const pi = Number(p.Power_Index) || 80
        const career = getPlayerCareerStats(p.name)
        const s26 = career?.ipl2026
        const bat = career?.batting
        const bowl = career?.bowling
        const seasons = career?.seasons ?? (p.is_uncapped ? 1 : 5)
        const matchesEst = Math.max(1, bat?.inns || bowl?.inns || s26?.mat || 1)
        all.push({
          player_id: p.player_id || `${franchise.id}_${idx + 1}`,
          name: p.name,
          role: p.role,
          specific_role: getDetailedPlayerRole(p),
          team_name: franchise.short,
          nationality: p.nationality,
          is_overseas: p.is_overseas,
          base_price: p.price,
          predicted_price: p.price,
          Power_Index: pi,
          is_retained: true,
          capped_status: p.is_uncapped ? 'Uncapped' : 'Capped',
          seasons_played: seasons,
          batting_sr: bat ? bat.sr : s26?.batSr ?? null,
          batting_avg: bat ? bat.avg : s26?.batAvg ?? null,
          bowling_econ: bowl ? bowl.econ : s26?.econ ?? null,
          bowling_wpm: bowl ? Number((bowl.wkts / matchesEst).toFixed(2)) : s26?.wkts !== undefined ? Number((s26.wkts / Math.max(1, s26.mat)).toFixed(2)) : null,
          statsSummary: p.statsSummary
        })
      }
    })
  })

  // 2. Add all released marquee stars
  RELEASED_AUCTION_POOL.forEach((p, idx) => {
    if (registerAdded(p.name)) {
      const pi = Number(p.powerIndex) || 85
      const career = getPlayerCareerStats(p.name)
      const s26 = career?.ipl2026
      const bat = career?.batting
      const bowl = career?.bowling
      const matchesEst = Math.max(1, bat?.inns || bowl?.inns || s26?.mat || 1)
      all.push({
        player_id: `rel_${idx + 1}`,
        name: p.name,
        role: p.role,
        specific_role: getDetailedPlayerRole(p),
        team_name: p.formerTeam || 'Auction Pool',
        nationality: p.is_overseas ? 'Overseas' : 'Indian',
        is_overseas: p.is_overseas,
        base_price: p.basePrice || 2.0,
        predicted_price: p.predictedAuctionPrice || 5.0,
        Power_Index: pi,
        is_retained: false,
        capped_status: 'Capped',
        seasons_played: career?.seasons ?? 4,
        batting_sr: bat ? bat.sr : s26?.batSr ?? null,
        batting_avg: bat ? bat.avg : s26?.batAvg ?? null,
        bowling_econ: bowl ? bowl.econ : s26?.econ ?? null,
        bowling_wpm: bowl ? Number((bowl.wkts / matchesEst).toFixed(2)) : s26?.wkts !== undefined ? Number((s26.wkts / Math.max(1, s26.mat)).toFixed(2)) : null,
        statsSummary: p.reason
      })
    }
  })

  // 2b. Add Official Upcoming 282-Player IPL 2027 Auction List
  UPCOMING_AUCTION_2027_POOL.forEach((p) => {
    if (registerAdded(p.name)) {
      const pi = Number(p.powerIndex) || 75
      const career = getPlayerCareerStats(p.name)
      const s26 = career?.ipl2026
      const bat = career?.batting
      const bowl = career?.bowling
      const matchesEst = Math.max(1, bat?.inns || bowl?.inns || s26?.mat || 1)
      all.push({
        player_id: `ipl2027_${p.sr}`,
        name: p.name,
        role: p.role,
        specific_role: getDetailedPlayerRole({ name: p.name, role: p.role, bowlingStyle: p.bowlingStyle, statsSummary: p.statsSummary }),
        team_name: p.formerTeam || 'Auction Pool',
        nationality: p.nationality,
        is_overseas: p.is_overseas,
        base_price: p.basePrice,
        predicted_price: p.basePrice,
        Power_Index: pi,
        is_retained: false,
        capped_status: p.cua,
        seasons_played: career?.seasons ?? (p.iplCaps > 0 ? 1 : 0),
        batting_sr: bat ? bat.sr : s26?.batSr ?? null,
        batting_avg: bat ? bat.avg : s26?.batAvg ?? null,
        bowling_econ: bowl ? bowl.econ : s26?.econ ?? null,
        bowling_wpm: bowl ? Number((bowl.wkts / matchesEst).toFixed(2)) : s26?.wkts !== undefined ? Number((s26.wkts / Math.max(1, s26.mat)).toFixed(2)) : null,
        statsSummary: p.statsSummary
      })
    }
  })

  // 3. Add extra DB players from players.csv supplement
  EXTRA_DB_PLAYERS.forEach((p) => {
    if (registerAdded(p.name)) {
      const pi = Number(p.Power_Index) || 75
      const career = getPlayerCareerStats(p.name)
      const s26 = career?.ipl2026
      const bat = career?.batting
      const bowl = career?.bowling
      const matchesEst = Math.max(1, bat?.inns || bowl?.inns || s26?.mat || 1)
      all.push({
        player_id: p.player_id,
        name: p.name,
        role: p.role,
        specific_role: getDetailedPlayerRole(p),
        team_name: 'Auction DB',
        nationality: p.nationality,
        is_overseas: p.is_overseas,
        base_price: p.basePrice || 0.5,
        predicted_price: p.price || 1.0,
        Power_Index: pi,
        is_retained: false,
        capped_status: 'Capped',
        seasons_played: career?.seasons ?? 3,
        batting_sr: bat ? bat.sr : s26?.batSr ?? null,
        batting_avg: bat ? bat.avg : s26?.batAvg ?? null,
        bowling_econ: bowl ? bowl.econ : s26?.econ ?? null,
        bowling_wpm: bowl ? Number((bowl.wkts / matchesEst).toFixed(2)) : s26?.wkts !== undefined ? Number((s26.wkts / Math.max(1, s26.mat)).toFixed(2)) : null,
        statsSummary: p.statsSummary
      })
    }
  })

  CACHED_BUNDLED_POOL = all
  return CACHED_BUNDLED_POOL
}

export function usePlayerData() {
  const { cachedPlayers, setCachedPlayers } = useStore()
  const bundled = useMemo(() => getBundledPlayerPool(), [])

  const effectivePlayers = cachedPlayers.length >= bundled.length ? cachedPlayers : bundled

  const refreshPlayers = useCallback(() => {
    setCachedPlayers(bundled)
  }, [setCachedPlayers, bundled])

  useEffect(() => {
    if (cachedPlayers.length < bundled.length) {
      setCachedPlayers(bundled)
    }
  }, [cachedPlayers.length, setCachedPlayers, bundled])

  return { players: effectivePlayers, loading: false, error: null, refetch: refreshPlayers }
}
