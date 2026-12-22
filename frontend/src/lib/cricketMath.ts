import { getFranchise } from '../data/franchises'
import type { TournamentFixture, TournamentPointsEntry } from '../data/scheduleGenerator'

/**
 * Converts legal balls bowled into standard cricket overs float notation (e.g. 110 balls -> 18.2).
 */
export function legalBallsToOversFloat(legalBalls: number): number {
  const safe = Math.max(0, Math.floor(legalBalls))
  const completedOvers = Math.floor(safe / 6)
  const remBalls = safe % 6
  return Math.round((completedOvers + remBalls * 0.1) * 10) / 10
}

/**
 * Formats legal balls bowled as a string (e.g. 110 balls -> "18.2").
 */
export function legalBallsToOversString(legalBalls: number): string {
  const safe = Math.max(0, Math.floor(legalBalls))
  return `${Math.floor(safe / 6)}.${safe % 6}`
}

/**
 * Converts cricket overs notation (e.g. 18.4 = 18 overs, 4 balls) to true fractional overs (18.6667).
 * Enforces official ICC / IPL NRR rule: if a team is bowled ALL OUT (wickets >= 10),
 * the divisor is the full 20-over quota rather than actual overs faced.
 */
export function oversNotationToTrueOvers(
  oversValue: number,
  isAllOut: boolean = false,
  maxOvers: number = 20
): number {
  if (isAllOut) return maxOvers
  const safe = Math.max(0, Number(oversValue) || 0)
  if (safe === 0) return 0
  const wholeOvers = Math.floor(safe)
  const ballsPart = Math.min(5, Math.max(0, Math.round((safe - wholeOvers) * 10)))
  const trueOvers = wholeOvers + ballsPart / 6
  return Math.min(maxOvers, trueOvers)
}

/**
 * Rebuilds official IPL League Points Table deterministically from completed League matches.
 * Tie-breakers: Points desc -> Wins desc -> NRR desc.
 */
export function computeOfficialPointsTable(
  schedule: TournamentFixture[],
  allTeamIds: string[]
): TournamentPointsEntry[] {
  const pointsMap: Record<
    string,
    {
      played: number
      won: number
      lost: number
      runsFor: number
      oversFor: number
      runsAgainst: number
      oversAgainst: number
    }
  > = {}

  allTeamIds.forEach((id) => {
    pointsMap[id] = {
      played: 0,
      won: 0,
      lost: 0,
      runsFor: 0,
      oversFor: 0,
      runsAgainst: 0,
      oversAgainst: 0
    }
  })

  schedule.forEach((f) => {
    if (f.status === 'COMPLETED' && f.result && f.stage === 'League') {
      const res = f.result
      const tA = f.teamAId
      const tB = f.teamBId
      if (!pointsMap[tA] || !pointsMap[tB]) return

      pointsMap[tA].played += 1
      pointsMap[tB].played += 1

      if (res.winnerTeamId === tA) {
        pointsMap[tA].won += 1
        pointsMap[tB].lost += 1
      } else if (res.winnerTeamId === tB) {
        pointsMap[tB].won += 1
        pointsMap[tA].lost += 1
      }

      const trueOversA = oversNotationToTrueOvers(res.teamAOvers, res.teamAWickets >= 10)
      const trueOversB = oversNotationToTrueOvers(res.teamBOvers, res.teamBWickets >= 10)

      pointsMap[tA].runsFor += res.teamARuns
      pointsMap[tA].oversFor += trueOversA
      pointsMap[tA].runsAgainst += res.teamBRuns
      pointsMap[tA].oversAgainst += trueOversB

      pointsMap[tB].runsFor += res.teamBRuns
      pointsMap[tB].oversFor += trueOversB
      pointsMap[tB].runsAgainst += res.teamARuns
      pointsMap[tB].oversAgainst += trueOversA
    }
  })

  const table = allTeamIds.map((tId) => {
    const f = getFranchise(tId)
    const st = pointsMap[tId]
    const nrr =
      st.oversFor > 0 && st.oversAgainst > 0
        ? st.runsFor / st.oversFor - st.runsAgainst / st.oversAgainst
        : 0

    return {
      teamId: tId,
      teamName: f.name,
      shortName: f.short,
      color: f.color,
      emoji: f.emoji,
      played: st.played,
      won: st.won,
      lost: st.lost,
      points: st.won * 2,
      nrr: Math.round(nrr * 1000) / 1000
    }
  })

  table.sort((a, b) => b.points - a.points || b.won - a.won || b.nrr - a.nrr)
  return table
}

function assignTeamSlot(
  fixture: TournamentFixture,
  side: 'A' | 'B',
  teamId: string
): TournamentFixture {
  const f = getFranchise(teamId)
  if (!f) return fixture
  if (side === 'A') {
    return {
      ...fixture,
      teamAId: f.id,
      teamAName: f.name,
      teamAShort: f.short,
      teamAColor: f.color,
      teamAEmoji: f.emoji
    }
  }
  return {
    ...fixture,
    teamBId: f.id,
    teamBName: f.name,
    teamBShort: f.short,
    teamBColor: f.color,
    teamBEmoji: f.emoji
  }
}

/**
 * Seeds Q1 (#71), Eliminator (#72), Q2 (#73), and Final (#74) deterministically,
 * and strictly guarantees AT MOST ONE fixture in the entire schedule has status === 'CURRENT'.
 */
export function enforceSingleCurrentAndSeedPlayoffs(
  schedule: TournamentFixture[],
  myTeamId: string,
  pointsTable: TournamentPointsEntry[]
): TournamentFixture[] {
  let updated = schedule.map((f) => ({ ...f }))

  const leagueCompletedCount = updated.filter(
    (f) => f.stage === 'League' && f.status === 'COMPLETED'
  ).length

  if (leagueCompletedCount >= 70 && pointsTable.length >= 4) {
    const idxQ1 = updated.findIndex((f) => f.matchNo === 71)
    const idxElim = updated.findIndex((f) => f.matchNo === 72)

    if (idxQ1 !== -1 && (updated[idxQ1].teamAId === 'rank1' || updated[idxQ1].teamBId === 'rank2')) {
      let q1 = assignTeamSlot(updated[idxQ1], 'A', pointsTable[0].teamId)
      q1 = assignTeamSlot(q1, 'B', pointsTable[1].teamId)
      q1.isMyMatch = q1.teamAId === myTeamId || q1.teamBId === myTeamId
      updated[idxQ1] = q1
    }

    if (idxElim !== -1 && (updated[idxElim].teamAId === 'rank3' || updated[idxElim].teamBId === 'rank4')) {
      let elim = assignTeamSlot(updated[idxElim], 'A', pointsTable[2].teamId)
      elim = assignTeamSlot(elim, 'B', pointsTable[3].teamId)
      elim.isMyMatch = elim.teamAId === myTeamId || elim.teamBId === myTeamId
      updated[idxElim] = elim
    }
  }

  // Q1 completed -> Q1 Winner to Final (A), Q1 Loser to Q2 (A)
  const q1 = updated.find((f) => f.matchNo === 71)
  const elim = updated.find((f) => f.matchNo === 72)
  const idxQ2 = updated.findIndex((f) => f.matchNo === 73)
  const idxFinal = updated.findIndex((f) => f.matchNo === 74)

  if (q1?.status === 'COMPLETED' && q1.result) {
    const q1WinnerId = q1.result.winnerTeamId
    const q1LoserId = q1.teamAId === q1WinnerId ? q1.teamBId : q1.teamAId

    if (idxQ2 !== -1 && q1LoserId && updated[idxQ2].teamAId !== q1LoserId) {
      const nextQ2 = assignTeamSlot(updated[idxQ2], 'A', q1LoserId)
      nextQ2.isMyMatch = nextQ2.teamAId === myTeamId || nextQ2.teamBId === myTeamId
      updated[idxQ2] = nextQ2
    }
    if (idxFinal !== -1 && q1WinnerId && updated[idxFinal].teamAId !== q1WinnerId) {
      const nextFinal = assignTeamSlot(updated[idxFinal], 'A', q1WinnerId)
      nextFinal.isMyMatch = nextFinal.teamAId === myTeamId || nextFinal.teamBId === myTeamId
      updated[idxFinal] = nextFinal
    }
  }

  // Eliminator completed -> Eliminator Winner to Q2 (B)
  if (elim?.status === 'COMPLETED' && elim.result && idxQ2 !== -1) {
    const elimWinnerId = elim.result.winnerTeamId
    if (elimWinnerId && updated[idxQ2].teamBId !== elimWinnerId) {
      const nextQ2 = assignTeamSlot(updated[idxQ2], 'B', elimWinnerId)
      nextQ2.isMyMatch = nextQ2.teamAId === myTeamId || nextQ2.teamBId === myTeamId
      updated[idxQ2] = nextQ2
    }
  }

  // Q2 completed -> Q2 Winner to Final (B)
  const q2 = updated.find((f) => f.matchNo === 73)
  if (q2?.status === 'COMPLETED' && q2.result && idxFinal !== -1) {
    const q2WinnerId = q2.result.winnerTeamId
    if (q2WinnerId && updated[idxFinal].teamBId !== q2WinnerId) {
      const nextFinal = assignTeamSlot(updated[idxFinal], 'B', q2WinnerId)
      nextFinal.isMyMatch = nextFinal.teamAId === myTeamId || nextFinal.teamBId === myTeamId
      updated[idxFinal] = nextFinal
    }
  }

  // Normalize: reset any non-completed CURRENT back to UPCOMING, then elect strictly ONE CURRENT match
  updated = updated.map((f) => (f.status === 'CURRENT' ? { ...f, status: 'UPCOMING' as const } : f))

  const nextMyLeague = updated.find((f) => f.stage === 'League' && f.isMyMatch && f.status === 'UPCOMING')
  const readyPlayoffCandidates = updated.filter(
    (f) =>
      f.stage !== 'League' &&
      f.status === 'UPCOMING' &&
      !['rank1', 'rank2', 'rank3', 'rank4', 'q1_loser', 'elim_winner', 'q1_winner', 'q2_winner'].includes(f.teamAId) &&
      !['rank1', 'rank2', 'rank3', 'rank4', 'q1_loser', 'elim_winner', 'q1_winner', 'q2_winner'].includes(f.teamBId)
  )
  const nextPlayoff =
    readyPlayoffCandidates.find((f) => f.isMyMatch) || readyPlayoffCandidates[0]
  const nextAny = updated.find((f) => f.status === 'UPCOMING')

  const chosen = nextMyLeague || nextPlayoff || (leagueCompletedCount < 70 ? nextAny : undefined)
  if (chosen) {
    const targetIdx = updated.findIndex((f) => f.matchNo === chosen.matchNo)
    if (targetIdx !== -1) {
      updated[targetIdx] = { ...updated[targetIdx], status: 'CURRENT' as const }
    }
  }

  return updated
}
