// Exact IPL Career (up to 2026), IPL 2026 Season & Verified Global T20 / SMAT / T20I Stats
// Compiled from official BCCI IPL 2027 list, master IPL CSVs, IPL 2026 CSVs & Cricsheet ball-by-ball DB (through Dec 2026)
export interface PlayerCareerStats {
  debutYear?: number
  lastYear?: number
  seasons?: number
  teams?: string
  uncappedProspect?: boolean
  statsScope?: 'IPL' | 'T20'
  country?: string
  state?: string
  batHand?: string
  bowlStyle?: string
  caps?: {
    test?: number
    odi?: number
    t20i?: number
    ipl?: number
  }
  batting?: {
    inns: number
    notOuts: number
    runs: number
    hs: number
    avg: number
    sr: number
    hundreds: number
    fifties: number
    fours: number
    sixes: number
  }
  bowling?: {
    inns: number
    wkts: number
    econ: number
    avg: number
    sr: number
    best: string
    threeW: number
    fourW: number
    fiveW: number
  }
  ipl2026?: {
    mat: number
    runs?: number
    hs?: string
    batAvg?: number
    batSr?: number
    fifties?: number
    hundreds?: number
    fours?: number
    sixes?: number
    wkts?: number
    econ?: number
    bbi?: string
    bowlAvg?: number
    bowlSr?: number
  }
}

export const PLAYER_STATS_DB: Record<string, PlayerCareerStats> = {
  "a manohar": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Gujarat Titans, Sunrisers Hyderabad",
    "batting": {
      "inns": 20,
      "notOuts": 1,
      "runs": 292,
      "hs": 43,
      "avg": 15.37,
      "sr": 124.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 23,
      "sixes": 14
    },
    "statsScope": "IPL"
  },
  "a mishra": {
    "debutYear": 2008,
    "lastYear": 2024,
    "seasons": 16,
    "teams": "Delhi Capitals, Sunrisers Hyderabad, Lucknow Super Giants",
    "batting": {
      "inns": 55,
      "notOuts": 23,
      "runs": 381,
      "hs": 31,
      "avg": 11.91,
      "sr": 90.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 31,
      "sixes": 5
    },
    "bowling": {
      "inns": 162,
      "wkts": 174,
      "econ": 7.38,
      "avg": 23.82,
      "sr": 19.4,
      "best": "5W",
      "threeW": 12,
      "fourW": 4,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "a zampa": {
    "debutYear": 2016,
    "lastYear": 2025,
    "seasons": 5,
    "teams": "Rising Pune Supergiants, Rising Pune Supergiant, Royal Challengers Bengaluru, Rajasthan Royals, Sunrisers Hyderabad",
    "batting": {
      "inns": 5,
      "notOuts": 0,
      "runs": 15,
      "hs": 7,
      "avg": 3.0,
      "sr": 62.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 22,
      "wkts": 31,
      "econ": 8.38,
      "avg": 21.03,
      "sr": 15.1,
      "best": "6W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "aaron hardie": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "aarya desai": {
    "country": "India",
    "state": "GUCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Gujarat",
    "batting": {
      "inns": 9,
      "notOuts": 0,
      "runs": 187,
      "hs": 47,
      "avg": 20.78,
      "sr": 132.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 15,
      "sixes": 11
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 11.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "aaryavir sehwag": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "abdul samad": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Sunrisers Hyderabad, Lucknow Super Giants",
    "batting": {
      "inns": 58,
      "notOuts": 14,
      "runs": 857,
      "hs": 45,
      "avg": 19.48,
      "sr": 148.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 55,
      "sixes": 55
    },
    "bowling": {
      "inns": 7,
      "wkts": 2,
      "econ": 13.12,
      "avg": 52.5,
      "sr": 24.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 116,
      "hs": "37*",
      "batAvg": 19.33,
      "batSr": 131.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 10,
      "sixes": 5
    },
    "statsScope": "IPL"
  },
  "abhilash shetty": {
    "country": "India",
    "state": "KSCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Karnataka",
    "batting": {
      "inns": 4,
      "notOuts": 1,
      "runs": 2,
      "hs": 1,
      "avg": 0.67,
      "sr": 28.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 5,
      "wkts": 6,
      "econ": 7.73,
      "avg": 20.83,
      "sr": 16.2,
      "best": "4/26",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "abhinandan singh": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Royal Challengers Bengaluru",
    "bowling": {
      "inns": 3,
      "wkts": 3,
      "econ": 12.62,
      "avg": 40.67,
      "sr": 19.3,
      "best": "30/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 3,
      "econ": 12.62,
      "bbi": "30/2",
      "bowlAvg": 40.66,
      "bowlSr": 19.3
    },
    "statsScope": "IPL"
  },
  "abhinav manohar": {
    "country": "India",
    "state": "KSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 27
    },
    "statsScope": "IPL",
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Gujarat Titans, Sunrisers Hyderabad",
    "batting": {
      "inns": 20,
      "notOuts": 1,
      "runs": 292,
      "hs": 43,
      "avg": 15.37,
      "sr": 124.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 23,
      "sixes": 14
    }
  },
  "abhishek pathak": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "abhishek sharma": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Delhi Capitals, Sunrisers Hyderabad",
    "batting": {
      "inns": 89,
      "notOuts": 8,
      "runs": 2379,
      "hs": 141,
      "avg": 29.37,
      "sr": 171.3,
      "hundreds": 2,
      "fifties": 13,
      "fours": 224,
      "sixes": 144
    },
    "bowling": {
      "inns": 36,
      "wkts": 11,
      "econ": 8.56,
      "avg": 31.91,
      "sr": 22.4,
      "best": "32/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 15,
      "runs": 563,
      "hs": "135*",
      "batAvg": 40.21,
      "batSr": 204.7,
      "fifties": 4,
      "hundreds": 1,
      "fours": 50,
      "sixes": 43,
      "wkts": 6,
      "econ": 10.85,
      "bbi": "32/2",
      "bowlAvg": 38.0,
      "bowlSr": 21.0
    },
    "statsScope": "IPL"
  },
  "abishek porel": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 33,
      "notOuts": 3,
      "runs": 769,
      "hs": 65,
      "avg": 25.63,
      "sr": 145.4,
      "hundreds": 0,
      "fifties": 4,
      "fours": 80,
      "sixes": 28
    },
    "ipl2026": {
      "mat": 4,
      "runs": 108,
      "hs": "51",
      "batAvg": 27.0,
      "batSr": 122.7,
      "fifties": 1,
      "hundreds": 0,
      "fours": 15,
      "sixes": 1
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "CAB",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 35
    }
  },
  "adam milne": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Royal Challengers Bengaluru, Mumbai Indians, Chennai Super Kings, Rajasthan Royals",
    "batting": {
      "inns": 7,
      "notOuts": 3,
      "runs": 25,
      "hs": 15,
      "avg": 6.25,
      "sr": 80.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 11,
      "wkts": 7,
      "econ": 9.62,
      "avg": 44.0,
      "sr": 27.4,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 1,
      "runs": 2,
      "hs": "2*",
      "batAvg": 0.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 50,
      "t20i": 60,
      "ipl": 11
    }
  },
  "adarsh singh": {
    "country": "India",
    "state": "UPCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Uttar Pradesh",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 52,
      "hs": 29,
      "avg": 13.0,
      "sr": 115.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 1
    }
  },
  "aditya raval": {
    "country": "India",
    "state": "GCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "aiden markram": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Punjab Kings, Sunrisers Hyderabad, Lucknow Super Giants",
    "batting": {
      "inns": 66,
      "notOuts": 11,
      "runs": 1671,
      "hs": 68,
      "avg": 30.38,
      "sr": 135.5,
      "hundreds": 0,
      "fifties": 10,
      "fours": 131,
      "sixes": 68
    },
    "bowling": {
      "inns": 24,
      "wkts": 6,
      "econ": 9.38,
      "avg": 39.33,
      "sr": 25.2,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "runs": 231,
      "hs": "45",
      "batAvg": 25.67,
      "batSr": 138.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 20,
      "sixes": 11
    },
    "statsScope": "IPL"
  },
  "ajay mandal": {
    "seasons": 6,
    "country": "India",
    "state": "CSCSCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Unorthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2018,
    "lastYear": 2026,
    "teams": "Chhattisgarh",
    "batting": {
      "inns": 26,
      "notOuts": 6,
      "runs": 373,
      "hs": 66,
      "avg": 18.65,
      "sr": 128.6,
      "hundreds": 0,
      "fifties": 2,
      "fours": 31,
      "sixes": 15
    },
    "bowling": {
      "inns": 32,
      "wkts": 29,
      "econ": 7.6,
      "avg": 25.9,
      "sr": 20.4,
      "best": "3/18",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "ajay yadav": {
    "country": "India",
    "state": "DDCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2019,
    "seasons": 1,
    "teams": "Jharkhand",
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 6.25,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "ajinkya rahane": {
    "debutYear": 2008,
    "lastYear": 2026,
    "seasons": 18,
    "teams": "Mumbai Indians, Rajasthan Royals, Rising Pune Supergiants, Rising Pune Supergiant, Delhi Capitals, Kolkata Knight Riders, Chennai Super Kings",
    "batting": {
      "inns": 197,
      "notOuts": 19,
      "runs": 5367,
      "hs": 105,
      "avg": 30.15,
      "sr": 125.6,
      "hundreds": 2,
      "fifties": 35,
      "fours": 539,
      "sixes": 141
    },
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 5.0,
      "avg": 5.0,
      "sr": 6.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 335,
      "hs": "67",
      "batAvg": 25.77,
      "batSr": 135.1,
      "fifties": 2,
      "hundreds": 0,
      "fours": 25,
      "sixes": 18
    },
    "statsScope": "IPL"
  },
  "akash deep": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Royal Challengers Bengaluru, Lucknow Super Giants",
    "batting": {
      "inns": 5,
      "notOuts": 2,
      "runs": 25,
      "hs": 17,
      "avg": 8.33,
      "sr": 178.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 2
    },
    "bowling": {
      "inns": 14,
      "wkts": 10,
      "econ": 11.83,
      "avg": 54.8,
      "sr": 27.8,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "CAB",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 12,
      "odi": 0,
      "t20i": 0,
      "ipl": 14
    }
  },
  "akash madhwal": {
    "debutYear": 2023,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Mumbai Indians, Rajasthan Royals",
    "batting": {
      "inns": 2,
      "notOuts": 2,
      "runs": 8,
      "hs": 4,
      "avg": 8.0,
      "sr": 57.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 17,
      "wkts": 23,
      "econ": 10.06,
      "avg": 25.65,
      "sr": 15.3,
      "best": "5W",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "akash singh": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Rajasthan Royals, Chennai Super Kings, Lucknow Super Giants",
    "bowling": {
      "inns": 12,
      "wkts": 13,
      "econ": 9.87,
      "avg": 28.23,
      "sr": 17.2,
      "best": "26/3",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 4,
      "econ": 11.42,
      "bbi": "26/3",
      "bowlAvg": 20.0,
      "bowlSr": 10.5
    },
    "statsScope": "IPL"
  },
  "akeal hosein": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Sunrisers Hyderabad, Chennai Super Kings",
    "batting": {
      "inns": 3,
      "notOuts": 3,
      "runs": 21,
      "hs": 16,
      "avg": 21.0,
      "sr": 161.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 1
    },
    "bowling": {
      "inns": 8,
      "wkts": 9,
      "econ": 8.3,
      "avg": 26.44,
      "sr": 19.1,
      "best": "17/4",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 7,
      "runs": 5,
      "hs": "3*",
      "batAvg": 0.0,
      "batSr": 166.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 8,
      "econ": 8.02,
      "bbi": "17/4",
      "bowlAvg": 24.75,
      "bowlSr": 18.5
    },
    "statsScope": "IPL"
  },
  "akshat raghuwanshi": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 29,
      "hs": 18,
      "avg": 14.5,
      "sr": 116.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 1
    },
    "ipl2026": {
      "mat": 3,
      "runs": 29,
      "hs": "18",
      "batAvg": 14.5,
      "batSr": 116.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 1
    },
    "statsScope": "IPL"
  },
  "allah mohammad ghazanfar": {
    "country": "Afghanistan",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 1,
      "odi": 24,
      "t20i": 5,
      "ipl": 11
    },
    "statsScope": "IPL",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 2,
      "hs": 2,
      "avg": 2.0,
      "sr": 66.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 11,
      "wkts": 15,
      "econ": 10.02,
      "avg": 25.93,
      "sr": 15.5,
      "best": "2/17",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 11,
      "runs": 2,
      "hs": "2",
      "batAvg": 2.0,
      "batSr": 66.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 15,
      "econ": 10.02,
      "bbi": "2/17",
      "bowlAvg": 25.93,
      "bowlSr": 15.5
    }
  },
  "am ghazanfar": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 2,
      "hs": 2,
      "avg": 2.0,
      "sr": 66.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 11,
      "wkts": 15,
      "econ": 10.02,
      "avg": 25.93,
      "sr": 15.5,
      "best": "17/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 11,
      "runs": 2,
      "hs": "2*",
      "batAvg": 0.0,
      "batSr": 66.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 15,
      "econ": 10.01,
      "bbi": "17/2",
      "bowlAvg": 25.93,
      "bowlSr": 15.5
    },
    "statsScope": "IPL"
  },
  "aman bhadoriya": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2022,
    "seasons": 1,
    "teams": "Madhya Pradesh",
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 6.14,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "aman khan": {
    "debutYear": 2022,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Kolkata Knight Riders, Delhi Capitals",
    "batting": {
      "inns": 10,
      "notOuts": 1,
      "runs": 115,
      "hs": 51,
      "avg": 12.78,
      "sr": 110.6,
      "hundreds": 0,
      "fifties": 1,
      "fours": 8,
      "sixes": 6
    },
    "ipl2026": {
      "mat": 7,
      "runs": 6,
      "hs": "4*",
      "batAvg": 6.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 6,
      "econ": 11.06,
      "bbi": "23/2",
      "bowlAvg": 45.5,
      "bowlSr": 24.7
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "CAP",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 12
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 13.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "aman mokhade": {
    "country": "India",
    "state": "VCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Vidarbha",
    "batting": {
      "inns": 3,
      "notOuts": 0,
      "runs": 70,
      "hs": 68,
      "avg": 23.33,
      "sr": 145.8,
      "hundreds": 0,
      "fifties": 1,
      "fours": 7,
      "sixes": 2
    },
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 0.0,
      "avg": 0.0,
      "sr": 1.0,
      "best": "1/0",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "aman rao perala": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "amit kumar": {
    "country": "India",
    "state": "JSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jharkhand",
    "bowling": {
      "inns": 1,
      "wkts": 3,
      "econ": 7.25,
      "avg": 9.67,
      "sr": 8.0,
      "best": "3/29",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "amshi de silva": {
    "country": "USA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Abu Dhabi Knight Riders, Texas Super Kings",
    "batting": {
      "inns": 7,
      "notOuts": 2,
      "runs": 23,
      "hs": 9,
      "avg": 4.6,
      "sr": 153.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 1
    },
    "bowling": {
      "inns": 15,
      "wkts": 18,
      "econ": 9.38,
      "avg": 26.67,
      "sr": 17.1,
      "best": "4/28",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "andre russell": {
    "debutYear": 2012,
    "lastYear": 2025,
    "seasons": 13,
    "teams": "Delhi Capitals, Kolkata Knight Riders",
    "batting": {
      "inns": 114,
      "notOuts": 20,
      "runs": 2651,
      "hs": 88,
      "avg": 28.2,
      "sr": 174.2,
      "hundreds": 0,
      "fifties": 12,
      "fours": 186,
      "sixes": 223
    },
    "bowling": {
      "inns": 121,
      "wkts": 123,
      "econ": 9.51,
      "avg": 22.72,
      "sr": 14.3,
      "best": "5W",
      "threeW": 10,
      "fourW": 2,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "andries gous": {
    "country": "USA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Abu Dhabi Knight Riders, Antigua and Barbuda Falcons, Desert Vipers, Islamabad United, St Lucia Kings, Trinbago Knight Riders",
    "batting": {
      "inns": 109,
      "notOuts": 14,
      "runs": 3002,
      "hs": 132,
      "avg": 31.6,
      "sr": 141.2,
      "hundreds": 2,
      "fifties": 18,
      "fours": 263,
      "sixes": 155
    }
  },
  "angkrish raghuvanshi": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 30,
      "notOuts": 4,
      "runs": 885,
      "hs": 82,
      "avg": 34.04,
      "sr": 145.6,
      "hundreds": 0,
      "fifties": 7,
      "fours": 86,
      "sixes": 35
    },
    "ipl2026": {
      "mat": 13,
      "runs": 422,
      "hs": "82*",
      "batAvg": 42.2,
      "batSr": 146.5,
      "fifties": 5,
      "hundreds": 0,
      "fours": 40,
      "sixes": 19
    },
    "statsScope": "IPL"
  },
  "aniket rahal": {
    "country": "India",
    "state": "CAU",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Unorthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "aniket verma": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 20,
      "notOuts": 5,
      "runs": 315,
      "hs": 74,
      "avg": 21.0,
      "sr": 160.7,
      "hundreds": 0,
      "fifties": 1,
      "fours": 18,
      "sixes": 25
    },
    "ipl2026": {
      "mat": 10,
      "runs": 79,
      "hs": "43",
      "batAvg": 13.17,
      "batSr": 146.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 6,
      "sixes": 5
    },
    "statsScope": "IPL"
  },
  "anirudh singh": {
    "country": "India",
    "state": "RCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "ankit dabas": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2016,
    "lastYear": 2016,
    "seasons": 1,
    "teams": "Jharkhand",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 18,
      "hs": 13,
      "avg": 9.0,
      "sr": 72.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 9.8,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "ankit kumar": {
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Haryana",
    "batting": {
      "inns": 11,
      "notOuts": 0,
      "runs": 426,
      "hs": 116,
      "avg": 38.73,
      "sr": 154.9,
      "hundreds": 1,
      "fifties": 2,
      "fours": 45,
      "sixes": 19
    }
  },
  "anmol sharma": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "anmolpreet singh": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 9
    },
    "statsScope": "IPL",
    "debutYear": 2021,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Mumbai Indians, Sunrisers Hyderabad",
    "batting": {
      "inns": 9,
      "notOuts": 0,
      "runs": 139,
      "hs": 36,
      "avg": 15.44,
      "sr": 120.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 19,
      "sixes": 3
    }
  },
  "anrich nortje": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Delhi Capitals, Kolkata Knight Riders, Lucknow Super Giants",
    "batting": {
      "inns": 14,
      "notOuts": 7,
      "runs": 49,
      "hs": 23,
      "avg": 7.0,
      "sr": 98.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 0
    },
    "bowling": {
      "inns": 49,
      "wkts": 61,
      "econ": 9.07,
      "avg": 27.16,
      "sr": 18.0,
      "best": "3W",
      "threeW": 4,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 22,
      "odi": 22,
      "t20i": 47,
      "ipl": 49
    },
    "ipl2026": {
      "mat": 1,
      "runs": 0,
      "hs": "0",
      "batAvg": 0.0,
      "batSr": 0.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 0,
      "econ": 9.75,
      "bbi": "-",
      "bowlAvg": 0.0,
      "bowlSr": 0.0
    }
  },
  "anshul kamboj": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Mumbai Indians, Chennai Super Kings",
    "batting": {
      "inns": 10,
      "notOuts": 7,
      "runs": 74,
      "hs": 19,
      "avg": 24.67,
      "sr": 142.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 4
    },
    "bowling": {
      "inns": 25,
      "wkts": 31,
      "econ": 9.97,
      "avg": 26.32,
      "sr": 15.8,
      "best": "22/3",
      "threeW": 4,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 58,
      "hs": "19*",
      "batAvg": 29.0,
      "batSr": 152.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 4,
      "wkts": 21,
      "econ": 10.52,
      "bbi": "22/3",
      "bowlAvg": 25.23,
      "bowlSr": 14.4
    },
    "statsScope": "IPL"
  },
  "anshuman hooda": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "anuj rawat": {
    "debutYear": 2021,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Rajasthan Royals, Royal Challengers Bengaluru",
    "batting": {
      "inns": 21,
      "notOuts": 5,
      "runs": 318,
      "hs": 66,
      "avg": 19.88,
      "sr": 119.1,
      "hundreds": 0,
      "fifties": 1,
      "fours": 26,
      "sixes": 14
    },
    "statsScope": "IPL"
  },
  "anukul roy": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Mumbai Indians, Kolkata Knight Riders",
    "batting": {
      "inns": 14,
      "notOuts": 6,
      "runs": 78,
      "hs": 29,
      "avg": 9.75,
      "sr": 121.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 2
    },
    "bowling": {
      "inns": 22,
      "wkts": 15,
      "econ": 8.7,
      "avg": 27.93,
      "sr": 19.3,
      "best": "31/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 52,
      "hs": "29*",
      "batAvg": 13.0,
      "batSr": 133.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 2,
      "wkts": 9,
      "econ": 9.6,
      "bbi": "31/2",
      "bowlAvg": 29.0,
      "bowlSr": 18.1
    },
    "statsScope": "IPL"
  },
  "arab gul": {
    "country": "Afghanistan",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 2,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Abu Dhabi Knight Riders, MI Emirates",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 5,
      "hs": 5,
      "avg": 5.0,
      "sr": 250.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 9,
      "wkts": 6,
      "econ": 7.04,
      "avg": 28.17,
      "sr": 24.0,
      "best": "2/19",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "arbind rai": {
    "country": "India",
    "state": "KSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "arjun azad": {
    "country": "India",
    "state": "UTCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Chandigarh",
    "batting": {
      "inns": 7,
      "notOuts": 0,
      "runs": 174,
      "hs": 47,
      "avg": 24.86,
      "sr": 156.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 14,
      "sixes": 10
    }
  },
  "arjun rajput": {
    "country": "India",
    "state": "PCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 12.5,
      "avg": 25.0,
      "sr": 12.0,
      "best": "1/25",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "arjun tendulkar": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Mumbai Indians, Lucknow Super Giants",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 18,
      "hs": 13,
      "avg": 18.0,
      "sr": 128.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 6,
      "wkts": 4,
      "econ": 9.25,
      "avg": 32.0,
      "sr": 20.8,
      "best": "36/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 1,
      "runs": 5,
      "hs": "5*",
      "batAvg": 0.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 1,
      "econ": 9.0,
      "bbi": "36/1",
      "bowlAvg": 38.0,
      "bowlSr": 24.0
    },
    "statsScope": "IPL"
  },
  "arshdeep singh": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 14,
      "notOuts": -50,
      "runs": 32,
      "hs": 10,
      "avg": 0.5,
      "sr": 68.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 0
    },
    "bowling": {
      "inns": 95,
      "wkts": 111,
      "econ": 9.19,
      "avg": 28.03,
      "sr": 18.3,
      "best": "22/3",
      "threeW": 9,
      "fourW": 2,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 14,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 14,
      "econ": 10.2,
      "bbi": "22/3",
      "bowlAvg": 38.64,
      "bowlSr": 22.7
    },
    "statsScope": "IPL"
  },
  "arshin kulkarni": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 26,
      "hs": 17,
      "avg": 6.5,
      "sr": 78.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 17,
      "hs": "17",
      "batAvg": 8.5,
      "batSr": 68.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "aryaman singh": {
    "country": "India",
    "state": "HPCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Himachal Pradesh",
    "batting": {
      "inns": 3,
      "notOuts": 1,
      "runs": 36,
      "hs": 30,
      "avg": 18.0,
      "sr": 144.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 2
    },
    "bowling": {
      "inns": 7,
      "wkts": 9,
      "econ": 6.58,
      "avg": 18.89,
      "sr": 17.2,
      "best": "3/19",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "aryan juyal": {
    "seasons": 5,
    "country": "India",
    "state": "UPCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "teams": "Uttar Pradesh",
    "batting": {
      "inns": 12,
      "notOuts": 1,
      "runs": 239,
      "hs": 83,
      "avg": 21.73,
      "sr": 140.6,
      "hundreds": 0,
      "fifties": 2,
      "fours": 25,
      "sixes": 10
    }
  },
  "aryan pandey": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "as joseph": {
    "debutYear": 2019,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Mumbai Indians, Gujarat Titans, Royal Challengers Bengaluru",
    "batting": {
      "inns": 5,
      "notOuts": 4,
      "runs": 27,
      "hs": 15,
      "avg": 27.0,
      "sr": 84.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 22,
      "wkts": 21,
      "econ": 9.55,
      "avg": 32.9,
      "sr": 20.7,
      "best": "6W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "ashish siwach": {
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "ashok sharma": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 2,
      "notOuts": 2,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 25.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 6,
      "wkts": 6,
      "econ": 10.86,
      "avg": 38.0,
      "sr": 21.0,
      "best": "32/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 6,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 25.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 6,
      "econ": 10.85,
      "bbi": "32/2",
      "bowlAvg": 38.0,
      "bowlSr": 21.0
    },
    "statsScope": "IPL"
  },
  "ashutosh sharma": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Punjab Kings, Delhi Capitals",
    "batting": {
      "inns": 26,
      "notOuts": 7,
      "runs": 564,
      "hs": 66,
      "avg": 29.68,
      "sr": 168.9,
      "hundreds": 0,
      "fifties": 2,
      "fours": 39,
      "sixes": 40
    },
    "ipl2026": {
      "mat": 8,
      "runs": 171,
      "hs": "39",
      "batAvg": 34.2,
      "batSr": 181.9,
      "fifties": 0,
      "hundreds": 0,
      "fours": 15,
      "sixes": 12,
      "wkts": 6,
      "econ": 10.85,
      "bbi": "32/2",
      "bowlAvg": 38.0,
      "bowlSr": 21.0
    },
    "statsScope": "IPL"
  },
  "ashwani kumar": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 16.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 10,
      "wkts": 17,
      "econ": 10.95,
      "avg": 19.65,
      "sr": 10.8,
      "best": "24/4",
      "threeW": 0,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 16.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 6,
      "econ": 10.2,
      "bbi": "24/4",
      "bowlAvg": 17.0,
      "bowlSr": 10.0
    },
    "statsScope": "IPL"
  },
  "ashwanth valthapa": {
    "country": "India",
    "state": "TNCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "ashwin hebbar": {
    "country": "India",
    "state": "ACA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Andhra",
    "batting": {
      "inns": 44,
      "notOuts": 5,
      "runs": 1239,
      "hs": 103,
      "avg": 31.77,
      "sr": 136.6,
      "hundreds": 1,
      "fifties": 7,
      "fours": 118,
      "sixes": 48
    },
    "bowling": {
      "inns": 5,
      "wkts": 0,
      "econ": 12.22,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "at rayudu": {
    "debutYear": 2010,
    "lastYear": 2023,
    "seasons": 14,
    "teams": "Mumbai Indians, Chennai Super Kings",
    "batting": {
      "inns": 185,
      "notOuts": 30,
      "runs": 4348,
      "hs": 100,
      "avg": 28.05,
      "sr": 127.5,
      "hundreds": 1,
      "fifties": 22,
      "fours": 359,
      "sixes": 173
    },
    "statsScope": "IPL"
  },
  "atharva ankolekar": {
    "seasons": 4,
    "country": "India",
    "state": "MCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "teams": "Mumbai",
    "batting": {
      "inns": 11,
      "notOuts": 5,
      "runs": 115,
      "hs": 37,
      "avg": 19.17,
      "sr": 147.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 7
    },
    "bowling": {
      "inns": 19,
      "wkts": 22,
      "econ": 7.14,
      "avg": 21.91,
      "sr": 18.4,
      "best": "3/17",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "atharva taide": {
    "debutYear": 2023,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Punjab Kings, Sunrisers Hyderabad",
    "batting": {
      "inns": 10,
      "notOuts": 0,
      "runs": 260,
      "hs": 66,
      "avg": 26.0,
      "sr": 146.9,
      "hundreds": 0,
      "fifties": 2,
      "fours": 30,
      "sixes": 8
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "VCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 10
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 24.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "athish sr": {
    "country": "India",
    "state": "TNCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "atif mushtaq": {
    "country": "India",
    "state": "JKCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "atit sheth": {
    "country": "India",
    "state": "BCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Baroda",
    "batting": {
      "inns": 26,
      "notOuts": 17,
      "runs": 274,
      "hs": 45,
      "avg": 30.44,
      "sr": 134.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 23,
      "sixes": 12
    },
    "bowling": {
      "inns": 54,
      "wkts": 73,
      "econ": 7.91,
      "avg": 20.21,
      "sr": 15.3,
      "best": "5/13",
      "threeW": 8,
      "fourW": 1,
      "fiveW": 1
    }
  },
  "auqib dar": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "avesh khan": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Royal Challengers Bengaluru, Delhi Capitals, Lucknow Super Giants, Rajasthan Royals",
    "batting": {
      "inns": 15,
      "notOuts": 11,
      "runs": 68,
      "hs": 19,
      "avg": 17.0,
      "sr": 158.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 4
    },
    "bowling": {
      "inns": 82,
      "wkts": 93,
      "econ": 9.26,
      "avg": 28.62,
      "sr": 18.5,
      "best": "23/2",
      "threeW": 10,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 7,
      "runs": 6,
      "hs": "4*",
      "batAvg": 6.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 6,
      "econ": 11.06,
      "bbi": "23/2",
      "bowlAvg": 45.5,
      "bowlSr": 24.7
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 8,
      "t20i": 25,
      "ipl": 83
    }
  },
  "axar patel": {
    "debutYear": 2014,
    "lastYear": 2026,
    "seasons": 13,
    "teams": "Punjab Kings, Delhi Capitals",
    "batting": {
      "inns": 134,
      "notOuts": 37,
      "runs": 2089,
      "hs": 66,
      "avg": 21.54,
      "sr": 133.7,
      "hundreds": 0,
      "fifties": 4,
      "fours": 146,
      "sixes": 100
    },
    "bowling": {
      "inns": 173,
      "wkts": 139,
      "econ": 7.43,
      "avg": 31.88,
      "sr": 25.7,
      "best": "18/2",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 173,
      "hs": "56",
      "batAvg": 19.22,
      "batSr": 131.1,
      "fifties": 1,
      "hundreds": 0,
      "fours": 16,
      "sixes": 6,
      "wkts": 11,
      "econ": 8.18,
      "bbi": "18/2",
      "bowlAvg": 32.72,
      "bowlSr": 24.0
    },
    "statsScope": "IPL"
  },
  "ayush badoni": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 56,
      "notOuts": 10,
      "runs": 1178,
      "hs": 74,
      "avg": 25.61,
      "sr": 140.9,
      "hundreds": 0,
      "fifties": 7,
      "fours": 96,
      "sixes": 47
    },
    "bowling": {
      "inns": 8,
      "wkts": 4,
      "econ": 6.55,
      "avg": 6.0,
      "sr": 5.5,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 10,
      "runs": 215,
      "hs": "54",
      "batAvg": 21.5,
      "batSr": 152.5,
      "fifties": 1,
      "hundreds": 0,
      "fours": 23,
      "sixes": 9
    },
    "statsScope": "IPL"
  },
  "ayush mhatre": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 13,
      "notOuts": 0,
      "runs": 441,
      "hs": 94,
      "avg": 33.92,
      "sr": 183.8,
      "hundreds": 0,
      "fifties": 3,
      "fours": 51,
      "sixes": 23
    },
    "ipl2026": {
      "mat": 6,
      "runs": 201,
      "hs": "73",
      "batAvg": 33.5,
      "batSr": 177.9,
      "fifties": 2,
      "hundreds": 0,
      "fours": 20,
      "sixes": 12
    },
    "statsScope": "IPL"
  },
  "ayush vartak": {
    "country": "India",
    "state": "MCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "azmatullah omarzai": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Gujarat Titans, Punjab Kings",
    "batting": {
      "inns": 11,
      "notOuts": 1,
      "runs": 151,
      "hs": 38,
      "avg": 15.1,
      "sr": 149.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 11,
      "sixes": 10
    },
    "bowling": {
      "inns": 18,
      "wkts": 15,
      "econ": 9.63,
      "avg": 37.87,
      "sr": 23.6,
      "best": "36/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 52,
      "hs": "38",
      "batAvg": 26.0,
      "batSr": 192.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 5,
      "wkts": 3,
      "econ": 9.36,
      "bbi": "36/2",
      "bowlAvg": 34.33,
      "bowlSr": 22.0
    },
    "statsScope": "IPL"
  },
  "badal rawat": {
    "country": "India",
    "state": "CAP",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Unorthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Puducherry",
    "batting": {
      "inns": 2,
      "notOuts": 2,
      "runs": 2,
      "hs": 1,
      "avg": 2.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 7,
      "wkts": 9,
      "econ": 7.07,
      "avg": 21.22,
      "sr": 18.0,
      "best": "3/12",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "bailapudi yeswanth": {
    "country": "India",
    "state": "ACA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Andhra",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 1,
      "hs": 1,
      "avg": 0.5,
      "sr": 33.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 11,
      "wkts": 12,
      "econ": 6.36,
      "avg": 23.33,
      "sr": 22.0,
      "best": "3/32",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "balasubramaniam sachin": {
    "country": "India",
    "state": "TNCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Tamil Nadu",
    "batting": {
      "inns": 7,
      "notOuts": 0,
      "runs": 282,
      "hs": 82,
      "avg": 40.29,
      "sr": 143.1,
      "hundreds": 0,
      "fifties": 2,
      "fours": 27,
      "sixes": 13
    }
  },
  "ben duckett": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "ben dwarshuis": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab Kings",
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 12.75,
      "avg": 51.0,
      "sr": 24.0,
      "best": "51/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 1,
      "wkts": 1,
      "econ": 12.75,
      "bbi": "51/1",
      "bowlAvg": 51.0,
      "bowlSr": 24.0
    },
    "statsScope": "IPL"
  },
  "ben stokes": {
    "country": "England",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 122,
      "odi": 114,
      "t20i": 43,
      "ipl": 45
    },
    "statsScope": "IPL",
    "debutYear": 2017,
    "lastYear": 2023,
    "seasons": 6,
    "teams": "Chennai Super Kings, Rajasthan Royals, Rising Pune Supergiant",
    "batting": {
      "inns": 43,
      "notOuts": 5,
      "runs": 935,
      "hs": 107,
      "avg": 24.61,
      "sr": 134.0,
      "hundreds": 2,
      "fifties": 2,
      "fours": 81,
      "sixes": 32
    },
    "bowling": {
      "inns": 38,
      "wkts": 28,
      "econ": 8.64,
      "avg": 35.43,
      "sr": 24.6,
      "best": "3/15",
      "threeW": 3,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "bevon jacobs": {
    "seasons": 4,
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 16,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "teams": "Antigua and Barbuda Falcons, Auckland, Canterbury, MI Emirates, New Zealand, Quetta Gladiators",
    "batting": {
      "inns": 46,
      "notOuts": 12,
      "runs": 1240,
      "hs": 90,
      "avg": 36.47,
      "sr": 147.8,
      "hundreds": 0,
      "fifties": 9,
      "fours": 81,
      "sixes": 73
    }
  },
  "bhuvneshwar kumar": {
    "debutYear": 2011,
    "lastYear": 2026,
    "seasons": 16,
    "teams": "Pune Warriors, Sunrisers Hyderabad, Royal Challengers Bengaluru",
    "batting": {
      "inns": 75,
      "notOuts": 37,
      "runs": 354,
      "hs": 27,
      "avg": 9.32,
      "sr": 93.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 34,
      "sixes": 4
    },
    "bowling": {
      "inns": 206,
      "wkts": 226,
      "econ": 7.71,
      "avg": 26.16,
      "sr": 20.4,
      "best": "23/4",
      "threeW": 17,
      "fourW": 3,
      "fiveW": 2
    },
    "ipl2026": {
      "mat": 18,
      "runs": 34,
      "hs": "15*",
      "batAvg": 0.0,
      "batSr": 130.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 1,
      "wkts": 28,
      "econ": 7.95,
      "bbi": "23/4",
      "bowlAvg": 17.89,
      "bowlSr": 13.5
    },
    "statsScope": "IPL"
  },
  "billy stanlake": {
    "country": "Australia",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 9,
      "t20i": 20,
      "ipl": 6
    },
    "statsScope": "IPL",
    "debutYear": 2017,
    "lastYear": 2018,
    "seasons": 2,
    "teams": "Royal Challengers Bangalore, Sunrisers Hyderabad",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 5,
      "hs": 5,
      "avg": 5.0,
      "sr": 250.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 6,
      "wkts": 7,
      "econ": 8.33,
      "avg": 28.57,
      "sr": 20.6,
      "best": "2/21",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "bipin saurabh": {
    "country": "India",
    "state": "BICA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Bihar",
    "batting": {
      "inns": 13,
      "notOuts": 0,
      "runs": 363,
      "hs": 84,
      "avg": 27.92,
      "sr": 134.9,
      "hundreds": 0,
      "fifties": 3,
      "fours": 35,
      "sixes": 18
    }
  },
  "blair tickner": {
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 6,
      "odi": 21,
      "t20i": 19,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Central Districts, Derbyshire, New Zealand",
    "batting": {
      "inns": 15,
      "notOuts": 8,
      "runs": 52,
      "hs": 22,
      "avg": 7.43,
      "sr": 91.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 2
    },
    "bowling": {
      "inns": 90,
      "wkts": 125,
      "econ": 8.89,
      "avg": 23.03,
      "sr": 15.5,
      "best": "4/23",
      "threeW": 8,
      "fourW": 5,
      "fiveW": 0
    }
  },
  "blessing muzarabani": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Kolkata Knight Riders",
    "bowling": {
      "inns": 2,
      "wkts": 4,
      "econ": 10.71,
      "avg": 18.75,
      "sr": 10.5,
      "best": "44/4",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 2,
      "wkts": 4,
      "econ": 10.71,
      "bbi": "44/4",
      "bowlAvg": 18.75,
      "bowlSr": 10.5
    },
    "statsScope": "IPL",
    "country": "Zimbabwe",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 21,
      "odi": 65,
      "t20i": 100,
      "ipl": 2
    }
  },
  "brijesh sharma": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 2,
      "notOuts": 2,
      "runs": 2,
      "hs": 1,
      "avg": 2.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 13,
      "wkts": 14,
      "econ": 9.89,
      "avg": 32.14,
      "sr": 19.5,
      "best": "18/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 2,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 50.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 14,
      "econ": 9.89,
      "bbi": "18/2",
      "bowlAvg": 32.14,
      "bowlSr": 19.5
    },
    "statsScope": "IPL"
  },
  "brydon carse": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "c sakariya": {
    "debutYear": 2021,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Rajasthan Royals, Delhi Capitals, Kolkata Knight Riders",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 20,
      "hs": 7,
      "avg": 3.33,
      "sr": 64.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 20,
      "wkts": 20,
      "econ": 8.44,
      "avg": 29.95,
      "sr": 21.3,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "cameron green": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Mumbai Indians, Royal Challengers Bengaluru, Kolkata Knight Riders",
    "batting": {
      "inns": 42,
      "notOuts": 15,
      "runs": 1029,
      "hs": 100,
      "avg": 38.11,
      "sr": 151.1,
      "hundreds": 1,
      "fifties": 4,
      "fours": 84,
      "sixes": 49
    },
    "bowling": {
      "inns": 39,
      "wkts": 23,
      "econ": 9.44,
      "avg": 39.04,
      "sr": 24.8,
      "best": "23/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 322,
      "hs": "79",
      "batAvg": 32.2,
      "batSr": 145.7,
      "fifties": 2,
      "hundreds": 0,
      "fours": 22,
      "sixes": 17,
      "wkts": 7,
      "econ": 10.63,
      "bbi": "23/2",
      "bowlAvg": 33.42,
      "bowlSr": 18.9
    },
    "statsScope": "IPL"
  },
  "chetan sakariya": {
    "country": "India",
    "state": "SCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 20
    },
    "statsScope": "IPL",
    "debutYear": 2021,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Delhi Capitals, Kolkata Knight Riders, Rajasthan Royals",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 20,
      "hs": 7,
      "avg": 3.33,
      "sr": 64.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 20,
      "wkts": 20,
      "econ": 8.62,
      "avg": 31.9,
      "sr": 22.2,
      "best": "3/31",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "chiragvir dhindsa": {
    "country": "India",
    "state": "UTCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Chandigarh",
    "batting": {
      "inns": 6,
      "notOuts": 1,
      "runs": 41,
      "hs": 27,
      "avg": 8.2,
      "sr": 117.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 3
    },
    "bowling": {
      "inns": 7,
      "wkts": 6,
      "econ": 5.5,
      "avg": 22.0,
      "sr": 24.0,
      "best": "2/20",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "chris green": {
    "country": "Australia",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 1,
      "ipl": 1
    },
    "statsScope": "IPL",
    "debutYear": 2020,
    "lastYear": 2020,
    "seasons": 1,
    "teams": "Kolkata Knight Riders",
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 8.47,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "cj jordan": {
    "debutYear": 2016,
    "lastYear": 2023,
    "seasons": 7,
    "teams": "Royal Challengers Bengaluru, Sunrisers Hyderabad, Punjab Kings, Chennai Super Kings, Mumbai Indians",
    "batting": {
      "inns": 12,
      "notOuts": 2,
      "runs": 81,
      "hs": 30,
      "avg": 8.1,
      "sr": 105.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 3
    },
    "bowling": {
      "inns": 34,
      "wkts": 30,
      "econ": 9.68,
      "avg": 34.63,
      "sr": 21.5,
      "best": "4W",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "connor esterhuizen": {
    "country": "South Africa",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 3,
      "t20i": 10,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Abu Dhabi Knight Riders, MI Cape Town, Pretoria Capitals, San Francisco Unicorns, South Africa",
    "batting": {
      "inns": 37,
      "notOuts": 4,
      "runs": 797,
      "hs": 88,
      "avg": 24.15,
      "sr": 125.9,
      "hundreds": 0,
      "fifties": 5,
      "fours": 68,
      "sixes": 37
    }
  },
  "cooper connolly": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 13,
      "notOuts": 2,
      "runs": 491,
      "hs": 107,
      "avg": 44.64,
      "sr": 163.1,
      "hundreds": 1,
      "fifties": 2,
      "fours": 43,
      "sixes": 32
    },
    "ipl2026": {
      "mat": 14,
      "runs": 491,
      "hs": "107*",
      "batAvg": 44.64,
      "batSr": 163.1,
      "fifties": 2,
      "hundreds": 1,
      "fours": 43,
      "sixes": 32
    },
    "statsScope": "IPL"
  },
  "corbin bosch": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 6,
      "notOuts": 3,
      "runs": 97,
      "hs": 32,
      "avg": 32.33,
      "sr": 154.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 8,
      "sixes": 5
    },
    "bowling": {
      "inns": 8,
      "wkts": 13,
      "econ": 9.2,
      "avg": 19.23,
      "sr": 12.5,
      "best": "26/4",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 50,
      "hs": "32*",
      "batAvg": 50.0,
      "batSr": 161.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 5,
      "sixes": 2,
      "wkts": 12,
      "econ": 9.68,
      "bbi": "26/4",
      "bowlAvg": 16.25,
      "bowlSr": 10.1
    },
    "statsScope": "IPL"
  },
  "cv varun": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings, Kolkata Knight Riders",
    "batting": {
      "inns": 13,
      "notOuts": 13,
      "runs": 31,
      "hs": 10,
      "avg": 31.0,
      "sr": 58.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 94,
      "wkts": 111,
      "econ": 7.72,
      "avg": 24.73,
      "sr": 19.2,
      "best": "14/3",
      "threeW": 9,
      "fourW": 1,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 11,
      "runs": 5,
      "hs": "5",
      "batAvg": 2.5,
      "batSr": 83.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 11,
      "econ": 8.78,
      "bbi": "14/3",
      "bowlAvg": 32.72,
      "bowlSr": 22.4
    },
    "statsScope": "IPL"
  },
  "da warner": {
    "debutYear": 2009,
    "lastYear": 2024,
    "seasons": 15,
    "teams": "Delhi Capitals, Sunrisers Hyderabad",
    "batting": {
      "inns": 184,
      "notOuts": 22,
      "runs": 6565,
      "hs": 126,
      "avg": 40.52,
      "sr": 139.8,
      "hundreds": 4,
      "fifties": 62,
      "fours": 663,
      "sixes": 236
    },
    "statsScope": "IPL"
  },
  "daksh kamra": {
    "seasons": 0,
    "uncappedProspect": true,
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    }
  },
  "dan lawrence": {
    "country": "England",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 17,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2015,
    "lastYear": 2026,
    "seasons": 12,
    "teams": "Brisbane Heat, Desert Vipers, Dubai Capitals, Essex, Melbourne Stars, Paarl Royals",
    "batting": {
      "inns": 152,
      "notOuts": 20,
      "runs": 3675,
      "hs": 120,
      "avg": 27.84,
      "sr": 142.3,
      "hundreds": 1,
      "fifties": 22,
      "fours": 315,
      "sixes": 136
    },
    "bowling": {
      "inns": 85,
      "wkts": 64,
      "econ": 7.56,
      "avg": 21.98,
      "sr": 17.4,
      "best": "4/35",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "daniel sams": {
    "country": "Australia",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 10,
      "ipl": 17
    },
    "statsScope": "IPL",
    "debutYear": 2020,
    "lastYear": 2022,
    "seasons": 3,
    "teams": "Delhi Capitals, Mumbai Indians, Royal Challengers Bangalore",
    "batting": {
      "inns": 13,
      "notOuts": 4,
      "runs": 44,
      "hs": 15,
      "avg": 4.89,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 3
    },
    "bowling": {
      "inns": 16,
      "wkts": 14,
      "econ": 8.72,
      "avg": 37.36,
      "sr": 25.7,
      "best": "4/30",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "danish": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "danish malewar": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 2,
      "hs": 2,
      "avg": 1.0,
      "sr": 40.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 2,
      "hs": "2",
      "batAvg": 1.0,
      "batSr": 40.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "VCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 2
    }
  },
  "darshan nalkande": {
    "debutYear": 2022,
    "lastYear": 2024,
    "seasons": 3,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 12,
      "hs": 12,
      "avg": 6.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 6,
      "wkts": 6,
      "econ": 10.57,
      "avg": 24.67,
      "sr": 14.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "daryl mitchell": {
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 41,
      "odi": 65,
      "t20i": 109,
      "ipl": 15
    },
    "statsScope": "IPL",
    "debutYear": 2022,
    "lastYear": 2024,
    "seasons": 2,
    "teams": "Chennai Super Kings, Rajasthan Royals",
    "batting": {
      "inns": 15,
      "notOuts": 2,
      "runs": 351,
      "hs": 63,
      "avg": 27.0,
      "sr": 131.5,
      "hundreds": 0,
      "fifties": 2,
      "fours": 28,
      "sixes": 10
    },
    "bowling": {
      "inns": 4,
      "wkts": 1,
      "econ": 12.12,
      "avg": 97.0,
      "sr": 48.0,
      "best": "1/18",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "dasun shanaka": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Gujarat Titans, Rajasthan Royals",
    "batting": {
      "inns": 8,
      "notOuts": 1,
      "runs": 89,
      "hs": 29,
      "avg": 12.71,
      "sr": 123.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 5
    },
    "bowling": {
      "inns": 3,
      "wkts": 1,
      "econ": 10.0,
      "avg": 60.0,
      "sr": 36.0,
      "best": "29/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 7,
      "runs": 63,
      "hs": "29",
      "batAvg": 12.6,
      "batSr": 136.9,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 4,
      "wkts": 1,
      "econ": 10.0,
      "bbi": "29/1",
      "bowlAvg": 60.0,
      "bowlSr": 36.0
    },
    "statsScope": "IPL"
  },
  "david miller": {
    "debutYear": 2012,
    "lastYear": 2026,
    "seasons": 15,
    "teams": "Punjab Kings, Rajasthan Royals, Gujarat Titans, Lucknow Super Giants, Delhi Capitals",
    "batting": {
      "inns": 143,
      "notOuts": 52,
      "runs": 3288,
      "hs": 101,
      "avg": 36.13,
      "sr": 139.5,
      "hundreds": 1,
      "fifties": 14,
      "fours": 235,
      "sixes": 152
    },
    "ipl2026": {
      "mat": 11,
      "runs": 211,
      "hs": "51",
      "batAvg": 35.17,
      "batSr": 154.0,
      "fifties": 1,
      "hundreds": 0,
      "fours": 15,
      "sixes": 14
    },
    "statsScope": "IPL"
  },
  "david payne": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 6,
      "hs": 6,
      "avg": 6.0,
      "sr": 120.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 2,
      "wkts": 2,
      "econ": 14.0,
      "avg": 35.0,
      "sr": 15.0,
      "best": "35/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 6,
      "hs": "6*",
      "batAvg": 0.0,
      "batSr": 120.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 2,
      "econ": 14.0,
      "bbi": "35/2",
      "bowlAvg": 35.0,
      "bowlSr": 15.0
    },
    "statsScope": "IPL"
  },
  "david wiese": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 15,
      "t20i": 54,
      "ipl": 19
    },
    "statsScope": "IPL",
    "debutYear": 2015,
    "lastYear": 2023,
    "seasons": 3,
    "teams": "Kolkata Knight Riders, Royal Challengers Bangalore",
    "batting": {
      "inns": 11,
      "notOuts": 6,
      "runs": 148,
      "hs": 47,
      "avg": 29.6,
      "sr": 146.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 12,
      "sixes": 7
    },
    "bowling": {
      "inns": 15,
      "wkts": 16,
      "econ": 8.92,
      "avg": 27.5,
      "sr": 18.5,
      "best": "4/33",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "deepak chahar": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Rising Pune Supergiants, Rising Pune Supergiant, Chennai Super Kings, Mumbai Indians",
    "batting": {
      "inns": 20,
      "notOuts": 10,
      "runs": 142,
      "hs": 39,
      "avg": 14.2,
      "sr": 137.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 8,
      "sixes": 9
    },
    "bowling": {
      "inns": 103,
      "wkts": 96,
      "econ": 8.31,
      "avg": 29.39,
      "sr": 21.2,
      "best": "33/2",
      "threeW": 5,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 25,
      "hs": "10",
      "batAvg": 12.5,
      "batSr": 131.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 1,
      "wkts": 8,
      "econ": 10.39,
      "bbi": "33/2",
      "bowlAvg": 35.62,
      "bowlSr": 19.1
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "RCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 13,
      "t20i": 25,
      "ipl": 103
    }
  },
  "deepak hooda": {
    "country": "India",
    "state": "RCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 10,
      "t20i": 21,
      "ipl": 125
    },
    "statsScope": "IPL",
    "debutYear": 2015,
    "lastYear": 2025,
    "seasons": 11,
    "teams": "Chennai Super Kings, Kings XI Punjab, Lucknow Super Giants, Punjab Kings, Rajasthan Royals, Sunrisers Hyderabad",
    "batting": {
      "inns": 101,
      "notOuts": 16,
      "runs": 1496,
      "hs": 64,
      "avg": 17.6,
      "sr": 127.6,
      "hundreds": 0,
      "fifties": 8,
      "fours": 98,
      "sixes": 62
    },
    "bowling": {
      "inns": 34,
      "wkts": 10,
      "econ": 8.64,
      "avg": 54.6,
      "sr": 37.9,
      "best": "2/16",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "deepesh devendran": {
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "dev lakra": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Delhi",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    }
  },
  "devdutt padikkal": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Royal Challengers Bengaluru, Rajasthan Royals, Lucknow Super Giants",
    "batting": {
      "inns": 89,
      "notOuts": 4,
      "runs": 2270,
      "hs": 101,
      "avg": 26.71,
      "sr": 133.1,
      "hundreds": 1,
      "fifties": 14,
      "fours": 239,
      "sixes": 80
    },
    "ipl2026": {
      "mat": 16,
      "runs": 464,
      "hs": "61",
      "batAvg": 33.14,
      "batSr": 168.7,
      "fifties": 3,
      "hundreds": 0,
      "fours": 49,
      "sixes": 24
    },
    "statsScope": "IPL"
  },
  "devon conway": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 28,
      "notOuts": 3,
      "runs": 1080,
      "hs": 92,
      "avg": 43.2,
      "sr": 139.7,
      "hundreds": 0,
      "fifties": 11,
      "fours": 116,
      "sixes": 34
    },
    "statsScope": "IPL"
  },
  "dewald brevis": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Mumbai Indians, Chennai Super Kings",
    "batting": {
      "inns": 24,
      "notOuts": 0,
      "runs": 606,
      "hs": 57,
      "avg": 25.25,
      "sr": 146.0,
      "hundreds": 0,
      "fifties": 2,
      "fours": 38,
      "sixes": 43
    },
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 16.0,
      "avg": 8.0,
      "sr": 3.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 11,
      "runs": 151,
      "hs": "44",
      "batAvg": 18.88,
      "batSr": 128.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 8,
      "sixes": 10
    },
    "statsScope": "IPL"
  },
  "dheeraj kumar": {
    "country": "India",
    "state": "ACA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Andhra",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 60,
      "hs": 19,
      "avg": 10.0,
      "sr": 139.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 5
    }
  },
  "dhruv jurel": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 51,
      "notOuts": 13,
      "runs": 1195,
      "hs": 81,
      "avg": 31.45,
      "sr": 154.2,
      "hundreds": 0,
      "fifties": 10,
      "fours": 98,
      "sixes": 62
    },
    "ipl2026": {
      "mat": 16,
      "runs": 515,
      "hs": "81*",
      "batAvg": 36.79,
      "batSr": 154.7,
      "fifties": 6,
      "hundreds": 0,
      "fours": 47,
      "sixes": 24
    },
    "statsScope": "IPL"
  },
  "dian forrester": {
    "country": "South Africa",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 5,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Joburg Super Kings, Kent, Rawalpindiz, South Africa, Texas Super Kings",
    "batting": {
      "inns": 25,
      "notOuts": 12,
      "runs": 511,
      "hs": 80,
      "avg": 39.31,
      "sr": 146.8,
      "hundreds": 0,
      "fifties": 1,
      "fours": 37,
      "sixes": 29
    },
    "bowling": {
      "inns": 13,
      "wkts": 9,
      "econ": 8.14,
      "avg": 23.22,
      "sr": 17.1,
      "best": "3/25",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "digvesh": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 3,
      "notOuts": 2,
      "runs": 3,
      "hs": 2,
      "avg": 3.0,
      "sr": 37.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 23,
      "wkts": 19,
      "econ": 9.08,
      "avg": 43.47,
      "sr": 28.7,
      "best": "45/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 10,
      "runs": 2,
      "hs": "2*",
      "batAvg": 0.0,
      "batSr": 40.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 5,
      "econ": 10.17,
      "bbi": "45/2",
      "bowlAvg": 79.4,
      "bowlSr": 46.8
    },
    "statsScope": "IPL"
  },
  "digvesh singh": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 3,
      "notOuts": 2,
      "runs": 3,
      "hs": 2,
      "avg": 3.0,
      "sr": 37.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 23,
      "wkts": 19,
      "econ": 9.08,
      "avg": 43.47,
      "sr": 28.7,
      "best": "45/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 10,
      "runs": 2,
      "hs": "2*",
      "batAvg": 0.0,
      "batSr": 40.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 5,
      "econ": 10.17,
      "bbi": "45/2",
      "bowlAvg": 79.4,
      "bowlSr": 46.8
    },
    "statsScope": "IPL"
  },
  "dilshan madushanka": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 9.0,
      "avg": 36.0,
      "sr": 24.0,
      "best": "36/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 1,
      "wkts": 1,
      "econ": 9.0,
      "bbi": "36/1",
      "bowlAvg": 38.0,
      "bowlSr": 24.0
    },
    "statsScope": "IPL",
    "country": "Sri Lanka",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 2,
      "odi": 36,
      "t20i": 22,
      "ipl": 1
    }
  },
  "dinesh bana": {
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Haryana",
    "batting": {
      "inns": 5,
      "notOuts": 0,
      "runs": 74,
      "hs": 42,
      "avg": 14.8,
      "sr": 160.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 7
    }
  },
  "divansh rawat": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "divyansh joshi": {
    "country": "India",
    "state": "UPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Uttar Pradesh",
    "batting": {
      "inns": 7,
      "notOuts": 0,
      "runs": 124,
      "hs": 65,
      "avg": 17.71,
      "sr": 142.5,
      "hundreds": 0,
      "fifties": 1,
      "fours": 13,
      "sixes": 7
    },
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 18.92,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "dj hooda": {
    "debutYear": 2015,
    "lastYear": 2025,
    "seasons": 11,
    "teams": "Rajasthan Royals, Sunrisers Hyderabad, Punjab Kings, Lucknow Super Giants, Chennai Super Kings",
    "batting": {
      "inns": 101,
      "notOuts": 16,
      "runs": 1496,
      "hs": 64,
      "avg": 17.6,
      "sr": 127.6,
      "hundreds": 0,
      "fifties": 8,
      "fours": 98,
      "sixes": 62
    },
    "bowling": {
      "inns": 34,
      "wkts": 10,
      "econ": 8.64,
      "avg": 46.8,
      "sr": 32.5,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "dj mitchell": {
    "debutYear": 2022,
    "lastYear": 2024,
    "seasons": 2,
    "teams": "Rajasthan Royals, Chennai Super Kings",
    "batting": {
      "inns": 15,
      "notOuts": 2,
      "runs": 351,
      "hs": 63,
      "avg": 27.0,
      "sr": 131.5,
      "hundreds": 0,
      "fifties": 2,
      "fours": 28,
      "sixes": 10
    },
    "bowling": {
      "inns": 4,
      "wkts": 1,
      "econ": 11.67,
      "avg": 70.0,
      "sr": 36.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "dj willey": {
    "debutYear": 2018,
    "lastYear": 2023,
    "seasons": 3,
    "teams": "Chennai Super Kings, Royal Challengers Bengaluru",
    "batting": {
      "inns": 5,
      "notOuts": 3,
      "runs": 53,
      "hs": 20,
      "avg": 26.5,
      "sr": 85.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 0
    },
    "bowling": {
      "inns": 11,
      "wkts": 6,
      "econ": 7.56,
      "avg": 45.33,
      "sr": 36.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "donovan ferreira": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Rajasthan Royals, Delhi Capitals",
    "batting": {
      "inns": 16,
      "notOuts": 4,
      "runs": 326,
      "hs": 69,
      "avg": 27.17,
      "sr": 170.7,
      "hundreds": 0,
      "fifties": 2,
      "fours": 25,
      "sixes": 23
    },
    "bowling": {
      "inns": 3,
      "wkts": 1,
      "econ": 13.67,
      "avg": 41.0,
      "sr": 18.0,
      "best": "14/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 15,
      "runs": 317,
      "hs": "69",
      "batAvg": 35.22,
      "batSr": 179.1,
      "fifties": 2,
      "hundreds": 0,
      "fours": 25,
      "sixes": 23,
      "wkts": 1,
      "econ": 13.66,
      "bbi": "14/1",
      "bowlAvg": 41.0,
      "bowlSr": 18.0
    },
    "statsScope": "IPL"
  },
  "dp conway": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 28,
      "notOuts": 3,
      "runs": 1080,
      "hs": 92,
      "avg": 43.2,
      "sr": 139.7,
      "hundreds": 0,
      "fifties": 11,
      "fours": 116,
      "sixes": 34
    },
    "statsScope": "IPL"
  },
  "ds rathi": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 3,
      "notOuts": 2,
      "runs": 3,
      "hs": 2,
      "avg": 3.0,
      "sr": 37.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 23,
      "wkts": 19,
      "econ": 9.08,
      "avg": 43.47,
      "sr": 28.7,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "duan jansen": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 4,
      "t20i": 4,
      "ipl": 1
    },
    "statsScope": "IPL",
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 13.25,
      "avg": 53.0,
      "sr": 24.0,
      "best": "1/53",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "dunith wellalage": {
    "country": "Sri Lanka",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 1,
      "odi": 41,
      "t20i": 19,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Barbados Royals, Colombo Strikers, Fortune Barishal, Jaffna Kings, Lahore Qalandars, Paarl Royals",
    "batting": {
      "inns": 48,
      "notOuts": 15,
      "runs": 739,
      "hs": 56,
      "avg": 22.39,
      "sr": 116.4,
      "hundreds": 0,
      "fifties": 1,
      "fours": 79,
      "sixes": 17
    },
    "bowling": {
      "inns": 67,
      "wkts": 73,
      "econ": 7.14,
      "avg": 21.71,
      "sr": 18.2,
      "best": "4/10",
      "threeW": 7,
      "fourW": 2,
      "fiveW": 0
    }
  },
  "dushmantha chameera": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Lucknow Super Giants, Kolkata Knight Riders, Delhi Capitals",
    "batting": {
      "inns": 11,
      "notOuts": 7,
      "runs": 53,
      "hs": 17,
      "avg": 13.25,
      "sr": 117.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 3
    },
    "bowling": {
      "inns": 20,
      "wkts": 13,
      "econ": 9.54,
      "avg": 44.77,
      "sr": 28.2,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "Sri Lanka",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 12,
      "odi": 61,
      "t20i": 83,
      "ipl": 20
    },
    "ipl2026": {
      "mat": 1,
      "runs": 0,
      "hs": "0",
      "batAvg": 0.0,
      "batSr": 0.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 0,
      "econ": 9.0,
      "bbi": "-",
      "bowlAvg": 0.0,
      "bowlSr": 0.0
    }
  },
  "eathan bosch": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 3,
      "t20i": 4,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Barbados Royals, Durban's Super Giants, Essex, Middlesex, Pretoria Capitals, South Africa",
    "batting": {
      "inns": 34,
      "notOuts": 9,
      "runs": 344,
      "hs": 31,
      "avg": 13.76,
      "sr": 112.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 26,
      "sixes": 10
    },
    "bowling": {
      "inns": 59,
      "wkts": 53,
      "econ": 8.8,
      "avg": 31.4,
      "sr": 21.4,
      "best": "4/46",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "eden apple tom": {
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "emanjot singh chahal": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 25.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 4,
      "wkts": 6,
      "econ": 8.18,
      "avg": 18.17,
      "sr": 13.3,
      "best": "4/29",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "eshan malinga": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 3,
      "notOuts": 2,
      "runs": 7,
      "hs": 5,
      "avg": 7.0,
      "sr": 41.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 22,
      "wkts": 33,
      "econ": 9.2,
      "avg": 22.58,
      "sr": 14.7,
      "best": "32/4",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 15,
      "runs": 7,
      "hs": "5",
      "batAvg": 7.0,
      "batSr": 41.2,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 20,
      "econ": 9.33,
      "bbi": "32/4",
      "bowlAvg": 25.35,
      "bowlSr": 16.3
    },
    "statsScope": "IPL"
  },
  "f du plessis": {
    "debutYear": 2012,
    "lastYear": 2025,
    "seasons": 13,
    "teams": "Chennai Super Kings, Rising Pune Supergiants, Rising Pune Supergiant, Royal Challengers Bengaluru, Delhi Capitals",
    "batting": {
      "inns": 147,
      "notOuts": 11,
      "runs": 4773,
      "hs": 96,
      "avg": 35.1,
      "sr": 135.8,
      "hundreds": 0,
      "fifties": 39,
      "fours": 439,
      "sixes": 174
    },
    "statsScope": "IPL"
  },
  "fazalhaq farooqi": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Sunrisers Hyderabad, Rajasthan Royals",
    "batting": {
      "inns": 3,
      "notOuts": 3,
      "runs": 5,
      "hs": 2,
      "avg": 5.0,
      "sr": 33.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 12,
      "wkts": 6,
      "econ": 8.96,
      "avg": 37.83,
      "sr": 25.3,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "Afghanistan",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 46,
      "t20i": 59,
      "ipl": 12
    }
  },
  "finn allen": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 11,
      "notOuts": 1,
      "runs": 349,
      "hs": 100,
      "avg": 34.9,
      "sr": 214.1,
      "hundreds": 1,
      "fifties": 1,
      "fours": 33,
      "sixes": 28
    },
    "ipl2026": {
      "mat": 11,
      "runs": 349,
      "hs": "100*",
      "batAvg": 34.9,
      "batSr": 214.1,
      "fifties": 1,
      "hundreds": 1,
      "fours": 33,
      "sixes": 28
    },
    "statsScope": "IPL"
  },
  "g coetzee": {
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Mumbai Indians, Gujarat Titans",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 31,
      "hs": 12,
      "avg": 5.17,
      "sr": 93.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 2
    },
    "bowling": {
      "inns": 14,
      "wkts": 15,
      "econ": 10.37,
      "avg": 31.47,
      "sr": 18.2,
      "best": "4W",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "ganesh suthar": {
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "george linde": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 3,
      "notOuts": 0,
      "runs": 31,
      "hs": 16,
      "avg": 10.33,
      "sr": 147.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 1,
      "econ": 8.92,
      "avg": 55.0,
      "sr": 37.0,
      "best": "18/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 31,
      "hs": "16",
      "batAvg": 10.33,
      "batSr": 147.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 6,
      "sixes": 0,
      "wkts": 1,
      "econ": 8.91,
      "bbi": "18/1",
      "bowlAvg": 55.0,
      "bowlSr": 37.0
    },
    "statsScope": "IPL"
  },
  "gerald coetzee": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 5,
      "odi": 16,
      "t20i": 18,
      "ipl": 14
    },
    "statsScope": "IPL",
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Gujarat Titans, Mumbai Indians",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 31,
      "hs": 12,
      "avg": 5.17,
      "sr": 93.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 2
    },
    "bowling": {
      "inns": 14,
      "wkts": 15,
      "econ": 10.37,
      "avg": 31.47,
      "sr": 18.2,
      "best": "4/34",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "gideon peters": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Pretoria Capitals",
    "batting": {
      "inns": 3,
      "notOuts": 3,
      "runs": 2,
      "hs": 1,
      "avg": 2.0,
      "sr": 40.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 10,
      "wkts": 13,
      "econ": 8.56,
      "avg": 21.85,
      "sr": 15.3,
      "best": "3/32",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "gj maxwell": {
    "debutYear": 2012,
    "lastYear": 2025,
    "seasons": 13,
    "teams": "Delhi Capitals, Mumbai Indians, Punjab Kings, Royal Challengers Bengaluru",
    "batting": {
      "inns": 134,
      "notOuts": 16,
      "runs": 2819,
      "hs": 95,
      "avg": 23.89,
      "sr": 155.1,
      "hundreds": 0,
      "fifties": 18,
      "fours": 237,
      "sixes": 161
    },
    "bowling": {
      "inns": 85,
      "wkts": 41,
      "econ": 8.22,
      "avg": 31.95,
      "sr": 23.3,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "glenn maxwell": {
    "debutYear": 2012,
    "lastYear": 2025,
    "seasons": 13,
    "teams": "Delhi Capitals, Mumbai Indians, Punjab Kings, Royal Challengers Bengaluru",
    "batting": {
      "inns": 134,
      "notOuts": 16,
      "runs": 2819,
      "hs": 95,
      "avg": 23.89,
      "sr": 155.1,
      "hundreds": 0,
      "fifties": 18,
      "fours": 237,
      "sixes": 161
    },
    "bowling": {
      "inns": 85,
      "wkts": 41,
      "econ": 8.22,
      "avg": 31.95,
      "sr": 23.3,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "glenn phillips": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Rajasthan Royals, Sunrisers Hyderabad, Gujarat Titans",
    "batting": {
      "inns": 13,
      "notOuts": 2,
      "runs": 132,
      "hs": 25,
      "avg": 12.0,
      "sr": 121.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 8
    },
    "bowling": {
      "inns": 4,
      "wkts": 2,
      "econ": 8.0,
      "avg": 20.0,
      "sr": 15.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 6,
      "runs": 67,
      "hs": "25",
      "batAvg": 16.75,
      "batSr": 124.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 4,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "gurdeep singh sodhi": {
    "country": "India",
    "state": "VCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "gurjapneet singh": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Chennai Super Kings",
    "bowling": {
      "inns": 8,
      "wkts": 4,
      "econ": 9.26,
      "avg": 58.25,
      "sr": 37.8,
      "best": "7/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "wkts": 4,
      "econ": 9.25,
      "bbi": "7/1",
      "bowlAvg": 58.25,
      "bowlSr": 37.8
    },
    "statsScope": "IPL"
  },
  "gurnoor singh brar": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Punjab Kings"
  },
  "hardik pandya": {
    "debutYear": 2015,
    "lastYear": 2026,
    "seasons": 12,
    "teams": "Mumbai Indians, Gujarat Titans",
    "batting": {
      "inns": 150,
      "notOuts": 44,
      "runs": 2955,
      "hs": 91,
      "avg": 27.88,
      "sr": 146.3,
      "hundreds": 0,
      "fifties": 10,
      "fours": 228,
      "sixes": 155
    },
    "bowling": {
      "inns": 116,
      "wkts": 82,
      "econ": 9.36,
      "avg": 33.55,
      "sr": 21.5,
      "best": "18/1",
      "threeW": 5,
      "fourW": 0,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 10,
      "runs": 206,
      "hs": "40",
      "batAvg": 22.89,
      "batSr": 138.2,
      "fifties": 0,
      "hundreds": 0,
      "fours": 21,
      "sixes": 7,
      "wkts": 4,
      "econ": 11.42,
      "bbi": "18/1",
      "bowlAvg": 64.79,
      "bowlSr": 34.0
    },
    "statsScope": "IPL"
  },
  "hardik tamore": {
    "country": "India",
    "state": "MCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Mumbai",
    "batting": {
      "inns": 9,
      "notOuts": 0,
      "runs": 207,
      "hs": 42,
      "avg": 23.0,
      "sr": 138.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 25,
      "sixes": 4
    }
  },
  "harnoor pannu": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "harpreet brar": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 27,
      "notOuts": 15,
      "runs": 249,
      "hs": 29,
      "avg": 20.75,
      "sr": 120.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 20,
      "sixes": 10
    },
    "bowling": {
      "inns": 48,
      "wkts": 37,
      "econ": 7.87,
      "avg": 28.54,
      "sr": 21.8,
      "best": "35/2",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 5,
      "hs": "5*",
      "batAvg": 0.0,
      "batSr": 166.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 2,
      "econ": 7.5,
      "bbi": "35/2",
      "bowlAvg": 30.0,
      "bowlSr": 24.0
    },
    "statsScope": "IPL"
  },
  "harry brook": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 11,
      "notOuts": 2,
      "runs": 190,
      "hs": 100,
      "avg": 21.11,
      "sr": 123.4,
      "hundreds": 1,
      "fifties": 0,
      "fours": 23,
      "sixes": 4
    },
    "statsScope": "IPL"
  },
  "harsh dubey": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 4,
      "notOuts": 2,
      "runs": 13,
      "hs": 9,
      "avg": 6.5,
      "sr": 144.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 11,
      "wkts": 13,
      "econ": 10.19,
      "avg": 25.08,
      "sr": 14.8,
      "best": "12/3",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 13,
      "hs": "9*",
      "batAvg": 6.5,
      "batSr": 144.4,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 0,
      "wkts": 8,
      "econ": 10.36,
      "bbi": "12/3",
      "bowlAvg": 28.5,
      "bowlSr": 16.5
    },
    "statsScope": "IPL"
  },
  "harsh raj": {
    "country": "India",
    "state": "JSCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jharkhand",
    "batting": {
      "inns": 3,
      "notOuts": 1,
      "runs": 8,
      "hs": 7,
      "avg": 4.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 5,
      "wkts": 9,
      "econ": 8.0,
      "avg": 16.0,
      "sr": 12.0,
      "best": "3/16",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "harsh tanna": {
    "country": "India",
    "state": "MCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "harsh tyagi": {
    "country": "India",
    "state": "DDCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2024,
    "seasons": 5,
    "teams": "Delhi, Railways",
    "batting": {
      "inns": 20,
      "notOuts": 11,
      "runs": 276,
      "hs": 38,
      "avg": 30.67,
      "sr": 133.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 21,
      "sixes": 14
    },
    "bowling": {
      "inns": 30,
      "wkts": 18,
      "econ": 7.0,
      "avg": 36.61,
      "sr": 31.4,
      "best": "2/17",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "harshal patel": {
    "debutYear": 2012,
    "lastYear": 2026,
    "seasons": 14,
    "teams": "Royal Challengers Bengaluru, Delhi Capitals, Punjab Kings, Sunrisers Hyderabad",
    "batting": {
      "inns": 44,
      "notOuts": 12,
      "runs": 280,
      "hs": 36,
      "avg": 8.75,
      "sr": 117.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 18,
      "sixes": 15
    },
    "bowling": {
      "inns": 121,
      "wkts": 151,
      "econ": 8.86,
      "avg": 23.7,
      "sr": 16.1,
      "best": "5W",
      "threeW": 12,
      "fourW": 4,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 5,
      "runs": 10,
      "hs": "6",
      "batAvg": 3.33,
      "batSr": 111.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "harshit rana": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 10,
      "notOuts": 4,
      "runs": 59,
      "hs": 34,
      "avg": 9.83,
      "sr": 105.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 3
    },
    "bowling": {
      "inns": 32,
      "wkts": 40,
      "econ": 9.51,
      "avg": 25.73,
      "sr": 16.2,
      "best": "3W",
      "threeW": 3,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "harvansh pangalia": {
    "country": "India",
    "state": "SCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Saurashtra",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 193,
      "hs": 80,
      "avg": 32.17,
      "sr": 152.0,
      "hundreds": 0,
      "fifties": 1,
      "fours": 24,
      "sixes": 8
    }
  },
  "harvik desai": {
    "country": "India",
    "state": "SCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Saurashtra",
    "batting": {
      "inns": 28,
      "notOuts": 2,
      "runs": 539,
      "hs": 56,
      "avg": 20.73,
      "sr": 128.3,
      "hundreds": 0,
      "fifties": 2,
      "fours": 74,
      "sixes": 17
    }
  },
  "hc brook": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 11,
      "notOuts": 2,
      "runs": 190,
      "hs": 100,
      "avg": 21.11,
      "sr": 123.4,
      "hundreds": 1,
      "fifties": 0,
      "fours": 23,
      "sixes": 4
    },
    "statsScope": "IPL"
  },
  "heinrich klaasen": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Rajasthan Royals, Royal Challengers Bengaluru, Sunrisers Hyderabad",
    "batting": {
      "inns": 60,
      "notOuts": 10,
      "runs": 2104,
      "hs": 105,
      "avg": 42.08,
      "sr": 166.7,
      "hundreds": 2,
      "fifties": 13,
      "fours": 146,
      "sixes": 120
    },
    "ipl2026": {
      "mat": 15,
      "runs": 624,
      "hs": "69",
      "batAvg": 48.0,
      "batSr": 160.0,
      "fifties": 6,
      "hundreds": 0,
      "fours": 48,
      "sixes": 31
    },
    "statsScope": "IPL"
  },
  "himmat singh": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 5,
      "notOuts": 2,
      "runs": 92,
      "hs": 40,
      "avg": 30.67,
      "sr": 133.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 5
    },
    "ipl2026": {
      "mat": 6,
      "runs": 92,
      "hs": "40*",
      "batAvg": 30.67,
      "batSr": 133.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 5,
      "sixes": 5
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 9
    }
  },
  "hr shokeen": {
    "debutYear": 2022,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 5,
      "notOuts": 2,
      "runs": 66,
      "hs": 25,
      "avg": 22.0,
      "sr": 101.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 0
    },
    "bowling": {
      "inns": 13,
      "wkts": 5,
      "econ": 9.24,
      "avg": 62.8,
      "sr": 40.8,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "hrithik shokeen": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 13
    },
    "statsScope": "IPL",
    "debutYear": 2022,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 5,
      "notOuts": 2,
      "runs": 66,
      "hs": 25,
      "avg": 22.0,
      "sr": 101.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 0
    },
    "bowling": {
      "inns": 13,
      "wkts": 5,
      "econ": 9.24,
      "avg": 62.8,
      "sr": 40.8,
      "best": "2/34",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "irfan ulhaq": {
    "country": "India",
    "state": "CAP",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2021,
    "seasons": 1,
    "teams": "Jammu & Kashmir",
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 18.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "irfan umair": {
    "country": "India",
    "state": "MCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "ishan kishan": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Gujarat Titans, Mumbai Indians, Sunrisers Hyderabad",
    "batting": {
      "inns": 127,
      "notOuts": 9,
      "runs": 3600,
      "hs": 106,
      "avg": 30.51,
      "sr": 143.5,
      "hundreds": 1,
      "fifties": 23,
      "fours": 348,
      "sixes": 166
    },
    "ipl2026": {
      "mat": 15,
      "runs": 602,
      "hs": "91",
      "batAvg": 40.13,
      "batSr": 182.4,
      "fifties": 6,
      "hundreds": 0,
      "fours": 60,
      "sixes": 32
    },
    "statsScope": "IPL"
  },
  "ishant bhardwaj": {
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "ishant sharma": {
    "debutYear": 2008,
    "lastYear": 2025,
    "seasons": 15,
    "teams": "Kolkata Knight Riders, Sunrisers Hyderabad, Rising Pune Supergiants, Punjab Kings, Delhi Capitals, Gujarat Titans",
    "batting": {
      "inns": 21,
      "notOuts": 15,
      "runs": 57,
      "hs": 10,
      "avg": 9.5,
      "sr": 82.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 2
    },
    "bowling": {
      "inns": 117,
      "wkts": 96,
      "econ": 8.3,
      "avg": 33.04,
      "sr": 23.9,
      "best": "5W",
      "threeW": 3,
      "fourW": 0,
      "fiveW": 1
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 117
    }
  },
  "j frasermcgurk": {
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 15,
      "notOuts": 0,
      "runs": 385,
      "hs": 84,
      "avg": 25.67,
      "sr": 199.5,
      "hundreds": 0,
      "fifties": 4,
      "fours": 39,
      "sixes": 30
    },
    "statsScope": "IPL"
  },
  "j little": {
    "debutYear": 2023,
    "lastYear": 2024,
    "seasons": 2,
    "teams": "Gujarat Titans",
    "bowling": {
      "inns": 11,
      "wkts": 11,
      "econ": 8.92,
      "avg": 30.82,
      "sr": 20.7,
      "best": "4W",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "jack edwards": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "jacob bethell": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Royal Challengers Bengaluru",
    "batting": {
      "inns": 9,
      "notOuts": 0,
      "runs": 163,
      "hs": 55,
      "avg": 18.11,
      "sr": 140.5,
      "hundreds": 0,
      "fifties": 1,
      "fours": 21,
      "sixes": 6
    },
    "ipl2026": {
      "mat": 7,
      "runs": 96,
      "hs": "27",
      "batAvg": 13.71,
      "batSr": 124.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 12,
      "sixes": 3
    },
    "statsScope": "IPL"
  },
  "jacob duffy": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Royal Challengers Bengaluru",
    "bowling": {
      "inns": 6,
      "wkts": 9,
      "econ": 10.96,
      "avg": 29.22,
      "sr": 16.0,
      "best": "22/3",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 6,
      "wkts": 9,
      "econ": 10.95,
      "bbi": "22/3",
      "bowlAvg": 29.22,
      "bowlSr": 16.0
    },
    "statsScope": "IPL"
  },
  "jake frasermcgurk": {
    "country": "Australia",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 7,
      "t20i": 12,
      "ipl": 15
    },
    "statsScope": "IPL",
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 15,
      "notOuts": 0,
      "runs": 385,
      "hs": 84,
      "avg": 25.67,
      "sr": 199.5,
      "hundreds": 0,
      "fifties": 4,
      "fours": 39,
      "sixes": 30
    }
  },
  "jakeem pollard": {
    "country": "West Indies",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Barbados Tridents",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 5,
      "wkts": 4,
      "econ": 7.69,
      "avg": 30.75,
      "sr": 24.0,
      "best": "3/38",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "james coles": {
    "country": "England",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 4,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "England, Sunrisers Eastern Cape, Sussex",
    "batting": {
      "inns": 51,
      "notOuts": 10,
      "runs": 1231,
      "hs": 77,
      "avg": 30.02,
      "sr": 144.8,
      "hundreds": 0,
      "fifties": 7,
      "fours": 109,
      "sixes": 39
    },
    "bowling": {
      "inns": 52,
      "wkts": 41,
      "econ": 8.6,
      "avg": 32.54,
      "sr": 22.7,
      "best": "4/12",
      "threeW": 0,
      "fourW": 2,
      "fiveW": 0
    }
  },
  "jamie overton": {
    "ipl2026": {
      "mat": 10,
      "runs": 136,
      "hs": "43*",
      "batAvg": 34.0,
      "batSr": 158.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 13,
      "sixes": 6,
      "wkts": 14,
      "econ": 8.89,
      "bbi": "18/4",
      "bowlAvg": 17.78,
      "bowlSr": 12.0
    },
    "statsScope": "IPL"
  },
  "jason holder": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Chennai Super Kings, Sunrisers Hyderabad, Kolkata Knight Riders, Lucknow Super Giants, Rajasthan Royals, Gujarat Titans",
    "batting": {
      "inns": 34,
      "notOuts": 8,
      "runs": 324,
      "hs": 47,
      "avg": 12.46,
      "sr": 123.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 16,
      "sixes": 21
    },
    "bowling": {
      "inns": 57,
      "wkts": 70,
      "econ": 8.58,
      "avg": 25.01,
      "sr": 17.5,
      "best": "24/4",
      "threeW": 9,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 11,
      "runs": 65,
      "hs": "23*",
      "batAvg": 13.0,
      "batSr": 125.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 3,
      "wkts": 17,
      "econ": 7.58,
      "bbi": "24/4",
      "bowlAvg": 17.05,
      "bowlSr": 13.5
    },
    "statsScope": "IPL"
  },
  "jason smith": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 6,
      "t20i": 11,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Durban's Super Giants, MI Cape Town, South Africa",
    "batting": {
      "inns": 21,
      "notOuts": 4,
      "runs": 227,
      "hs": 41,
      "avg": 13.35,
      "sr": 127.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 19,
      "sixes": 9
    }
  },
  "jasprit bumrah": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 13,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 29,
      "notOuts": 21,
      "runs": 75,
      "hs": 16,
      "avg": 9.38,
      "sr": 87.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 1
    },
    "bowling": {
      "inns": 158,
      "wkts": 187,
      "econ": 7.34,
      "avg": 23.75,
      "sr": 19.4,
      "best": "15/1",
      "threeW": 20,
      "fourW": 3,
      "fiveW": 2
    },
    "ipl2026": {
      "mat": 13,
      "runs": 7,
      "hs": "5*",
      "batAvg": 7.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 4,
      "econ": 8.36,
      "bbi": "15/1",
      "bowlAvg": 102.5,
      "bowlSr": 73.5
    },
    "statsScope": "IPL"
  },
  "jassinder singh": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "jay jain": {
    "country": "India",
    "state": "MCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "jayant yadav": {
    "debutYear": 2015,
    "lastYear": 2023,
    "seasons": 7,
    "teams": "Delhi Capitals, Mumbai Indians, Gujarat Titans",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 40,
      "hs": 23,
      "avg": 10.0,
      "sr": 111.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 20,
      "wkts": 8,
      "econ": 6.85,
      "avg": 47.12,
      "sr": 41.2,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "jayden seales": {
    "country": "West Indies",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 32,
      "odi": 36,
      "t20i": 9,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Antigua and Barbuda Falcons, Jaffna Kings, Trinbago Knight Riders, West Indies",
    "batting": {
      "inns": 12,
      "notOuts": 9,
      "runs": 28,
      "hs": 16,
      "avg": 9.33,
      "sr": 84.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 57,
      "wkts": 54,
      "econ": 9.21,
      "avg": 29.41,
      "sr": 19.2,
      "best": "4/13",
      "threeW": 4,
      "fourW": 2,
      "fiveW": 0
    }
  },
  "jaydev unadkat": {
    "debutYear": 2010,
    "lastYear": 2026,
    "seasons": 17,
    "teams": "Kolkata Knight Riders, Royal Challengers Bengaluru, Delhi Capitals, Rising Pune Supergiant, Rajasthan Royals, Mumbai Indians, Lucknow Super Giants, Sunrisers Hyderabad",
    "batting": {
      "inns": 28,
      "notOuts": 12,
      "runs": 201,
      "hs": 26,
      "avg": 12.56,
      "sr": 118.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 16,
      "sixes": 7
    },
    "bowling": {
      "inns": 115,
      "wkts": 114,
      "econ": 8.81,
      "avg": 28.96,
      "sr": 19.7,
      "best": "21/3",
      "threeW": 9,
      "fourW": 0,
      "fiveW": 2
    },
    "ipl2026": {
      "mat": 4,
      "runs": 4,
      "hs": "4*",
      "batAvg": 0.0,
      "batSr": 133.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 4,
      "econ": 10.9,
      "bbi": "21/3",
      "bowlAvg": 35.0,
      "bowlSr": 19.2
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "SCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast Medium",
    "caps": {
      "test": 4,
      "odi": 8,
      "t20i": 10,
      "ipl": 116
    }
  },
  "jhathavedh subramanyan": {
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Tamil Nadu",
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 6.0,
      "avg": 24.0,
      "sr": 24.0,
      "best": "1/24",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "jikku bright": {
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "jishan adil": {
    "country": "India",
    "state": "CAP",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "jitender pal": {
    "country": "India",
    "state": "CAU",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "jitender rana": {
    "country": "India",
    "state": "HPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Himachal Pradesh",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 4,
      "wkts": 3,
      "econ": 9.33,
      "avg": 28.0,
      "sr": 18.0,
      "best": "2/13",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "jitesh sharma": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Punjab Kings, Royal Challengers Bengaluru",
    "batting": {
      "inns": 59,
      "notOuts": 11,
      "runs": 1107,
      "hs": 85,
      "avg": 23.06,
      "sr": 152.5,
      "hundreds": 0,
      "fifties": 1,
      "fours": 86,
      "sixes": 68
    },
    "ipl2026": {
      "mat": 16,
      "runs": 116,
      "hs": "23",
      "batAvg": 12.89,
      "batSr": 122.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 9,
      "sixes": 8
    },
    "statsScope": "IPL"
  },
  "jj basson": {
    "country": "South Africa",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "statsScope": "T20",
    "teams": "Paarl Royals, South Africa U19",
    "bowling": {
      "inns": 6,
      "wkts": 5,
      "econ": 7.08,
      "avg": 34.0,
      "sr": 28.8,
      "best": "2/13",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "jj roy": {
    "debutYear": 2017,
    "lastYear": 2023,
    "seasons": 4,
    "teams": "Gujarat Titans, Delhi Capitals, Sunrisers Hyderabad, Kolkata Knight Riders",
    "batting": {
      "inns": 21,
      "notOuts": 2,
      "runs": 614,
      "hs": 91,
      "avg": 32.32,
      "sr": 138.6,
      "hundreds": 0,
      "fifties": 4,
      "fours": 75,
      "sixes": 21
    },
    "statsScope": "IPL"
  },
  "jm bairstow": {
    "debutYear": 2019,
    "lastYear": 2025,
    "seasons": 6,
    "teams": "Sunrisers Hyderabad, Punjab Kings, Mumbai Indians",
    "batting": {
      "inns": 52,
      "notOuts": 4,
      "runs": 1674,
      "hs": 114,
      "avg": 34.88,
      "sr": 146.1,
      "hundreds": 2,
      "fifties": 9,
      "fours": 173,
      "sixes": 74
    },
    "statsScope": "IPL"
  },
  "jofra archer": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Rajasthan Royals, Mumbai Indians",
    "batting": {
      "inns": 40,
      "notOuts": 15,
      "runs": 326,
      "hs": 32,
      "avg": 13.04,
      "sr": 144.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 18,
      "sixes": 22
    },
    "bowling": {
      "inns": 68,
      "wkts": 84,
      "econ": 8.22,
      "avg": 25.73,
      "sr": 18.8,
      "best": "17/3",
      "threeW": 10,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 18,
      "runs": 64,
      "hs": "32",
      "batAvg": 10.67,
      "batSr": 136.2,
      "fifties": 0,
      "hundreds": 0,
      "fours": 4,
      "sixes": 4,
      "wkts": 25,
      "econ": 9.31,
      "bbi": "17/3",
      "bowlAvg": 22.36,
      "bowlSr": 14.4
    },
    "statsScope": "IPL"
  },
  "jonty sidhu": {
    "country": "India",
    "state": "DDCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2021,
    "seasons": 1,
    "teams": "Delhi",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 21,
      "hs": 21,
      "avg": 21.0,
      "sr": 175.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 1,
      "wkts": 2,
      "econ": 3.5,
      "avg": 3.5,
      "sr": 6.0,
      "best": "2/7",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "jordan thompson": {
    "country": "England",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Birmingham Bears, Hobart Hurricanes, Karachi Kings, MI Emirates, Warwickshire, Yorkshire",
    "batting": {
      "inns": 91,
      "notOuts": 22,
      "runs": 1270,
      "hs": 74,
      "avg": 18.41,
      "sr": 157.2,
      "hundreds": 0,
      "fifties": 5,
      "fours": 66,
      "sixes": 92
    },
    "bowling": {
      "inns": 113,
      "wkts": 124,
      "econ": 9.49,
      "avg": 26.31,
      "sr": 16.6,
      "best": "5/21",
      "threeW": 9,
      "fourW": 4,
      "fiveW": 1
    }
  },
  "jos buttler": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Mumbai Indians, Rajasthan Royals, Gujarat Titans",
    "batting": {
      "inns": 136,
      "notOuts": 19,
      "runs": 4646,
      "hs": 124,
      "avg": 39.71,
      "sr": 149.7,
      "hundreds": 7,
      "fifties": 28,
      "fours": 458,
      "sixes": 211
    },
    "ipl2026": {
      "mat": 17,
      "runs": 526,
      "hs": "60",
      "batAvg": 37.57,
      "batSr": 152.5,
      "fifties": 4,
      "hundreds": 0,
      "fours": 51,
      "sixes": 26
    },
    "statsScope": "IPL"
  },
  "josh hazlewood": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Chennai Super Kings, Royal Challengers Bengaluru",
    "batting": {
      "inns": 8,
      "notOuts": 7,
      "runs": 19,
      "hs": 7,
      "avg": 19.0,
      "sr": 63.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 52,
      "wkts": 72,
      "econ": 8.62,
      "avg": 23.47,
      "sr": 16.3,
      "best": "12/4",
      "threeW": 6,
      "fourW": 3,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "wkts": 15,
      "econ": 9.59,
      "bbi": "12/4",
      "bowlAvg": 32.93,
      "bowlSr": 20.6
    },
    "statsScope": "IPL"
  },
  "josh inglis": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Punjab Kings, Lucknow Super Giants",
    "batting": {
      "inns": 16,
      "notOuts": 2,
      "runs": 544,
      "hs": 85,
      "avg": 38.86,
      "sr": 173.2,
      "hundreds": 0,
      "fifties": 4,
      "fours": 58,
      "sixes": 28
    },
    "ipl2026": {
      "mat": 5,
      "runs": 266,
      "hs": "85",
      "batAvg": 53.2,
      "batSr": 186.0,
      "fifties": 3,
      "hundreds": 0,
      "fours": 32,
      "sixes": 12
    },
    "statsScope": "IPL"
  },
  "jp behrendorff": {
    "debutYear": 2019,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 2,
      "notOuts": 2,
      "runs": 6,
      "hs": 3,
      "avg": 6.0,
      "sr": 66.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 17,
      "wkts": 19,
      "econ": 9.05,
      "avg": 29.05,
      "sr": 19.3,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "k gowtham": {
    "debutYear": 2018,
    "lastYear": 2024,
    "seasons": 6,
    "teams": "Rajasthan Royals, Punjab Kings, Lucknow Super Giants",
    "batting": {
      "inns": 27,
      "notOuts": 27,
      "runs": 247,
      "hs": 33,
      "avg": 247.0,
      "sr": 166.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 15,
      "sixes": 17
    },
    "bowling": {
      "inns": 35,
      "wkts": 21,
      "econ": 8.11,
      "avg": 37.1,
      "sr": 27.4,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "k kartikeya": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Mumbai Indians, Rajasthan Royals",
    "batting": {
      "inns": 4,
      "notOuts": 4,
      "runs": 12,
      "hs": 6,
      "avg": 12.0,
      "sr": 70.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 16,
      "wkts": 12,
      "econ": 8.66,
      "avg": 33.92,
      "sr": 23.5,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "kagiso rabada": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Delhi Capitals, Punjab Kings, Gujarat Titans",
    "batting": {
      "inns": 34,
      "notOuts": 14,
      "runs": 262,
      "hs": 44,
      "avg": 13.1,
      "sr": 109.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 21,
      "sixes": 11
    },
    "bowling": {
      "inns": 101,
      "wkts": 148,
      "econ": 8.8,
      "avg": 22.69,
      "sr": 15.5,
      "best": "25/3",
      "threeW": 10,
      "fourW": 6,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 17,
      "runs": 47,
      "hs": "23*",
      "batAvg": 23.5,
      "batSr": 123.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 5,
      "sixes": 2,
      "wkts": 29,
      "econ": 9.68,
      "bbi": "25/3",
      "bowlAvg": 21.58,
      "bowlSr": 13.4
    },
    "statsScope": "IPL"
  },
  "kamindu mendis": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 20,
      "hs": 20,
      "avg": 20.0,
      "sr": 200.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "kamlesh nagarkoti": {
    "debutYear": 2020,
    "lastYear": 2022,
    "seasons": 3,
    "teams": "Kolkata Knight Riders, Delhi Capitals",
    "batting": {
      "inns": 7,
      "notOuts": 7,
      "runs": 22,
      "hs": 8,
      "avg": 22.0,
      "sr": 66.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 11,
      "wkts": 5,
      "econ": 8.88,
      "avg": 46.2,
      "sr": 31.2,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "kanishk chouhan": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "karan lal": {
    "country": "India",
    "state": "CAB",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Bengal",
    "batting": {
      "inns": 13,
      "notOuts": 1,
      "runs": 299,
      "hs": 82,
      "avg": 24.92,
      "sr": 151.8,
      "hundreds": 0,
      "fifties": 2,
      "fours": 28,
      "sixes": 14
    },
    "bowling": {
      "inns": 8,
      "wkts": 10,
      "econ": 6.14,
      "avg": 13.1,
      "sr": 12.8,
      "best": "3/14",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "karim janat": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Gujarat Titans"
  },
  "karthik b nair": {
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Keralam",
    "batting": {
      "inns": 4,
      "notOuts": 2,
      "runs": 22,
      "hs": 13,
      "avg": 11.0,
      "sr": 91.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 10,
      "wkts": 13,
      "econ": 8.43,
      "avg": 25.08,
      "sr": 17.8,
      "best": "2/21",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "kartik chadha": {
    "country": "India",
    "state": "PCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab",
    "bowling": {
      "inns": 3,
      "wkts": 4,
      "econ": 9.73,
      "avg": 26.75,
      "sr": 16.5,
      "best": "3/30",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "kartik sharma": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 11,
      "notOuts": 2,
      "runs": 295,
      "hs": 71,
      "avg": 32.78,
      "sr": 136.6,
      "hundreds": 0,
      "fifties": 2,
      "fours": 24,
      "sixes": 16
    },
    "ipl2026": {
      "mat": 11,
      "runs": 295,
      "hs": "71",
      "batAvg": 32.78,
      "batSr": 136.6,
      "fifties": 2,
      "hundreds": 0,
      "fours": 24,
      "sixes": 16
    },
    "statsScope": "IPL"
  },
  "kartik siddhu": {
    "country": "India",
    "state": "UPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "kartik tyagi": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Rajasthan Royals, Sunrisers Hyderabad, Gujarat Titans, Kolkata Knight Riders",
    "batting": {
      "inns": 9,
      "notOuts": 2,
      "runs": 24,
      "hs": 7,
      "avg": 3.43,
      "sr": 92.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 33,
      "wkts": 33,
      "econ": 9.89,
      "avg": 35.15,
      "sr": 21.3,
      "best": "22/3",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 11,
      "hs": "6",
      "batAvg": 3.67,
      "batSr": 110.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 18,
      "econ": 9.76,
      "bbi": "22/3",
      "bowlAvg": 27.66,
      "bowlSr": 17.0
    },
    "statsScope": "IPL"
  },
  "kartik yadav": {
    "country": "India",
    "state": "UPCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Uttar Pradesh",
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 7.25,
      "avg": 29.0,
      "sr": 24.0,
      "best": "1/29",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "karun nair": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Royal Challengers Bengaluru, Rajasthan Royals, Delhi Capitals, Punjab Kings",
    "batting": {
      "inns": 78,
      "notOuts": 5,
      "runs": 1712,
      "hs": 89,
      "avg": 23.45,
      "sr": 131.3,
      "hundreds": 0,
      "fifties": 11,
      "fours": 188,
      "sixes": 49
    },
    "ipl2026": {
      "mat": 2,
      "runs": 18,
      "hs": "13",
      "batAvg": 9.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "KSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 10,
      "odi": 2,
      "t20i": 0,
      "ipl": 86
    }
  },
  "kd karthik": {
    "debutYear": 2008,
    "lastYear": 2024,
    "seasons": 17,
    "teams": "Delhi Capitals, Punjab Kings, Mumbai Indians, Royal Challengers Bengaluru, Gujarat Titans, Kolkata Knight Riders",
    "batting": {
      "inns": 233,
      "notOuts": 45,
      "runs": 4842,
      "hs": 97,
      "avg": 25.76,
      "sr": 135.4,
      "hundreds": 0,
      "fifties": 22,
      "fours": 466,
      "sixes": 161
    },
    "statsScope": "IPL"
  },
  "keemo paul": {
    "country": "West Indies",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 3,
      "odi": 33,
      "t20i": 26,
      "ipl": 8
    },
    "statsScope": "IPL",
    "debutYear": 2019,
    "lastYear": 2019,
    "seasons": 1,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 6,
      "notOuts": 1,
      "runs": 18,
      "hs": 7,
      "avg": 3.6,
      "sr": 75.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 1
    },
    "bowling": {
      "inns": 8,
      "wkts": 9,
      "econ": 8.72,
      "avg": 26.33,
      "sr": 18.1,
      "best": "3/17",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "khairullah nikmal": {
    "country": "Afghanistan",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "khaleel ahmed": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Sunrisers Hyderabad, Delhi Capitals, Chennai Super Kings",
    "batting": {
      "inns": 6,
      "notOuts": 1,
      "runs": 2,
      "hs": 1,
      "avg": 0.4,
      "sr": 22.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 76,
      "wkts": 91,
      "econ": 8.92,
      "avg": 26.77,
      "sr": 18.0,
      "best": "24/1",
      "threeW": 9,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 5,
      "wkts": 2,
      "econ": 8.67,
      "bbi": "24/1",
      "bowlAvg": 73.0,
      "bowlSr": 50.5
    },
    "statsScope": "IPL"
  },
  "khilan patel": {
    "country": "India",
    "state": "GUCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Gujarat",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 124,
      "hs": 84,
      "avg": 31.0,
      "sr": 253.1,
      "hundreds": 0,
      "fifties": 1,
      "fours": 9,
      "sixes": 11
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 9.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "kl rahul": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 13,
    "teams": "Royal Challengers Bengaluru, Sunrisers Hyderabad, Punjab Kings, Lucknow Super Giants, Delhi Capitals",
    "batting": {
      "inns": 149,
      "notOuts": 23,
      "runs": 5815,
      "hs": 152,
      "avg": 46.15,
      "sr": 139.1,
      "hundreds": 6,
      "fifties": 45,
      "fours": 508,
      "sixes": 239
    },
    "ipl2026": {
      "mat": 14,
      "runs": 593,
      "hs": "152*",
      "batAvg": 45.62,
      "batSr": 174.4,
      "fifties": 5,
      "hundreds": 1,
      "fours": 56,
      "sixes": 31
    },
    "statsScope": "IPL"
  },
  "km asif": {
    "debutYear": 2018,
    "lastYear": 2023,
    "seasons": 3,
    "teams": "Chennai Super Kings, Rajasthan Royals",
    "bowling": {
      "inns": 7,
      "wkts": 7,
      "econ": 10.42,
      "avg": 33.0,
      "sr": 19.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 7
    },
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    }
  },
  "kodimela himateja": {
    "country": "India",
    "state": "HYCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Hyderabad (India)",
    "batting": {
      "inns": 6,
      "notOuts": 1,
      "runs": 315,
      "hs": 81,
      "avg": 63.0,
      "sr": 159.1,
      "hundreds": 0,
      "fifties": 3,
      "fours": 30,
      "sixes": 14
    },
    "bowling": {
      "inns": 3,
      "wkts": 1,
      "econ": 8.0,
      "avg": 32.0,
      "sr": 24.0,
      "best": "1/9",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "kr mayers": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 13,
      "notOuts": 0,
      "runs": 379,
      "hs": 73,
      "avg": 29.15,
      "sr": 144.1,
      "hundreds": 0,
      "fifties": 4,
      "fours": 38,
      "sixes": 22
    },
    "statsScope": "IPL"
  },
  "krains fuletra": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "krains fulettra": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "krish bhagat": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 3
    },
    "statsScope": "IPL",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 10,
      "hs": 7,
      "avg": 10.0,
      "sr": 47.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 0,
      "econ": 10.5,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 10,
      "hs": "7",
      "batAvg": 10.0,
      "batSr": 47.61,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 0,
      "econ": 10.5,
      "bbi": "-",
      "bowlAvg": 0.0,
      "bowlSr": 0.0
    }
  },
  "krishnan shrijith": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "krunal pandya": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Mumbai Indians, Lucknow Super Giants, Royal Challengers Bengaluru",
    "batting": {
      "inns": 123,
      "notOuts": 36,
      "runs": 1982,
      "hs": 86,
      "avg": 22.78,
      "sr": 133.8,
      "hundreds": 0,
      "fifties": 3,
      "fours": 173,
      "sixes": 76
    },
    "bowling": {
      "inns": 147,
      "wkts": 107,
      "econ": 7.57,
      "avg": 31.87,
      "sr": 25.2,
      "best": "18/2",
      "threeW": 8,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 16,
      "runs": 226,
      "hs": "73",
      "batAvg": 37.67,
      "batSr": 145.8,
      "fifties": 1,
      "hundreds": 0,
      "fours": 20,
      "sixes": 11,
      "wkts": 14,
      "econ": 8.41,
      "bbi": "18/2",
      "bowlAvg": 30.35,
      "bowlSr": 21.6
    },
    "statsScope": "IPL"
  },
  "kuldeep sen": {
    "debutYear": 2022,
    "lastYear": 2024,
    "seasons": 3,
    "teams": "Rajasthan Royals",
    "bowling": {
      "inns": 12,
      "wkts": 14,
      "econ": 9.66,
      "avg": 25.64,
      "sr": 15.9,
      "best": "4W",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 1,
      "t20i": 0,
      "ipl": 12
    },
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    }
  },
  "kuldeep yadav": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Kolkata Knight Riders, Delhi Capitals",
    "batting": {
      "inns": 41,
      "notOuts": 23,
      "runs": 210,
      "hs": 35,
      "avg": 11.67,
      "sr": 83.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 18,
      "sixes": 3
    },
    "bowling": {
      "inns": 107,
      "wkts": 112,
      "econ": 8.29,
      "avg": 28.21,
      "sr": 20.4,
      "best": "29/3",
      "threeW": 6,
      "fourW": 4,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "runs": 9,
      "hs": "4",
      "batAvg": 3.0,
      "batSr": 42.9,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 10,
      "econ": 10.29,
      "bbi": "29/3",
      "bowlAvg": 38.1,
      "bowlSr": 22.2
    },
    "statsScope": "IPL"
  },
  "kuldip yadav": {
    "country": "India",
    "state": "CAM",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 3
    },
    "statsScope": "IPL",
    "debutYear": 2021,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 2,
      "econ": 9.33,
      "avg": 42.0,
      "sr": 27.0,
      "best": "1/18",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "kulwant khejroliya": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Royal Challengers Bengaluru, Kolkata Knight Riders, Gujarat Titans",
    "bowling": {
      "inns": 9,
      "wkts": 6,
      "econ": 10.62,
      "avg": 41.0,
      "sr": 23.2,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "kumar kartikeya": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 16
    },
    "statsScope": "IPL",
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Mumbai Indians, Rajasthan Royals",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 12,
      "hs": 6,
      "avg": 3.0,
      "sr": 70.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 16,
      "wkts": 12,
      "econ": 8.66,
      "avg": 33.92,
      "sr": 23.5,
      "best": "2/22",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "kumar kushagra": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Delhi Capitals, Gujarat Titans",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 21,
      "hs": 18,
      "avg": 5.25,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 1,
      "runs": 18,
      "hs": "18",
      "batAvg": 18.0,
      "batSr": 128.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "kunal chandela": {
    "country": "India",
    "state": "CAU",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Uttarakhand",
    "batting": {
      "inns": 19,
      "notOuts": 4,
      "runs": 376,
      "hs": 72,
      "avg": 25.07,
      "sr": 120.1,
      "hundreds": 0,
      "fifties": 1,
      "fours": 31,
      "sixes": 15
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 5.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "kunal singh rathore": {
    "country": "India",
    "state": "RCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 1
    },
    "statsScope": "IPL",
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    }
  },
  "kusal mendis": {
    "country": "Sri Lanka",
    "batHand": "RHB",
    "caps": {
      "test": 77,
      "odi": 164,
      "t20i": 112,
      "ipl": 1
    },
    "statsScope": "IPL",
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 20,
      "hs": 20,
      "avg": 20.0,
      "sr": 200.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 2
    }
  },
  "kwena maphaka": {
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Mumbai Indians, Rajasthan Royals",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 8,
      "hs": 8,
      "avg": 8.0,
      "sr": 400.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 4,
      "wkts": 2,
      "econ": 13.0,
      "avg": 71.5,
      "sr": 33.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "South Africa",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 2,
      "odi": 5,
      "t20i": 22,
      "ipl": 4
    }
  },
  "kyle jamieson": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Royal Challengers Bengaluru, Punjab Kings, Delhi Capitals",
    "batting": {
      "inns": 10,
      "notOuts": 5,
      "runs": 77,
      "hs": 16,
      "avg": 15.4,
      "sr": 105.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 4
    },
    "bowling": {
      "inns": 15,
      "wkts": 16,
      "econ": 10.12,
      "avg": 31.62,
      "sr": 18.8,
      "best": "42/1",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 12,
      "hs": "12",
      "batAvg": 12.0,
      "batSr": 92.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 1,
      "wkts": 2,
      "econ": 12.85,
      "bbi": "42/1",
      "bowlAvg": 45.0,
      "bowlSr": 21.0
    },
    "statsScope": "IPL"
  },
  "lalit yadav": {
    "debutYear": 2021,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 21,
      "notOuts": 5,
      "runs": 305,
      "hs": 48,
      "avg": 19.06,
      "sr": 105.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 27,
      "sixes": 7
    },
    "bowling": {
      "inns": 19,
      "wkts": 10,
      "econ": 8.2,
      "avg": 36.9,
      "sr": 27.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "OCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    }
  },
  "lhuandre pretorius": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 7,
      "hs": 7,
      "avg": 3.5,
      "sr": 87.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 7,
      "hs": "7",
      "batAvg": 3.5,
      "batSr": 87.5,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "liam livingstone": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Rajasthan Royals, Punjab Kings, Royal Challengers Bengaluru, Sunrisers Hyderabad",
    "batting": {
      "inns": 49,
      "notOuts": 7,
      "runs": 1066,
      "hs": 94,
      "avg": 25.38,
      "sr": 155.2,
      "hundreds": 0,
      "fifties": 7,
      "fours": 70,
      "sixes": 76
    },
    "bowling": {
      "inns": 27,
      "wkts": 13,
      "econ": 8.94,
      "avg": 35.08,
      "sr": 23.5,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 15,
      "hs": "14",
      "batAvg": 7.5,
      "batSr": 60.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 1
    },
    "statsScope": "IPL"
  },
  "lizaad williams": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 2,
      "wkts": 1,
      "econ": 12.0,
      "avg": 72.0,
      "sr": 36.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "South Africa",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 2,
      "odi": 10,
      "t20i": 20,
      "ipl": 2
    }
  },
  "lockie ferguson": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Rising Pune Supergiant, Kolkata Knight Riders, Gujarat Titans, Royal Challengers Bengaluru, Punjab Kings",
    "batting": {
      "inns": 8,
      "notOuts": 5,
      "runs": 72,
      "hs": 24,
      "avg": 24.0,
      "sr": 153.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 2
    },
    "bowling": {
      "inns": 52,
      "wkts": 52,
      "econ": 9.21,
      "avg": 32.13,
      "sr": 20.9,
      "best": "41/1",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "wkts": 1,
      "econ": 12.81,
      "bbi": "41/1",
      "bowlAvg": 141.0,
      "bowlSr": 66.0
    },
    "statsScope": "IPL"
  },
  "luckyraj vaghela": {
    "country": "India",
    "state": "SCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "luke wood": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 9,
      "hs": 9,
      "avg": 9.0,
      "sr": 300.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 2,
      "wkts": 1,
      "econ": 15.5,
      "avg": 93.0,
      "sr": 36.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "lungi ngidi": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Chennai Super Kings, Royal Challengers Bengaluru, Delhi Capitals",
    "batting": {
      "inns": 4,
      "notOuts": 2,
      "runs": 4,
      "hs": 3,
      "avg": 2.0,
      "sr": 44.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 27,
      "wkts": 42,
      "econ": 8.41,
      "avg": 20.69,
      "sr": 14.8,
      "best": "27/3",
      "threeW": 6,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "runs": 4,
      "hs": "3",
      "batAvg": 2.0,
      "batSr": 57.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 13,
      "econ": 8.22,
      "bbi": "27/3",
      "bowlAvg": 26.15,
      "bowlSr": 19.1
    },
    "statsScope": "IPL"
  },
  "luvnith sisodia": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Karnataka",
    "statsScope": "T20",
    "batting": {
      "inns": 9,
      "notOuts": 0,
      "runs": 146,
      "hs": 42,
      "avg": 16.22,
      "sr": 155.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 17,
      "sixes": 5
    }
  },
  "m hemanth reddy": {
    "country": "India",
    "state": "ACA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Andhra",
    "batting": {
      "inns": 11,
      "notOuts": 0,
      "runs": 296,
      "hs": 68,
      "avg": 26.91,
      "sr": 170.1,
      "hundreds": 0,
      "fifties": 3,
      "fours": 25,
      "sixes": 22
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 14.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "m nidheesh": {
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Kerala, Keralam",
    "batting": {
      "inns": 5,
      "notOuts": 1,
      "runs": 35,
      "hs": 20,
      "avg": 8.75,
      "sr": 134.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 3
    },
    "bowling": {
      "inns": 20,
      "wkts": 30,
      "econ": 8.31,
      "avg": 19.67,
      "sr": 14.2,
      "best": "5/27",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 1
    }
  },
  "m siddharth": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Lucknow Super Giants",
    "bowling": {
      "inns": 9,
      "wkts": 9,
      "econ": 9.13,
      "avg": 31.44,
      "sr": 20.7,
      "best": "35/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 4,
      "wkts": 6,
      "econ": 9.66,
      "bbi": "35/2",
      "bowlAvg": 24.16,
      "bowlSr": 15.0
    },
    "statsScope": "IPL"
  },
  "m theekshana": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Chennai Super Kings, Rajasthan Royals",
    "batting": {
      "inns": 6,
      "notOuts": 3,
      "runs": 17,
      "hs": 7,
      "avg": 5.67,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 38,
      "wkts": 36,
      "econ": 8.27,
      "avg": 33.53,
      "sr": 24.3,
      "best": "4W",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "ma agarwal": {
    "debutYear": 2011,
    "lastYear": 2025,
    "seasons": 15,
    "teams": "Royal Challengers Bengaluru, Delhi Capitals, Rising Pune Supergiant, Punjab Kings, Sunrisers Hyderabad",
    "batting": {
      "inns": 125,
      "notOuts": 5,
      "runs": 2756,
      "hs": 106,
      "avg": 22.97,
      "sr": 133.5,
      "hundreds": 1,
      "fifties": 13,
      "fours": 273,
      "sixes": 100
    },
    "statsScope": "IPL"
  },
  "ma wood": {
    "debutYear": 2018,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Chennai Super Kings, Lucknow Super Giants",
    "batting": {
      "inns": 3,
      "notOuts": 1,
      "runs": 12,
      "hs": 10,
      "avg": 6.0,
      "sr": 150.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 1
    },
    "bowling": {
      "inns": 5,
      "wkts": 11,
      "econ": 8.12,
      "avg": 11.82,
      "sr": 8.7,
      "best": "5W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "madhav singh pathania": {
    "country": "India",
    "state": "PCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "madhav tiwari": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 21,
      "hs": 18,
      "avg": 21.0,
      "sr": 175.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 4,
      "wkts": 4,
      "econ": 8.7,
      "avg": 21.75,
      "sr": 15.0,
      "best": "27/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 18,
      "hs": "18*",
      "batAvg": 0.0,
      "batSr": 225.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 1,
      "wkts": 4,
      "econ": 8.7,
      "bbi": "27/2",
      "bowlAvg": 21.75,
      "bowlSr": 15.0
    },
    "statsScope": "IPL"
  },
  "maheesh theekshana": {
    "country": "Sri Lanka",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 2,
      "odi": 62,
      "t20i": 89,
      "ipl": 38
    },
    "statsScope": "IPL",
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Chennai Super Kings, Rajasthan Royals",
    "batting": {
      "inns": 6,
      "notOuts": 3,
      "runs": 17,
      "hs": 7,
      "avg": 5.67,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 38,
      "wkts": 36,
      "econ": 8.27,
      "avg": 33.53,
      "sr": 24.3,
      "best": "4/33",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "mahipal lomror": {
    "country": "India",
    "state": "RCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 40
    },
    "statsScope": "IPL",
    "debutYear": 2018,
    "lastYear": 2024,
    "seasons": 7,
    "teams": "Rajasthan Royals, Royal Challengers Bangalore, Royal Challengers Bengaluru",
    "batting": {
      "inns": 35,
      "notOuts": 6,
      "runs": 527,
      "hs": 54,
      "avg": 18.17,
      "sr": 141.3,
      "hundreds": 0,
      "fifties": 1,
      "fours": 33,
      "sixes": 30
    },
    "bowling": {
      "inns": 11,
      "wkts": 1,
      "econ": 8.47,
      "avg": 127.0,
      "sr": 90.0,
      "best": "1/22",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mahli beardman": {
    "country": "Australia",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 2,
      "t20i": 1,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Australia, Perth Scorchers",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 2,
      "hs": 2,
      "avg": 2.0,
      "sr": 33.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 14,
      "wkts": 18,
      "econ": 8.0,
      "avg": 20.0,
      "sr": 15.0,
      "best": "3/17",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "manan vohra": {
    "country": "India",
    "state": "UTCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 56
    },
    "statsScope": "IPL",
    "debutYear": 2013,
    "lastYear": 2023,
    "seasons": 9,
    "teams": "Kings XI Punjab, Lucknow Super Giants, Rajasthan Royals, Royal Challengers Bangalore",
    "batting": {
      "inns": 51,
      "notOuts": 2,
      "runs": 1083,
      "hs": 95,
      "avg": 22.1,
      "sr": 130.6,
      "hundreds": 0,
      "fifties": 3,
      "fours": 104,
      "sixes": 43
    }
  },
  "manav suthar": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 4,
      "wkts": 2,
      "econ": 11.33,
      "avg": 34.0,
      "sr": 18.0,
      "best": "19/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 4,
      "wkts": 2,
      "econ": 11.33,
      "bbi": "19/1",
      "bowlAvg": 34.0,
      "bowlSr": 18.0
    },
    "statsScope": "IPL"
  },
  "mangesh yadav": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 5,
      "hs": 5,
      "avg": 5.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 10,
      "wkts": 9,
      "econ": 9.17,
      "avg": 20.56,
      "sr": 13.4,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 4,
      "runs": 5,
      "hs": "5",
      "batAvg": 5.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "MPCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    }
  },
  "manish pandey": {
    "debutYear": 2008,
    "lastYear": 2026,
    "seasons": 19,
    "teams": "Mumbai Indians, Royal Challengers Bengaluru, Pune Warriors, Kolkata Knight Riders, Sunrisers Hyderabad, Lucknow Super Giants, Delhi Capitals",
    "batting": {
      "inns": 162,
      "notOuts": 25,
      "runs": 4012,
      "hs": 114,
      "avg": 29.28,
      "sr": 121.8,
      "hundreds": 1,
      "fifties": 22,
      "fours": 348,
      "sixes": 117
    },
    "ipl2026": {
      "mat": 6,
      "runs": 70,
      "hs": "45",
      "batAvg": 35.0,
      "batSr": 142.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 8,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "manit jasrotia": {
    "country": "India",
    "state": "JKCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "manoj bhandage": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Royal Challengers Bengaluru",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 25.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "manvanth kumar": {
    "country": "India",
    "state": "KSCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Karnataka",
    "batting": {
      "inns": 6,
      "notOuts": 1,
      "runs": 91,
      "hs": 42,
      "avg": 18.2,
      "sr": 142.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 6
    },
    "bowling": {
      "inns": 7,
      "wkts": 10,
      "econ": 7.25,
      "avg": 15.1,
      "sr": 12.5,
      "best": "5/25",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 1
    }
  },
  "marco jansen": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Mumbai Indians, Sunrisers Hyderabad, Punjab Kings",
    "batting": {
      "inns": 25,
      "notOuts": 10,
      "runs": 192,
      "hs": 34,
      "avg": 12.8,
      "sr": 110.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 9
    },
    "bowling": {
      "inns": 47,
      "wkts": 45,
      "econ": 9.63,
      "avg": 36.27,
      "sr": 22.6,
      "best": "33/2",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 51,
      "hs": "20",
      "batAvg": 12.75,
      "batSr": 113.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 3,
      "wkts": 9,
      "econ": 10.2,
      "bbi": "33/2",
      "bowlAvg": 53.66,
      "bowlSr": 31.6
    },
    "statsScope": "IPL"
  },
  "marcus stoinis": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Punjab Kings, Royal Challengers Bengaluru, Delhi Capitals, Lucknow Super Giants",
    "batting": {
      "inns": 108,
      "notOuts": 30,
      "runs": 2242,
      "hs": 124,
      "avg": 28.74,
      "sr": 147.5,
      "hundreds": 1,
      "fifties": 10,
      "fours": 181,
      "sixes": 117
    },
    "bowling": {
      "inns": 75,
      "wkts": 46,
      "econ": 9.93,
      "avg": 33.63,
      "sr": 20.3,
      "best": "26/1",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 216,
      "hs": "62*",
      "batAvg": 36.0,
      "batSr": 180.0,
      "fifties": 1,
      "hundreds": 0,
      "fours": 23,
      "sixes": 11,
      "wkts": 2,
      "econ": 12.91,
      "bbi": "26/1",
      "bowlAvg": 49.0,
      "bowlSr": 23.5
    },
    "statsScope": "IPL"
  },
  "matheesha pathirana": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Chennai Super Kings, Kolkata Knight Riders",
    "bowling": {
      "inns": 33,
      "wkts": 47,
      "econ": 8.68,
      "avg": 21.62,
      "sr": 14.9,
      "best": "4W",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "Sri Lanka",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 12,
      "t20i": 28,
      "ipl": 33
    },
    "ipl2026": {
      "mat": 1,
      "wkts": 0,
      "econ": 6.75,
      "bbi": "-",
      "bowlAvg": 0.0,
      "bowlSr": 0.0
    }
  },
  "matt henry": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Punjab Kings, Lucknow Super Giants, Chennai Super Kings",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 7,
      "hs": 5,
      "avg": 3.5,
      "sr": 70.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 9,
      "wkts": 4,
      "econ": 11.52,
      "avg": 77.75,
      "sr": 40.5,
      "best": "54/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 7,
      "hs": "5",
      "batAvg": 3.5,
      "batSr": 70.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 2,
      "econ": 13.0,
      "bbi": "54/2",
      "bowlAvg": 65.0,
      "bowlSr": 30.0
    },
    "statsScope": "IPL"
  },
  "matthew breetzke": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 14,
      "hs": 14,
      "avg": 14.0,
      "sr": 116.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 1
    },
    "statsScope": "IPL"
  },
  "matthew de villiers": {
    "country": "South Africa",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "statsScope": "T20",
    "teams": "Joburg Super Kings, Warriors",
    "batting": {
      "inns": 22,
      "notOuts": 4,
      "runs": 583,
      "hs": 96,
      "avg": 32.39,
      "sr": 132.5,
      "hundreds": 0,
      "fifties": 5,
      "fours": 54,
      "sixes": 21
    }
  },
  "matthew fisher": {
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 1,
      "odi": 7,
      "t20i": 3,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "New Zealand, Northern Districts",
    "batting": {
      "inns": 9,
      "notOuts": 8,
      "runs": 26,
      "hs": 8,
      "avg": 26.0,
      "sr": 59.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 35,
      "wkts": 30,
      "econ": 9.39,
      "avg": 37.27,
      "sr": 23.8,
      "best": "3/19",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "matthew forde": {
    "country": "West Indies",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 22,
      "t20i": 29,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Comilla Victorians, Dambulla Aura, Gulf Giants, Islamabad United, St Lucia Kings, Washington Freedom",
    "batting": {
      "inns": 43,
      "notOuts": 12,
      "runs": 384,
      "hs": 52,
      "avg": 12.39,
      "sr": 137.6,
      "hundreds": 0,
      "fifties": 1,
      "fours": 31,
      "sixes": 23
    },
    "bowling": {
      "inns": 70,
      "wkts": 74,
      "econ": 8.22,
      "avg": 24.58,
      "sr": 17.9,
      "best": "5/23",
      "threeW": 6,
      "fourW": 3,
      "fiveW": 1
    }
  },
  "matthew potts": {
    "country": "England",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 11,
      "odi": 11,
      "t20i": 1,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Durham, England, MI Cape Town",
    "batting": {
      "inns": 27,
      "notOuts": 12,
      "runs": 206,
      "hs": 40,
      "avg": 13.73,
      "sr": 125.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 15,
      "sixes": 7
    },
    "bowling": {
      "inns": 64,
      "wkts": 89,
      "econ": 8.54,
      "avg": 21.55,
      "sr": 15.1,
      "best": "5/17",
      "threeW": 14,
      "fourW": 0,
      "fiveW": 1
    }
  },
  "matthew short": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Punjab Kings, Chennai Super Kings",
    "batting": {
      "inns": 9,
      "notOuts": 0,
      "runs": 177,
      "hs": 36,
      "avg": 19.67,
      "sr": 123.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 21,
      "sixes": 5
    },
    "ipl2026": {
      "mat": 3,
      "runs": 60,
      "hs": "34",
      "batAvg": 20.0,
      "batSr": 117.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 6,
      "sixes": 1
    },
    "statsScope": "IPL"
  },
  "maxwell swaminathan": {
    "country": "India",
    "state": "MCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Mumbai",
    "batting": {
      "inns": 4,
      "notOuts": 1,
      "runs": 32,
      "hs": 28,
      "avg": 10.67,
      "sr": 152.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 0
    },
    "bowling": {
      "inns": 7,
      "wkts": 9,
      "econ": 8.05,
      "avg": 19.67,
      "sr": 14.7,
      "best": "3/23",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mayank dagar": {
    "debutYear": 2023,
    "lastYear": 2024,
    "seasons": 2,
    "teams": "Sunrisers Hyderabad, Royal Challengers Bengaluru",
    "bowling": {
      "inns": 8,
      "wkts": 2,
      "econ": 8.89,
      "avg": 101.5,
      "sr": 68.5,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "mayank markande": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Mumbai Indians, Rajasthan Royals, Sunrisers Hyderabad",
    "batting": {
      "inns": 10,
      "notOuts": 7,
      "runs": 48,
      "hs": 18,
      "avg": 16.0,
      "sr": 114.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 1
    },
    "bowling": {
      "inns": 40,
      "wkts": 37,
      "econ": 8.91,
      "avg": 28.19,
      "sr": 19.0,
      "best": "4W",
      "threeW": 1,
      "fourW": 2,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 40
    },
    "ipl2026": {
      "mat": 3,
      "wkts": 0,
      "econ": 15.2,
      "bbi": "-",
      "bowlAvg": 0.0,
      "bowlSr": 0.0
    }
  },
  "mayank rawat": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Delhi, Mumbai Indians",
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 1
    },
    "statsScope": "T20",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 38,
      "hs": 24,
      "avg": 19.0,
      "sr": 108.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 1
    },
    "bowling": {
      "inns": 3,
      "wkts": 3,
      "econ": 9.25,
      "avg": 24.67,
      "sr": 16.0,
      "best": "2/19",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mayank yadav": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 5,
      "hs": 5,
      "avg": 5.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 10,
      "wkts": 9,
      "econ": 9.17,
      "avg": 20.56,
      "sr": 13.4,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 4,
      "runs": 5,
      "hs": "5",
      "batAvg": 5.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "mayur patel": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "md kounain quraishi": {
    "country": "India",
    "state": "JSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jharkhand",
    "batting": {
      "inns": 5,
      "notOuts": 0,
      "runs": 80,
      "hs": 52,
      "avg": 16.0,
      "sr": 148.1,
      "hundreds": 0,
      "fifties": 1,
      "fours": 10,
      "sixes": 4
    },
    "bowling": {
      "inns": 3,
      "wkts": 2,
      "econ": 6.38,
      "avg": 25.5,
      "sr": 24.0,
      "best": "1/16",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mg bracewell": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Royal Challengers Bengaluru",
    "batting": {
      "inns": 4,
      "notOuts": 2,
      "runs": 58,
      "hs": 26,
      "avg": 29.0,
      "sr": 123.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 1
    },
    "bowling": {
      "inns": 5,
      "wkts": 6,
      "econ": 8.64,
      "avg": 15.83,
      "sr": 11.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "michael bracewell": {
    "country": "New Zealand",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 10,
      "odi": 50,
      "t20i": 52,
      "ipl": 5
    },
    "statsScope": "IPL",
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Royal Challengers Bangalore",
    "batting": {
      "inns": 4,
      "notOuts": 2,
      "runs": 58,
      "hs": 26,
      "avg": 29.0,
      "sr": 123.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 1
    },
    "bowling": {
      "inns": 5,
      "wkts": 6,
      "econ": 8.64,
      "avg": 15.83,
      "sr": 11.0,
      "best": "2/13",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mitch owen": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Punjab Kings"
  },
  "mitchell marsh": {
    "debutYear": 2010,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Sunrisers Hyderabad, Pune Warriors, Rising Pune Supergiants, Delhi Capitals, Lucknow Super Giants",
    "batting": {
      "inns": 62,
      "notOuts": 2,
      "runs": 1855,
      "hs": 117,
      "avg": 30.92,
      "sr": 148.5,
      "hundreds": 2,
      "fifties": 12,
      "fours": 155,
      "sixes": 111
    },
    "bowling": {
      "inns": 34,
      "wkts": 37,
      "econ": 8.51,
      "avg": 21.32,
      "sr": 15.0,
      "best": "4W",
      "threeW": 1,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 563,
      "hs": "111",
      "batAvg": 43.31,
      "batSr": 163.2,
      "fifties": 3,
      "hundreds": 1,
      "fours": 51,
      "sixes": 36
    },
    "statsScope": "IPL"
  },
  "mitchell santner": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Chennai Super Kings, Mumbai Indians",
    "batting": {
      "inns": 21,
      "notOuts": 13,
      "runs": 136,
      "hs": 22,
      "avg": 17.0,
      "sr": 110.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 6
    },
    "bowling": {
      "inns": 35,
      "wkts": 30,
      "econ": 7.51,
      "avg": 28.67,
      "sr": 22.9,
      "best": "16/2",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 4,
      "runs": 26,
      "hs": "18*",
      "batAvg": 0.0,
      "batSr": 136.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 0,
      "wkts": 5,
      "econ": 8.92,
      "bbi": "16/2",
      "bowlAvg": 25.0,
      "bowlSr": 16.8
    },
    "statsScope": "IPL"
  },
  "mitchell starc": {
    "debutYear": 2014,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Royal Challengers Bengaluru, Kolkata Knight Riders, Delhi Capitals",
    "batting": {
      "inns": 22,
      "notOuts": 10,
      "runs": 111,
      "hs": 29,
      "avg": 9.25,
      "sr": 91.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 11,
      "sixes": 0
    },
    "bowling": {
      "inns": 56,
      "wkts": 76,
      "econ": 8.82,
      "avg": 23.03,
      "sr": 15.7,
      "best": "40/4",
      "threeW": 8,
      "fourW": 3,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 8,
      "wkts": 11,
      "econ": 10.18,
      "bbi": "40/4",
      "bowlAvg": 20.36,
      "bowlSr": 12.0
    },
    "statsScope": "IPL"
  },
  "mk lomror": {
    "debutYear": 2018,
    "lastYear": 2024,
    "seasons": 7,
    "teams": "Rajasthan Royals, Royal Challengers Bengaluru",
    "batting": {
      "inns": 35,
      "notOuts": 6,
      "runs": 527,
      "hs": 54,
      "avg": 18.17,
      "sr": 141.3,
      "hundreds": 0,
      "fifties": 1,
      "fours": 33,
      "sixes": 30
    },
    "bowling": {
      "inns": 11,
      "wkts": 1,
      "econ": 6.71,
      "avg": 47.0,
      "sr": 42.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "mm ali": {
    "debutYear": 2018,
    "lastYear": 2025,
    "seasons": 8,
    "teams": "Royal Challengers Bengaluru, Chennai Super Kings, Kolkata Knight Riders",
    "batting": {
      "inns": 59,
      "notOuts": 6,
      "runs": 1167,
      "hs": 93,
      "avg": 22.02,
      "sr": 139.8,
      "hundreds": 0,
      "fifties": 6,
      "fours": 95,
      "sixes": 67
    },
    "bowling": {
      "inns": 57,
      "wkts": 41,
      "econ": 7.23,
      "avg": 25.1,
      "sr": 20.8,
      "best": "4W",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "mm sharma": {
    "debutYear": 2013,
    "lastYear": 2025,
    "seasons": 11,
    "teams": "Chennai Super Kings, Punjab Kings, Delhi Capitals, Gujarat Titans",
    "batting": {
      "inns": 30,
      "notOuts": 12,
      "runs": 125,
      "hs": 21,
      "avg": 6.94,
      "sr": 91.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 8,
      "sixes": 4
    },
    "bowling": {
      "inns": 119,
      "wkts": 134,
      "econ": 8.77,
      "avg": 26.22,
      "sr": 17.9,
      "best": "5W",
      "threeW": 12,
      "fourW": 3,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "mohammad izhar": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "mohammad nabi": {
    "debutYear": 2017,
    "lastYear": 2024,
    "seasons": 6,
    "teams": "Sunrisers Hyderabad, Mumbai Indians",
    "batting": {
      "inns": 19,
      "notOuts": 3,
      "runs": 215,
      "hs": 31,
      "avg": 13.44,
      "sr": 143.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 18,
      "sixes": 11
    },
    "bowling": {
      "inns": 23,
      "wkts": 15,
      "econ": 7.54,
      "avg": 32.93,
      "sr": 26.2,
      "best": "4W",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "Afghanistan",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 3,
      "odi": 181,
      "t20i": 155,
      "ipl": 24
    }
  },
  "mohammad shami": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 12,
    "teams": "Kolkata Knight Riders, Delhi Capitals, Punjab Kings, Gujarat Titans, Sunrisers Hyderabad, Lucknow Super Giants",
    "batting": {
      "inns": 34,
      "notOuts": 15,
      "runs": 115,
      "hs": 21,
      "avg": 6.05,
      "sr": 103.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 5
    },
    "bowling": {
      "inns": 132,
      "wkts": 145,
      "econ": 8.67,
      "avg": 29.02,
      "sr": 20.1,
      "best": "9/2",
      "threeW": 11,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 31,
      "hs": "12*",
      "batAvg": 6.2,
      "batSr": 140.9,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 3,
      "wkts": 12,
      "econ": 9.0,
      "bbi": "9/2",
      "bowlAvg": 38.25,
      "bowlSr": 25.5
    },
    "statsScope": "IPL"
  },
  "mohammed azharuddeen": {
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Kerala, Keralam",
    "batting": {
      "inns": 35,
      "notOuts": 1,
      "runs": 884,
      "hs": 101,
      "avg": 26.0,
      "sr": 137.3,
      "hundreds": 1,
      "fifties": 5,
      "fours": 65,
      "sixes": 48
    }
  },
  "mohammed izhar": {
    "country": "India",
    "state": "BICA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Bihar",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 2,
      "wkts": 2,
      "econ": 4.14,
      "avg": 14.5,
      "sr": 21.0,
      "best": "2/18",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mohammed shami": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 12,
    "teams": "Kolkata Knight Riders, Delhi Capitals, Punjab Kings, Gujarat Titans, Sunrisers Hyderabad, Lucknow Super Giants",
    "batting": {
      "inns": 34,
      "notOuts": 15,
      "runs": 115,
      "hs": 21,
      "avg": 6.05,
      "sr": 103.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 5
    },
    "bowling": {
      "inns": 132,
      "wkts": 145,
      "econ": 8.67,
      "avg": 29.02,
      "sr": 20.1,
      "best": "9/2",
      "threeW": 11,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 31,
      "hs": "12*",
      "batAvg": 6.2,
      "batSr": 140.9,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 3,
      "wkts": 12,
      "econ": 9.0,
      "bbi": "9/2",
      "bowlAvg": 38.25,
      "bowlSr": 25.5
    },
    "statsScope": "IPL"
  },
  "mohammed siraj": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Sunrisers Hyderabad, Royal Challengers Bengaluru, Gujarat Titans",
    "batting": {
      "inns": 23,
      "notOuts": 11,
      "runs": 117,
      "hs": 14,
      "avg": 9.75,
      "sr": 84.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 11,
      "sixes": 4
    },
    "bowling": {
      "inns": 125,
      "wkts": 128,
      "econ": 8.78,
      "avg": 30.55,
      "sr": 20.9,
      "best": "26/3",
      "threeW": 7,
      "fourW": 3,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 17,
      "runs": 5,
      "hs": "5",
      "batAvg": 2.5,
      "batSr": 31.2,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 19,
      "econ": 9.06,
      "bbi": "26/3",
      "bowlAvg": 29.57,
      "bowlSr": 19.6
    },
    "statsScope": "IPL"
  },
  "mohd arshad khan": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Mumbai Indians, Lucknow Super Giants, Gujarat Titans",
    "batting": {
      "inns": 13,
      "notOuts": 7,
      "runs": 147,
      "hs": 58,
      "avg": 24.5,
      "sr": 148.5,
      "hundreds": 0,
      "fifties": 1,
      "fours": 7,
      "sixes": 11
    },
    "bowling": {
      "inns": 25,
      "wkts": 18,
      "econ": 11.06,
      "avg": 38.5,
      "sr": 20.9,
      "best": "22/3",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 23,
      "hs": "15",
      "batAvg": 23.0,
      "batSr": 209.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 2,
      "wkts": 6,
      "econ": 9.92,
      "bbi": "22/3",
      "bowlAvg": 28.66,
      "bowlSr": 17.3
    },
    "statsScope": "IPL"
  },
  "mohit rathee": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 1
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 14.5,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mohit ulva": {
    "country": "India",
    "state": "SCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Saurashtra",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 30,
      "hs": 22,
      "avg": 15.0,
      "sr": 157.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 2
    },
    "bowling": {
      "inns": 2,
      "wkts": 4,
      "econ": 11.88,
      "avg": 23.75,
      "sr": 12.0,
      "best": "2/38",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mohsin khan": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 7,
      "notOuts": 2,
      "runs": 25,
      "hs": 13,
      "avg": 5.0,
      "sr": 89.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 30,
      "wkts": 38,
      "econ": 8.41,
      "avg": 24.13,
      "sr": 17.2,
      "best": "23/5",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 8,
      "runs": 23,
      "hs": "15",
      "batAvg": 23.0,
      "batSr": 209.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 2,
      "wkts": 11,
      "econ": 8.14,
      "bbi": "23/5",
      "bowlAvg": 20.72,
      "bowlSr": 15.3
    },
    "statsScope": "IPL"
  },
  "money grewal": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "mopada ravikiran": {
    "country": "India",
    "state": "ACA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "ms dhoni": {
    "debutYear": 2008,
    "lastYear": 2025,
    "seasons": 18,
    "teams": "Chennai Super Kings, Rising Pune Supergiants, Rising Pune Supergiant",
    "batting": {
      "inns": 241,
      "notOuts": 99,
      "runs": 5439,
      "hs": 84,
      "avg": 38.3,
      "sr": 137.5,
      "hundreds": 0,
      "fifties": 24,
      "fours": 375,
      "sixes": 264
    },
    "statsScope": "IPL"
  },
  "mujeeb ur rahman": {
    "country": "Afghanistan",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 1,
      "odi": 75,
      "t20i": 70,
      "ipl": 20
    },
    "statsScope": "IPL",
    "debutYear": 2018,
    "lastYear": 2025,
    "seasons": 5,
    "teams": "Kings XI Punjab, Mumbai Indians, Sunrisers Hyderabad",
    "batting": {
      "inns": 6,
      "notOuts": 3,
      "runs": 12,
      "hs": 10,
      "avg": 4.0,
      "sr": 80.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 20,
      "wkts": 20,
      "econ": 8.34,
      "avg": 31.0,
      "sr": 22.3,
      "best": "3/27",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "mukesh choudhary": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 3,
      "notOuts": 2,
      "runs": 8,
      "hs": 4,
      "avg": 8.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 24,
      "wkts": 25,
      "econ": 9.36,
      "avg": 29.76,
      "sr": 19.1,
      "best": "21/2",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 2,
      "hs": "2*",
      "batAvg": 0.0,
      "batSr": 100.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 8,
      "econ": 8.89,
      "bbi": "21/2",
      "bowlAvg": 31.12,
      "bowlSr": 21.0
    },
    "statsScope": "IPL"
  },
  "mukesh kumar": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 5,
      "notOuts": 4,
      "runs": 10,
      "hs": 6,
      "avg": 10.0,
      "sr": 55.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 42,
      "wkts": 42,
      "econ": 10.59,
      "avg": 34.64,
      "sr": 19.6,
      "best": "26/2",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 10,
      "wkts": 6,
      "econ": 11.26,
      "bbi": "26/2",
      "bowlAvg": 56.83,
      "bowlSr": 31.3
    },
    "statsScope": "IPL"
  },
  "mukul choudhary": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 10,
      "notOuts": 4,
      "runs": 170,
      "hs": 54,
      "avg": 28.33,
      "sr": 141.7,
      "hundreds": 0,
      "fifties": 1,
      "fours": 11,
      "sixes": 12
    },
    "ipl2026": {
      "mat": 10,
      "runs": 170,
      "hs": "54*",
      "batAvg": 28.33,
      "batSr": 141.7,
      "fifties": 1,
      "hundreds": 0,
      "fours": 11,
      "sixes": 12,
      "wkts": 8,
      "econ": 8.89,
      "bbi": "21/2",
      "bowlAvg": 31.12,
      "bowlSr": 21.0
    },
    "statsScope": "IPL"
  },
  "musaif ajaz": {
    "country": "India",
    "state": "JKCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "musheer khan": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Punjab Kings",
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 13.5,
      "avg": 27.0,
      "sr": 12.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 23,
      "hs": "15",
      "batAvg": 23.0,
      "batSr": 209.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "mustafizur rahman": {
    "debutYear": 2016,
    "lastYear": 2025,
    "seasons": 8,
    "teams": "Sunrisers Hyderabad, Mumbai Indians, Rajasthan Royals, Delhi Capitals, Chennai Super Kings",
    "batting": {
      "inns": 7,
      "notOuts": 5,
      "runs": 13,
      "hs": 8,
      "avg": 6.5,
      "sr": 54.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 60,
      "wkts": 65,
      "econ": 8.08,
      "avg": 27.92,
      "sr": 20.7,
      "best": "4W",
      "threeW": 6,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "n jagadeesan": {
    "debutYear": 2020,
    "lastYear": 2023,
    "seasons": 3,
    "teams": "Chennai Super Kings, Kolkata Knight Riders",
    "batting": {
      "inns": 10,
      "notOuts": 1,
      "runs": 162,
      "hs": 39,
      "avg": 18.0,
      "sr": 110.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 21,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "nachiket bhute": {
    "country": "India",
    "state": "VCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Vidarbha",
    "batting": {
      "inns": 8,
      "notOuts": 2,
      "runs": 85,
      "hs": 45,
      "avg": 14.17,
      "sr": 151.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 4
    },
    "bowling": {
      "inns": 10,
      "wkts": 13,
      "econ": 8.89,
      "avg": 23.92,
      "sr": 16.2,
      "best": "4/22",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "naman dhir": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 33,
      "notOuts": 7,
      "runs": 710,
      "hs": 62,
      "avg": 27.31,
      "sr": 164.0,
      "hundreds": 0,
      "fifties": 3,
      "fours": 67,
      "sixes": 36
    },
    "ipl2026": {
      "mat": 14,
      "runs": 318,
      "hs": "57",
      "batAvg": 26.5,
      "batSr": 147.2,
      "fifties": 2,
      "hundreds": 0,
      "fours": 31,
      "sixes": 13
    },
    "statsScope": "IPL"
  },
  "naman tiwari": {
    "seasons": 0,
    "uncappedProspect": true,
    "country": "India",
    "state": "UPCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    }
  },
  "nandre burger": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 3,
      "notOuts": 2,
      "runs": 14,
      "hs": 10,
      "avg": 14.0,
      "sr": 155.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 18,
      "wkts": 21,
      "econ": 9.67,
      "avg": 27.86,
      "sr": 17.3,
      "best": "21/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 14,
      "hs": "10*",
      "batAvg": 14.0,
      "batSr": 155.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 1,
      "wkts": 14,
      "econ": 10.11,
      "bbi": "21/2",
      "bowlAvg": 31.42,
      "bowlSr": 18.6
    },
    "statsScope": "IPL"
  },
  "nathan ellis": {
    "debutYear": 2021,
    "lastYear": 2025,
    "seasons": 5,
    "teams": "Punjab Kings, Chennai Super Kings",
    "batting": {
      "inns": 5,
      "notOuts": 1,
      "runs": 19,
      "hs": 12,
      "avg": 4.75,
      "sr": 76.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 17,
      "wkts": 19,
      "econ": 8.67,
      "avg": 28.74,
      "sr": 19.9,
      "best": "4W",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "nathan smith": {
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 10,
      "odi": 24,
      "t20i": 6,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "New Zealand, Otago, Surrey, Wellington, Worcestershire",
    "batting": {
      "inns": 49,
      "notOuts": 13,
      "runs": 556,
      "hs": 51,
      "avg": 15.44,
      "sr": 128.7,
      "hundreds": 0,
      "fifties": 1,
      "fours": 36,
      "sixes": 22
    },
    "bowling": {
      "inns": 71,
      "wkts": 80,
      "econ": 8.46,
      "avg": 24.54,
      "sr": 17.4,
      "best": "5/14",
      "threeW": 4,
      "fourW": 2,
      "fiveW": 1
    }
  },
  "navdeep saini": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Royal Challengers Bengaluru, Rajasthan Royals, Kolkata Knight Riders",
    "batting": {
      "inns": 7,
      "notOuts": 3,
      "runs": 33,
      "hs": 12,
      "avg": 8.25,
      "sr": 89.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 33,
      "wkts": 23,
      "econ": 8.73,
      "avg": 40.09,
      "sr": 27.6,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "naveenulhaq": {
    "debutYear": 2023,
    "lastYear": 2024,
    "seasons": 2,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 4,
      "notOuts": 3,
      "runs": 18,
      "hs": 13,
      "avg": 18.0,
      "sr": 72.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 17,
      "wkts": 25,
      "econ": 9.16,
      "avg": 23.64,
      "sr": 15.5,
      "best": "4W",
      "threeW": 3,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "navpreet singh": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "nehal wadhera": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Mumbai Indians, Punjab Kings",
    "batting": {
      "inns": 37,
      "notOuts": 4,
      "runs": 784,
      "hs": 70,
      "avg": 23.76,
      "sr": 140.0,
      "hundreds": 0,
      "fifties": 4,
      "fours": 64,
      "sixes": 43
    },
    "ipl2026": {
      "mat": 8,
      "runs": 65,
      "hs": "25",
      "batAvg": 10.83,
      "batSr": 114.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 4,
      "sixes": 4
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "HPCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 44
    },
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 7.76,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "nicholas pooran": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings, Sunrisers Hyderabad, Lucknow Super Giants",
    "batting": {
      "inns": 100,
      "notOuts": 20,
      "runs": 2527,
      "hs": 87,
      "avg": 31.59,
      "sr": 164.1,
      "hundreds": 0,
      "fifties": 15,
      "fours": 168,
      "sixes": 186
    },
    "ipl2026": {
      "mat": 14,
      "runs": 234,
      "hs": "63",
      "batAvg": 18.0,
      "batSr": 127.9,
      "fifties": 1,
      "hundreds": 0,
      "fours": 11,
      "sixes": 19
    },
    "statsScope": "IPL"
  },
  "nikhil chaudhary": {
    "country": "Australia",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 8,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Australia, Hobart Hurricanes, Punjab, St Kitts and Nevis Patriots, Washington Freedom",
    "batting": {
      "inns": 50,
      "notOuts": 6,
      "runs": 1109,
      "hs": 79,
      "avg": 25.2,
      "sr": 137.6,
      "hundreds": 0,
      "fifties": 3,
      "fours": 91,
      "sixes": 40
    },
    "bowling": {
      "inns": 43,
      "wkts": 25,
      "econ": 8.04,
      "avg": 34.48,
      "sr": 25.7,
      "best": "2/21",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "nishant sindhu": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 5,
      "notOuts": 0,
      "runs": 63,
      "hs": 22,
      "avg": 12.6,
      "sr": 126.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 2
    },
    "ipl2026": {
      "mat": 8,
      "runs": 63,
      "hs": "22",
      "batAvg": 12.6,
      "batSr": 126.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 7,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "nitish kumar reddy": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 35,
      "notOuts": 8,
      "runs": 787,
      "hs": 76,
      "avg": 29.15,
      "sr": 145.5,
      "hundreds": 0,
      "fifties": 3,
      "fours": 50,
      "sixes": 46
    },
    "bowling": {
      "inns": 26,
      "wkts": 13,
      "econ": 10.64,
      "avg": 40.23,
      "sr": 22.7,
      "best": "17/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 302,
      "hs": "56",
      "batAvg": 30.2,
      "batSr": 171.6,
      "fifties": 1,
      "hundreds": 0,
      "fours": 19,
      "sixes": 21,
      "wkts": 8,
      "econ": 10.41,
      "bbi": "17/2",
      "bowlAvg": 40.37,
      "bowlSr": 23.2
    },
    "statsScope": "IPL"
  },
  "nitish rana": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Mumbai Indians, Kolkata Knight Riders, Rajasthan Royals, Delhi Capitals",
    "batting": {
      "inns": 121,
      "notOuts": 9,
      "runs": 3078,
      "hs": 91,
      "avg": 27.48,
      "sr": 137.7,
      "hundreds": 0,
      "fifties": 22,
      "fours": 288,
      "sixes": 151
    },
    "bowling": {
      "inns": 27,
      "wkts": 10,
      "econ": 8.3,
      "avg": 19.1,
      "sr": 13.8,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 9,
      "runs": 225,
      "hs": "91",
      "batAvg": 25.0,
      "batSr": 151.0,
      "fifties": 2,
      "hundreds": 0,
      "fours": 27,
      "sixes": 10
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "DDCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 129
    }
  },
  "noor ahmad": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Gujarat Titans, Chennai Super Kings",
    "batting": {
      "inns": 15,
      "notOuts": 4,
      "runs": 31,
      "hs": 8,
      "avg": 2.82,
      "sr": 53.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 51,
      "wkts": 61,
      "econ": 8.17,
      "avg": 24.51,
      "sr": 18.0,
      "best": "21/3",
      "threeW": 4,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 11,
      "hs": "8",
      "batAvg": 3.67,
      "batSr": 47.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 1,
      "wkts": 13,
      "econ": 8.39,
      "bbi": "21/3",
      "bowlAvg": 32.92,
      "bowlSr": 23.5
    },
    "statsScope": "IPL"
  },
  "nqobani mokoena": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 3,
      "t20i": 6,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Paarl Royals, South Africa",
    "batting": {
      "inns": 5,
      "notOuts": 1,
      "runs": 30,
      "hs": 26,
      "avg": 7.5,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 3
    },
    "bowling": {
      "inns": 16,
      "wkts": 21,
      "econ": 9.24,
      "avg": 24.86,
      "sr": 16.1,
      "best": "4/34",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "nuwan thushara": {
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Mumbai Indians, Royal Challengers Bengaluru",
    "bowling": {
      "inns": 8,
      "wkts": 9,
      "econ": 9.43,
      "avg": 31.44,
      "sr": 20.0,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "onkar tarmale": {
    "seasons": 0,
    "uncappedProspect": true,
    "country": "India",
    "state": "MCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    }
  },
  "ottneil baartman": {
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 6,
      "t20i": 21,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Paarl Royals, Seattle Orcas, South Africa, Sunrisers Eastern Cape, Texas Super Kings",
    "batting": {
      "inns": 16,
      "notOuts": 7,
      "runs": 30,
      "hs": 12,
      "avg": 3.33,
      "sr": 48.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 65,
      "wkts": 112,
      "econ": 8.11,
      "avg": 16.28,
      "sr": 12.0,
      "best": "5/16",
      "threeW": 7,
      "fourW": 6,
      "fiveW": 1
    }
  },
  "parth choudhary": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "parush mandal": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "pat cummins": {
    "debutYear": 2014,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Kolkata Knight Riders, Delhi Capitals, Sunrisers Hyderabad",
    "batting": {
      "inns": 51,
      "notOuts": 18,
      "runs": 642,
      "hs": 66,
      "avg": 19.45,
      "sr": 152.5,
      "hundreds": 0,
      "fifties": 3,
      "fours": 40,
      "sixes": 44
    },
    "bowling": {
      "inns": 80,
      "wkts": 87,
      "econ": 8.89,
      "avg": 30.8,
      "sr": 20.8,
      "best": "26/3",
      "threeW": 8,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 30,
      "hs": "19",
      "batAvg": 10.0,
      "batSr": 157.9,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 3,
      "wkts": 8,
      "econ": 9.59,
      "bbi": "26/3",
      "bowlAvg": 38.37,
      "bowlSr": 24.0
    },
    "statsScope": "IPL"
  },
  "pathum nissanka": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 10,
      "notOuts": 0,
      "runs": 278,
      "hs": 62,
      "avg": 27.8,
      "sr": 158.9,
      "hundreds": 0,
      "fifties": 2,
      "fours": 33,
      "sixes": 12
    },
    "ipl2026": {
      "mat": 10,
      "runs": 278,
      "hs": "62",
      "batAvg": 27.8,
      "batSr": 158.8,
      "fifties": 2,
      "hundreds": 0,
      "fours": 33,
      "sixes": 12
    },
    "statsScope": "IPL",
    "country": "Sri Lanka",
    "batHand": "RHB",
    "caps": {
      "test": 19,
      "odi": 82,
      "t20i": 97,
      "ipl": 10
    }
  },
  "paul walter": {
    "country": "England",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Brisbane Heat, Essex, Peshawar Zalmi, Sharjah Warriors, Sharjah Warriorz",
    "batting": {
      "inns": 143,
      "notOuts": 23,
      "runs": 2988,
      "hs": 78,
      "avg": 24.9,
      "sr": 145.3,
      "hundreds": 0,
      "fifties": 15,
      "fours": 290,
      "sixes": 131
    },
    "bowling": {
      "inns": 120,
      "wkts": 97,
      "econ": 9.35,
      "avg": 28.65,
      "sr": 18.4,
      "best": "3/24",
      "threeW": 6,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "pavan shankar": {
    "country": "India",
    "state": "CAP",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "pbb rajapaksa": {
    "debutYear": 2022,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 13,
      "notOuts": 0,
      "runs": 277,
      "hs": 50,
      "avg": 21.31,
      "sr": 145.0,
      "hundreds": 0,
      "fifties": 1,
      "fours": 22,
      "sixes": 15
    },
    "statsScope": "IPL"
  },
  "phil salt": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Delhi Capitals, Kolkata Knight Riders, Royal Challengers Bengaluru",
    "batting": {
      "inns": 40,
      "notOuts": 3,
      "runs": 1258,
      "hs": 89,
      "avg": 34.0,
      "sr": 174.5,
      "hundreds": 0,
      "fifties": 12,
      "fours": 138,
      "sixes": 67
    },
    "ipl2026": {
      "mat": 6,
      "runs": 202,
      "hs": "78",
      "batAvg": 33.67,
      "batSr": 168.3,
      "fifties": 2,
      "hundreds": 0,
      "fours": 16,
      "sixes": 11
    },
    "statsScope": "IPL"
  },
  "pn mankad": {
    "debutYear": 2022,
    "lastYear": 2023,
    "seasons": 2,
    "teams": "Punjab Kings, Lucknow Super Giants",
    "batting": {
      "inns": 5,
      "notOuts": 2,
      "runs": 97,
      "hs": 64,
      "avg": 32.33,
      "sr": 132.9,
      "hundreds": 0,
      "fifties": 1,
      "fours": 13,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "pp chawla": {
    "debutYear": 2008,
    "lastYear": 2024,
    "seasons": 16,
    "teams": "Punjab Kings, Kolkata Knight Riders, Chennai Super Kings, Mumbai Indians",
    "batting": {
      "inns": 86,
      "notOuts": 30,
      "runs": 624,
      "hs": 24,
      "avg": 11.14,
      "sr": 110.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 56,
      "sixes": 20
    },
    "bowling": {
      "inns": 191,
      "wkts": 192,
      "econ": 7.96,
      "avg": 26.6,
      "sr": 20.1,
      "best": "4W",
      "threeW": 13,
      "fourW": 2,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "prabhsimran singh": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 65,
      "notOuts": 65,
      "runs": 1865,
      "hs": 103,
      "avg": 1865.0,
      "sr": 156.9,
      "hundreds": 1,
      "fifties": 14,
      "fours": 196,
      "sixes": 94
    },
    "ipl2026": {
      "mat": 14,
      "runs": 510,
      "hs": "80*",
      "batAvg": 42.5,
      "batSr": 168.9,
      "fifties": 6,
      "hundreds": 0,
      "fours": 55,
      "sixes": 23
    },
    "statsScope": "IPL"
  },
  "praful hinge": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 3,
      "hs": 3,
      "avg": 3.0,
      "sr": 33.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 7,
      "wkts": 14,
      "econ": 11.73,
      "avg": 21.79,
      "sr": 11.1,
      "best": "34/4",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 7,
      "runs": 3,
      "hs": "3",
      "batAvg": 3.0,
      "batSr": 33.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 14,
      "econ": 11.73,
      "bbi": "34/4",
      "bowlAvg": 21.78,
      "bowlSr": 11.1
    },
    "statsScope": "IPL"
  },
  "pranav ragavendra": {
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "prashant solanki": {
    "debutYear": 2022,
    "lastYear": 2022,
    "seasons": 1,
    "teams": "Chennai Super Kings",
    "bowling": {
      "inns": 2,
      "wkts": 2,
      "econ": 6.33,
      "avg": 19.0,
      "sr": 18.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "prashant veer": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 5,
      "notOuts": 3,
      "runs": 90,
      "hs": 43,
      "avg": 45.0,
      "sr": 134.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 10,
      "sixes": 3
    },
    "ipl2026": {
      "mat": 6,
      "runs": 90,
      "hs": "43",
      "batAvg": 45.0,
      "batSr": 134.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 10,
      "sixes": 3
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "UPCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 6
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 12.5,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "prasidh krishna": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Kolkata Knight Riders, Rajasthan Royals, Gujarat Titans",
    "batting": {
      "inns": 8,
      "notOuts": 5,
      "runs": 15,
      "hs": 6,
      "avg": 5.0,
      "sr": 48.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 78,
      "wkts": 90,
      "econ": 8.99,
      "avg": 28.87,
      "sr": 19.3,
      "best": "28/4",
      "threeW": 6,
      "fourW": 3,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "runs": 6,
      "hs": "6*",
      "batAvg": 0.0,
      "batSr": 85.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 16,
      "econ": 10.43,
      "bbi": "28/4",
      "bowlAvg": 25.43,
      "bowlSr": 14.6
    },
    "statsScope": "IPL"
  },
  "pratyush kumar": {
    "country": "India",
    "state": "JSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jharkhand",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 3,
      "econ": 9.4,
      "avg": 31.33,
      "sr": 20.0,
      "best": "3/29",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "praveen dubey": {
    "country": "India",
    "state": "KSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 5
    },
    "statsScope": "IPL",
    "debutYear": 2020,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Delhi Capitals, Punjab Kings",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 23,
      "hs": 16,
      "avg": 23.0,
      "sr": 69.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 5,
      "wkts": 2,
      "econ": 8.54,
      "avg": 55.5,
      "sr": 39.0,
      "best": "1/19",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "pravin dubey": {
    "debutYear": 2020,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Delhi Capitals, Punjab Kings",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 23,
      "hs": 16,
      "avg": 23.0,
      "sr": 69.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 5,
      "wkts": 2,
      "econ": 7.8,
      "avg": 19.5,
      "sr": 15.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "prince yadav": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Lucknow Super Giants",
    "batting": {
      "inns": 3,
      "notOuts": 3,
      "runs": 5,
      "hs": 4,
      "avg": 5.0,
      "sr": 45.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 20,
      "wkts": 19,
      "econ": 9.14,
      "avg": 36.0,
      "sr": 23.6,
      "best": "32/3",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "wkts": 16,
      "econ": 8.82,
      "bbi": "32/3",
      "bowlAvg": 28.68,
      "bowlSr": 19.5
    },
    "statsScope": "IPL"
  },
  "prithvi raj yarra": {
    "debutYear": 2019,
    "lastYear": 2019,
    "seasons": 1,
    "teams": "Kolkata Knight Riders",
    "bowling": {
      "inns": 2,
      "wkts": 1,
      "econ": 11.4,
      "avg": 57.0,
      "sr": 30.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "prithvi shaw": {
    "debutYear": 2018,
    "lastYear": 2024,
    "seasons": 7,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 79,
      "notOuts": 0,
      "runs": 1892,
      "hs": 99,
      "avg": 23.95,
      "sr": 147.5,
      "hundreds": 0,
      "fifties": 14,
      "fours": 238,
      "sixes": 61
    },
    "statsScope": "IPL"
  },
  "priyansh arya": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 31,
      "notOuts": 0,
      "runs": 909,
      "hs": 103,
      "avg": 29.32,
      "sr": 193.0,
      "hundreds": 1,
      "fifties": 6,
      "fours": 87,
      "sixes": 63
    },
    "ipl2026": {
      "mat": 13,
      "runs": 364,
      "hs": "93",
      "batAvg": 28.0,
      "batSr": 211.6,
      "fifties": 3,
      "hundreds": 0,
      "fours": 27,
      "sixes": 32
    },
    "statsScope": "IPL"
  },
  "pugazhendi akash": {
    "country": "India",
    "state": "CAP",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Puducherry",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 146,
      "hs": 42,
      "avg": 24.33,
      "sr": 214.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 17,
      "sixes": 9
    },
    "bowling": {
      "inns": 5,
      "wkts": 3,
      "econ": 7.18,
      "avg": 26.33,
      "sr": 22.0,
      "best": "3/20",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "pukhraj mann": {
    "country": "India",
    "state": "HPCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Himachal Pradesh, Punjab",
    "batting": {
      "inns": 8,
      "notOuts": 1,
      "runs": 228,
      "hs": 66,
      "avg": 32.57,
      "sr": 157.2,
      "hundreds": 0,
      "fifties": 2,
      "fours": 10,
      "sixes": 14
    }
  },
  "pwh de silva": {
    "debutYear": 2021,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Royal Challengers Bengaluru, Rajasthan Royals",
    "batting": {
      "inns": 19,
      "notOuts": 19,
      "runs": 81,
      "hs": 18,
      "avg": 81.0,
      "sr": 92.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 1
    },
    "bowling": {
      "inns": 37,
      "wkts": 46,
      "econ": 8.34,
      "avg": 23.02,
      "sr": 16.6,
      "best": "5W",
      "threeW": 0,
      "fourW": 2,
      "fiveW": 1
    },
    "statsScope": "IPL"
  },
  "pyla avinash": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "quinton de kock": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 13,
    "teams": "Sunrisers Hyderabad, Delhi Capitals, Royal Challengers Bengaluru, Mumbai Indians, Lucknow Super Giants, Kolkata Knight Riders",
    "batting": {
      "inns": 118,
      "notOuts": 8,
      "runs": 3441,
      "hs": 140,
      "avg": 31.28,
      "sr": 134.9,
      "hundreds": 3,
      "fifties": 24,
      "fours": 334,
      "sixes": 143
    },
    "ipl2026": {
      "mat": 3,
      "runs": 132,
      "hs": "112*",
      "batAvg": 66.0,
      "batSr": 163.0,
      "fifties": 0,
      "hundreds": 1,
      "fours": 9,
      "sixes": 9
    },
    "statsScope": "IPL"
  },
  "r ashwin": {
    "debutYear": 2009,
    "lastYear": 2025,
    "seasons": 16,
    "teams": "Chennai Super Kings, Rising Pune Supergiants, Punjab Kings, Delhi Capitals, Rajasthan Royals",
    "batting": {
      "inns": 93,
      "notOuts": 29,
      "runs": 833,
      "hs": 50,
      "avg": 13.02,
      "sr": 118.2,
      "hundreds": 0,
      "fifties": 1,
      "fours": 64,
      "sixes": 29
    },
    "bowling": {
      "inns": 217,
      "wkts": 187,
      "econ": 7.2,
      "avg": 30.22,
      "sr": 25.2,
      "best": "4W",
      "threeW": 8,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "r dhawan": {
    "debutYear": 2013,
    "lastYear": 2024,
    "seasons": 7,
    "teams": "Mumbai Indians, Punjab Kings",
    "batting": {
      "inns": 22,
      "notOuts": 11,
      "runs": 210,
      "hs": 25,
      "avg": 19.09,
      "sr": 112.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 18,
      "sixes": 7
    },
    "bowling": {
      "inns": 36,
      "wkts": 25,
      "econ": 7.98,
      "avg": 34.24,
      "sr": 25.8,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "r rajkumar": {
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Tamil Nadu",
    "batting": {
      "inns": 7,
      "notOuts": 0,
      "runs": 109,
      "hs": 36,
      "avg": 15.57,
      "sr": 165.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 11,
      "sixes": 7
    },
    "bowling": {
      "inns": 4,
      "wkts": 5,
      "econ": 9.42,
      "avg": 22.6,
      "sr": 14.4,
      "best": "2/26",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "r s ambrish": {
    "country": "India",
    "state": "TNCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "r smaran": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 4,
      "notOuts": 1,
      "runs": 19,
      "hs": 9,
      "avg": 6.33,
      "sr": 76.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "ra tripathi": {
    "debutYear": 2017,
    "lastYear": 2025,
    "seasons": 9,
    "teams": "Rising Pune Supergiant, Rajasthan Royals, Kolkata Knight Riders, Sunrisers Hyderabad, Chennai Super Kings",
    "batting": {
      "inns": 98,
      "notOuts": 10,
      "runs": 2291,
      "hs": 93,
      "avg": 26.03,
      "sr": 137.8,
      "hundreds": 0,
      "fifties": 12,
      "fours": 229,
      "sixes": 85
    },
    "statsScope": "IPL"
  },
  "rachin ravindra": {
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 18,
      "notOuts": 1,
      "runs": 413,
      "hs": 65,
      "avg": 24.29,
      "sr": 143.9,
      "hundreds": 0,
      "fifties": 2,
      "fours": 40,
      "sixes": 16
    },
    "statsScope": "IPL",
    "country": "New Zealand",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 26,
      "odi": 39,
      "t20i": 52,
      "ipl": 18
    },
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 3.5,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "raghu sharma": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "bowling": {
      "inns": 5,
      "wkts": 1,
      "econ": 8.67,
      "avg": 130.0,
      "sr": 90.0,
      "best": "36/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 9,
      "runs": 283,
      "hs": "84",
      "batAvg": 35.38,
      "batSr": 157.2,
      "fifties": 2,
      "hundreds": 0,
      "fours": 21,
      "sixes": 21,
      "wkts": 1,
      "econ": 8.66,
      "bbi": "36/1",
      "bowlAvg": 130.0,
      "bowlSr": 90.0
    },
    "statsScope": "IPL"
  },
  "rahmanullah gurbaz": {
    "debutYear": 2023,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 18,
      "notOuts": 1,
      "runs": 363,
      "hs": 81,
      "avg": 21.35,
      "sr": 134.9,
      "hundreds": 0,
      "fifties": 2,
      "fours": 34,
      "sixes": 22
    },
    "statsScope": "IPL"
  },
  "rahul bhutra": {
    "country": "India",
    "state": "TNCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "rahul chahar": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Rising Pune Supergiant, Mumbai Indians, Punjab Kings, Sunrisers Hyderabad, Chennai Super Kings",
    "batting": {
      "inns": 22,
      "notOuts": 6,
      "runs": 129,
      "hs": 25,
      "avg": 8.06,
      "sr": 104.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 13,
      "sixes": 5
    },
    "bowling": {
      "inns": 79,
      "wkts": 75,
      "econ": 7.72,
      "avg": 28.55,
      "sr": 22.2,
      "best": "4W",
      "threeW": 5,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "rahul kumar": {
    "country": "India",
    "state": "PCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "rahul raj namala": {
    "country": "India",
    "state": "CAU",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Uttarakhand",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 14.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    }
  },
  "rahul tewatia": {
    "debutYear": 2014,
    "lastYear": 2026,
    "seasons": 12,
    "teams": "Rajasthan Royals, Punjab Kings, Delhi Capitals, Gujarat Titans",
    "batting": {
      "inns": 91,
      "notOuts": 36,
      "runs": 1302,
      "hs": 68,
      "avg": 23.67,
      "sr": 138.1,
      "hundreds": 0,
      "fifties": 2,
      "fours": 110,
      "sixes": 62
    },
    "bowling": {
      "inns": 52,
      "wkts": 32,
      "econ": 7.71,
      "avg": 31.88,
      "sr": 24.8,
      "best": "3W",
      "threeW": 4,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 16,
      "runs": 190,
      "hs": "68",
      "batAvg": 27.14,
      "batSr": 143.9,
      "fifties": 1,
      "hundreds": 0,
      "fours": 20,
      "sixes": 8
    },
    "statsScope": "IPL"
  },
  "rahul tripathi": {
    "country": "India",
    "state": "MACA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 5,
      "ipl": 102
    },
    "statsScope": "IPL",
    "debutYear": 2017,
    "lastYear": 2025,
    "seasons": 9,
    "teams": "Chennai Super Kings, Kolkata Knight Riders, Rajasthan Royals, Rising Pune Supergiant, Sunrisers Hyderabad",
    "batting": {
      "inns": 98,
      "notOuts": 11,
      "runs": 2291,
      "hs": 93,
      "avg": 26.33,
      "sr": 137.8,
      "hundreds": 0,
      "fifties": 12,
      "fours": 229,
      "sixes": 85
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 12.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "raj angad bawa": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Punjab Kings, Mumbai Indians",
    "batting": {
      "inns": 4,
      "notOuts": 1,
      "runs": 35,
      "hs": 16,
      "avg": 11.67,
      "sr": 109.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 2,
      "wkts": 2,
      "econ": 12.5,
      "avg": 25.0,
      "sr": 12.0,
      "best": "11/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 16,
      "hs": "16",
      "batAvg": 16.0,
      "batSr": 114.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 2,
      "econ": 12.5,
      "bbi": "11/1",
      "bowlAvg": 25.0,
      "bowlSr": 12.0
    },
    "statsScope": "IPL"
  },
  "raj limbani": {
    "country": "India",
    "state": "BCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Baroda",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 17,
      "hs": 17,
      "avg": 17.0,
      "sr": 106.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 11,
      "wkts": 14,
      "econ": 7.97,
      "avg": 22.21,
      "sr": 16.7,
      "best": "4/25",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "rajandeep singh": {
    "country": "India",
    "state": "JSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jharkhand",
    "batting": {
      "inns": 5,
      "notOuts": 1,
      "runs": 29,
      "hs": 14,
      "avg": 7.25,
      "sr": 76.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 4,
      "wkts": 2,
      "econ": 9.47,
      "avg": 45.0,
      "sr": 28.5,
      "best": "1/9",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "rajat patidar": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Royal Challengers Bengaluru",
    "batting": {
      "inns": 52,
      "notOuts": 4,
      "runs": 1612,
      "hs": 112,
      "avg": 33.58,
      "sr": 164.5,
      "hundreds": 1,
      "fifties": 14,
      "fours": 106,
      "sixes": 110
    },
    "ipl2026": {
      "mat": 15,
      "runs": 501,
      "hs": "93*",
      "batAvg": 41.75,
      "batSr": 192.7,
      "fifties": 5,
      "hundreds": 0,
      "fours": 30,
      "sixes": 42
    },
    "statsScope": "IPL"
  },
  "rajvardhan hangargekar": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Chennai Super Kings",
    "bowling": {
      "inns": 2,
      "wkts": 3,
      "econ": 10.0,
      "avg": 20.0,
      "sr": 12.0,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "rakshan readdi": {
    "country": "India",
    "state": "HYCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Hyderabad (India)",
    "batting": {
      "inns": 4,
      "notOuts": 3,
      "runs": 8,
      "hs": 5,
      "avg": 8.0,
      "sr": 53.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 15,
      "wkts": 20,
      "econ": 8.12,
      "avg": 21.65,
      "sr": 16.0,
      "best": "3/24",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "ramakrishna ghosh": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Chennai Super Kings",
    "bowling": {
      "inns": 1,
      "wkts": 1,
      "econ": 8.0,
      "avg": 24.0,
      "sr": 18.0,
      "best": "24/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 1,
      "wkts": 1,
      "econ": 8.0,
      "bbi": "24/1",
      "bowlAvg": 24.0,
      "bowlSr": 18.0
    },
    "statsScope": "IPL"
  },
  "ramandeep singh": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Mumbai Indians, Kolkata Knight Riders",
    "batting": {
      "inns": 26,
      "notOuts": 10,
      "runs": 299,
      "hs": 35,
      "avg": 18.69,
      "sr": 145.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 17,
      "sixes": 19
    },
    "bowling": {
      "inns": 6,
      "wkts": 7,
      "econ": 9.81,
      "avg": 12.14,
      "sr": 7.4,
      "best": "5/1",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 82,
      "hs": "35",
      "batAvg": 16.4,
      "batSr": 120.6,
      "fifties": 0,
      "hundreds": 0,
      "fours": 8,
      "sixes": 2,
      "wkts": 1,
      "econ": 11.62,
      "bbi": "5/1",
      "bowlAvg": 31.0,
      "bowlSr": 16.0
    },
    "statsScope": "IPL"
  },
  "ramesh kumar": {
    "country": "India",
    "state": "PCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "rashid khan": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Sunrisers Hyderabad, Gujarat Titans",
    "batting": {
      "inns": 72,
      "notOuts": 26,
      "runs": 635,
      "hs": 79,
      "avg": 13.8,
      "sr": 156.4,
      "hundreds": 0,
      "fifties": 1,
      "fours": 45,
      "sixes": 43
    },
    "bowling": {
      "inns": 153,
      "wkts": 179,
      "econ": 7.28,
      "avg": 23.92,
      "sr": 19.7,
      "best": "33/4",
      "threeW": 16,
      "fourW": 3,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 17,
      "runs": 50,
      "hs": "24",
      "batAvg": 12.5,
      "batSr": 122.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 4,
      "sixes": 2,
      "wkts": 21,
      "econ": 9.07,
      "bbi": "33/4",
      "bowlAvg": 24.57,
      "bowlSr": 16.2
    },
    "statsScope": "IPL"
  },
  "rasikh dar": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Mumbai Indians, Kolkata Knight Riders, Delhi Capitals, Royal Challengers Bengaluru",
    "batting": {
      "inns": 7,
      "notOuts": 2,
      "runs": 43,
      "hs": 10,
      "avg": 8.6,
      "sr": 102.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 0
    },
    "bowling": {
      "inns": 25,
      "wkts": 29,
      "econ": 10.15,
      "avg": 25.66,
      "sr": 15.2,
      "best": "24/4",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "runs": 3,
      "hs": "3*",
      "batAvg": 0.0,
      "batSr": 150.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 19,
      "econ": 9.45,
      "bbi": "24/4",
      "bowlAvg": 21.31,
      "bowlSr": 13.5
    },
    "statsScope": "IPL"
  },
  "rasikh salam": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Mumbai Indians, Kolkata Knight Riders, Delhi Capitals, Royal Challengers Bengaluru",
    "batting": {
      "inns": 7,
      "notOuts": 2,
      "runs": 43,
      "hs": 10,
      "avg": 8.6,
      "sr": 102.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 0
    },
    "bowling": {
      "inns": 25,
      "wkts": 29,
      "econ": 10.15,
      "avg": 25.66,
      "sr": 15.2,
      "best": "4W",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "ravi bishnoi": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Punjab Kings, Lucknow Super Giants, Rajasthan Royals",
    "batting": {
      "inns": 18,
      "notOuts": 6,
      "runs": 45,
      "hs": 13,
      "avg": 3.75,
      "sr": 65.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 2
    },
    "bowling": {
      "inns": 85,
      "wkts": 83,
      "econ": 8.36,
      "avg": 30.05,
      "sr": 21.6,
      "best": "41/4",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 9,
      "wkts": 11,
      "econ": 9.88,
      "bbi": "41/4",
      "bowlAvg": 23.36,
      "bowlSr": 14.2
    },
    "statsScope": "IPL"
  },
  "ravi singh": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 4,
      "hs": 4,
      "avg": 4.0,
      "sr": 200.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 4,
      "hs": "4",
      "batAvg": 4.0,
      "batSr": 200.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 1,
      "econ": 11.62,
      "bbi": "5/1",
      "bowlAvg": 31.0,
      "bowlSr": 16.0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "RSPB",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 1
    }
  },
  "ravindra jadeja": {
    "debutYear": 2008,
    "lastYear": 2026,
    "seasons": 18,
    "teams": "Rajasthan Royals, Kochi Tuskers Kerala, Chennai Super Kings, Gujarat Titans",
    "batting": {
      "inns": 205,
      "notOuts": 84,
      "runs": 3526,
      "hs": 77,
      "avg": 29.14,
      "sr": 130.6,
      "hundreds": 0,
      "fifties": 5,
      "fours": 264,
      "sixes": 122
    },
    "bowling": {
      "inns": 237,
      "wkts": 180,
      "econ": 7.7,
      "avg": 30.24,
      "sr": 23.6,
      "best": "8/2",
      "threeW": 13,
      "fourW": 3,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 14,
      "runs": 266,
      "hs": "45*",
      "batAvg": 66.5,
      "batSr": 135.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 24,
      "sixes": 5,
      "wkts": 10,
      "econ": 8.39,
      "bbi": "8/2",
      "bowlAvg": 27.7,
      "bowlSr": 19.8
    },
    "statsScope": "IPL"
  },
  "reece topley": {
    "debutYear": 2023,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Royal Challengers Bengaluru, Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 3,
      "hs": 3,
      "avg": 3.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 6,
      "wkts": 5,
      "econ": 10.71,
      "avg": 36.4,
      "sr": 20.4,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "England",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 30,
      "t20i": 35,
      "ipl": 6
    }
  },
  "richard gleeson": {
    "country": "England",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 6,
      "ipl": 3
    },
    "statsScope": "IPL",
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Chennai Super Kings, Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 2,
      "hs": 2,
      "avg": 2.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 2,
      "econ": 9.71,
      "avg": 55.0,
      "sr": 34.0,
      "best": "1/30",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "riley meredith": {
    "country": "Australia",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 4,
      "t20i": 11,
      "ipl": 18
    },
    "statsScope": "IPL",
    "debutYear": 2021,
    "lastYear": 2023,
    "seasons": 3,
    "teams": "Mumbai Indians, Punjab Kings",
    "batting": {
      "inns": 2,
      "notOuts": 2,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 18,
      "wkts": 19,
      "econ": 9.46,
      "avg": 32.21,
      "sr": 20.4,
      "best": "2/24",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "rinku singh": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 62,
      "notOuts": 21,
      "runs": 1394,
      "hs": 83,
      "avg": 34.0,
      "sr": 146.0,
      "hundreds": 0,
      "fifties": 6,
      "fours": 114,
      "sixes": 67
    },
    "ipl2026": {
      "mat": 14,
      "runs": 295,
      "hs": "83*",
      "batAvg": 59.0,
      "batSr": 149.0,
      "fifties": 2,
      "hundreds": 0,
      "fours": 27,
      "sixes": 11,
      "wkts": 1,
      "econ": 11.62,
      "bbi": "5/1",
      "bowlAvg": 31.0,
      "bowlSr": 16.0
    },
    "statsScope": "IPL"
  },
  "rishabh pant": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Delhi Capitals, Lucknow Super Giants",
    "batting": {
      "inns": 136,
      "notOuts": 21,
      "runs": 3865,
      "hs": 128,
      "avg": 33.61,
      "sr": 146.8,
      "hundreds": 2,
      "fifties": 20,
      "fours": 349,
      "sixes": 181
    },
    "ipl2026": {
      "mat": 14,
      "runs": 312,
      "hs": "68*",
      "batAvg": 28.36,
      "batSr": 138.1,
      "fifties": 1,
      "hundreds": 0,
      "fours": 30,
      "sixes": 11
    },
    "statsScope": "IPL"
  },
  "rishabh rajput": {
    "country": "India",
    "state": "UPCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "ritik tada": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Madhya Pradesh",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 11,
      "hs": 10,
      "avg": 5.5,
      "sr": 137.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    }
  },
  "rituraj sharma": {
    "country": "India",
    "state": "UPCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "riyan parag": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 86,
      "notOuts": 13,
      "runs": 1875,
      "hs": 95,
      "avg": 25.68,
      "sr": 144.2,
      "hundreds": 0,
      "fifties": 9,
      "fours": 135,
      "sixes": 108
    },
    "bowling": {
      "inns": 34,
      "wkts": 9,
      "econ": 9.57,
      "avg": 51.22,
      "sr": 32.1,
      "best": "5/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 309,
      "hs": "90",
      "batAvg": 23.77,
      "batSr": 157.7,
      "fifties": 2,
      "hundreds": 0,
      "fours": 24,
      "sixes": 21,
      "wkts": 2,
      "econ": 9.5,
      "bbi": "5/1",
      "bowlAvg": 19.0,
      "bowlSr": 12.0
    },
    "statsScope": "IPL"
  },
  "rj gleeson": {
    "debutYear": 2024,
    "lastYear": 2025,
    "seasons": 2,
    "teams": "Chennai Super Kings, Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 2,
      "hs": 2,
      "avg": 2.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 2,
      "econ": 9.71,
      "avg": 55.0,
      "sr": 34.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "rjw topley": {
    "debutYear": 2023,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Royal Challengers Bengaluru, Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 3,
      "hs": 3,
      "avg": 3.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 6,
      "wkts": 5,
      "econ": 10.71,
      "avg": 36.4,
      "sr": 20.4,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "robin minz": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 4,
      "notOuts": 1,
      "runs": 12,
      "hs": 5,
      "avg": 4.0,
      "sr": 63.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 6,
      "hs": "5",
      "batAvg": 6.0,
      "batSr": 150.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "JSCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 4
    }
  },
  "rohan bhutra": {
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "rohan kunnummal": {
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Kerala, Keralam",
    "batting": {
      "inns": 21,
      "notOuts": 2,
      "runs": 668,
      "hs": 75,
      "avg": 35.16,
      "sr": 132.8,
      "hundreds": 0,
      "fifties": 6,
      "fours": 68,
      "sixes": 26
    }
  },
  "rohan rana": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "rohit kumar": {
    "country": "India",
    "state": "CAB",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Himachal Pradesh",
    "batting": {
      "inns": 3,
      "notOuts": 1,
      "runs": 4,
      "hs": 2,
      "avg": 2.0,
      "sr": 80.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 7,
      "wkts": 12,
      "econ": 9.21,
      "avg": 18.42,
      "sr": 12.0,
      "best": "4/22",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "rohit sharma": {
    "debutYear": 2008,
    "lastYear": 2026,
    "seasons": 19,
    "teams": "Sunrisers Hyderabad, Mumbai Indians",
    "batting": {
      "inns": 275,
      "notOuts": 29,
      "runs": 7329,
      "hs": 109,
      "avg": 29.79,
      "sr": 132.9,
      "hundreds": 2,
      "fifties": 49,
      "fours": 661,
      "sixes": 323
    },
    "bowling": {
      "inns": 32,
      "wkts": 15,
      "econ": 7.45,
      "avg": 24.33,
      "sr": 19.6,
      "best": "36/1",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 9,
      "runs": 283,
      "hs": "84",
      "batAvg": 35.38,
      "batSr": 157.2,
      "fifties": 2,
      "hundreds": 0,
      "fours": 21,
      "sixes": 21,
      "wkts": 1,
      "econ": 8.66,
      "bbi": "36/1",
      "bowlAvg": 130.0,
      "bowlSr": 90.0
    },
    "statsScope": "IPL"
  },
  "romario shepherd": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Sunrisers Hyderabad, Lucknow Super Giants, Mumbai Indians, Royal Challengers Bengaluru",
    "batting": {
      "inns": 19,
      "notOuts": 8,
      "runs": 268,
      "hs": 53,
      "avg": 24.36,
      "sr": 175.2,
      "hundreds": 0,
      "fifties": 1,
      "fours": 18,
      "sixes": 22
    },
    "bowling": {
      "inns": 28,
      "wkts": 17,
      "econ": 11.77,
      "avg": 41.53,
      "sr": 21.2,
      "best": "54/3",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 15,
      "runs": 83,
      "hs": "23*",
      "batAvg": 20.75,
      "batSr": 125.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 6,
      "sixes": 5,
      "wkts": 7,
      "econ": 11.92,
      "bbi": "54/3",
      "bowlAvg": 42.57,
      "bowlSr": 21.4
    },
    "statsScope": "IPL"
  },
  "roston chase": {
    "country": "West Indies",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 63,
      "odi": 73,
      "t20i": 65,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Abu Dhabi Knight Riders, Barbados Tridents, Comilla Victorians, Pretoria Capitals, St Lucia Kings, St Lucia Zouks",
    "batting": {
      "inns": 129,
      "notOuts": 29,
      "runs": 2543,
      "hs": 90,
      "avg": 25.43,
      "sr": 124.7,
      "hundreds": 0,
      "fifties": 14,
      "fours": 221,
      "sixes": 83
    },
    "bowling": {
      "inns": 138,
      "wkts": 126,
      "econ": 7.24,
      "avg": 24.46,
      "sr": 20.3,
      "best": "3/12",
      "threeW": 12,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "rovman powell": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Delhi Capitals, Rajasthan Royals, Kolkata Knight Riders",
    "batting": {
      "inns": 30,
      "notOuts": 5,
      "runs": 555,
      "hs": 67,
      "avg": 22.2,
      "sr": 142.3,
      "hundreds": 0,
      "fifties": 1,
      "fours": 38,
      "sixes": 38
    },
    "bowling": {
      "inns": 2,
      "wkts": 1,
      "econ": 9.0,
      "avg": 18.0,
      "sr": 12.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 11,
      "runs": 190,
      "hs": "40",
      "batAvg": 38.0,
      "batSr": 134.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 16,
      "sixes": 10
    },
    "statsScope": "IPL"
  },
  "rp meredith": {
    "debutYear": 2021,
    "lastYear": 2023,
    "seasons": 3,
    "teams": "Punjab Kings, Mumbai Indians",
    "bowling": {
      "inns": 18,
      "wkts": 19,
      "econ": 9.46,
      "avg": 32.21,
      "sr": 20.4,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "rr rossouw": {
    "debutYear": 2014,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Royal Challengers Bengaluru, Delhi Capitals, Punjab Kings",
    "batting": {
      "inns": 22,
      "notOuts": 2,
      "runs": 473,
      "hs": 82,
      "avg": 23.65,
      "sr": 153.6,
      "hundreds": 0,
      "fifties": 2,
      "fours": 45,
      "sixes": 25
    },
    "statsScope": "IPL"
  },
  "ruchit ahir": {
    "country": "India",
    "state": "SCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Saurashtra",
    "batting": {
      "inns": 8,
      "notOuts": 3,
      "runs": 71,
      "hs": 21,
      "avg": 14.2,
      "sr": 126.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 2
    }
  },
  "ruturaj gaikwad": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 84,
      "notOuts": 10,
      "runs": 2839,
      "hs": 108,
      "avg": 38.36,
      "sr": 135.6,
      "hundreds": 2,
      "fifties": 22,
      "fours": 260,
      "sixes": 107
    },
    "ipl2026": {
      "mat": 14,
      "runs": 337,
      "hs": "74*",
      "batAvg": 28.08,
      "batSr": 123.4,
      "fifties": 2,
      "hundreds": 0,
      "fours": 29,
      "sixes": 12
    },
    "statsScope": "IPL"
  },
  "rv patel": {
    "debutYear": 2021,
    "lastYear": 2023,
    "seasons": 3,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 7,
      "notOuts": 7,
      "runs": 80,
      "hs": 23,
      "avg": 80.0,
      "sr": 109.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "ryan rickelton": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 26,
      "notOuts": 2,
      "runs": 836,
      "hs": 123,
      "avg": 34.83,
      "sr": 168.2,
      "hundreds": 1,
      "fifties": 5,
      "fours": 78,
      "sixes": 55
    },
    "ipl2026": {
      "mat": 12,
      "runs": 448,
      "hs": "123*",
      "batAvg": 40.73,
      "batSr": 186.7,
      "fifties": 2,
      "hundreds": 1,
      "fours": 31,
      "sixes": 38
    },
    "statsScope": "IPL"
  },
  "s dhawan": {
    "debutYear": 2008,
    "lastYear": 2024,
    "seasons": 17,
    "teams": "Delhi Capitals, Mumbai Indians, Sunrisers Hyderabad, Punjab Kings",
    "batting": {
      "inns": 221,
      "notOuts": 28,
      "runs": 6769,
      "hs": 106,
      "avg": 35.07,
      "sr": 127.1,
      "hundreds": 2,
      "fifties": 51,
      "fours": 768,
      "sixes": 152
    },
    "bowling": {
      "inns": 6,
      "wkts": 4,
      "econ": 8.25,
      "avg": 16.5,
      "sr": 12.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "s sandeep warrier": {
    "debutYear": 2019,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Kolkata Knight Riders, Gujarat Titans",
    "bowling": {
      "inns": 10,
      "wkts": 8,
      "econ": 8.87,
      "avg": 25.5,
      "sr": 17.2,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "s sooraj varma": {
    "country": "India",
    "state": "ACA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "sachin baby": {
    "debutYear": 2013,
    "lastYear": 2025,
    "seasons": 5,
    "teams": "Rajasthan Royals, Royal Challengers Bengaluru, Sunrisers Hyderabad",
    "batting": {
      "inns": 11,
      "notOuts": 2,
      "runs": 144,
      "hs": 33,
      "avg": 16.0,
      "sr": 122.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 11,
      "sixes": 5
    },
    "bowling": {
      "inns": 2,
      "wkts": 2,
      "econ": 4.8,
      "avg": 4.0,
      "sr": 5.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "sachin yadav": {
    "country": "India",
    "state": "RCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "safvan patel": {
    "country": "India",
    "state": "BCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Baroda",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 9,
      "wkts": 10,
      "econ": 9.0,
      "avg": 25.2,
      "sr": 16.8,
      "best": "3/22",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "sahil bhaskar": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 2,
      "wkts": 2,
      "econ": 10.38,
      "avg": 41.5,
      "sr": 24.0,
      "best": "2/46",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "sahil parakh": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 46,
      "hs": 24,
      "avg": 11.5,
      "sr": 139.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 2
    },
    "ipl2026": {
      "mat": 4,
      "runs": 46,
      "hs": "24",
      "batAvg": 11.5,
      "batSr": 139.4,
      "fifties": 0,
      "hundreds": 0,
      "fours": 5,
      "sixes": 2
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "MACA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 4
    }
  },
  "sai kishore": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 18,
      "hs": 13,
      "avg": 4.5,
      "sr": 112.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 2
    },
    "bowling": {
      "inns": 27,
      "wkts": 33,
      "econ": 8.99,
      "avg": 21.12,
      "sr": 14.1,
      "best": "38/1",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "wkts": 1,
      "econ": 11.5,
      "bbi": "38/1",
      "bowlAvg": 46.0,
      "bowlSr": 24.0
    },
    "statsScope": "IPL"
  },
  "sai sudharsan": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Gujarat Titans",
    "batting": {
      "inns": 57,
      "notOuts": 5,
      "runs": 2515,
      "hs": 108,
      "avg": 48.37,
      "sr": 149.2,
      "hundreds": 3,
      "fifties": 20,
      "fours": 258,
      "sixes": 82
    },
    "ipl2026": {
      "mat": 17,
      "runs": 722,
      "hs": "100",
      "batAvg": 45.13,
      "batSr": 158.0,
      "fifties": 8,
      "hundreds": 1,
      "fours": 75,
      "sixes": 30
    },
    "statsScope": "IPL"
  },
  "sairaj patil": {
    "country": "India",
    "state": "MCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Mumbai",
    "batting": {
      "inns": 7,
      "notOuts": 3,
      "runs": 137,
      "hs": 40,
      "avg": 34.25,
      "sr": 157.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 12,
      "sixes": 7
    },
    "bowling": {
      "inns": 9,
      "wkts": 12,
      "econ": 10.27,
      "avg": 18.83,
      "sr": 11.0,
      "best": "3/27",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "sakib hussain": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 5,
      "hs": 5,
      "avg": 5.0,
      "sr": 71.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 11,
      "wkts": 15,
      "econ": 9.45,
      "avg": 26.47,
      "sr": 16.8,
      "best": "24/4",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 11,
      "runs": 5,
      "hs": "5*",
      "batAvg": 0.0,
      "batSr": 71.4,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 15,
      "econ": 9.45,
      "bbi": "24/4",
      "bowlAvg": 26.46,
      "bowlSr": 16.8
    },
    "statsScope": "IPL"
  },
  "salil arora": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 11,
      "notOuts": 4,
      "runs": 156,
      "hs": 35,
      "avg": 22.29,
      "sr": 159.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 11,
      "sixes": 11
    },
    "ipl2026": {
      "mat": 14,
      "runs": 156,
      "hs": "35",
      "batAvg": 22.29,
      "batSr": 159.2,
      "fifties": 0,
      "hundreds": 0,
      "fours": 11,
      "sixes": 11
    },
    "statsScope": "IPL"
  },
  "salman nizar": {
    "country": "India",
    "state": "KCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Kerala, Keralam",
    "batting": {
      "inns": 19,
      "notOuts": 10,
      "runs": 459,
      "hs": 69,
      "avg": 51.0,
      "sr": 144.3,
      "hundreds": 0,
      "fifties": 3,
      "fours": 19,
      "sixes": 29
    }
  },
  "sam curran": {
    "debutYear": 2019,
    "lastYear": 2025,
    "seasons": 6,
    "teams": "Punjab Kings, Chennai Super Kings",
    "batting": {
      "inns": 53,
      "notOuts": 13,
      "runs": 997,
      "hs": 88,
      "avg": 24.93,
      "sr": 136.4,
      "hundreds": 0,
      "fifties": 6,
      "fours": 85,
      "sixes": 41
    },
    "bowling": {
      "inns": 63,
      "wkts": 59,
      "econ": 9.74,
      "avg": 34.46,
      "sr": 21.2,
      "best": "4W",
      "threeW": 6,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "samant jakhar": {
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Haryana",
    "batting": {
      "inns": 6,
      "notOuts": 0,
      "runs": 98,
      "hs": 33,
      "avg": 16.33,
      "sr": 146.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 8
    },
    "bowling": {
      "inns": 5,
      "wkts": 8,
      "econ": 12.07,
      "avg": 22.12,
      "sr": 11.0,
      "best": "5/23",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 1
    }
  },
  "sameer rizvi": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Chennai Super Kings, Delhi Capitals",
    "batting": {
      "inns": 18,
      "notOuts": 4,
      "runs": 424,
      "hs": 90,
      "avg": 30.29,
      "sr": 144.7,
      "hundreds": 0,
      "fifties": 3,
      "fours": 30,
      "sixes": 26
    },
    "ipl2026": {
      "mat": 11,
      "runs": 252,
      "hs": "90",
      "batAvg": 36.0,
      "batSr": 147.4,
      "fifties": 2,
      "hundreds": 0,
      "fours": 15,
      "sixes": 17
    },
    "statsScope": "IPL"
  },
  "sammar gajjar": {
    "country": "India",
    "state": "SCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Saurashtra",
    "batting": {
      "inns": 8,
      "notOuts": 1,
      "runs": 80,
      "hs": 49,
      "avg": 11.43,
      "sr": 121.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 2
    },
    "bowling": {
      "inns": 8,
      "wkts": 1,
      "econ": 8.29,
      "avg": 123.0,
      "sr": 89.0,
      "best": "1/6",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "sandeep sharma": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 14,
    "teams": "Punjab Kings, Sunrisers Hyderabad, Rajasthan Royals",
    "batting": {
      "inns": 26,
      "notOuts": 20,
      "runs": 60,
      "hs": 9,
      "avg": 10.0,
      "sr": 80.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 0
    },
    "bowling": {
      "inns": 142,
      "wkts": 151,
      "econ": 8.16,
      "avg": 28.44,
      "sr": 20.9,
      "best": "28/2",
      "threeW": 9,
      "fourW": 2,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 8,
      "wkts": 5,
      "econ": 11.38,
      "bbi": "28/2",
      "bowlAvg": 44.8,
      "bowlSr": 23.6
    },
    "statsScope": "IPL"
  },
  "sanju samson": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 14,
    "teams": "Rajasthan Royals, Delhi Capitals, Chennai Super Kings",
    "batting": {
      "inns": 185,
      "notOuts": 21,
      "runs": 5181,
      "hs": 119,
      "avg": 31.59,
      "sr": 141.1,
      "hundreds": 5,
      "fifties": 27,
      "fours": 432,
      "sixes": 243
    },
    "ipl2026": {
      "mat": 14,
      "runs": 477,
      "hs": "115*",
      "batAvg": 43.36,
      "batSr": 165.6,
      "fifties": 1,
      "hundreds": 2,
      "fours": 53,
      "sixes": 24
    },
    "statsScope": "IPL"
  },
  "sanvir singh": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 6
    },
    "statsScope": "IPL",
    "debutYear": 2023,
    "lastYear": 2024,
    "seasons": 2,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 5,
      "notOuts": 3,
      "runs": 25,
      "hs": 8,
      "avg": 12.5,
      "sr": 119.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    }
  },
  "sarfaraz khan": {
    "debutYear": 2015,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Royal Challengers Bengaluru, Punjab Kings, Delhi Capitals, Chennai Super Kings",
    "batting": {
      "inns": 43,
      "notOuts": 10,
      "runs": 746,
      "hs": 67,
      "avg": 22.61,
      "sr": 137.4,
      "hundreds": 0,
      "fifties": 2,
      "fours": 86,
      "sixes": 20
    },
    "ipl2026": {
      "mat": 8,
      "runs": 161,
      "hs": "50",
      "batAvg": 23.0,
      "batSr": 169.5,
      "fifties": 1,
      "hundreds": 0,
      "fours": 23,
      "sixes": 6
    },
    "statsScope": "IPL"
  },
  "sarthak ranjan": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Delhi",
    "statsScope": "T20",
    "batting": {
      "inns": 7,
      "notOuts": 0,
      "runs": 109,
      "hs": 31,
      "avg": 15.57,
      "sr": 131.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 15,
      "sixes": 3
    }
  },
  "satvik deswal": {
    "seasons": 0,
    "uncappedProspect": true,
    "country": "India",
    "state": "CAP",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Unorthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    }
  },
  "satyanarayana raju": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 2,
      "wkts": 1,
      "econ": 13.25,
      "avg": 53.0,
      "sr": 24.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "ACA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 2
    }
  },
  "sayan ghosh": {
    "country": "India",
    "state": "CAB",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Bengal",
    "batting": {
      "inns": 5,
      "notOuts": 3,
      "runs": 18,
      "hs": 8,
      "avg": 9.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 0
    },
    "bowling": {
      "inns": 32,
      "wkts": 45,
      "econ": 7.36,
      "avg": 18.76,
      "sr": 15.3,
      "best": "5/15",
      "threeW": 2,
      "fourW": 3,
      "fiveW": 1
    }
  },
  "sayed irfan aftab": {
    "country": "India",
    "state": "CAB",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "sd hope": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 9,
      "notOuts": 1,
      "runs": 183,
      "hs": 41,
      "avg": 22.88,
      "sr": 150.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 12,
      "sixes": 12
    },
    "statsScope": "IPL"
  },
  "sdnv prasad": {
    "country": "India",
    "state": "ACA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Andhra",
    "batting": {
      "inns": 11,
      "notOuts": 5,
      "runs": 231,
      "hs": 52,
      "avg": 38.5,
      "sr": 148.1,
      "hundreds": 0,
      "fifties": 2,
      "fours": 19,
      "sixes": 13
    }
  },
  "sh johnson": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Gujarat Titans, Kolkata Knight Riders, Chennai Super Kings",
    "batting": {
      "inns": 6,
      "notOuts": 5,
      "runs": 8,
      "hs": 5,
      "avg": 8.0,
      "sr": 66.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 12,
      "wkts": 7,
      "econ": 10.33,
      "avg": 56.57,
      "sr": 32.9,
      "best": "39/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "wkts": 2,
      "econ": 10.18,
      "bbi": "39/1",
      "bowlAvg": 56.0,
      "bowlSr": 33.0
    },
    "statsScope": "IPL"
  },
  "shahbaz ahmed": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Royal Challengers Bengaluru, Sunrisers Hyderabad, Lucknow Super Giants",
    "batting": {
      "inns": 40,
      "notOuts": 11,
      "runs": 603,
      "hs": 59,
      "avg": 20.79,
      "sr": 123.3,
      "hundreds": 0,
      "fifties": 1,
      "fours": 33,
      "sixes": 28
    },
    "bowling": {
      "inns": 50,
      "wkts": 27,
      "econ": 9.79,
      "avg": 39.59,
      "sr": 24.3,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "shahrukh khan": {
    "debutYear": 2015,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Royal Challengers Bengaluru, Punjab Kings, Delhi Capitals, Chennai Super Kings",
    "batting": {
      "inns": 43,
      "notOuts": 10,
      "runs": 746,
      "hs": 67,
      "avg": 22.61,
      "sr": 137.4,
      "hundreds": 0,
      "fifties": 2,
      "fours": 86,
      "sixes": 20
    },
    "ipl2026": {
      "mat": 9,
      "runs": 43,
      "hs": "17",
      "batAvg": 10.75,
      "batSr": 130.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 2
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 65
    },
    "bowling": {
      "inns": 3,
      "wkts": 1,
      "econ": 9.33,
      "avg": 28.0,
      "sr": 18.0,
      "best": "1/13",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "shai hope": {
    "country": "West Indies",
    "batHand": "RHB",
    "caps": {
      "test": 49,
      "odi": 158,
      "t20i": 75,
      "ipl": 9
    },
    "statsScope": "IPL",
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 9,
      "notOuts": 1,
      "runs": 183,
      "hs": 41,
      "avg": 22.88,
      "sr": 150.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 12,
      "sixes": 12
    }
  },
  "shamar joseph": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "country": "West Indies",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 17,
      "odi": 10,
      "t20i": 30,
      "ipl": 1
    },
    "statsScope": "IPL",
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 11.75,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "shamar springer": {
    "country": "West Indies",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 3,
      "t20i": 12,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Antigua and Barbuda Falcons, Barbados Tridents, Jamaica Tallawahs, West Indies",
    "batting": {
      "inns": 36,
      "notOuts": 12,
      "runs": 388,
      "hs": 39,
      "avg": 16.17,
      "sr": 116.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 24,
      "sixes": 19
    },
    "bowling": {
      "inns": 49,
      "wkts": 53,
      "econ": 9.81,
      "avg": 24.57,
      "sr": 15.0,
      "best": "4/29",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "shardul thakur": {
    "debutYear": 2015,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Punjab Kings, Rising Pune Supergiant, Chennai Super Kings, Delhi Capitals, Kolkata Knight Riders, Lucknow Super Giants, Mumbai Indians",
    "batting": {
      "inns": 43,
      "notOuts": 13,
      "runs": 349,
      "hs": 68,
      "avg": 11.63,
      "sr": 132.7,
      "hundreds": 0,
      "fifties": 1,
      "fours": 32,
      "sixes": 13
    },
    "bowling": {
      "inns": 109,
      "wkts": 119,
      "econ": 9.57,
      "avg": 29.53,
      "sr": 18.5,
      "best": "39/4",
      "threeW": 7,
      "fourW": 3,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 9,
      "runs": 24,
      "hs": "10*",
      "batAvg": 12.0,
      "batSr": 80.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 0,
      "wkts": 12,
      "econ": 12.27,
      "bbi": "39/4",
      "bowlAvg": 22.5,
      "bowlSr": 11.0
    },
    "statsScope": "IPL"
  },
  "shashank singh": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Sunrisers Hyderabad, Punjab Kings",
    "batting": {
      "inns": 42,
      "notOuts": 17,
      "runs": 905,
      "hs": 68,
      "avg": 36.2,
      "sr": 161.6,
      "hundreds": 0,
      "fifties": 6,
      "fours": 67,
      "sixes": 51
    },
    "bowling": {
      "inns": 8,
      "wkts": 5,
      "econ": 8.45,
      "avg": 18.6,
      "sr": 13.2,
      "best": "20/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "runs": 132,
      "hs": "56",
      "batAvg": 22.0,
      "batSr": 188.6,
      "fifties": 1,
      "hundreds": 0,
      "fours": 11,
      "sixes": 8,
      "wkts": 4,
      "econ": 8.8,
      "bbi": "20/2",
      "bowlAvg": 22.0,
      "bowlSr": 15.0
    },
    "statsScope": "IPL"
  },
  "sherfane rutherford": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Delhi Capitals, Royal Challengers Bengaluru, Gujarat Titans, Mumbai Indians",
    "batting": {
      "inns": 27,
      "notOuts": 6,
      "runs": 520,
      "hs": 71,
      "avg": 24.76,
      "sr": 142.9,
      "hundreds": 0,
      "fifties": 1,
      "fours": 30,
      "sixes": 38
    },
    "bowling": {
      "inns": 6,
      "wkts": 1,
      "econ": 8.63,
      "avg": 59.0,
      "sr": 41.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 8,
      "runs": 123,
      "hs": "71*",
      "batAvg": 24.6,
      "batSr": 164.0,
      "fifties": 1,
      "hundreds": 0,
      "fours": 5,
      "sixes": 12
    },
    "statsScope": "IPL"
  },
  "shikhar mohan": {
    "country": "India",
    "state": "JSCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jharkhand",
    "batting": {
      "inns": 7,
      "notOuts": 0,
      "runs": 184,
      "hs": 100,
      "avg": 26.29,
      "sr": 153.3,
      "hundreds": 1,
      "fifties": 0,
      "fours": 25,
      "sixes": 5
    }
  },
  "shimron hetmyer": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Royal Challengers Bengaluru, Delhi Capitals, Rajasthan Royals",
    "batting": {
      "inns": 85,
      "notOuts": 85,
      "runs": 1560,
      "hs": 75,
      "avg": 1560.0,
      "sr": 149.3,
      "hundreds": 0,
      "fifties": 5,
      "fours": 98,
      "sixes": 96
    },
    "ipl2026": {
      "mat": 8,
      "runs": 78,
      "hs": "22",
      "batAvg": 13.0,
      "batSr": 113.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 5,
      "sixes": 3
    },
    "statsScope": "IPL",
    "country": "West Indies",
    "batHand": "LHB",
    "caps": {
      "test": 16,
      "odi": 59,
      "t20i": 90,
      "ipl": 94
    }
  },
  "shivam dube": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Royal Challengers Bengaluru, Rajasthan Royals, Chennai Super Kings",
    "batting": {
      "inns": 87,
      "notOuts": 19,
      "runs": 2129,
      "hs": 95,
      "avg": 31.31,
      "sr": 145.4,
      "hundreds": 0,
      "fifties": 10,
      "fours": 132,
      "sixes": 137
    },
    "bowling": {
      "inns": 19,
      "wkts": 6,
      "econ": 10.07,
      "avg": 25.17,
      "sr": 15.0,
      "best": "30/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 270,
      "hs": "47",
      "batAvg": 38.57,
      "batSr": 158.8,
      "fifties": 0,
      "hundreds": 0,
      "fours": 24,
      "sixes": 15,
      "wkts": 1,
      "econ": 12.8,
      "bbi": "30/1",
      "bowlAvg": 64.0,
      "bowlSr": 30.0
    },
    "statsScope": "IPL"
  },
  "shivam mavi": {
    "debutYear": 2018,
    "lastYear": 2022,
    "seasons": 4,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 11,
      "notOuts": 2,
      "runs": 51,
      "hs": 20,
      "avg": 5.67,
      "sr": 91.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 2
    },
    "bowling": {
      "inns": 32,
      "wkts": 30,
      "econ": 8.71,
      "avg": 31.4,
      "sr": 21.6,
      "best": "4W",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "UPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 6,
      "ipl": 32
    }
  },
  "shivam shukla": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Madhya Pradesh",
    "batting": {
      "inns": 5,
      "notOuts": 2,
      "runs": 16,
      "hs": 10,
      "avg": 5.33,
      "sr": 72.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "bowling": {
      "inns": 10,
      "wkts": 6,
      "econ": 6.68,
      "avg": 37.83,
      "sr": 34.0,
      "best": "1/18",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "shivang kumar": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 6,
      "notOuts": 0,
      "runs": 53,
      "hs": 27,
      "avg": 8.83,
      "sr": 115.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 1
    },
    "bowling": {
      "inns": 13,
      "wkts": 9,
      "econ": 9.62,
      "avg": 41.67,
      "sr": 26.0,
      "best": "33/3",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 13,
      "runs": 53,
      "hs": "27",
      "batAvg": 8.83,
      "batSr": 115.2,
      "fifties": 0,
      "hundreds": 0,
      "fours": 6,
      "sixes": 1,
      "wkts": 9,
      "econ": 9.61,
      "bbi": "33/3",
      "bowlAvg": 41.66,
      "bowlSr": 26.0
    },
    "statsScope": "IPL"
  },
  "shreyas gopal": {
    "debutYear": 2014,
    "lastYear": 2024,
    "seasons": 9,
    "teams": "Mumbai Indians, Rajasthan Royals, Sunrisers Hyderabad",
    "batting": {
      "inns": 22,
      "notOuts": 8,
      "runs": 180,
      "hs": 24,
      "avg": 12.86,
      "sr": 106.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 19,
      "sixes": 2
    },
    "bowling": {
      "inns": 51,
      "wkts": 52,
      "econ": 8.04,
      "avg": 23.98,
      "sr": 17.9,
      "best": "4W",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "shreyas iyer": {
    "debutYear": 2015,
    "lastYear": 2026,
    "seasons": 11,
    "teams": "Delhi Capitals, Kolkata Knight Riders, Punjab Kings",
    "batting": {
      "inns": 144,
      "notOuts": 26,
      "runs": 4229,
      "hs": 101,
      "avg": 35.84,
      "sr": 136.7,
      "hundreds": 1,
      "fifties": 32,
      "fours": 353,
      "sixes": 182
    },
    "ipl2026": {
      "mat": 14,
      "runs": 498,
      "hs": "101*",
      "batAvg": 55.33,
      "batSr": 168.8,
      "fifties": 5,
      "hundreds": 1,
      "fours": 39,
      "sixes": 30
    },
    "statsScope": "IPL"
  },
  "shubham dubey": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 17,
      "notOuts": 7,
      "runs": 220,
      "hs": 34,
      "avg": 22.0,
      "sr": 153.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 17,
      "sixes": 13
    },
    "ipl2026": {
      "mat": 7,
      "runs": 81,
      "hs": "31*",
      "batAvg": 20.25,
      "batSr": 139.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 8,
      "sixes": 3,
      "wkts": 5,
      "econ": 8.25,
      "bbi": "28/2",
      "bowlAvg": 21.2,
      "bowlSr": 15.4
    },
    "statsScope": "IPL"
  },
  "shubham khajuria": {
    "country": "India",
    "state": "JKCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Jammu & Kashmir",
    "batting": {
      "inns": 26,
      "notOuts": 2,
      "runs": 519,
      "hs": 73,
      "avg": 21.62,
      "sr": 128.8,
      "hundreds": 0,
      "fifties": 4,
      "fours": 42,
      "sixes": 24
    }
  },
  "shubhang hegde": {
    "country": "India",
    "state": "KSCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Karnataka",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 1,
      "econ": 7.9,
      "avg": 79.0,
      "sr": 60.0,
      "best": "1/16",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "shubman gill": {
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Kolkata Knight Riders, Gujarat Titans",
    "batting": {
      "inns": 130,
      "notOuts": 16,
      "runs": 4598,
      "hs": 129,
      "avg": 40.33,
      "sr": 142.1,
      "hundreds": 5,
      "fifties": 32,
      "fours": 446,
      "sixes": 152
    },
    "ipl2026": {
      "mat": 16,
      "runs": 732,
      "hs": "104",
      "batAvg": 45.75,
      "batSr": 163.0,
      "fifties": 6,
      "hundreds": 1,
      "fours": 74,
      "sixes": 33
    },
    "statsScope": "IPL"
  },
  "siddhant bansal": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Unorthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "siddharth joon": {
    "country": "India",
    "state": "DDCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "sikandar raza": {
    "debutYear": 2023,
    "lastYear": 2024,
    "seasons": 2,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 9,
      "notOuts": 2,
      "runs": 182,
      "hs": 57,
      "avg": 26.0,
      "sr": 133.8,
      "hundreds": 0,
      "fifties": 1,
      "fours": 12,
      "sixes": 8
    },
    "bowling": {
      "inns": 7,
      "wkts": 3,
      "econ": 9.92,
      "avg": 39.67,
      "sr": 24.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "simarjeet singh": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 14
    },
    "statsScope": "IPL",
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Chennai Super Kings, Sunrisers Hyderabad",
    "batting": {
      "inns": 6,
      "notOuts": 3,
      "runs": 10,
      "hs": 3,
      "avg": 3.33,
      "sr": 66.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 14,
      "wkts": 11,
      "econ": 10.0,
      "avg": 36.36,
      "sr": 21.8,
      "best": "3/26",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "sineth jayawardena": {
    "country": "Sri Lanka",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 4,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sri Lanka",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 63,
      "hs": 38,
      "avg": 15.75,
      "sr": 108.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 2
    }
  },
  "sk rasheed": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 5,
      "notOuts": 0,
      "runs": 71,
      "hs": 27,
      "avg": 14.2,
      "sr": 112.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 9,
      "sixes": 2
    },
    "statsScope": "IPL"
  },
  "smaran ravichandran": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 4,
      "notOuts": 1,
      "runs": 19,
      "hs": 9,
      "avg": 6.33,
      "sr": 76.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 6,
      "runs": 19,
      "hs": "9",
      "batAvg": 6.33,
      "batSr": 76.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 3,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "sonny baker": {
    "country": "England",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 1,
      "odi": 6,
      "t20i": 4,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "England, Hampshire, Somerset",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 3,
      "hs": 3,
      "avg": 3.0,
      "sr": 75.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 21,
      "wkts": 38,
      "econ": 8.03,
      "avg": 17.18,
      "sr": 12.8,
      "best": "5/21",
      "threeW": 1,
      "fourW": 2,
      "fiveW": 2
    }
  },
  "spencer johnson": {
    "country": "Australia",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 10,
      "t20i": 13,
      "ipl": 12
    },
    "statsScope": "IPL",
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Chennai Super Kings, Gujarat Titans, Kolkata Knight Riders",
    "batting": {
      "inns": 6,
      "notOuts": 5,
      "runs": 8,
      "hs": 5,
      "avg": 8.0,
      "sr": 66.7,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 12,
      "wkts": 7,
      "econ": 10.33,
      "avg": 56.57,
      "sr": 32.9,
      "best": "2/25",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 3,
      "runs": 0,
      "hs": "0",
      "batAvg": 0.0,
      "batSr": 0.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 2,
      "econ": 10.18,
      "bbi": "39/1",
      "bowlAvg": 56.0,
      "bowlSr": 33.0
    }
  },
  "ss prabhudessai": {
    "debutYear": 2022,
    "lastYear": 2024,
    "seasons": 3,
    "teams": "Royal Challengers Bengaluru",
    "batting": {
      "inns": 10,
      "notOuts": 0,
      "runs": 126,
      "hs": 34,
      "avg": 12.6,
      "sr": 118.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 11,
      "sixes": 4
    },
    "statsScope": "IPL"
  },
  "sukhdeep singh bajwa": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab",
    "batting": {
      "inns": 6,
      "notOuts": 3,
      "runs": 48,
      "hs": 20,
      "avg": 16.0,
      "sr": 192.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 4
    },
    "bowling": {
      "inns": 10,
      "wkts": 17,
      "econ": 9.3,
      "avg": 20.24,
      "sr": 13.1,
      "best": "3/37",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "sumeir zaveri": {
    "country": "India",
    "state": "MCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "sumit sharma": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "sunil kumar": {
    "country": "India",
    "state": "JKCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jammu & Kashmir",
    "batting": {
      "inns": 2,
      "notOuts": 2,
      "runs": 6,
      "hs": 5,
      "avg": 6.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "bowling": {
      "inns": 7,
      "wkts": 4,
      "econ": 8.63,
      "avg": 58.25,
      "sr": 40.5,
      "best": "2/32",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "sunil narine": {
    "debutYear": 2012,
    "lastYear": 2026,
    "seasons": 15,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 122,
      "notOuts": 18,
      "runs": 1820,
      "hs": 109,
      "avg": 17.5,
      "sr": 165.3,
      "hundreds": 1,
      "fifties": 7,
      "fours": 191,
      "sixes": 120
    },
    "bowling": {
      "inns": 200,
      "wkts": 207,
      "econ": 6.79,
      "avg": 25.42,
      "sr": 22.5,
      "best": "28/2",
      "threeW": 9,
      "fourW": 7,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 13,
      "runs": 40,
      "hs": "24",
      "batAvg": 13.33,
      "batSr": 125.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 4,
      "wkts": 15,
      "econ": 6.64,
      "bbi": "28/2",
      "bowlAvg": 22.6,
      "bowlSr": 20.4
    },
    "statsScope": "IPL"
  },
  "sunny sandhu": {
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Tamil Nadu",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 55,
      "hs": 44,
      "avg": 13.75,
      "sr": 196.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 6
    },
    "bowling": {
      "inns": 3,
      "wkts": 5,
      "econ": 9.23,
      "avg": 16.0,
      "sr": 10.4,
      "best": "4/44",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "suryakumar yadav": {
    "debutYear": 2012,
    "lastYear": 2026,
    "seasons": 14,
    "teams": "Mumbai Indians, Kolkata Knight Riders",
    "batting": {
      "inns": 164,
      "notOuts": 28,
      "runs": 4581,
      "hs": 103,
      "avg": 33.68,
      "sr": 148.6,
      "hundreds": 2,
      "fifties": 31,
      "fours": 482,
      "sixes": 178
    },
    "ipl2026": {
      "mat": 13,
      "runs": 270,
      "hs": "60",
      "batAvg": 20.77,
      "batSr": 147.5,
      "fifties": 2,
      "hundreds": 0,
      "fours": 28,
      "sixes": 10
    },
    "statsScope": "IPL"
  },
  "suryansh shedge": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 10,
      "notOuts": 3,
      "runs": 165,
      "hs": 57,
      "avg": 23.57,
      "sr": 163.4,
      "hundreds": 0,
      "fifties": 1,
      "fours": 9,
      "sixes": 12
    },
    "ipl2026": {
      "mat": 7,
      "runs": 158,
      "hs": "57",
      "batAvg": 39.5,
      "batSr": 175.6,
      "fifties": 1,
      "hundreds": 0,
      "fours": 9,
      "sixes": 12
    },
    "statsScope": "IPL"
  },
  "sushant mishra": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 1,
      "hs": 1,
      "avg": 1.0,
      "sr": 33.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 2,
      "wkts": 2,
      "econ": 10.58,
      "avg": 33.5,
      "sr": 19.0,
      "best": "21/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 33.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 2,
      "econ": 10.57,
      "bbi": "21/2",
      "bowlAvg": 33.5,
      "bowlSr": 19.0
    },
    "statsScope": "IPL"
  },
  "suyash sharma": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Kolkata Knight Riders, Royal Challengers Bengaluru",
    "bowling": {
      "inns": 39,
      "wkts": 27,
      "econ": 8.77,
      "avg": 42.19,
      "sr": 28.9,
      "best": "47/2",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "wkts": 9,
      "econ": 9.2,
      "bbi": "47/2",
      "bowlAvg": 41.77,
      "bowlSr": 27.2
    },
    "statsScope": "IPL"
  },
  "swapnil singh": {
    "debutYear": 2016,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Punjab Kings, Lucknow Super Giants, Royal Challengers Bengaluru",
    "batting": {
      "inns": 9,
      "notOuts": 4,
      "runs": 51,
      "hs": 15,
      "avg": 10.2,
      "sr": 113.3,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 3
    },
    "bowling": {
      "inns": 14,
      "wkts": 7,
      "econ": 8.82,
      "avg": 27.71,
      "sr": 18.9,
      "best": "20/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 12,
      "runs": 132,
      "hs": "56",
      "batAvg": 22.0,
      "batSr": 188.6,
      "fifties": 1,
      "hundreds": 0,
      "fours": 11,
      "sixes": 8,
      "wkts": 4,
      "econ": 8.8,
      "bbi": "20/2",
      "bowlAvg": 22.0,
      "bowlSr": 15.0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "TNCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 14
    }
  },
  "swastik chikara": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "t kohlercadmore": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 3,
      "notOuts": 0,
      "runs": 48,
      "hs": 20,
      "avg": 16.0,
      "sr": 88.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 1
    },
    "statsScope": "IPL"
  },
  "t natarajan": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings, Sunrisers Hyderabad, Delhi Capitals",
    "batting": {
      "inns": 3,
      "notOuts": 3,
      "runs": 4,
      "hs": 3,
      "avg": 4.0,
      "sr": 57.1,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 73,
      "wkts": 73,
      "econ": 9.19,
      "avg": 32.58,
      "sr": 21.3,
      "best": "20/3",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 10,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 50.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 5,
      "econ": 11.18,
      "bbi": "20/3",
      "bowlAvg": 71.2,
      "bowlSr": 38.2
    },
    "statsScope": "IPL"
  },
  "tanush kotian": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 24,
      "hs": 24,
      "avg": 24.0,
      "sr": 77.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "MCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 1
    }
  },
  "tejasvi dahiya": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 12,
      "hs": 11,
      "avg": 6.0,
      "sr": 80.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 2
    },
    "ipl2026": {
      "mat": 2,
      "runs": 12,
      "hs": "11",
      "batAvg": 6.0,
      "batSr": 80.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 0
    }
  },
  "tejasvi singh": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 12,
      "hs": 11,
      "avg": 6.0,
      "sr": 80.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 0
    },
    "ipl2026": {
      "mat": 2,
      "runs": 12,
      "hs": "11*",
      "batAvg": 0.0,
      "batSr": 80.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "tejpreet singh": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "tilak varma": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Mumbai Indians",
    "batting": {
      "inns": 65,
      "notOuts": 13,
      "runs": 1858,
      "hs": 101,
      "avg": 35.73,
      "sr": 144.7,
      "hundreds": 1,
      "fifties": 10,
      "fours": 143,
      "sixes": 91
    },
    "ipl2026": {
      "mat": 14,
      "runs": 359,
      "hs": "101*",
      "batAvg": 29.92,
      "batSr": 145.9,
      "fifties": 2,
      "hundreds": 1,
      "fours": 30,
      "sixes": 17
    },
    "statsScope": "IPL"
  },
  "tim david": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Royal Challengers Bengaluru, Mumbai Indians",
    "batting": {
      "inns": 59,
      "notOuts": 24,
      "runs": 1151,
      "hs": 70,
      "avg": 32.89,
      "sr": 177.1,
      "hundreds": 0,
      "fifties": 2,
      "fours": 76,
      "sixes": 83
    },
    "ipl2026": {
      "mat": 16,
      "runs": 305,
      "hs": "70*",
      "batAvg": 33.89,
      "batSr": 188.3,
      "fifties": 1,
      "hundreds": 0,
      "fours": 22,
      "sixes": 23
    },
    "statsScope": "IPL"
  },
  "tim seifert": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Kolkata Knight Riders, Delhi Capitals",
    "batting": {
      "inns": 6,
      "notOuts": 0,
      "runs": 45,
      "hs": 21,
      "avg": 7.5,
      "sr": 109.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 6,
      "sixes": 1
    },
    "ipl2026": {
      "mat": 3,
      "runs": 19,
      "hs": "19",
      "batAvg": 6.33,
      "batSr": 105.5,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0
    },
    "statsScope": "IPL"
  },
  "tom balkin": {
    "country": "Australia",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Brisbane Heat",
    "batting": {
      "inns": 3,
      "notOuts": 2,
      "runs": 10,
      "hs": 9,
      "avg": 10.0,
      "sr": 62.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 5,
      "wkts": 6,
      "econ": 8.6,
      "avg": 19.83,
      "sr": 13.8,
      "best": "2/30",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "tom banton": {
    "debutYear": 2020,
    "lastYear": 2020,
    "seasons": 1,
    "teams": "Kolkata Knight Riders",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 18,
      "hs": 10,
      "avg": 9.0,
      "sr": 90.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 1
    },
    "statsScope": "IPL"
  },
  "tom curran": {
    "country": "England",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 2,
      "odi": 28,
      "t20i": 30,
      "ipl": 13
    },
    "statsScope": "IPL",
    "debutYear": 2018,
    "lastYear": 2021,
    "seasons": 3,
    "teams": "Delhi Capitals, Kolkata Knight Riders, Rajasthan Royals",
    "batting": {
      "inns": 10,
      "notOuts": 5,
      "runs": 127,
      "hs": 54,
      "avg": 25.4,
      "sr": 118.7,
      "hundreds": 0,
      "fifties": 1,
      "fours": 10,
      "sixes": 3
    },
    "bowling": {
      "inns": 13,
      "wkts": 13,
      "econ": 10.84,
      "avg": 33.08,
      "sr": 18.3,
      "best": "3/29",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "travis head": {
    "debutYear": 2016,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Royal Challengers Bengaluru, Sunrisers Hyderabad",
    "batting": {
      "inns": 52,
      "notOuts": 4,
      "runs": 1556,
      "hs": 102,
      "avg": 32.42,
      "sr": 170.1,
      "hundreds": 1,
      "fifties": 10,
      "fours": 172,
      "sixes": 78
    },
    "bowling": {
      "inns": 7,
      "wkts": 3,
      "econ": 9.78,
      "avg": 29.33,
      "sr": 18.0,
      "best": "7/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 15,
      "runs": 410,
      "hs": "76",
      "batAvg": 27.33,
      "batSr": 170.1,
      "fifties": 2,
      "hundreds": 0,
      "fours": 46,
      "sixes": 23,
      "wkts": 1,
      "econ": 7.0,
      "bbi": "7/1",
      "bowlAvg": 7.0,
      "bowlSr": 6.0
    },
    "statsScope": "IPL"
  },
  "trent boult": {
    "debutYear": 2015,
    "lastYear": 2026,
    "seasons": 12,
    "teams": "Sunrisers Hyderabad, Kolkata Knight Riders, Delhi Capitals, Mumbai Indians, Rajasthan Royals",
    "batting": {
      "inns": 25,
      "notOuts": 15,
      "runs": 93,
      "hs": 17,
      "avg": 9.3,
      "sr": 109.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 4
    },
    "bowling": {
      "inns": 124,
      "wkts": 145,
      "econ": 8.49,
      "avg": 27.14,
      "sr": 19.2,
      "best": "41/1",
      "threeW": 10,
      "fourW": 2,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 5,
      "runs": 8,
      "hs": "7*",
      "batAvg": 8.0,
      "batSr": 200.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 1,
      "wkts": 2,
      "econ": 11.62,
      "bbi": "41/1",
      "bowlAvg": 94.0,
      "bowlSr": 48.5
    },
    "statsScope": "IPL",
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Fast",
    "caps": {
      "test": 78,
      "odi": 114,
      "t20i": 61,
      "ipl": 125
    }
  },
  "tripurana vijay": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Delhi Capitals"
  },
  "tripuresh singh": {
    "country": "India",
    "state": "MPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Madhya Pradesh",
    "batting": {
      "inns": 5,
      "notOuts": 0,
      "runs": 24,
      "hs": 21,
      "avg": 4.8,
      "sr": 120.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 1
    },
    "bowling": {
      "inns": 9,
      "wkts": 12,
      "econ": 9.5,
      "avg": 19.67,
      "sr": 12.4,
      "best": "3/28",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "tristan stubbs": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Mumbai Indians, Delhi Capitals",
    "batting": {
      "inns": 43,
      "notOuts": 18,
      "runs": 980,
      "hs": 71,
      "avg": 39.2,
      "sr": 151.2,
      "hundreds": 0,
      "fifties": 5,
      "fours": 69,
      "sixes": 46
    },
    "bowling": {
      "inns": 5,
      "wkts": 4,
      "econ": 7.25,
      "avg": 7.25,
      "sr": 6.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 14,
      "runs": 275,
      "hs": "60*",
      "batAvg": 34.38,
      "batSr": 127.3,
      "fifties": 2,
      "hundreds": 0,
      "fours": 18,
      "sixes": 9
    },
    "statsScope": "IPL"
  },
  "tushar deshpande": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Delhi Capitals, Chennai Super Kings, Rajasthan Royals",
    "batting": {
      "inns": 10,
      "notOuts": 6,
      "runs": 54,
      "hs": 25,
      "avg": 13.5,
      "sr": 150.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 2,
      "sixes": 4
    },
    "bowling": {
      "inns": 53,
      "wkts": 55,
      "econ": 10.11,
      "avg": 33.78,
      "sr": 20.1,
      "best": "24/1",
      "threeW": 4,
      "fourW": 1,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 7,
      "runs": 26,
      "hs": "25",
      "batAvg": 13.0,
      "batSr": 185.7,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 3,
      "wkts": 4,
      "econ": 11.95,
      "bbi": "24/1",
      "bowlAvg": 68.75,
      "bowlSr": 34.5
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "MCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 2,
      "ipl": 53
    }
  },
  "tushar raheja": {
    "country": "India",
    "state": "TNCA",
    "batHand": "LHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Tamil Nadu",
    "batting": {
      "inns": 6,
      "notOuts": 1,
      "runs": 51,
      "hs": 31,
      "avg": 10.2,
      "sr": 134.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 4
    }
  },
  "uday saharan": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Punjab",
    "batting": {
      "inns": 10,
      "notOuts": 2,
      "runs": 231,
      "hs": 73,
      "avg": 28.88,
      "sr": 171.1,
      "hundreds": 0,
      "fifties": 2,
      "fours": 19,
      "sixes": 16
    }
  },
  "umesh yadav": {
    "country": "India",
    "state": "PCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 57,
      "odi": 75,
      "t20i": 9,
      "ipl": 148
    },
    "statsScope": "IPL",
    "debutYear": 2010,
    "lastYear": 2024,
    "seasons": 14,
    "teams": "Delhi Daredevils, Gujarat Titans, Kolkata Knight Riders, Royal Challengers Bangalore",
    "batting": {
      "inns": 48,
      "notOuts": 27,
      "runs": 208,
      "hs": 24,
      "avg": 9.9,
      "sr": 103.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 16,
      "sixes": 9
    },
    "bowling": {
      "inns": 147,
      "wkts": 144,
      "econ": 8.49,
      "avg": 29.98,
      "sr": 21.2,
      "best": "4/23",
      "threeW": 13,
      "fourW": 3,
      "fiveW": 0
    }
  },
  "umran malik": {
    "debutYear": 2021,
    "lastYear": 2024,
    "seasons": 4,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 5,
      "notOuts": 3,
      "runs": 23,
      "hs": 19,
      "avg": 11.5,
      "sr": 143.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 2
    },
    "bowling": {
      "inns": 26,
      "wkts": 29,
      "econ": 9.33,
      "avg": 26.1,
      "sr": 16.8,
      "best": "5W",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 1
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "JKCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 10,
      "t20i": 8,
      "ipl": 26
    }
  },
  "urvil patel": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Chennai Super Kings",
    "batting": {
      "inns": 10,
      "notOuts": 0,
      "runs": 197,
      "hs": 65,
      "avg": 19.7,
      "sr": 205.2,
      "hundreds": 0,
      "fifties": 1,
      "fours": 11,
      "sixes": 20
    },
    "ipl2026": {
      "mat": 7,
      "runs": 129,
      "hs": "65",
      "batAvg": 18.43,
      "batSr": 201.6,
      "fifties": 1,
      "hundreds": 0,
      "fours": 6,
      "sixes": 14
    },
    "statsScope": "IPL"
  },
  "ut yadav": {
    "debutYear": 2010,
    "lastYear": 2024,
    "seasons": 14,
    "teams": "Delhi Capitals, Kolkata Knight Riders, Royal Challengers Bengaluru, Gujarat Titans",
    "batting": {
      "inns": 48,
      "notOuts": 27,
      "runs": 208,
      "hs": 24,
      "avg": 9.9,
      "sr": 103.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 16,
      "sixes": 9
    },
    "bowling": {
      "inns": 147,
      "wkts": 144,
      "econ": 8.45,
      "avg": 29.4,
      "sr": 20.9,
      "best": "4W",
      "threeW": 13,
      "fourW": 3,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "v shankar": {
    "debutYear": 2014,
    "lastYear": 2025,
    "seasons": 10,
    "teams": "Chennai Super Kings, Sunrisers Hyderabad, Delhi Capitals, Gujarat Titans",
    "batting": {
      "inns": 63,
      "notOuts": 16,
      "runs": 1233,
      "hs": 69,
      "avg": 26.23,
      "sr": 129.8,
      "hundreds": 0,
      "fifties": 7,
      "fours": 88,
      "sixes": 48
    },
    "bowling": {
      "inns": 22,
      "wkts": 9,
      "econ": 8.34,
      "avg": 34.44,
      "sr": 24.8,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "v viyaskanth": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 1,
      "notOuts": 1,
      "runs": 7,
      "hs": 7,
      "avg": 7.0,
      "sr": 140.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 3,
      "wkts": 1,
      "econ": 8.6,
      "avg": 86.0,
      "sr": 60.0,
      "best": "1W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "vaibhav arora": {
    "debutYear": 2022,
    "lastYear": 2026,
    "seasons": 5,
    "teams": "Punjab Kings, Kolkata Knight Riders",
    "batting": {
      "inns": 11,
      "notOuts": 7,
      "runs": 10,
      "hs": 2,
      "avg": 2.5,
      "sr": 37.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 42,
      "wkts": 47,
      "econ": 9.74,
      "avg": 29.91,
      "sr": 18.4,
      "best": "24/2",
      "threeW": 3,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 11,
      "runs": 1,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 33.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 11,
      "econ": 10.26,
      "bbi": "24/2",
      "bowlAvg": 35.45,
      "bowlSr": 20.7
    },
    "statsScope": "IPL"
  },
  "vaibhav sooryavanshi": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 23,
      "notOuts": 0,
      "runs": 1028,
      "hs": 103,
      "avg": 44.7,
      "sr": 229.0,
      "hundreds": 2,
      "fifties": 6,
      "fours": 81,
      "sixes": 96
    },
    "ipl2026": {
      "mat": 16,
      "runs": 776,
      "hs": "103",
      "batAvg": 48.5,
      "batSr": 237.3,
      "fifties": 5,
      "hundreds": 1,
      "fours": 63,
      "sixes": 72
    },
    "statsScope": "IPL"
  },
  "vaibhav suryavanshi": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 23,
      "notOuts": 0,
      "runs": 1028,
      "hs": 103,
      "avg": 44.7,
      "sr": 229.0,
      "hundreds": 2,
      "fifties": 6,
      "fours": 81,
      "sixes": 96
    },
    "ipl2026": {
      "mat": 16,
      "runs": 776,
      "hs": "103",
      "batAvg": 48.5,
      "batSr": 237.3,
      "fifties": 5,
      "hundreds": 1,
      "fours": 63,
      "sixes": 72
    },
    "statsScope": "IPL"
  },
  "vansh bedi": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "vanshaj sharma": {
    "country": "India",
    "state": "JKCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Jammu & Kashmir",
    "batting": {
      "inns": 2,
      "notOuts": 1,
      "runs": 5,
      "hs": 5,
      "avg": 5.0,
      "sr": 50.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 4,
      "wkts": 6,
      "econ": 7.56,
      "avg": 20.17,
      "sr": 16.0,
      "best": "4/28",
      "threeW": 0,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "varun bisht": {
    "country": "India",
    "state": "VCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Vidarbha",
    "batting": {
      "inns": 6,
      "notOuts": 2,
      "runs": 81,
      "hs": 27,
      "avg": 20.25,
      "sr": 162.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 5
    },
    "bowling": {
      "inns": 5,
      "wkts": 2,
      "econ": 9.83,
      "avg": 29.5,
      "sr": 18.0,
      "best": "1/5",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "varun chakaravarthy": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings, Kolkata Knight Riders",
    "batting": {
      "inns": 13,
      "notOuts": 13,
      "runs": 31,
      "hs": 10,
      "avg": 31.0,
      "sr": 58.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 94,
      "wkts": 111,
      "econ": 7.72,
      "avg": 24.73,
      "sr": 19.2,
      "best": "14/3",
      "threeW": 9,
      "fourW": 1,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 11,
      "runs": 5,
      "hs": "5",
      "batAvg": 2.5,
      "batSr": 83.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 11,
      "econ": 8.78,
      "bbi": "14/3",
      "bowlAvg": 32.72,
      "bowlSr": 22.4
    },
    "statsScope": "IPL"
  },
  "varun chakravarthy": {
    "debutYear": 2019,
    "lastYear": 2026,
    "seasons": 8,
    "teams": "Punjab Kings, Kolkata Knight Riders",
    "batting": {
      "inns": 13,
      "notOuts": 13,
      "runs": 31,
      "hs": 10,
      "avg": 31.0,
      "sr": 58.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 0
    },
    "bowling": {
      "inns": 94,
      "wkts": 111,
      "econ": 7.72,
      "avg": 24.73,
      "sr": 19.2,
      "best": "14/3",
      "threeW": 9,
      "fourW": 1,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 11,
      "runs": 5,
      "hs": "5",
      "batAvg": 2.5,
      "batSr": 83.3,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 0,
      "wkts": 11,
      "econ": 8.78,
      "bbi": "14/3",
      "bowlAvg": 32.72,
      "bowlSr": 22.4
    },
    "statsScope": "IPL"
  },
  "venkatesh iyer": {
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 6,
    "teams": "Kolkata Knight Riders, Royal Challengers Bengaluru",
    "batting": {
      "inns": 62,
      "notOuts": 9,
      "runs": 1677,
      "hs": 104,
      "avg": 31.64,
      "sr": 142.0,
      "hundreds": 1,
      "fifties": 13,
      "fours": 157,
      "sixes": 78
    },
    "bowling": {
      "inns": 9,
      "wkts": 3,
      "econ": 8.12,
      "avg": 23.0,
      "sr": 17.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 7,
      "runs": 209,
      "hs": "73*",
      "batAvg": 52.25,
      "batSr": 186.6,
      "fifties": 1,
      "hundreds": 0,
      "fours": 21,
      "sixes": 13
    },
    "statsScope": "IPL"
  },
  "vicky ostwal": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "vidwath kaverappa": {
    "country": "India",
    "state": "KSCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 1
    },
    "statsScope": "IPL",
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Punjab Kings",
    "bowling": {
      "inns": 1,
      "wkts": 2,
      "econ": 9.0,
      "avg": 18.0,
      "sr": 12.0,
      "best": "2/36",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "vignesh puthur": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Mumbai Indians",
    "bowling": {
      "inns": 5,
      "wkts": 6,
      "econ": 9.08,
      "avg": 18.17,
      "sr": 12.0,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL",
    "country": "India",
    "state": "KCA",
    "batHand": "RHB",
    "bowlStyle": "LEFT ARM Unorthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 5
    }
  },
  "vihaan malhotra": {
    "seasons": 1,
    "country": "India",
    "state": "PCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "teams": "Punjab",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 242,
      "hs": 86,
      "avg": 40.33,
      "sr": 154.1,
      "hundreds": 0,
      "fifties": 2,
      "fours": 34,
      "sixes": 6
    },
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 8.5,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "vijay kumar": {
    "country": "India",
    "state": "UPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "vijaykumar vyshak": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Royal Challengers Bengaluru, Punjab Kings",
    "batting": {
      "inns": 6,
      "notOuts": 4,
      "runs": 16,
      "hs": 13,
      "avg": 8.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 25,
      "wkts": 26,
      "econ": 10.47,
      "avg": 34.85,
      "sr": 20.0,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "vikalp tiwari": {
    "country": "India",
    "state": "CSCSCA",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Chhattisgarh",
    "batting": {
      "inns": 6,
      "notOuts": 1,
      "runs": 237,
      "hs": 119,
      "avg": 47.4,
      "sr": 191.1,
      "hundreds": 1,
      "fifties": 1,
      "fours": 35,
      "sixes": 5
    },
    "bowling": {
      "inns": 2,
      "wkts": 0,
      "econ": 10.5,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "vipraj nigam": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 10,
      "notOuts": 2,
      "runs": 157,
      "hs": 39,
      "avg": 19.62,
      "sr": 176.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 17,
      "sixes": 8
    },
    "bowling": {
      "inns": 18,
      "wkts": 13,
      "econ": 9.77,
      "avg": 36.08,
      "sr": 22.2,
      "best": "24/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 5,
      "runs": 15,
      "hs": "12",
      "batAvg": 15.0,
      "batSr": 150.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 0,
      "wkts": 2,
      "econ": 12.55,
      "bbi": "24/1",
      "bowlAvg": 56.5,
      "bowlSr": 27.0
    },
    "statsScope": "IPL"
  },
  "virat kohli": {
    "debutYear": 2008,
    "lastYear": 2026,
    "seasons": 19,
    "teams": "Royal Challengers Bengaluru",
    "batting": {
      "inns": 275,
      "notOuts": 44,
      "runs": 9336,
      "hs": 113,
      "avg": 40.42,
      "sr": 134.8,
      "hundreds": 9,
      "fifties": 68,
      "fours": 844,
      "sixes": 316
    },
    "bowling": {
      "inns": 26,
      "wkts": 4,
      "econ": 8.11,
      "avg": 50.0,
      "sr": 37.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 16,
      "runs": 675,
      "hs": "105*",
      "batAvg": 56.25,
      "batSr": 165.8,
      "fifties": 5,
      "hundreds": 1,
      "fours": 73,
      "sixes": 25
    },
    "statsScope": "IPL"
  },
  "vishal nishad": {
    "seasons": 0,
    "uncappedProspect": true,
    "country": "India",
    "state": "UPCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    }
  },
  "vishnu vinod": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Royal Challengers Bengaluru, Mumbai Indians, Punjab Kings",
    "batting": {
      "inns": 7,
      "notOuts": 1,
      "runs": 71,
      "hs": 30,
      "avg": 11.83,
      "sr": 109.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 4
    },
    "ipl2026": {
      "mat": 1,
      "runs": 15,
      "hs": "15*",
      "batAvg": 0.0,
      "batSr": 187.5,
      "fifties": 0,
      "hundreds": 0,
      "fours": 1,
      "sixes": 1
    },
    "statsScope": "IPL"
  },
  "vivek shelar": {
    "country": "India",
    "state": "MACA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Maharashtra",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 0,
      "hs": 0,
      "avg": 0.0,
      "sr": 0.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 5,
      "wkts": 12,
      "econ": 8.89,
      "avg": 14.08,
      "sr": 9.5,
      "best": "4/29",
      "threeW": 2,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "vyshak vijaykumar": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Royal Challengers Bengaluru, Punjab Kings",
    "batting": {
      "inns": 6,
      "notOuts": 4,
      "runs": 16,
      "hs": 13,
      "avg": 8.0,
      "sr": 100.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 1
    },
    "bowling": {
      "inns": 25,
      "wkts": 26,
      "econ": 10.47,
      "avg": 34.85,
      "sr": 20.0,
      "best": "34/3",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 10,
      "runs": 2,
      "hs": "1*",
      "batAvg": 0.0,
      "batSr": 50.0,
      "fifties": 0,
      "hundreds": 0,
      "fours": 0,
      "sixes": 0,
      "wkts": 9,
      "econ": 10.64,
      "bbi": "34/3",
      "bowlAvg": 36.66,
      "bowlSr": 20.7
    },
    "statsScope": "IPL"
  },
  "w orourke": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "bowling": {
      "inns": 3,
      "wkts": 6,
      "econ": 12.77,
      "avg": 22.0,
      "sr": 10.3,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "wanindu hasaranga": {
    "debutYear": 2021,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Royal Challengers Bengaluru, Rajasthan Royals",
    "batting": {
      "inns": 19,
      "notOuts": 19,
      "runs": 81,
      "hs": 18,
      "avg": 81.0,
      "sr": 92.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 7,
      "sixes": 1
    },
    "bowling": {
      "inns": 37,
      "wkts": 46,
      "econ": 8.34,
      "avg": 23.02,
      "sr": 16.6,
      "best": "5W",
      "threeW": 0,
      "fourW": 2,
      "fiveW": 1
    },
    "statsScope": "IPL",
    "country": "Sri Lanka",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 4,
      "odi": 71,
      "t20i": 101,
      "ipl": 37
    }
  },
  "washington sundar": {
    "debutYear": 2017,
    "lastYear": 2026,
    "seasons": 10,
    "teams": "Rising Pune Supergiant, Royal Challengers Bengaluru, Sunrisers Hyderabad, Gujarat Titans",
    "batting": {
      "inns": 59,
      "notOuts": 16,
      "runs": 888,
      "hs": 55,
      "avg": 20.65,
      "sr": 135.4,
      "hundreds": 0,
      "fifties": 3,
      "fours": 82,
      "sixes": 28
    },
    "bowling": {
      "inns": 68,
      "wkts": 40,
      "econ": 7.77,
      "avg": 38.0,
      "sr": 29.4,
      "best": "27/1",
      "threeW": 3,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 17,
      "runs": 377,
      "hs": "55",
      "batAvg": 37.7,
      "batSr": 150.2,
      "fifties": 3,
      "hundreds": 0,
      "fours": 40,
      "sixes": 12,
      "wkts": 1,
      "econ": 9.18,
      "bbi": "27/1",
      "bowlAvg": 84.0,
      "bowlSr": 55.0
    },
    "statsScope": "IPL"
  },
  "wd parnell": {
    "debutYear": 2011,
    "lastYear": 2023,
    "seasons": 5,
    "teams": "Pune Warriors, Delhi Capitals, Royal Challengers Bengaluru",
    "batting": {
      "inns": 13,
      "notOuts": 3,
      "runs": 65,
      "hs": 16,
      "avg": 6.5,
      "sr": 81.2,
      "hundreds": 0,
      "fifties": 0,
      "fours": 4,
      "sixes": 1
    },
    "bowling": {
      "inns": 33,
      "wkts": 35,
      "econ": 7.78,
      "avg": 26.77,
      "sr": 20.7,
      "best": "3W",
      "threeW": 4,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "wiaan mulder": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "batting": {
      "inns": 1,
      "notOuts": 0,
      "runs": 9,
      "hs": 9,
      "avg": 9.0,
      "sr": 81.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    },
    "statsScope": "IPL",
    "country": "South Africa",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 29,
      "odi": 30,
      "t20i": 15,
      "ipl": 1
    },
    "bowling": {
      "inns": 1,
      "wkts": 0,
      "econ": 16.0,
      "avg": 0.0,
      "sr": 0.0,
      "best": "-",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "will jacks": {
    "debutYear": 2024,
    "lastYear": 2026,
    "seasons": 3,
    "teams": "Royal Challengers Bengaluru, Mumbai Indians",
    "batting": {
      "inns": 26,
      "notOuts": 4,
      "runs": 602,
      "hs": 100,
      "avg": 27.36,
      "sr": 158.8,
      "hundreds": 1,
      "fifties": 2,
      "fours": 50,
      "sixes": 38
    },
    "bowling": {
      "inns": 19,
      "wkts": 10,
      "econ": 9.86,
      "avg": 31.4,
      "sr": 19.1,
      "best": "12/1",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 7,
      "runs": 139,
      "hs": "46",
      "batAvg": 27.8,
      "batSr": 182.9,
      "fifties": 0,
      "hundreds": 0,
      "fours": 12,
      "sixes": 9,
      "wkts": 2,
      "econ": 10.84,
      "bbi": "12/1",
      "bowlAvg": 47.0,
      "bowlSr": 26.5
    },
    "statsScope": "IPL"
  },
  "will orourke": {
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 14,
      "odi": 20,
      "t20i": 7,
      "ipl": 3
    },
    "statsScope": "IPL",
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Lucknow Super Giants",
    "bowling": {
      "inns": 3,
      "wkts": 6,
      "econ": 12.77,
      "avg": 22.0,
      "sr": 10.3,
      "best": "3/27",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "will sutherland": {
    "country": "Australia",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 2,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2018,
    "lastYear": 2026,
    "seasons": 9,
    "teams": "Melbourne Renegades, Yorkshire",
    "batting": {
      "inns": 74,
      "notOuts": 19,
      "runs": 998,
      "hs": 70,
      "avg": 18.15,
      "sr": 135.4,
      "hundreds": 0,
      "fifties": 3,
      "fours": 57,
      "sixes": 50
    },
    "bowling": {
      "inns": 73,
      "wkts": 53,
      "econ": 9.11,
      "avg": 37.04,
      "sr": 24.4,
      "best": "3/14",
      "threeW": 5,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "wp saha": {
    "debutYear": 2008,
    "lastYear": 2024,
    "seasons": 17,
    "teams": "Kolkata Knight Riders, Chennai Super Kings, Punjab Kings, Sunrisers Hyderabad, Gujarat Titans",
    "batting": {
      "inns": 143,
      "notOuts": 22,
      "runs": 2934,
      "hs": 115,
      "avg": 24.25,
      "sr": 127.6,
      "hundreds": 1,
      "fifties": 13,
      "fours": 296,
      "sixes": 87
    },
    "statsScope": "IPL"
  },
  "xavier bartlett": {
    "debutYear": 2025,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Punjab Kings",
    "batting": {
      "inns": 4,
      "notOuts": 2,
      "runs": 40,
      "hs": 18,
      "avg": 20.0,
      "sr": 142.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 3,
      "sixes": 2
    },
    "bowling": {
      "inns": 13,
      "wkts": 7,
      "econ": 11.13,
      "avg": 69.14,
      "sr": 37.3,
      "best": "9/2",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "ipl2026": {
      "mat": 9,
      "runs": 29,
      "hs": "18*",
      "batAvg": 29.0,
      "batSr": 223.1,
      "fifties": 0,
      "hundreds": 0,
      "fours": 2,
      "sixes": 2,
      "wkts": 5,
      "econ": 11.56,
      "bbi": "9/2",
      "bowlAvg": 77.6,
      "bowlSr": 40.2
    },
    "statsScope": "IPL"
  },
  "yajas sharma": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "yash bhatia": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "yash dabas": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Medium Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "yash dalal": {
    "country": "India",
    "state": "HCA",
    "batHand": "RHB",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "seasons": 0,
    "uncappedProspect": true
  },
  "yash dayal": {
    "debutYear": 2022,
    "lastYear": 2025,
    "seasons": 4,
    "teams": "Gujarat Titans, Royal Challengers Bengaluru",
    "batting": {
      "inns": 4,
      "notOuts": 1,
      "runs": 4,
      "hs": 3,
      "avg": 1.33,
      "sr": 44.4,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 43,
      "wkts": 41,
      "econ": 9.58,
      "avg": 33.9,
      "sr": 21.2,
      "best": "3W",
      "threeW": 2,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "yash dhull": {
    "country": "India",
    "state": "DDCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 4
    },
    "statsScope": "IPL",
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Delhi Capitals",
    "batting": {
      "inns": 3,
      "notOuts": 0,
      "runs": 16,
      "hs": 13,
      "avg": 5.33,
      "sr": 69.6,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 0
    }
  },
  "yash kadam": {
    "country": "India",
    "state": "VCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Off Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Vidarbha",
    "batting": {
      "inns": 7,
      "notOuts": 3,
      "runs": 178,
      "hs": 70,
      "avg": 44.5,
      "sr": 148.3,
      "hundreds": 0,
      "fifties": 1,
      "fours": 7,
      "sixes": 12
    },
    "bowling": {
      "inns": 8,
      "wkts": 13,
      "econ": 7.97,
      "avg": 18.38,
      "sr": 13.8,
      "best": "2/19",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "yash raj punia": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "yash raj punja": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Rajasthan Royals",
    "bowling": {
      "inns": 8,
      "wkts": 9,
      "econ": 9.3,
      "avg": 31.0,
      "sr": 20.0,
      "best": "2W",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "yash rathod": {
    "country": "India",
    "state": "VCA",
    "batHand": "LHB",
    "bowlStyle": "RIGHT ARM Leg Spin",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "seasons": 2,
    "teams": "Vidarbha",
    "batting": {
      "inns": 2,
      "notOuts": 0,
      "runs": 75,
      "hs": 39,
      "avg": 37.5,
      "sr": 133.9,
      "hundreds": 0,
      "fifties": 0,
      "fours": 5,
      "sixes": 4
    }
  },
  "yash thakur": {
    "debutYear": 2023,
    "lastYear": 2026,
    "seasons": 4,
    "teams": "Lucknow Super Giants, Punjab Kings",
    "bowling": {
      "inns": 22,
      "wkts": 27,
      "econ": 10.6,
      "avg": 30.56,
      "sr": 17.3,
      "best": "55/2",
      "threeW": 1,
      "fourW": 1,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 1,
      "wkts": 2,
      "econ": 13.75,
      "bbi": "55/2",
      "bowlAvg": 27.5,
      "bowlSr": 12.0
    },
    "statsScope": "IPL"
  },
  "yashasvi jaiswal": {
    "debutYear": 2020,
    "lastYear": 2026,
    "seasons": 7,
    "teams": "Rajasthan Royals",
    "batting": {
      "inns": 82,
      "notOuts": 5,
      "runs": 2593,
      "hs": 124,
      "avg": 33.68,
      "sr": 152.8,
      "hundreds": 2,
      "fifties": 18,
      "fours": 310,
      "sixes": 110
    },
    "ipl2026": {
      "mat": 16,
      "runs": 427,
      "hs": "77*",
      "batAvg": 30.5,
      "batSr": 152.5,
      "fifties": 3,
      "hundreds": 0,
      "fours": 52,
      "sixes": 18
    },
    "statsScope": "IPL"
  },
  "yudhvir singh": {
    "country": "India",
    "state": "JKCA",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 9
    },
    "statsScope": "IPL",
    "debutYear": 2023,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Lucknow Super Giants, Rajasthan Royals",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 22,
      "hs": 14,
      "avg": 5.5,
      "sr": 137.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 2
    },
    "bowling": {
      "inns": 9,
      "wkts": 8,
      "econ": 11.0,
      "avg": 31.62,
      "sr": 17.2,
      "best": "3/47",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "yudhvir singh charak": {
    "debutYear": 2023,
    "lastYear": 2025,
    "seasons": 3,
    "teams": "Lucknow Super Giants, Rajasthan Royals",
    "batting": {
      "inns": 4,
      "notOuts": 0,
      "runs": 22,
      "hs": 14,
      "avg": 5.5,
      "sr": 137.5,
      "hundreds": 0,
      "fifties": 0,
      "fours": 1,
      "sixes": 2
    },
    "bowling": {
      "inns": 9,
      "wkts": 8,
      "econ": 11.0,
      "avg": 31.62,
      "sr": 17.2,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  },
  "yuvraj chaudhary": {
    "seasons": 2,
    "country": "India",
    "state": "CAU",
    "batHand": "LHB",
    "bowlStyle": "LEFT ARM Slow Orthodox",
    "caps": {
      "test": 0,
      "odi": 0,
      "t20i": 0,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2021,
    "lastYear": 2026,
    "teams": "Chandigarh, Uttarakhand",
    "batting": {
      "inns": 5,
      "notOuts": 0,
      "runs": 145,
      "hs": 59,
      "avg": 29.0,
      "sr": 143.6,
      "hundreds": 0,
      "fifties": 1,
      "fours": 10,
      "sixes": 8
    },
    "bowling": {
      "inns": 4,
      "wkts": 2,
      "econ": 10.0,
      "avg": 60.0,
      "sr": 36.0,
      "best": "1/26",
      "threeW": 0,
      "fourW": 0,
      "fiveW": 0
    }
  },
  "yuzvendra chahal": {
    "debutYear": 2013,
    "lastYear": 2026,
    "seasons": 14,
    "teams": "Mumbai Indians, Royal Challengers Bengaluru, Rajasthan Royals, Punjab Kings",
    "batting": {
      "inns": 16,
      "notOuts": 9,
      "runs": 37,
      "hs": 8,
      "avg": 5.29,
      "sr": 43.0,
      "hundreds": 0,
      "fifties": 0,
      "fours": 0,
      "sixes": 0
    },
    "bowling": {
      "inns": 184,
      "wkts": 233,
      "econ": 8.05,
      "avg": 23.1,
      "sr": 17.2,
      "best": "36/3",
      "threeW": 14,
      "fourW": 8,
      "fiveW": 1
    },
    "ipl2026": {
      "mat": 14,
      "wkts": 12,
      "econ": 9.39,
      "bbi": "36/3",
      "bowlAvg": 32.08,
      "bowlSr": 20.5
    },
    "statsScope": "IPL"
  },
  "zak foulkes": {
    "seasons": 4,
    "country": "New Zealand",
    "batHand": "RHB",
    "bowlStyle": "RIGHT ARM Fast Medium",
    "caps": {
      "test": 6,
      "odi": 9,
      "t20i": 22,
      "ipl": 0
    },
    "statsScope": "T20",
    "debutYear": 2023,
    "lastYear": 2026,
    "teams": "Birmingham Bears, Canterbury, Durham, New Zealand",
    "batting": {
      "inns": 36,
      "notOuts": 14,
      "runs": 292,
      "hs": 32,
      "avg": 13.27,
      "sr": 129.8,
      "hundreds": 0,
      "fifties": 0,
      "fours": 22,
      "sixes": 12
    },
    "bowling": {
      "inns": 64,
      "wkts": 77,
      "econ": 8.1,
      "avg": 22.94,
      "sr": 17.0,
      "best": "4/23",
      "threeW": 7,
      "fourW": 1,
      "fiveW": 0
    }
  },
  "zeeshan ansari": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Sunrisers Hyderabad",
    "bowling": {
      "inns": 10,
      "wkts": 6,
      "econ": 9.84,
      "avg": 55.5,
      "sr": 33.8,
      "best": "3W",
      "threeW": 1,
      "fourW": 0,
      "fiveW": 0
    },
    "statsScope": "IPL"
  }
}

const PLAYER_NAME_ALIASES: Record<string, string> = {
  "a nortje": "anrich nortje",
  "a sheth": "atit sheth",
  "ab bhadoriya": "aman bhadoriya",
  "af milne": "adam milne",
  "ags gous": "andries gous",
  "aman hakim khan": "aman khan",
  "amit kumar 2": "amit kumar",
  "ar mokhade": "aman mokhade",
  "b muzarabani": "blessing muzarabani",
  "b sachin": "balasubramaniam sachin",
  "b stanlake": "billy stanlake",
  "b yeswanth": "bailapudi yeswanth",
  "ba stokes": "ben stokes",
  "bj jacobs": "bevon jacobs",
  "bkg mendis": "kusal mendis",
  "bm tickner": "blair tickner",
  "c esterhuizen": "connor esterhuizen",
  "cj green": "chris green",
  "cs dhindsa": "chiragvir dhindsa",
  "d forrester": "dian forrester",
  "d jansen": "duan jansen",
  "d joshi": "divyansh joshi",
  "d madushanka": "dilshan madushanka",
  "d wiese": "david wiese",
  "db bana": "dinesh bana",
  "dl chahar": "deepak chahar",
  "dn wellalage": "dunith wellalage",
  "dr sams": "daniel sams",
  "dv malewar": "danish malewar",
  "dw lawrence": "dan lawrence",
  "e bosch": "eathan bosch",
  "gg peters": "gideon peters",
  "h desai": "harvik desai",
  "hs pangalia": "harvansh pangalia",
  "i sharma": "ishant sharma",
  "irfanulhaq": "irfan ulhaq",
  "j subramanyan": "jhathavedh subramanyan",
  "ja thompson": "jordan thompson",
  "jd unadkat": "jaydev unadkat",
  "jf smith": "jason smith",
  "jj pollard": "jakeem pollard",
  "jm coles": "james coles",
  "jnt seales": "jayden seales",
  "k chadha": "kartik chadha",
  "k yadav": "kuldip yadav",
  "kk nair": "karun nair",
  "km himateja": "kodimela himateja",
  "kma paul": "keemo paul",
  "kr sen": "kuldeep sen",
  "ks rathore": "kunal singh rathore",
  "kt maphaka": "kwena maphaka",
  "l manvanth kumar": "manvanth kumar",
  "lb williams": "lizaad williams",
  "lm yadav": "lalit yadav",
  "m beardman": "mahli beardman",
  "m dheeraj kumar": "dheeraj kumar",
  "m markande": "mayank markande",
  "m pathirana": "matheesha pathirana",
  "m shahrukh khan": "shahrukh khan",
  "m swaminathan": "maxwell swaminathan",
  "m vohra": "manan vohra",
  "md nidheesh": "m nidheesh",
  "mj fisher": "matthew fisher",
  "mj potts": "matthew potts",
  "mm ulva": "mohit ulva",
  "mw forde": "matthew forde",
  "n mokoena": "nqobani mokoena",
  "n rana": "nitish rana",
  "n wadhera": "nehal wadhera",
  "ng smith": "nathan smith",
  "nn bhute": "nachiket bhute",
  "oeg baartman": "ottneil baartman",
  "p akash": "pugazhendi akash",
  "p dubey": "praveen dubey",
  "p nissanka": "pathum nissanka",
  "pi walter": "paul walter",
  "pr veer": "prashant veer",
  "pvd chameera": "dushmantha chameera",
  "pvsn raju": "satyanarayana raju",
  "pwa mulder": "wiaan mulder",
  "r ahir": "ruchit ahir",
  "r limbani": "raj limbani",
  "r minz": "robin minz",
  "r ravindra": "rachin ravindra",
  "rl chase": "roston chase",
  "rohit kumar 2": "rohit kumar",
  "rr namala": "rahul raj namala",
  "s baker": "sonny baker",
  "s gajjar": "sammar gajjar",
  "s hegde": "shubhang hegde",
  "s joseph": "shamar joseph",
  "sd jakhar": "samant jakhar",
  "sd patel": "safvan patel",
  "sk springer": "shamar springer",
  "so hetmyer": "shimron hetmyer",
  "sr bhaskar": "sahil bhaskar",
  "sr kumar": "sunil kumar",
  "ss bajwa": "sukhdeep singh bajwa",
  "ss mohan": "shikhar mohan",
  "su parakh": "sahil parakh",
  "t dahiya": "tejasvi dahiya",
  "ta boult": "trent boult",
  "thomas balkin": "tom balkin",
  "tk curran": "tom curran",
  "tu deshpande": "tushar deshpande",
  "up saharan": "uday saharan",
  "v bisht": "varun bisht",
  "v kaverappa": "vidwath kaverappa",
  "v puthur": "vignesh puthur",
  "vm malhotra": "vihaan malhotra",
  "vy sharma": "vanshaj sharma",
  "w sutherland": "will sutherland",
  "yd kadam": "yash kadam",
  "yv dhull": "yash dhull",
  "yv rathod": "yash rathod",
  "zgf foulkes": "zak foulkes"
}

export function getPlayerCareerStats(name?: string): PlayerCareerStats | null {
  if (!name) return null
  const key = name.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()
  if (PLAYER_STATS_DB[key]) return PLAYER_STATS_DB[key]
  const aliasKey = PLAYER_NAME_ALIASES[key]
  if (aliasKey && PLAYER_STATS_DB[aliasKey]) return PLAYER_STATS_DB[aliasKey]
  return null
}
