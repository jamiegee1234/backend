export const AVAILABLE_SPORTS = {
  BOXING: {
    code: 'boxing',
    name: 'Boxing',
    displayName: 'Professional Boxing',
    isCoreSport: true,
    maxPlayersPerTeam: 1,
    colorScheme: {
      primary: '#8B0000',
      secondary: '#FFD700',
      accent: '#000000'
    }
  },
  MMA: {
    code: 'mma',
    name: 'MMA',
    displayName: 'Mixed Martial Arts',
    isCoreSport: false,
    maxPlayersPerTeam: 1,
    colorScheme: {
      primary: '#1E3A8A',
      secondary: '#EF4444',
      accent: '#F59E0B'
    }
  },
  FOOTBALL: {
    code: 'football',
    name: 'Football',
    displayName: 'Association Football (Soccer)',
    isCoreSport: false,
    maxPlayersPerTeam: 11,
    colorScheme: {
      primary: '#059669',
      secondary: '#FFFFFF',
      accent: '#DC2626'
    }
  },
  BASKETBALL: {
    code: 'basketball',
    name: 'Basketball',
    displayName: 'Basketball',
    isCoreSport: false,
    maxPlayersPerTeam: 5,
    colorScheme: {
      primary: '#DC2626',
      secondary: '#F59E0B',
      accent: '#1E40AF'
    }
  },
  TENNIS: {
    code: 'tennis',
    name: 'Tennis',
    displayName: 'Tennis',
    isCoreSport: false,
    maxPlayersPerTeam: 1,
    colorScheme: {
      primary: '#059669',
      secondary: '#FEF3C7',
      accent: '#7C3AED'
    }
  },
  RUGBY: {
    code: 'rugby',
    name: 'Rugby',
    displayName: 'Rugby Union',
    isCoreSport: false,
    maxPlayersPerTeam: 15,
    colorScheme: {
      primary: '#1E40AF',
      secondary: '#FEF3C7',
      accent: '#DC2626'
    }
  }
}

export const LEAGUE_LEVELS = {
  AMATEUR: 'amateur',
  SEMI_PRO: 'semi_pro',
  PROFESSIONAL: 'professional',
  ELITE: 'elite'
} as const

export const SEASON_TYPES = {
  ANNUAL: 'annual',
  SPLIT: 'split',
  TOURNAMENT: 'tournament'
} as const

export const EVENT_TYPES = {
  EXHIBITION: 'exhibition',
  CHAMPIONSHIP: 'championship',
  CHARITY: 'charity',
  CROSSOVER: 'crossover'
} as const

export const CONTRACT_STATUSES = {
  ACTIVE: 'active',
  EXPIRED: 'expired',
  FREE_AGENT: 'free_agent',
  RETIRED: 'retired'
} as const

export const OWNERSHIP_TYPES = {
  FULL: 'full',
  MAJORITY: 'majority',
  MINORITY: 'minority',
  PARTNERSHIP: 'partnership'
} as const

export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
  EXPERT: 'expert'
} as const

export const RISK_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const

export const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Brazil',
  'Argentina',
  'Mexico',
  'Canada',
  'Australia',
  'Japan',
  'South Korea',
  'China',
  'India',
  'South Africa',
  'Nigeria',
  'Egypt',
  'Morocco',
  'Kenya'
]

export const CITIES = {
  'United States': ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'],
  'United Kingdom': ['London', 'Birmingham', 'Manchester', 'Liverpool', 'Leeds', 'Sheffield', 'Glasgow', 'Edinburgh', 'Bristol', 'Cardiff'],
  'Germany': ['Berlin', 'Hamburg', 'Munich', 'Cologne', 'Frankfurt', 'Stuttgart', 'Düsseldorf', 'Dortmund', 'Essen', 'Leipzig'],
  'Brazil': ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Manaus', 'Curitiba', 'Recife', 'Porto Alegre'],
  'Spain': ['Madrid', 'Barcelona', 'Valencia', 'Seville', 'Zaragoza', 'Málaga', 'Murcia', 'Palma', 'Las Palmas', 'Bilbao']
}

export const DEFAULT_SEASON_STRUCTURES = {
  boxing: {
    seasonType: 'annual' as const,
    startMonth: 1,
    endMonth: 12,
    regularSeasonRounds: 12,
    breakPeriods: [
      { name: 'Summer Break', startDate: new Date(2024, 5, 1), endDate: new Date(2024, 7, 31), reason: 'Off-season training and recovery' }
    ]
  },
  football: {
    seasonType: 'annual' as const,
    startMonth: 8,
    endMonth: 5,
    regularSeasonRounds: 38,
    playoffRounds: 2,
    breakPeriods: [
      { name: 'Winter Break', startDate: new Date(2024, 11, 20), endDate: new Date(2025, 0, 10), reason: 'Holiday break' },
      { name: 'Summer Break', startDate: new Date(2024, 5, 1), endDate: new Date(2024, 7, 31), reason: 'Off-season and transfers' }
    ]
  },
  basketball: {
    seasonType: 'annual' as const,
    startMonth: 10,
    endMonth: 6,
    regularSeasonRounds: 82,
    playoffRounds: 4,
    breakPeriods: [
      { name: 'All-Star Break', startDate: new Date(2024, 1, 15), endDate: new Date(2024, 1, 20), reason: 'All-Star Game and rest' },
      { name: 'Summer Break', startDate: new Date(2024, 5, 1), endDate: new Date(2024, 9, 30), reason: 'Off-season and free agency' }
    ]
  }
}

export const DEFAULT_RANKING_SYSTEMS = {
  boxing: {
    pointsForWin: 3,
    pointsForDraw: 1,
    pointsForLoss: 0,
    bonusPoints: {
      'KO': 1,
      'TKO': 1,
      'Unanimous Decision': 0.5
    },
    tiebreakerCriteria: ['KO percentage', 'Total rounds fought', 'Opponent quality']
  },
  football: {
    pointsForWin: 3,
    pointsForDraw: 1,
    pointsForLoss: 0,
    bonusPoints: {
      'Clean Sheet': 1,
      'Goals Scored': 0.1,
      'Goal Difference': 0.01
    },
    tiebreakerCriteria: ['Goal difference', 'Goals scored', 'Head-to-head record']
  },
  basketball: {
    pointsForWin: 1,
    pointsForDraw: 0,
    pointsForLoss: 0,
    bonusPoints: {
      'Point Differential': 0.01,
      'Rebounds': 0.001,
      'Assists': 0.001
    },
    tiebreakerCriteria: ['Head-to-head record', 'Conference record', 'Point differential']
  }
}

export const SPORT_SPECIFIC_RULES = {
  boxing: {
    weightClasses: ['Flyweight', 'Bantamweight', 'Featherweight', 'Lightweight', 'Welterweight', 'Middleweight', 'Light Heavyweight', 'Heavyweight'],
    roundDuration: 180, // seconds
    maxRounds: 12,
    scoringSystem: '10-point must system'
  },
  mma: {
    weightClasses: ['Flyweight', 'Bantamweight', 'Featherweight', 'Lightweight', 'Welterweight', 'Middleweight', 'Light Heavyweight', 'Heavyweight'],
    roundDuration: 300, // seconds
    maxRounds: 5,
    scoringSystem: '10-point must system with grappling consideration'
  },
  football: {
    positions: ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'],
    matchDuration: 90, // minutes
    extraTime: 30, // minutes
    substitutions: 3
  },
  basketball: {
    positions: ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center'],
    quarterDuration: 12, // minutes
    overtimeDuration: 5, // minutes
    foulsLimit: 6
  },
  tennis: {
    surfaces: ['Hard Court', 'Clay Court', 'Grass Court', 'Carpet'],
    scoringSystem: 'Traditional tennis scoring',
    setsToWin: 3
  }
}

export const DLC_PACKAGES = {
  MMA_PACKAGE: {
    name: 'MMA Expansion Pack',
    sports: ['mma'],
    price: 19.99,
    features: ['UFC-style organization', 'Multiple fighting styles', 'Cage fighting venues', 'Grappling mechanics']
  },
  FOOTBALL_PACKAGE: {
    name: 'Football Manager Pack',
    sports: ['football'],
    price: 24.99,
    features: ['League management', 'Transfer system', 'Youth academy', 'Tactical formations']
  },
  BASKETBALL_PACKAGE: {
    name: 'Basketball Dynasty Pack',
    sports: ['basketball'],
    price: 24.99,
    features: ['NBA-style league', 'Draft system', 'Salary cap management', 'Playoff brackets']
  },
  TENNIS_PACKAGE: {
    name: 'Tennis Grand Slam Pack',
    sports: ['tennis'],
    price: 19.99,
    features: ['Grand Slam tournaments', 'Surface specialization', 'Ranking system', 'Doubles partnerships']
  },
  RUGBY_PACKAGE: {
    name: 'Rugby Union Pack',
    sports: ['rugby'],
    price: 19.99,
    features: ['International competitions', 'Scrum mechanics', 'Line-out system', 'Penalty kicks']
  }
}

export const CROSS_SPORT_OPPORTUNITIES = [
  {
    id: 'cso_001',
    title: 'Olympic-Style Multi-Sport Event',
    description: 'Organize a multi-sport event featuring boxing, MMA, and other combat sports',
    sports: ['boxing', 'mma'],
    potentialRevenue: 500000,
    difficulty: 'medium' as const,
    requirements: ['Multi-sport venue', 'International broadcasting rights', 'Athlete contracts'],
    estimatedDuration: 90,
    riskLevel: 'medium' as const
  },
  {
    id: 'cso_002',
    title: 'Combat Sports Crossover',
    description: 'Create exhibition matches between boxers and MMA fighters',
    sports: ['boxing', 'mma'],
    potentialRevenue: 200000,
    difficulty: 'hard' as const,
    requirements: ['Special rules agreement', 'Athlete consent', 'Regulatory approval'],
    estimatedDuration: 45,
    riskLevel: 'high' as const
  },
  {
    id: 'cso_003',
    title: 'Shared Venue Management',
    description: 'Optimize venue usage across multiple sports for increased revenue',
    sports: ['boxing', 'football', 'basketball'],
    potentialRevenue: 150000,
    difficulty: 'easy' as const,
    requirements: ['Multi-purpose venue', 'Scheduling coordination', 'Equipment sharing'],
    estimatedDuration: 30,
    riskLevel: 'low' as const
  }
]
