// Boxing Manager Game UI Types and Interfaces
// Centralized type definitions for the entire system

// ============================================================================
// FIGHTER TYPES
// ============================================================================

export interface Fighter {
  id: string
  name: string
  nickname: string
  weightClass: WeightClass
  record: FighterRecord
  attributes: FighterAttributes
  injuries: Injury[]
  cuts: Cut[]
  team: TeamMember[]
  drugTests: DrugTest[]
  currentCondition: FighterCondition
  aiPersonality?: FighterPersonality
  fightingStyle?: FightingStyle
  signatureMoves?: string[]
}

export interface FighterRecord {
  wins: number
  losses: number
  draws: number
  knockouts: number
  tkos?: number
}

export interface FighterAttributes {
  // Technical attributes
  jab: number
  power: number
  chin: number
  movement: number
  defense: number
  
  // Mental attributes
  focus: number
  morale: number
  confidence: number
  fightIQ: number
  
  // Physical attributes
  conditioning: number
  endurance: number
  recovery: number
  cutResistance: number
}

export interface FighterCondition {
  health: number
  energy: number
  cuts: number
  swelling: number
  stamina: number
  morale: number
  confidence: number
}

export interface FighterPersonality {
  aggression: number // 0-100
  patience: number // 0-100
  adaptability: number // 0-100
  riskTolerance: number // 0-100
  cornerAdviceReceptiveness: number // 0-100
}

export type WeightClass = 
  | "Heavyweight" | "Light Heavyweight" | "Super Middleweight" | "Middleweight"
  | "Super Welterweight" | "Welterweight" | "Super Lightweight" | "Lightweight"
  | "Super Featherweight" | "Featherweight" | "Super Bantamweight" | "Bantamweight"
  | "Super Flyweight" | "Flyweight" | "Light Flyweight" | "Minimumweight"

export type FightingStyle = 
  | "Boxer-Puncher" | "Swarm" | "Out-Boxer" | "Brawler" | "Counter-Puncher" 
  | "Southpaw" | "Slick" | "Power" | "Volume" | "Technical"

// ============================================================================
// MEDICAL & HEALTH TYPES
// ============================================================================

export interface Injury {
  id: string
  type: string
  severity: 'minor' | 'moderate' | 'severe'
  date: Date
  recoveryTime: string
  status: 'healing' | 'healed' | 'recurring'
  description?: string
  treatment?: string
}

export interface Cut {
  id: string
  location: string
  severity: number // 1-10 scale
  date: Date
  status: 'active' | 'healing' | 'healed'
  reopened: boolean
  description?: string
  treatment?: string
}

// ============================================================================
// TEAM & STAFF TYPES
// ============================================================================

export interface TeamMember {
  id: string
  name: string
  role: TeamRole
  personality: string
  skill: number // 0-100
  loyalty: number // 0-100
  bio: string
  experience?: number
  specialties?: string[]
  contract?: TeamMemberContract
}

export type TeamRole = 'trainer' | 'cutman' | 'manager' | 'nutritionist' | 'physio' | 'psychologist'

export interface TeamMemberContract {
  startDate: Date
  endDate: Date
  salary: number
  bonuses?: ContractBonus[]
}

export interface ContractBonus {
  type: 'win' | 'title' | 'performance' | 'loyalty'
  amount: number
  conditions: string
}

// ============================================================================
// DRUG TESTING TYPES
// ============================================================================

export interface DrugTest {
  id: string
  date: Date
  organization: TestingOrganization
  result: TestResult
  substance?: string
  notes?: string
  sampleType?: 'blood' | 'urine' | 'hair'
  location?: string
}

export type TestingOrganization = 'VADA' | 'UKAD' | 'USADA' | 'WADA' | 'None'
export type TestResult = 'negative' | 'positive' | 'pending' | 'inconclusive'

// ============================================================================
// FIGHT SIMULATION TYPES
// ============================================================================

export interface Referee {
  id: string
  name: string
  tendency: RefereeTendency
  experience: number
  bio: string
  specialties?: string[]
  reputation?: number
}

export type RefereeTendency = 'strict' | 'lenient' | 'balanced' | 'controversial'

export interface Venue {
  id: string
  name: string
  location: string
  capacity: number
  homeAdvantage?: string // fighter ID
  travelFatigue?: number
  climate?: string
  altitude?: number
}

export interface SanctioningBody {
  id: string
  name: string
  prestige: number // 0-100
  titleValue: number
  mandatoryPressure: number // 0-100
  reputation?: number
  headquarters?: string
}

export interface FightSettings {
  rounds: number
  roundTime: number // seconds
  weightClass: WeightClass
  rules: FightRules
  venue: Venue
  referee: Referee
  sanctioningBody: SanctioningBody
  title?: string
  travelFatigue: number
  ringWalkMorale: number
  theatricsEnabled: boolean
  weighInResult: WeighInResult
  drugTestAlert: boolean
}

export interface FightRules {
  allowLowBlows: boolean
  allowClinching: boolean
  knockdownCount: number
  standing8Count: boolean
  threeKnockdownRule: boolean
  mandatoryEightCount?: boolean
}

export type WeighInResult = 'on-weight' | 'slightly-over' | 'over-weight' | 'significantly-over'

// ============================================================================
// FIGHT WEEK EVENT TYPES
// ============================================================================

export interface FightWeekEvent {
  id: string
  name: string
  type: EventType
  date: Date
  time: string
  status: EventStatus
  moraleEffect: number
  confidenceEffect: number
  description: string
  outcome?: string
  notes?: string
  participants?: string[]
  location?: string
}

export type EventType = 'press-conference' | 'weigh-in' | 'medical' | 'drug-test' | 'ring-walk' | 'face-off' | 'workout'
export type EventStatus = 'upcoming' | 'in-progress' | 'completed' | 'cancelled' | 'rescheduled'

// ============================================================================
// NOTIFICATION TYPES
// ============================================================================

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  timestamp: Date
  priority: NotificationPriority
  read: boolean
  actionRequired: boolean
  relatedEntity?: string
  expiresAt?: Date
}

export type NotificationType = 'drug-test' | 'match-offer' | 'weight-issue' | 'injury' | 'media' | 'contract' | 'training' | 'medical'
export type NotificationPriority = 'high' | 'medium' | 'low' | 'critical'

// ============================================================================
// MEDIA & BUZZ TYPES
// ============================================================================

export interface MediaBuzzScore {
  buzzScore: number // 0-100
  mediaCoverage: 'Low' | 'Medium' | 'High' | 'Viral'
  publicSentiment: 'positive' | 'neutral' | 'negative'
  trendingTopics: string[]
  socialMediaMetrics?: SocialMediaMetrics
  recentEvents?: MediaEvent[]
}

export interface SocialMediaMetrics {
  impressions: number
  engagements: number
  positivePercentage: number
  reach: number
}

export interface MediaEvent {
  id: string
  type: string
  description: string
  date: Date
  impact: number
}

// ============================================================================
// UPCOMING FIGHT TYPES
// ============================================================================

export interface UpcomingFight {
  id: string
  date: Date
  fighterA: FighterSummary
  fighterB: FighterSummary
  venue: string
  title: string
  rounds: number
  status: FightStatus
  odds?: FightOdds
}

export interface FighterSummary {
  name: string
  record: string
  weightClass: string
  id: string
}

export interface FightOdds {
  fighterA: number
  fighterB: number
  draw: number
}

export type FightStatus = 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled'

// ============================================================================
// STABLE OVERVIEW TYPES
// ============================================================================

export interface StableOverview {
  totalFighters: number
  activeFighters: number
  injuredFighters: number
  trainingFighters: number
  averageMorale: number
  averageHealth: number
  fighters: FighterSummary[]
  alerts: StableAlert[]
}

export interface StableAlert {
  type: 'injury' | 'low-morale' | 'weight-issue' | 'contract-expiring'
  message: string
  severity: 'low' | 'medium' | 'high'
  fighterId?: string
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  errors?: string[]
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface SearchFilters {
  query?: string
  weightClass?: WeightClass
  status?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}
