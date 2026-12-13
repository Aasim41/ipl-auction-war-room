// Exact IPL Career (up to 2026) & IPL 2026 Season Stats compiled from master & progression DB
export interface PlayerCareerStats {
  debutYear?: number
  lastYear?: number
  seasons?: number
  teams?: string
  uncappedProspect?: boolean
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
    }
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
    }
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
    }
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
    }
  },
  "aaron hardie": {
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
    }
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
    }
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
    }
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
    }
  },
  "ajay mandal": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "aman rao perala": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "aryan juyal": {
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
    }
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
    }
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
    }
  },
  "atharva ankolekar": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
  },
  "bevon jacobs": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "daksh kamra": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "gurnoor singh brar": {
    "debutYear": 2023,
    "lastYear": 2023,
    "seasons": 1,
    "teams": "Punjab Kings"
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "kanishk chouhan": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "karim janat": {
    "debutYear": 2025,
    "lastYear": 2025,
    "seasons": 1,
    "teams": "Gujarat Titans"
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
    }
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
    }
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
    }
  },
  "krains fuletra": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "krains fulettra": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "luvnith sisodia": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "mayank rawat": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Mumbai Indians"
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "naman tiwari": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "onkar tarmale": {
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "sarthak ranjan": {
    "seasons": 0,
    "uncappedProspect": true
  },
  "satvik deswal": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
  },
  "shamar joseph": {
    "debutYear": 2024,
    "lastYear": 2024,
    "seasons": 1,
    "teams": "Lucknow Super Giants"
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "tripurana vijay": {
    "debutYear": 2026,
    "lastYear": 2026,
    "seasons": 1,
    "teams": "Delhi Capitals"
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "vansh bedi": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
  },
  "vicky ostwal": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
  },
  "vihaan malhotra": {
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
    }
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
    }
  },
  "vishal nishad": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  "yuvraj chaudhary": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
  },
  "zak foulkes": {
    "seasons": 0,
    "uncappedProspect": true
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
    }
  }
}

export function getPlayerCareerStats(name?: string): PlayerCareerStats | null {
  if (!name) return null
  const key = name.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()
  return PLAYER_STATS_DB[key] || null
}
