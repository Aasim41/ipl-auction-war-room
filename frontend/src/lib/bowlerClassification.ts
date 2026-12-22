/**
 * Bowler Style, Left/Right Batting Stance & Stat-Weighted Skill Utilities
 */
import { getPlayerCareerStats } from '../data/playerStatsDB'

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

  const dbStyle = (getPlayerCareerStats(name)?.bowlStyle || '').toLowerCase()
  if (
    dbStyle.includes('spin') ||
    dbStyle.includes('orthodox') ||
    dbStyle.includes('unorthodox') ||
    dbStyle.includes('googly') ||
    dbStyle.includes('chinaman') ||
    dbStyle.includes('break')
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

export function isLeftHandedBatter(player: { name?: string; battingStyle?: string } | null | undefined): boolean {
  if (!player) return false
  if (player.battingStyle?.toLowerCase().includes('left')) return true
  const dbHand = (getPlayerCareerStats(player.name)?.batHand || '').toUpperCase()
  if (dbHand === 'LHB') return true
  const name = (player.name || '').toLowerCase()
  const LEFT_HAND_KEYWORDS = [
    'rishabh pant', 'yashasvi jaiswal', 'tilak varma', 'sai sudharsan', 'ishan kishan',
    'abhishek sharma', 'travis head', 'nicholas pooran', 'quinton de kock', 'shivam dube',
    'ravindra jadeja', 'axar patel', 'nitish rana', 'rinku singh', 'devdutt padikkal',
    'shimron hetmyer', 'david miller', 'venkatesh iyer', 'rahul tewatia', 'washington sundar',
    'sam curran', 'rachin ravindra', 'devon conway', 'dp conway', 'vaibhav suryavanshi',
    'vaibhav sooryavanshi', 'priyansh arya', 'nehal wadhera', 'krunal pandya', 'harpreet brar',
    'shikhar dhawan', 's dhawan', 'david warner', 'da warner', 'sunil narine', 'moeen ali',
    'mm ali', 'trent boult', 'mitchell starc', 'arshdeep singh', 'khaleel ahmed',
    't natarajan', 't. natarajan', 'kuldeep yadav', 'mitchell santner', 'jacob bethell',
    'cooper connolly', 'ben duckett', 'ryan rickelton', 'shahbaz ahmed', 'sai kishore',
    'sherfane rutherford', 'vivrant sharma', 'kamindu mendis', 'bhanuka rajapaksa', 'pbb rajapaksa',
    'jason behrendorff', 'jp behrendorff', 'fazalhaq farooqi', 'mukesh choudhary', 'yash dayal',
    'mustafizur rahman', 'nandre burger', 'chetan sakariya', 'c sakariya'
  ]
  return LEFT_HAND_KEYWORDS.some((kw) => name.includes(kw))
}

/**
 * Stat-Weighted Role-Calibrated Batting Skill (1 - 100):
 * Combines Power_Index with real IPL career & IPL 2026 batting Avg, SR, and Runs,
 * so high-performing batters score consistently while specialist bowlers bat like tailenders.
 */
export function getEffectiveBattingSkill(player: { name?: string; role?: string; Power_Index?: number; power_index?: number } | null | undefined): number {
  const pi = Number(player?.Power_Index ?? player?.power_index ?? 78) || 78
  const role = (player?.role || 'BAT').toUpperCase()

  const career = getPlayerCareerStats(player?.name)
  const bat = career?.batting
  const s26 = career?.ipl2026
  const scopeScale = career?.statsScope === 'T20' ? 0.78 : 1
  let statAdj = 0

  if (bat && bat.inns >= 5) {
    const avg = bat.avg || 20
    const sr = bat.sr || 125
    if (avg >= 40) statAdj += 6
    else if (avg >= 33) statAdj += 3.5
    else if (avg >= 27) statAdj += 1.5
    else if (avg < 20) statAdj -= 3.5

    if (sr >= 158) statAdj += 5.5
    else if (sr >= 145) statAdj += 3
    else if (sr >= 134) statAdj += 1
    else if (sr < 120) statAdj -= 3.5

    if (bat.runs >= 3500) statAdj += 2.5
  }
  if (s26 && s26.runs !== undefined) {
    if (s26.runs >= 450 && (s26.batSr || 0) >= 145) statAdj += 3
    else if (s26.mat >= 8 && s26.runs < 110 && (role === 'BAT' || role === 'WK')) statAdj -= 2
  }
  statAdj *= scopeScale

  if (role === 'BOWL' || role === 'BOWLER') {
    const tailStatBonus = bat && bat.inns >= 10 && bat.sr >= 135 ? 3 : 0
    return Math.round(Math.min(62, Math.max(42, 45 + (pi - 72) * 0.45 + tailStatBonus)))
  }
  if (role === 'AR' || role === 'ALL-ROUNDER') {
    return Math.round(Math.min(90, Math.max(64, pi * 0.91 + statAdj * 0.65)))
  }
  return Math.round(Math.min(99, Math.max(64, pi + statAdj * 0.8)))
}

/**
 * Stat-Weighted Role-Calibrated Bowling Skill (1 - 100):
 * Uses real IPL career & IPL 2026 Economy, Bowling SR, and Wicket totals alongside Power_Index.
 */
export function getEffectiveBowlingSkill(player: { name?: string; role?: string; Power_Index?: number; power_index?: number } | null | undefined): number {
  const pi = Number(player?.Power_Index ?? player?.power_index ?? 78) || 78
  const role = (player?.role || 'BAT').toUpperCase()

  const career = getPlayerCareerStats(player?.name)
  const bowl = career?.bowling
  const s26 = career?.ipl2026
  const scopeScale = career?.statsScope === 'T20' ? 0.78 : 1
  let statAdj = 0

  if (bowl && bowl.inns >= 5) {
    const econ = bowl.econ || 8.5
    const bsr = bowl.sr || 20
    if (econ <= 7.4) statAdj += 6
    else if (econ <= 8.1) statAdj += 3.5
    else if (econ <= 8.75) statAdj += 1
    else if (econ >= 9.6) statAdj -= 4

    if (bsr > 0 && bsr <= 16.5) statAdj += 4.5
    else if (bsr > 0 && bsr <= 19.5) statAdj += 2
    else if (bsr > 24) statAdj -= 2.5

    if (bowl.wkts >= 120) statAdj += 2.5
  }
  if (s26 && s26.wkts !== undefined) {
    if (s26.wkts >= 16 && (s26.econ || 10) <= 8.8) statAdj += 3
    else if (s26.mat >= 8 && s26.wkts <= 4) statAdj -= 2
  }
  statAdj *= scopeScale

  if (role === 'BOWL' || role === 'BOWLER') {
    return Math.round(Math.min(99, Math.max(66, pi + statAdj * 0.85)))
  }
  if (role === 'AR' || role === 'ALL-ROUNDER') {
    return Math.round(Math.min(90, Math.max(64, pi * 0.91 + statAdj * 0.65)))
  }
  return Math.round(Math.min(58, Math.max(42, 46 + (pi - 72) * 0.35)))
}

const KNOWN_T20_OPENERS = [
  'Head', 'Kohli', 'Rohit', 'Jaiswal', 'Gill', 'Gaikwad', 'Salt', 'Buttler',
  'Abhishek', 'Rahul', 'de Kock', 'Faf', 'Conway', 'Ishan', 'Prabhsimran',
  'Warner', 'Dhawan', 'Narine', 'Marsh', 'Rickelton', 'Priyansh Arya',
  'Vaibhav', 'Sai Sudharsan', 'Sudharsan', 'Samson'
]

const BOWLING_ALL_ROUNDER_NAMES = [
  'cummins', 'rashid', 'jadeja', 'axar', 'curran', 'krunal', 'sundar',
  'jansen', 'shardul', 'santner', 'hasaranga', 'harshit', 'ashwin', 'chahar',
  'coetzee', 'bhuvneshwar', 'overton', 'bravo', 'ferguson'
]

function isBowlingFirstAllRounder(player: { name?: string; role?: string; statsSummary?: string; Power_Index?: number }): boolean {
  const role = (player.role || 'BAT').toUpperCase()
  if (role === 'BOWL' || role === 'BOWLER') return true
  if (role !== 'AR' && role !== 'ALL-ROUNDER') return false

  const name = (player.name || '').toLowerCase()
  if (KNOWN_T20_OPENERS.some((k) => name.includes(k.toLowerCase()))) return false
  const summary = (player.statsSummary || '').toLowerCase()
  if (summary.includes('tailender') || summary.includes('lower-order')) return true
  if (BOWLING_ALL_ROUNDER_NAMES.some((kw) => name.includes(kw))) return true

  const batSkill = getEffectiveBattingSkill(player)
  const bowlSkill = getEffectiveBowlingSkill(player)
  return bowlSkill > batSkill + 5
}

/**
 * Sorts any 11-player XI into authentic T20 batting order:
 * Openers (#1-2, including opener ARs like Abhishek Sharma & Sunil Narine)
 * -> Top/Middle BAT, WK & Batting ARs (#3-6, sorted by true batting skill)
 * -> Bowling All-Rounders (#7-8, e.g. Jadeja, Axar, Pat Cummins)
 * -> Specialist Bowlers (#9-11).
 * Never puts a specialist BOWL captain or Pat Cummins ahead of specialist batters/openers.
 */
export function calibrateT20Lineup<T extends { name?: string; role?: string; Power_Index?: number; statsSummary?: string }>(squad: T[]): T[] {
  if (!squad || squad.length === 0) return []

  const bowlers: T[] = []
  const bowlingARs: T[] = []
  const battingARs: T[] = []
  const openers: T[] = []
  const topMiddle: T[] = []

  // Sort batters/WKs/batting ARs first so opener selection favors proven top-order stars over uncapped players
  const pool = [...squad]

  pool.forEach((player) => {
    const role = (player.role || 'BAT').toUpperCase()
    const name = player.name || ''

    if (role === 'BOWL' || role === 'BOWLER') {
      bowlers.push(player)
      return
    }

    const isKnownOpener = KNOWN_T20_OPENERS.some((k) => name.toLowerCase().includes(k.toLowerCase()))
    if (isKnownOpener && openers.length < 2) {
      openers.push(player)
      return
    }

    if (role === 'AR' || role === 'ALL-ROUNDER') {
      if (isBowlingFirstAllRounder(player)) {
        bowlingARs.push(player)
      } else {
        battingARs.push(player)
      }
      return
    }

    topMiddle.push(player)
  })

  // Sort non-opener top/middle order & batting ARs cleanly by batting skill so stars precede uncapped backups
  topMiddle.sort((a, b) => getEffectiveBattingSkill(b) - getEffectiveBattingSkill(a))
  battingARs.sort((a, b) => getEffectiveBattingSkill(b) - getEffectiveBattingSkill(a))

  while (openers.length < 2 && topMiddle.length > 0) {
    openers.push(topMiddle.shift()!)
  }
  while (openers.length < 2 && battingARs.length > 0) {
    openers.push(battingARs.shift()!)
  }

  // Bowling All-Rounders (#7-#8): sort by batting skill descending, with explicit tailender/bowler-ARs like Cummins at #8
  bowlingARs.sort((a, b) => getEffectiveBattingSkill(b) - getEffectiveBattingSkill(a))
  // Specialist Bowlers (#9-#11): sort by batting skill descending so better hitters bat #9 ahead of bunnies
  bowlers.sort((a, b) => getEffectiveBattingSkill(b) - getEffectiveBattingSkill(a))

  const ordered = [...openers, ...topMiddle, ...battingARs, ...bowlingARs, ...bowlers]
  squad.forEach((p) => {
    if (!ordered.includes(p)) ordered.push(p)
  })
  return ordered
}

/**
 * Selects a BCCI-compliant 11-player XI (<= 4 Overseas, >= 1 WK, >= 5 BOWL/AR) from any full franchise squad,
 * then calibrates it into an authentic #1-#11 T20 batting order.
 */
export function selectBalancedT20PlayingXI<T extends { name?: string; role?: string; Power_Index?: number; is_overseas?: boolean; statsSummary?: string }>(
  squad: T[]
): T[] {
  if (!squad || squad.length === 0) return []
  const rankPool = [...squad].sort((a, b) => (Number(b.Power_Index) || 75) - (Number(a.Power_Index) || 75))
  const picked: T[] = []
  let osCount = 0

  const canAdd = (p: T) => {
    if (picked.includes(p) || picked.length >= 11) return false
    if (p.is_overseas && osCount >= 4) return false
    return true
  }
  const addPlayer = (p: T) => {
    picked.push(p)
    if (p.is_overseas) osCount++
  }

  // 1. Guarantee at least 1 Wicketkeeper
  const bestWK = rankPool.find((p) => (p.role || '').toUpperCase() === 'WK' && canAdd(p))
  if (bestWK) addPlayer(bestWK)

  // 2. Guarantee at least 5 Bowling options (BOWL or AR)
  for (const p of rankPool) {
    const bowlCount = picked.filter((x) => x.role === 'BOWL' || x.role === 'AR').length
    if (bowlCount >= 5) break
    if ((p.role === 'BOWL' || p.role === 'AR') && canAdd(p)) addPlayer(p)
  }

  // 3. Fill remaining XI spots by highest Power_Index respecting 4-OS limit
  for (const p of rankPool) {
    if (picked.length >= 11) break
    if (canAdd(p)) addPlayer(p)
  }

  // 4. Fallback if squad somehow lacked enough domestic players
  for (const p of rankPool) {
    if (picked.length >= 11) break
    if (!picked.includes(p)) picked.push(p)
  }

  return calibrateT20Lineup(picked)
}

export interface AuctionStatPlayerInput {
  name?: string
  role?: string
  Power_Index?: number
  power_index?: number
  powerIndex?: number
  basePrice?: number
}

/**
 * Stat-Driven Auction Rating (62 - 99):
 * Mirrors match-engine skill weights (career + IPL 2026 stats via PLAYER_STATS_DB)
 * so auction demand & bidding ceilings directly reflect real player performance.
 */
export function getStatDrivenAuctionRating(player: AuctionStatPlayerInput | null | undefined): number {
  const pi = Number(player?.Power_Index ?? player?.power_index ?? player?.powerIndex ?? 76) || 76
  const role = (player?.role || 'BAT').toUpperCase()
  const normPlayer = { name: player?.name, role, Power_Index: pi }

  const effBat = getEffectiveBattingSkill(normPlayer)
  const effBowl = getEffectiveBowlingSkill(normPlayer)
  const career = getPlayerCareerStats(player?.name)
  const bat = career?.batting
  const bowl = career?.bowling
  const s26 = career?.ipl2026

  let rating: number

  if (role === 'AR' || role === 'ALL-ROUNDER') {
    const primary = Math.max(effBat, effBowl)
    const secondary = Math.min(effBat, effBowl)
    rating = primary * 0.60 + secondary * 0.45

    if (bat && bowl && bat.runs >= 1500 && bowl.wkts >= 50) rating += 2.0
    else if (bat && bowl && bat.runs >= 600 && bowl.wkts >= 25) rating += 0.8

    if (s26) {
      if ((s26.runs || 0) >= 240 && (s26.wkts || 0) >= 10) rating += 2.0
      else if (s26.mat >= 8 && (s26.runs || 0) < 100 && (s26.wkts || 0) <= 3) rating -= 2.0
    }
  } else if (role === 'BOWL' || role === 'BOWLER') {
    rating = effBowl
    if (bowl && bowl.inns >= 8) {
      if (bowl.wkts >= 120) rating += 1.5
      else if (bowl.wkts >= 60) rating += 0.8
      else if (bowl.wkts < 15) rating -= 1.5
    }
    if (s26 && s26.wkts !== undefined) {
      if (s26.wkts >= 17 && (s26.econ || 10) <= 8.6) rating += 1.8
      else if (s26.mat >= 8 && s26.wkts <= 4) rating -= 2.0
    }
  } else {
    rating = effBat
    if (bat && bat.inns >= 8) {
      if (bat.avg >= 38) rating += 1.5
      else if (bat.avg >= 32) rating += 0.8
      else if (bat.avg < 20) rating -= 2.5

      if (bat.runs >= 4500) rating += 1.5
      else if (bat.runs >= 2500) rating += 0.8
      else if (bat.runs < 400) rating -= 1.5
    }
    if (s26 && s26.runs !== undefined) {
      if (s26.runs >= 480 || (s26.runs >= 350 && (s26.batSr || 0) >= 155)) rating += 1.8
      else if (s26.mat >= 8 && s26.runs < 100) rating -= 2.0
    }
  }

  // Uncapped / zero-match prospects stay grounded below proven IPL superstars
  const hasIntlCredibility = Boolean((career?.caps?.t20i ?? 0) >= 10 || (career?.caps?.odi ?? 0) >= 15)
  const isUnproven = Boolean(
    career?.uncappedProspect ||
    (career && (career.seasons ?? 0) <= 1 && (career.batting?.inns ?? 0) === 0 && (career.bowling?.inns ?? 0) === 0)
  )
  if (isUnproven && !hasIntlCredibility) {
    rating = Math.min(pi >= 90 ? 84.5 : 81.5, rating - 2.0)
  } else if (career?.statsScope === 'T20' && !career?.caps?.ipl && !hasIntlCredibility) {
    rating = Math.min(82.5, rating)
  }

  return Math.round(Math.min(99, Math.max(62, rating)) * 10) / 10
}

/**
 * Calibrated realistic IPL auction ceiling (₹ Crores) driven by stat rating.
 * Keeps elite superstars around ₹11.5-15.5 Cr and unproven/low-stat lots affordable.
 */
export function getStatDrivenAuctionCeiling(player: AuctionStatPlayerInput | null | undefined): number {
  const rating = getStatDrivenAuctionRating(player)
  const basePrice = Number(player?.basePrice) || 0.3

  let val = 0.6
  if (rating >= 96) val = 11.75 + (rating - 96) * 0.60
  else if (rating >= 92) val = 8.00 + (rating - 92) * 0.90
  else if (rating >= 87) val = 4.50 + (rating - 87) * 0.68
  else if (rating >= 82) val = 2.20 + (rating - 82) * 0.44
  else if (rating >= 77) val = 1.00 + (rating - 77) * 0.24
  else val = 0.40 + Math.max(0, rating - 70) * 0.08

  return Math.max(basePrice, Math.round(val * 100) / 100)
}

/**
 * Stat-calibrated base opening bid (₹0.30 Cr - ₹2.00 Cr).
 */
export function getStatAdjustedBasePrice(player: AuctionStatPlayerInput | null | undefined, minFloor = 0.3): number {
  const rating = getStatDrivenAuctionRating(player)
  let base = 0.3
  if (rating >= 91) base = 2.0
  else if (rating >= 86) base = 1.5
  else if (rating >= 81) base = 1.0
  else if (rating >= 77) base = 0.75
  else if (rating >= 73) base = 0.5
  return Math.min(2.0, Math.max(minFloor, base))
}
