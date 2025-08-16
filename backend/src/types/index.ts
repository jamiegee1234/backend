// Shared types between frontend and backend
// These types mirror the Prisma schema for type safety

export interface User {
  id: string
  email: string
  username: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

export enum UserRole {
  PROMOTER = 'PROMOTER',
  FIGHTER = 'FIGHTER',
  OBSERVER = 'OBSERVER',
  ADMIN = 'ADMIN'
}

export interface Fighter {
  id: string
  name: string
  age: number
  nationality: string
  weightClass: WeightClass
  height?: number // in cm
  reach?: number // in cm
  record: FighterRecord
  isRetired: boolean
  isActive: boolean
  morale: number
  createdAt: string
  updatedAt: string
  
  // Relations
  userId?: string
  attributes?: FighterAttributes
  medicalHistory: MedicalRecord[]
  team?: Team
  events: EventFighter[]
}

export enum WeightClass {
  STRAWWEIGHT = 'STRAWWEIGHT',
  FLYWEIGHT = 'FLYWEIGHT',
  BANTAMWEIGHT = 'BANTAMWEIGHT',
  FEATHERWEIGHT = 'FEATHERWEIGHT',
  LIGHTWEIGHT = 'LIGHTWEIGHT',
  WELTERWEIGHT = 'WELTERWEIGHT',
  MIDDLEWEIGHT = 'MIDDLEWEIGHT',
  LIGHT_HEAVYWEIGHT = 'LIGHT_HEAVYWEIGHT',
  HEAVYWEIGHT = 'HEAVYWEIGHT',
  SUPER_HEAVYWEIGHT = 'SUPER_HEAVYWEIGHT'
}

export interface FighterRecord {
  wins: number
  losses: number
  draws: number
  kos: number
}

export interface FighterAttributes {
  id: string
  fighterId: string
  
  // Technical skills (1-100)
  technical: TechnicalSkills
  
  // Mental attributes (1-100)
  mental: MentalAttributes
  
  // Physical attributes (1-100)
  physical: PhysicalAttributes
  
  // Special attributes
  cutResistance: number // 1-100 scale
  chin: number // 1-100 scale
  recovery: number // 1-100 scale
  
  createdAt: string
  updatedAt: string
}

export interface TechnicalSkills {
  punching: number
  kicking: number
  grappling: number
  footwork: number
  defense: number
  counterPunching: number
}

export interface MentalAttributes {
  confidence: number
  focus: number
  aggression: number
  discipline: number
  composure: number
  killerInstinct: number
}

export interface PhysicalAttributes {
  strength: number
  speed: number
  endurance: number
  reflexes: number
  power: number
  stamina: number
}

export interface Team {
  id: string
  fighterId: string
  trainer: string
  cutman: string
  style: string
  loyalty: number // 1-100 scale
  experience: number // years of experience
  createdAt: string
  updatedAt: string
}

export interface Event {
  id: string
  name: string
  date: string
  venue: string
  city: string
  country: string
  status: EventStatus
  sanctioning: string
  maxWeight?: number // in kg
  minWeight?: number // in kg
  createdAt: string
  updatedAt: string
  
  // Relations
  userId?: string
  refereeId?: string
  fighters: EventFighter[]
  timeline: FightTimelineEvent[]
  result?: FightResult
}

export enum EventStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  POSTPONED = 'POSTPONED'
}

export interface EventFighter {
  id: string
  eventId: string
  fighterId: string
  weight?: number // weigh-in weight
  odds?: number // betting odds
  isWinner?: boolean
  createdAt: string
  updatedAt: string
  
  // Relations
  fighter: Fighter
}

export interface Referee {
  id: string
  name: string
  leniency: number // 1-100 scale (50 = neutral)
  foulsStrictness: number // 1-100 scale (50 = neutral)
  experience: number // years of experience
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface FightTimelineEvent {
  id: string
  eventId: string
  time: number // Seconds from event start
  type: TimelineEventType
  title: string
  description?: string
  effect?: TimelineEffect
  createdAt: string
  updatedAt: string
}

export enum TimelineEventType {
  PRESS_CONFERENCE = 'PRESS_CONFERENCE',
  WEIGH_IN = 'WEIGH_IN',
  MEDICAL_CHECK = 'MEDICAL_CHECK',
  DRUG_TEST = 'DRUG_TEST',
  TRAINING_SESSION = 'TRAINING_SESSION',
  INTERVIEW = 'INTERVIEW',
  FAN_MEETING = 'FAN_MEETING',
  RING_WALK = 'RING_WALK',
  FIGHT_START = 'FIGHT_START',
  ROUND_START = 'ROUND_START',
  ROUND_END = 'ROUND_END',
  FIGHT_END = 'FIGHT_END',
  POST_FIGHT_INTERVIEW = 'POST_FIGHT_INTERVIEW',
  AWARD_CEREMONY = 'AWARD_CEREMONY'
}

export interface TimelineEffect {
  fighterId?: string
  moraleChange?: number
  attributeChanges?: Partial<FighterAttributes>
  medicalIssues?: string[]
  weightIssues?: string[]
}

export interface FightResult {
  winnerId: string
  loserId: string
  method: FightMethod
  round: number
  time: number // seconds into the round
  statistics: FightStatistics
  highlights: string[]
}

export enum FightMethod {
  DECISION = 'DECISION',
  TKO = 'TKO',
  KO = 'KO',
  SUBMISSION = 'SUBMISSION',
  DISQUALIFICATION = 'DISQUALIFICATION',
  NO_CONTEST = 'NO_CONTEST'
}

export interface FightStatistics {
  punchesLanded: number
  punchesThrown: number
  accuracy: number
  knockdowns: number
  rounds: RoundData[]
}

export interface RoundData {
  roundNumber: number
  punchesLanded: number
  punchesThrown: number
  knockdowns: number
  dominantFighter?: string
}

export interface MedicalRecord {
  id: string
  fighterId: string
  type: MedicalRecordType
  severity: number // 1-100 scale
  description: string
  date: string
  isResolved: boolean
  resolvedAt?: string
  
  // Medical details
  diagnosis?: string
  treatment?: string
  recoveryTime?: number // days
  restrictions?: MedicalRestrictions
  
  createdAt: string
  updatedAt: string
}

export enum MedicalRecordType {
  CUT = 'CUT',
  FRACTURE = 'FRACTURE',
  CONCUSSION = 'CONCUSSION',
  SPRAIN = 'SPRAIN',
  STRAIN = 'STRAIN',
  SUSPENSION = 'SUSPENSION',
  DRUG_TEST_FAILURE = 'DRUG_TEST_FAILURE',
  WEIGHT_MISS = 'WEIGHT_MISS',
  OTHER = 'OTHER'
}

export interface MedicalRestrictions {
  noTraining?: boolean
  noFighting?: boolean
  limitedContact?: boolean
  weightRestrictions?: string
  other?: string
}

export interface Notification {
  id: string
  userId?: string
  message: string
  title?: string
  priority: NotificationPriority
  type: NotificationType
  read: boolean
  linkedEvent?: string
  linkedFighter?: string
  
  // Metadata
  expiresAt?: string
  createdAt: string
  updatedAt: string
}

export enum NotificationPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum NotificationType {
  WEIGHT_MISS = 'WEIGHT_MISS',
  MEDICAL_ISSUE = 'MEDICAL_ISSUE',
  DRUG_TEST = 'DRUG_TEST',
  SUSPENSION = 'SUSPENSION',
  TRAINER_WARNING = 'TRAINER_WARNING',
  FIGHT_UPDATE = 'FIGHT_UPDATE',
  SYSTEM_ALERT = 'SYSTEM_ALERT',
  ACHIEVEMENT = 'ACHIEVEMENT',
  OTHER = 'OTHER'
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Request DTOs
export interface CreateFighterRequest {
  name: string
  age: number
  nationality: string
  weightClass: WeightClass
  height?: number
  reach?: number
  attributes: Omit<FighterAttributes, 'id' | 'fighterId' | 'createdAt' | 'updatedAt'>
  team?: Omit<Team, 'id' | 'fighterId' | 'createdAt' | 'updatedAt'>
}

export interface CreateEventRequest {
  name: string
  date: string
  venue: string
  city: string
  country: string
  sanctioning: string
  maxWeight?: number
  minWeight?: number
  refereeId?: string
  fighterIds: string[]
}

export interface UpdateFighterRequest {
  name?: string
  age?: number
  nationality?: string
  weightClass?: WeightClass
  height?: number
  reach?: number
  morale?: number
  isRetired?: boolean
  isActive?: boolean
}

export interface CreateMedicalRecordRequest {
  fighterId: string
  type: MedicalRecordType
  severity: number
  description: string
  diagnosis?: string
  treatment?: string
  recoveryTime?: number
  restrictions?: MedicalRestrictions
}

// Filter and search types
export interface FighterFilters {
  weightClass?: WeightClass
  nationality?: string
  isActive?: boolean
  isRetired?: boolean
  minAge?: number
  maxAge?: number
  minMorale?: number
  maxMorale?: number
}

export interface EventFilters {
  status?: EventStatus
  city?: string
  country?: string
  sanctioning?: string
  startDate?: string
  endDate?: string
}

// WebSocket event types
export interface WebSocketEvent {
  type: 'FIGHT_UPDATE' | 'NOTIFICATION' | 'TIMELINE_EVENT' | 'MEDICAL_UPDATE'
  data: any
  timestamp: string
}
