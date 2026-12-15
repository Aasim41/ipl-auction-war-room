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
    "price": 0.5,
    "basePrice": 0.3,
    "Power_Index": 73.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "Top Order • IPL 97r @ 133.0 SR"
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
    "Power_Index": 72.5,
    "bowlingStyle": "right-arm leg-spin",
    "statsSummary": "Spinner • Leg-Break • 1 IPL Wkt (8.60 Ec)"
  },
  {
    "player_id": "db_5",
    "name": "Mayank Dagar",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 1.8,
    "basePrice": 0.5,
    "Power_Index": 72.5,
    "bowlingStyle": "left-arm orthodox",
    "statsSummary": "All-Rounder • Left-Arm Orthodox • IPL 8.89 Ec"
  },
  {
    "player_id": "db_6",
    "name": "Luvnith Sisodia",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.3,
    "Power_Index": 71.5,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "Wicketkeeper-Batter • T20 146r"
  },
  {
    "player_id": "db_7",
    "name": "Swastik Chikara",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.3,
    "Power_Index": 71.0,
    "bowlingStyle": "right-arm off-spin",
    "statsSummary": "Aggressive Opener • Domestic Prospect"
  },
  {
    "player_id": "db_8",
    "name": "Darshan Nalkande",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 73.5,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "All-Rounder • Right-Arm Medium • IPL 6w"
  },
  {
    "player_id": "db_9",
    "name": "Vansh Bedi",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.55,
    "basePrice": 0.3,
    "Power_Index": 71.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "Wicketkeeper-Batter • Domestic Prospect"
  },
  {
    "player_id": "db_10",
    "name": "Sachin Baby",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.5,
    "Power_Index": 73.5,
    "bowlingStyle": "right-arm off-spin",
    "statsSummary": "Middle Order • IPL 144r @ 122 SR"
  },
  {
    "player_id": "db_11",
    "name": "Rajvardhan Hangargekar",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 1.5,
    "basePrice": 0.5,
    "Power_Index": 73.0,
    "bowlingStyle": "right-arm fast-medium",
    "statsSummary": "Pace All-Rounder • IPL 3w (1.50 WPM)"
  },
  {
    "player_id": "db_12",
    "name": "Manoj Bhandage",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.2,
    "basePrice": 0.3,
    "Power_Index": 71.5,
    "bowlingStyle": "left-arm fast-medium",
    "statsSummary": "All-Rounder • Left-Arm Fast-Medium"
  },
  {
    "player_id": "db_13",
    "name": "Krishnan Shrijith",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.3,
    "Power_Index": 71.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "Wicketkeeper-Batter • Domestic Prospect"
  },
  {
    "player_id": "db_14",
    "name": "Aaron Hardie",
    "role": "AR",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 1.25,
    "basePrice": 0.75,
    "Power_Index": 79.5,
    "bowlingStyle": "right-arm fast-medium",
    "statsSummary": "Australia Pace All-Rounder • T20 1901r & 57w"
  },
  {
    "player_id": "db_15",
    "name": "Kulwant Khejroliya",
    "role": "BOWL",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.3,
    "Power_Index": 71.5,
    "bowlingStyle": "left-arm fast-medium",
    "statsSummary": "Left-Arm Pacer • IPL 6w"
  },
  {
    "player_id": "db_16",
    "name": "Kamlesh Nagarkoti",
    "role": "AR",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.3,
    "basePrice": 0.3,
    "Power_Index": 72.0,
    "bowlingStyle": "right-arm fast",
    "statsSummary": "Fast Bowler • IPL 5w (8.88 Ec)"
  },
  {
    "player_id": "db_17",
    "name": "Karim Janat",
    "role": "AR",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.75,
    "basePrice": 0.75,
    "Power_Index": 79.0,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "Afghanistan Pace All-Rounder • T20 3015r & 130w"
  },
  {
    "player_id": "db_18",
    "name": "George Linde",
    "role": "AR",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.5,
    "basePrice": 0.75,
    "Power_Index": 76.5,
    "bowlingStyle": "left-arm orthodox",
    "statsSummary": "South Africa Spin All-Rounder • Left-Arm Orthodox"
  },
  {
    "player_id": "db_19",
    "name": "Jack Edwards",
    "role": "AR",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.5,
    "basePrice": 0.5,
    "Power_Index": 74.5,
    "bowlingStyle": "right-arm fast-medium",
    "statsSummary": "Australia Pace All-Rounder • T20 865r"
  },
  {
    "player_id": "db_20",
    "name": "David Payne",
    "role": "BOWL",
    "nationality": "Overseas",
    "is_overseas": true,
    "price": 0.5,
    "basePrice": 0.5,
    "Power_Index": 74.5,
    "bowlingStyle": "left-arm fast-medium",
    "statsSummary": "England Left-Arm Pacer • IPL 2w"
  },
  {
    "player_id": "db_21",
    "name": "Salil Arora",
    "role": "BAT",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.5,
    "basePrice": 0.5,
    "Power_Index": 74.5,
    "bowlingStyle": "right-arm medium",
    "statsSummary": "Wicketkeeper-Batter • IPL 156r @ 157 SR"
  },
  {
    "player_id": "db_22",
    "name": "Navdeep Saini",
    "role": "BOWL",
    "nationality": "Indian",
    "is_overseas": false,
    "price": 0.5,
    "basePrice": 0.5,
    "Power_Index": 76.0,
    "bowlingStyle": "right-arm fast",
    "statsSummary": "Express Pacer • IPL 23w (8.73 Ec)"
  }
]
