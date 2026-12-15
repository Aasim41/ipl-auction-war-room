// Active IPL 2026-2027 Extra Database Reserves & Domestic Prospects (retired & duplicate entries removed)
export interface ExtraDBPlayer {
  player_id: string
  name: string
  role: 'BAT' | 'BOWL' | 'AR' | 'WK'
  nationality: 'Indian' | 'Overseas'
  is_overseas: boolean
  price: number
  basePrice: number
  Power_Index: number
  bowlingStyle?: string
  statsSummary: string
}

export const EXTRA_DB_PLAYERS: ExtraDBPlayer[] = [
  {
    "player_id": "db_1",
    "name": "PN Mankad",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 8.8,
    "basePrice": 2.0,
    "Power_Index": 92.7,
    "bowlingStyle": "Pace",
    "statsSummary": "Top Order • SR 133"
  },
  {
    "player_id": "db_2",
    "name": "RV Patel",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 8.7,
    "basePrice": 1.5,
    "Power_Index": 72.2,
    "bowlingStyle": "Pace",
    "statsSummary": "Top Order • SR 110"
  },
  {
    "player_id": "db_3",
    "name": "SK Rasheed",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 7.2,
    "basePrice": 1.5,
    "Power_Index": 73.3,
    "bowlingStyle": "Pace",
    "statsSummary": "Middle Order • SR 113"
  },
  {
    "player_id": "db_4",
    "name": "V Viyaskanth",
    "role": "BOWL",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.4,
    "basePrice": 0.5,
    "Power_Index": 23.9,
    "bowlingStyle": "Pace",
    "statsSummary": "Bowler • Pace • SR 140 • 0.33 WPM"
  },
  {
    "player_id": "db_5",
    "name": "Mayank Dagar",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 1.8,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "left-arm orthodox",
    "statsSummary": "all-rounder • left-arm orthodox • 0.25 WPM"
  },
  {
    "player_id": "db_6",
    "name": "Luvnith Sisodia",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order"
  },
  {
    "player_id": "db_7",
    "name": "Swastik Chikara",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order"
  },
  {
    "player_id": "db_8",
    "name": "Darshan Nalkande",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 61.8,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "all-rounder • right-arm medium • SR 100 • 1.00 WPM"
  },
  {
    "player_id": "db_9",
    "name": "Vansh Bedi",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.55,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order"
  },
  {
    "player_id": "db_10",
    "name": "Sachin Baby",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 1.0,
    "Power_Index": 79.6,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order • SR 122 • 0.10 WPM"
  },
  {
    "player_id": "db_11",
    "name": "Rajvardhan Hangargekar",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 1.5,
    "basePrice": 0.5,
    "Power_Index": 30.0,
    "bowlingStyle": "right-arm fast-medium",
    "statsSummary": "all-rounder • right-arm fast-medium • 1.50 WPM"
  },
  {
    "player_id": "db_12",
    "name": "Manoj Bhandage",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.2,
    "basePrice": 0.5,
    "Power_Index": 10.3,
    "bowlingStyle": "left-arm fast-medium",
    "statsSummary": "all-rounder • left-arm fast-medium • SR 25"
  },
  {
    "player_id": "db_13",
    "name": "Krishnan Shrijith",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order"
  },
  {
    "player_id": "db_14",
    "name": "Aaron Hardie",
    "role": "AR",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 1.25,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "all-rounder • right-arm medium"
  },
  {
    "player_id": "db_15",
    "name": "Kulwant Khejroliya",
    "role": "BOWL",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 33.8,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "bowler • right-arm medium • 0.75 WPM"
  },
  {
    "player_id": "db_16",
    "name": "Kamlesh Nagarkoti",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 36.7,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "all-rounder • right-arm medium • SR 67 • 0.42 WPM"
  },
  {
    "player_id": "db_17",
    "name": "Karim Janat",
    "role": "AR",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.75,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "all-rounder • right-arm medium"
  },
  {
    "player_id": "db_18",
    "name": "George Linde",
    "role": "BAT",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.5,
    "basePrice": 2.0,
    "Power_Index": 92.7,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order • SR 148 • 0.33 WPM"
  },
  {
    "player_id": "db_19",
    "name": "Jack Edwards",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.5,
    "basePrice": 0.5,
    "Power_Index": 10.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order"
  },
  {
    "player_id": "db_20",
    "name": "David Payne",
    "role": "BOWL",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.5,
    "basePrice": 0.5,
    "Power_Index": 38.6,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "bowler • right-arm medium • SR 120 • 1.00 WPM"
  },
  {
    "player_id": "db_21",
    "name": "Salil Arora",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.5,
    "basePrice": 2.0,
    "Power_Index": 100.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "top order • SR 157"
  },
  {
    "player_id": "db_22",
    "name": "Navdeep Saini",
    "role": "BOWL",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.5,
    "basePrice": 0.5,
    "Power_Index": 40.3,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "bowler • right-arm medium • SR 100 • 1.00 WPM"
  }
]
