// ============================================================================
// SHARED DATA CONTRACTS - INTEGRATION WIRING
// ============================================================================
// Common interfaces and types used across all engines
// ============================================================================

// Shared Conventions
export const SHARED_CONVENTIONS = {
  ID_FORMAT: 'ulid',
  TIME_FORMAT: 'ISO 8601 UTC',
  MONEY_UNIT: 'minor_units_pennies',
  CURRENCY: 'GBP',
  WEIGHT_UNIT: 'canonical_kg',
  API_VERSION: 'v1'
} as const

// ============================================================================
// CORE ENTITY INTERFACES
// ============================================================================

// Fighter (boxing) - Core entity
export interface Fighter {
  id: string // ULID
  name: string
  dob: string // ISO 8601
  stance: 'orthodox' | 'southpaw'
  weight_class: 'Flyweight' | 'Bantamweight' | 'Featherweight' | 'Lightweight' | 'Welterweight' | 'Middleweight' | 'Light Heavyweight' | 'Heavyweight'
  
  // Attributes (0-100 scale)
  attrs: {
    power: number
    speed: number
    stamina: number
    chin: number
    defense: number
    technique: number
    ringIQ: number
    cutResistance: number
    clutch: number
  }
  
  // Record
  record: {
    w: number
    l: number
    d: number
    ko: number
  }
  
  // Organization Rankings
  org_rank: {
    WBA?: number
    WBC?: number
    IBF?: number
    WBO?: number
    RING?: number
  }
  
  // Belts and Status
  belts: string[] // belt IDs
  gym_id?: string
  popularity: number // 0-100
  marketValue: number // in pennies
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// Event (fight card) - Core entity
export interface FightEvent {
  id: string // ULID
  venue_id: string
  date: string // ISO 8601
  rounds_rule: number
  weight_class: string
  
  // Fight Card
  card: Array<{
    bout_id: string
    red_id: string
    blue_id: string
    title_bout?: boolean
  }>
  
  // Ticketing
  tickets: {
    capacity: number
    priceBands: Array<{
      name: string
      price: number // in pennies
      qty: number
    }>
  }
  
  // Status
  status: 'draft' | 'scheduled' | 'locked' | 'simulating' | 'completed'
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// Simulation Result - Core entity
export interface SimResult {
  bout_id: string
  winner_id?: string
  method: 'KO' | 'TKO' | 'UD' | 'SD' | 'MD' | 'Draw'
  round_ended?: number
  
  // Judge Scores
  scores?: Array<{
    judge: number
    red: number
    blue: number
  }>
  
  // Punch Statistics
  punchStats: {
    red: {
      thrown: number
      landed: number
      kd: number
    }
    blue: {
      thrown: number
      landed: number
      kd: number
    }
  }
  
  // Round by Round
  rbr: Array<{
    round: number
    summary: string
    redEnergy: number
    blueEnergy: number
  }>
  
  // Injuries
  cuts: Array<{
    fighter_id: string
    type: 'cut' | 'swelling'
    round: number
    severity: number
  }>
  
  // Metrics
  excitement: number // 0-100
  
  // Metadata
  created_at: string // ISO 8601
}

// ============================================================================
// EXTENDED ENTITY INTERFACES
// ============================================================================

// Venue - Multi-sport venue
export interface Venue {
  id: string // ULID
  name: string
  venue_type: 'stadium' | 'arena' | 'gym' | 'field' | 'court' | 'ring' | 'octagon'
  
  // Location
  country: string
  city: string
  address: string
  coordinates?: {
    lat: number
    lng: number
  }
  
  // Capacity and Features
  capacity: number
  prestige: number // 0-100
  features: string[]
  
  // Financial
  costs: {
    rental_per_event: number // in pennies
    maintenance_per_month: number // in pennies
    utilities_per_month: number // in pennies
  }
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// Organization - Multi-sport organization
export interface Organization {
  id: string // ULID
  name: string
  sport_id: string
  organization_type: 'sanctioning_body' | 'league' | 'federation' | 'association' | 'promotion'
  
  // Details
  country: string
  region: string
  founded_date: string // ISO 8601
  headquarters: string
  website?: string
  
  // Status
  is_major: boolean
  recognition_level: 'regional' | 'national' | 'international' | 'global'
  prestige_level: number // 1-100
  
  // Financial
  annual_revenue: number // in pennies
  member_count: number
  
  // Media
  logo_url?: string
  description?: string
  social_media: Record<string, string>
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// ============================================================================
// CONTRACT INTERFACES
// ============================================================================

// Contract Offer
export interface ContractOffer {
  id: string // ULID
  bout_id: string
  fighter_id: string
  
  // Terms
  purse: number // in pennies
  clauses: string[] // ['rematch', 'catchweight', 'rehydration']
  split: string // '60/40'
  
  // Status
  status: 'offered' | 'countering' | 'signed' | 'failed'
  
  // Negotiation
  counter_offers: Array<{
    purse: number
    clauses: string[]
    split: string
    timestamp: string // ISO 8601
  }>
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
  expires_at: string // ISO 8601
}

// ============================================================================
// MEDIA INTERFACES
// ============================================================================

// Media Headline
export interface MediaHeadline {
  id: string // ULID
  bout_id?: string
  title: string
  body: string
  
  // Metrics
  buzz: number // 0-100
  reach: number // estimated audience
  sentiment: 'positive' | 'negative' | 'neutral' | 'mixed'
  
  // Source
  source: string
  author?: string
  
  // Metadata
  created_at: string // ISO 8601
  published_at?: string // ISO 8601
}

// Reputation Change
export interface ReputationChange {
  id: string // ULID
  entity_id: string // fighter, organization, etc.
  entity_type: 'fighter' | 'organization' | 'promoter'
  
  // Change Details
  change_amount: number // can be negative
  reason: string
  source_event?: string // event ID that triggered this
  
  // Metadata
  created_at: string // ISO 8601
}

// ============================================================================
// SCOUTING INTERFACES
// ============================================================================

// Scouting Trip
export interface ScoutingTrip {
  id: string // ULID
  region: string
  sport: string
  budget: number // in pennies
  
  // Outcome
  outcome: {
    prospects_found: number
    quality_score: number // 0-100
    recommendations: string[]
    cost_per_prospect: number // in pennies
  }
  
  // Metadata
  created_at: string // ISO 8601
  completed_at?: string // ISO 8601
}

// Prospect
export interface Prospect {
  id: string // ULID
  sport: string
  name: string
  
  // Attributes (sport-specific)
  attrs: Record<string, number>
  potential: number // 0-100
  
  // Status
  signed: boolean
  signed_by?: string // organization ID
  
  // Metadata
  discovered_at: string // ISO 8601
  created_at: string // ISO 8601
}

// ============================================================================
// MULTI-SPORT INTERFACES
// ============================================================================

// Sport
export interface Sport {
  id: string // ULID
  name: string
  code: string // 'boxing', 'football', 'basketball'
  display_name: string
  description?: string
  
  // DLC Management
  is_core_sport: boolean
  is_dlc_sport: boolean
  dlc_package?: string
  dlc_version?: string
  dlc_price?: number // in pennies
  
  // Configuration
  max_players_per_team: number
  season_structure: Record<string, any>
  ranking_system: Record<string, any>
  
  // Status
  is_enabled: boolean
  is_installed: boolean
  installation_date?: string // ISO 8601
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// League
export interface League {
  id: string // ULID
  sport_id: string
  name: string
  organization_id: string
  
  // Structure
  season_structure: Record<string, any>
  ranking_system: Record<string, any>
  rules: Record<string, any>
  
  // Status
  is_active: boolean
  current_season?: string
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// Team (for team sports)
export interface Team {
  id: string // ULID
  sport_id: string
  league_id: string
  name: string
  
  // Details
  city: string
  country: string
  founded_date: string // ISO 8601
  
  // Performance
  current_rank?: number
  championships: number
  
  // Financial
  market_value: number // in pennies
  annual_revenue: number // in pennies
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// Athlete (multi-sport)
export interface Athlete {
  id: string // ULID
  sport_id: string
  team_id?: string
  name: string
  
  // Personal
  dob: string // ISO 8601
  nationality: string
  
  // Attributes (sport-specific)
  attrs: Record<string, number>
  potential: number // 0-100
  
  // Performance
  achievements: string[]
  current_rank?: number
  
  // Financial
  market_value: number // in pennies
  salary: number // in pennies
  
  // Metadata
  created_at: string // ISO 8601
  updated_at: string // ISO 8601
}

// ============================================================================
// DREAM WORLD INTERFACES
// ============================================================================

// Dream
export interface Dream {
  id: string // ULID
  type: 'flashback' | 'prophetic' | 'processing' | 'escapist' | 'nightmare' | 'lucid' | 'shared' | 'lucid_path' | 'dream_fight' | 'time_travel' | 'prophetic_vision'
  theme: string
  intensity: number // 0-100
  lucidity_required: number // 0-100
  duration: number // minutes
  
  // Content
  emotional_tone: string
  environment: Record<string, any>
  narrative: Record<string, any>
  participants: string[]
  surreal_elements: string[]
  
  // Status
  is_active: boolean
  started_at: string // ISO 8601
  ended_at?: string // ISO 8601
  
  // Metadata
  created_at: string // ISO 8601
}

// Story Event
export interface StoryEvent {
  id: string // ULID
  event_type: 'STORY_BEAT' | 'DREAM_SEQUENCE' | 'CHOICE_POINT' | 'HIDDEN_CHALLENGE' | 'DREAM_MERGE' | 'REALITY_SHIFT'
  title: string
  description: string
  
  // Choices
  choices?: Array<{
    text: string
    consequence: string
    dream_impact?: number
    story_branch?: string
  }>
  
  // Dream Data
  dream_data?: Dream
  
  // Real World Impact
  real_world_impact?: {
    career_progress: number
    mental_health: number
    relationships: number
    skills: number
  }
  
  // Metadata
  created_at: string // ISO 8601
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

// Money amount (always in pennies)
export type Money = number

// Weight (always in kg, boxing displays in lbs)
export type Weight = number

// Time (always ISO 8601 UTC)
export type ISOTime = string

// ID (always ULID)
export type ULID = string

// Percentage (0-100)
export type Percentage = number

// ============================================================================
// VALIDATION HELPERS
// ============================================================================

// Validate money amount (must be positive integer in pennies)
export function validateMoney(amount: number): boolean {
  return Number.isInteger(amount) && amount >= 0
}

// Validate weight (must be positive number in kg)
export function validateWeight(weight: number): boolean {
  return typeof weight === 'number' && weight > 0
}

// Validate ISO time string
export function validateISOTime(time: string): boolean {
  try {
    new Date(time)
    return true
  } catch {
    return false
  }
}

// Validate ULID
export function validateULID(id: string): boolean {
  return /^[0-9A-HJ-NP-TV-Z]{26}$/.test(id)
}

// Validate percentage (0-100)
export function validatePercentage(percentage: number): boolean {
  return typeof percentage === 'number' && percentage >= 0 && percentage <= 100
}

// ============================================================================
// CONVERSION HELPERS
// ============================================================================

// Convert pounds to kilograms
export function lbsToKg(lbs: number): number {
  return lbs * 0.45359237
}

// Convert kilograms to pounds
export function kgToLbs(kg: number): number {
  return kg * 2.20462262
}

// Convert pennies to pounds
export function penniesToPounds(pennies: number): number {
  return pennies / 100
}

// Convert pounds to pennies
export function poundsToPennies(pounds: number): number {
  return Math.round(pounds * 100)
}

// Format money for display
export function formatMoney(pennies: number, currency: string = 'GBP'): string {
  const pounds = penniesToPounds(pennies)
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency
  }).format(pounds)
}

// Format weight for display (boxing shows lbs)
export function formatWeight(kg: number, sport: string = 'boxing'): string {
  if (sport === 'boxing') {
    const lbs = kgToLbs(kg)
    return `${lbs.toFixed(1)} lbs`
  }
  return `${kg.toFixed(1)} kg`
}
