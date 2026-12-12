/**
 * Bowler Style & Role Classification Utilities
 * Accurately identifies Fast Bowlers vs Spin Bowlers across all tournament rosters.
 */

const KNOWN_SPINNERS = new Set([
  'Rashid Khan',
  'Ravi Bishnoi',
  'Yuzvendra Chahal',
  'Kuldeep Yadav',
  'Varun Chakaravarthy',
  'Axar Patel',
  'Ravindra Jadeja',
  'Sunil Narine',
  'R. Ashwin',
  'Ravichandran Ashwin',
  'Krunal Pandya',
  'Suyash Sharma',
  'Rahul Chahar',
  'Noor Ahmad',
  'Maheesh Theekshana',
  'Wanindu Hasaranga',
  'Washington Sundar',
  'Glenn Maxwell',
  'Moeen Ali',
  'Sai Kishore',
  'R. Sai Kishore',
  'Swapnil Singh',
  'Shreyas Gopal',
  'Karn Sharma',
  'Manav Suthar',
  'Kumar Kartikeya',
  'Mayank Markande',
  'Mitchell Santner',
  'Adam Zampa',
  'Tabraiz Shamsi',
  'Allah Ghazanfar',
  'Mujeeb Ur Rahman',
  'Digvesh Rathi',
  'Harpreet Brar',
  'Tanush Kotian',
  'Liam Livingstone',
  'Will Jacks',
  'Vichitra'
])

export function isPlayerSpinner(player: { name?: string; bowlingStyle?: string; statsSummary?: string; role?: string } | null | undefined): boolean {
  if (!player) return false

  const name = player.name || ''
  for (const s of KNOWN_SPINNERS) {
    if (name.toLowerCase().includes(s.toLowerCase())) return true
  }

  const style = (player.bowlingStyle || '').toLowerCase()
  if (
    style.includes('spin') || 
    style.includes('legbreak') || 
    style.includes('orthodox') || 
    style.includes('offbreak') || 
    style.includes('googly') || 
    style.includes('slow')
  ) {
    return true
  }

  const summary = (player.statsSummary || '').toLowerCase()
  if (
    summary.includes('spin') || 
    summary.includes('leg-spin') || 
    summary.includes('off-spin') || 
    summary.includes('wrist-spin') || 
    summary.includes('mystery spin') || 
    summary.includes('turner') || 
    summary.includes('tweaker')
  ) {
    return true
  }

  return false
}

/**
 * Returns formatted role with explicit Fast/Spin Bowler details instead of generic 'BOWL'
 * e.g. "Fast Bowler", "Spin Bowler", "Pace All-Rounder", "Spin All-Rounder", "Wicketkeeper", "Batter"
 */
export function getDetailedPlayerRole(player: { name?: string; role?: string; bowlingStyle?: string; statsSummary?: string } | null | undefined): string {
  if (!player) return 'Squad Player'

  const role = (player.role || '').toUpperCase()
  const isSpin = isPlayerSpinner(player)

  if (role === 'BOWL' || role === 'BOWLER') {
    return isSpin ? 'Spin Bowler' : 'Fast Bowler'
  }

  if (role === 'AR' || role === 'ALL-ROUNDER') {
    return isSpin ? 'Spin All-Rounder' : 'Pace All-Rounder'
  }

  if (role === 'WK' || role === 'WICKETKEEPER') {
    return 'Wicketkeeper'
  }

  return 'Batter'
}

/**
 * Returns compact role badge text (e.g. "Spin", "Fast", "Pace AR", "Spin AR", "WK", "BAT")
 */
export function getCompactRoleBadge(player: { name?: string; role?: string; bowlingStyle?: string; statsSummary?: string } | null | undefined): string {
  if (!player) return 'PLY'

  const role = (player.role || '').toUpperCase()
  const isSpin = isPlayerSpinner(player)

  if (role === 'BOWL' || role === 'BOWLER') {
    return isSpin ? 'Spin' : 'Fast'
  }

  if (role === 'AR' || role === 'ALL-ROUNDER') {
    return isSpin ? 'Spin AR' : 'Pace AR'
  }

  if (role === 'WK' || role === 'WICKETKEEPER') {
    return 'WK'
  }

  return 'BAT'
}

/**
 * Role-calibrated Batting Skill (1 - 100):
 * Prevents elite bowlers with high overall Power_Index (e.g. Pat Cummins 92, Bumrah 96)
 * from batting like specialist top-order batters.
 */
export function getEffectiveBattingSkill(player: { role?: string; Power_Index?: number; power_index?: number } | null | undefined): number {
  const pi = Number(player?.Power_Index ?? player?.power_index ?? 78) || 78
  const role = (player?.role || 'BAT').toUpperCase()

  if (role === 'BOWL' || role === 'BOWLER') {
    // Specialist bowlers / bowling ARs cap realistically at tailender level (~44 - 62)
    return Math.round(Math.min(62, Math.max(42, 45 + (pi - 72) * 0.45)))
  }
  if (role === 'AR' || role === 'ALL-ROUNDER') {
    return Math.round(Math.min(86, Math.max(66, pi * 0.92)))
  }
  return Math.round(Math.min(98, Math.max(68, pi)))
}

/**
 * Role-calibrated Bowling Skill (1 - 100):
 * Frontline bowlers get full rating; batters/WK are treated as part-timers.
 */
export function getEffectiveBowlingSkill(player: { role?: string; Power_Index?: number; power_index?: number } | null | undefined): number {
  const pi = Number(player?.Power_Index ?? player?.power_index ?? 78) || 78
  const role = (player?.role || 'BAT').toUpperCase()

  if (role === 'BOWL' || role === 'BOWLER') {
    return Math.round(Math.min(98, Math.max(70, pi)))
  }
  if (role === 'AR' || role === 'ALL-ROUNDER') {
    return Math.round(Math.min(87, Math.max(66, pi * 0.92)))
  }
  return Math.round(Math.min(60, Math.max(44, 46 + (pi - 72) * 0.35)))
}

const KNOWN_T20_OPENERS = [
  'Head', 'Kohli', 'Rohit', 'Jaiswal', 'Gill', 'Gaikwad', 'Salt', 'Buttler',
  'Abhishek', 'Rahul', 'de Kock', 'Faf', 'Conway', 'Ishan', 'Prabhsimran', 'Warner', 'Dhawan', 'Narine'
]

/**
 * Sorts any 11-player XI into authentic T20 batting order:
 * Openers & Top-Order BAT/WK (#1-5) -> All-Rounders (#6-7) -> Specialist Bowlers (#8-11).
 * Never lets a specialist BOWL captain open at #1.
 */
export function calibrateT20Lineup<T extends { name?: string; role?: string; Power_Index?: number }>(squad: T[]): T[] {
  if (!squad || squad.length === 0) return []

  const bowlers: T[] = []
  const allRounders: T[] = []
  const openers: T[] = []
  const topMiddle: T[] = []

  squad.forEach((player) => {
    const role = (player.role || 'BAT').toUpperCase()
    const name = player.name || ''

    if (role === 'BOWL' || role === 'BOWLER') {
      bowlers.push(player)
      return
    }
    if (role === 'AR' || role === 'ALL-ROUNDER') {
      allRounders.push(player)
      return
    }

    const isKnownOpener = KNOWN_T20_OPENERS.some((k) => name.includes(k))
    if ((isKnownOpener || openers.length < 2) && openers.length < 2) {
      openers.push(player)
    } else {
      topMiddle.push(player)
    }
  })

  // Sort bowlers so better lower-order hitters bat #8/#9 and bunnies bat #10/#11
  bowlers.sort((a, b) => (Number(b.Power_Index) || 75) - (Number(a.Power_Index) || 75))

  const ordered = [...openers, ...topMiddle, ...allRounders, ...bowlers]
  squad.forEach((p) => {
    if (!ordered.includes(p)) ordered.push(p)
  })
  return ordered
}
