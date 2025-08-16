export interface Sport {
  id: string
  name: string
  code: string // 'boxing', 'football', 'basketball', 'mma', 'tennis'
  displayName: string
  description?: string
  
  // DLC/Addon Management
  isCoreSport: boolean
  isDlcSport: boolean
  dlcPackage?: string
  dlcVersion?: string
  dlcPrice?: number
  
  // Game Integration
  isEnabled: boolean
  isInstalled: boolean
  installationDate?: Date
  lastUpdated?: Date
  
  // Sport Configuration
  maxPlayersPerTeam: number // Boxing=1, Football=11, Basketball=5
  seasonStructure: SeasonStructure
  rankingSystem: RankingSystem
  rulesAndRegulations?: string
  
  // UI Configuration
  tabConfiguration: Record<string, any>
  colorScheme: Record<string, string>
  iconUrl?: string
  
  createdAt: Date
  updatedAt: Date
}

export interface SeasonStructure {
  seasonType: 'annual' | 'split' | 'tournament'
  startMonth: number
  endMonth: number
  regularSeasonRounds: number
  playoffRounds?: number
  breakPeriods: BreakPeriod[]
}

export interface BreakPeriod {
  name: string
  startDate: Date
  endDate: Date
  reason: string
}

export interface RankingSystem {
  pointsForWin: number
  pointsForDraw: number
  pointsForLoss: number
  bonusPoints: Record<string, number>
  tiebreakerCriteria: string[]
}

export interface League {
  id: string
  name: string
  sportId: string
  country: string
  region?: string
  level: 'amateur' | 'semi_pro' | 'professional' | 'elite'
  
  // League Structure
  seasonType: 'annual' | 'split' | 'tournament'
  currentSeason: number
  maxTeams: number
  promotionRelegation: boolean
  
  // Financial
  salaryCap?: number
  luxuryTax?: number
  revenueSharing: boolean
  
  // Media & Marketing
  logoUrl?: string
  primaryColors: string[]
  broadcastRights: BroadcastRights[]
  
  createdAt: Date
  updatedAt: Date
}

export interface BroadcastRights {
  broadcaster: string
  region: string
  startDate: Date
  endDate: Date
  value: number
  currency: string
}

export interface Team {
  id: string
  name: string
  nickname?: string
  sportId: string
  leagueId?: string
  country: string
  city: string
  
  // Team Details
  foundedYear?: number
  homeVenueId?: string
  division?: string
  
  // Performance
  leaguePosition?: number
  points?: number
  gamesPlayed: number
  wins: number
  draws: number
  losses: number
  
  // Financial
  budget?: number
  transferBudget?: number
  wageBill?: number
  salaryCap?: number
  
  // Media
  logoUrl?: string
  primaryColors: string[]
  
  createdAt: Date
  updatedAt: Date
}

export interface Athlete {
  id: string
  name: string
  nickname?: string
  sportId: string
  teamId?: string
  country: string
  dateOfBirth: Date
  height: number // in cm
  weight: number // in kg
  
  // Physical Attributes
  attributes: AthleteAttributes
  
  // Performance Stats
  stats: Record<string, number>
  
  // Contract & Financial
  contractStatus: 'active' | 'expired' | 'free_agent' | 'retired'
  salary?: number
  marketValue: number
  endorsementDeals: EndorsementDeal[]
  
  // Career
  experience: number // years
  achievements: Achievement[]
  isRetired: boolean
  
  createdAt: Date
  updatedAt: Date
}

export interface AthleteAttributes {
  // Physical
  strength: number
  speed: number
  agility: number
  endurance: number
  flexibility: number
  
  // Mental
  intelligence: number
  leadership: number
  determination: number
  composure: number
  adaptability: number
  
  // Technical (sport-specific)
  technique: number
  tactical: number
  creativity: number
  consistency: number
}

export interface EndorsementDeal {
  brand: string
  value: number
  duration: number // months
  startDate: Date
  endDate: Date
  status: 'active' | 'expired' | 'terminated'
}

export interface Achievement {
  title: string
  description: string
  date: Date
  value?: number
  category: 'individual' | 'team' | 'league' | 'international'
}

export interface CrossSportEvent {
  id: string
  name: string
  description: string
  sports: string[] // sport IDs
  teams: string[] // team IDs
  athletes: string[] // athlete IDs
  
  // Event Details
  eventType: 'exhibition' | 'championship' | 'charity' | 'crossover'
  venueId: string
  startDate: Date
  endDate: Date
  
  // Financial
  ticketRevenue: number
  sponsorshipRevenue: number
  broadcastRevenue: number
  totalRevenue: number
  
  // Media & Marketing
  mediaCoverage: MediaCoverage
  socialMediaReach: number
  
  createdAt: Date
  updatedAt: Date
}

export interface MediaCoverage {
  tvNetworks: string[]
  onlinePlatforms: string[]
  printMedia: string[]
  socialMedia: string[]
  internationalCoverage: boolean
}

export interface PromotionOwnership {
  id: string
  ownerId: string
  sportIds: string[]
  leagueIds: string[]
  teamIds: string[]
  
  // Ownership Details
  ownershipType: 'full' | 'majority' | 'minority' | 'partnership'
  ownershipPercentage: number
  acquisitionDate: Date
  acquisitionCost: number
  
  // Management
  managementRights: boolean
  votingRights: boolean
  profitSharing: boolean
  
  createdAt: Date
  updatedAt: Date
}

export interface MultiSportKPIs {
  // Expansion Success
  totalSports: number
  activeSports: number
  dlcSportsInstalled: number
  expansionRevenue: number
  
  // Cross-Sport Revenue
  crossSportEventRevenue: number
  sharedVenueRevenue: number
  crossPromotionRevenue: number
  totalCrossSportRevenue: number
  
  // Athlete Crossover Value
  multiSportAthletes: number
  crossoverEndorsements: number
  crossSportSponsorships: number
  athleteCrossoverValue: number
  
  // System Integration
  sharedSystemsUtilization: number
  crossSportEfficiency: number
  unifiedManagementScore: number
}

export interface SportInstallationRequest {
  sportCode: string
  userId: string
  installOptions?: {
    includeSampleData: boolean
    includeHistoricalData: boolean
    customSettings?: Record<string, any>
  }
}

export interface LeagueCreationRequest {
  name: string
  sportId: string
  country: string
  level: 'amateur' | 'semi_pro' | 'professional' | 'elite'
  seasonType: 'annual' | 'split' | 'tournament'
  maxTeams: number
  promotionRelegation: boolean
  userId: string
}

export interface TeamTransferRequest {
  athleteId: string
  fromTeamId: string
  toTeamId: string
  transferFee: number
  contractTerms: {
    duration: number // months
    salary: number
    bonuses?: Record<string, number>
  }
  userId: string
}

export interface CrossSportOpportunity {
  id: string
  title: string
  description: string
  sports: string[]
  potentialRevenue: number
  difficulty: 'easy' | 'medium' | 'hard' | 'expert'
  requirements: string[]
  estimatedDuration: number // days
  riskLevel: 'low' | 'medium' | 'high'
}
