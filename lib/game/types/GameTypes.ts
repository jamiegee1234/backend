// ============================================================================
// 🎯 JERRY MAGUIRE SPORTS MANAGER - GAME TYPES 🎯
// ============================================================================

export interface GameConfig {
  startDate: Date
  gameSpeed: number
  difficulty: 'easy' | 'normal' | 'hard' | 'legendary'
  enableAI: boolean
  enableWorldEvents: boolean
  enableMediaCrises: boolean
}

export interface GameState {
  currentDate: Date
  gameSpeed: number
  difficulty: string
  isPaused: boolean
  agents: Agent[]
  clients: Client[]
  contracts: Contract[]
  negotiations: Negotiation[]
  endorsements: Endorsement[]
  newsEvents: NewsEvent[]
  worldEvents: WorldEvent[]
  gameStats: GameStats
  saveSlots: SaveSlot[]
  currentSaveSlot: string | null
}

export interface GameStats {
  totalNegotiations: number
  successfulContracts: number
  totalEarnings: number
  clientsSigned: number
  crisesHandled: number
  endorsementsSecured: number
}

// ============================================================================
// LIFE SIMULATION GAME TYPES
// ============================================================================

export interface Character {
  id: string
  name: string
  level: number
  experience: number
  experienceToNext: number
  stats: CharacterStats
  skills: CharacterSkills
  currentLocation: string
  equipment: Record<string, Equipment>
  goals: Goal[]
}

export interface Goal {
  id: string
  title: string
  description: string
  target: number
  progress: number
  completed: boolean
  reward?: Reward
}

export interface Equipment {
  id: string
  name: string
  type: string
  stats: Record<string, number>
  durability: number
  maxDurability: number
}

export interface CharacterStats {
  health: number
  maxHealth: number
  energy: number
  maxEnergy: number
  strength: number
  intelligence: number
  charisma: number
  luck: number
  gold: number
  totalGoldEarned: number
}

export interface CharacterSkills {
  combat: number
  crafting: number
  exploration: number
  social: number
  magic: number
  [key: string]: number // Allow string indexing
}

export interface Item {
  id: string
  name: string
  description: string
  type: ItemType
  rarity: ItemRarity
  stackable: boolean
  maxStack: number
  value: number
  weight: number
  icon?: string
  requirements?: Record<string, number> // Add requirements property
  properties?: ItemProperties // Add properties for effects
}

export interface ItemProperties {
  damage?: number
  defense?: number
  effects?: ItemEffect[]
}

export interface ItemEffect {
  effects: StatModifier[]
}

export interface StatModifier {
  type: 'add' | 'multiply'
  stat: string
  value: number
}

export type ItemType = 'weapon' | 'armor' | 'consumable' | 'material' | 'tool' | 'treasure' | 'quest'
export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export interface Inventory {
  items: InventoryItem[]
  maxSlots: number
  gold: number
}

export interface InventoryItem {
  item: Item
  quantity: number
  slot: number
}

export interface Quest {
  id: string
  title: string
  description: string
  status: 'available' | 'active' | 'completed' | 'failed'
  objectives: QuestObjective[]
  rewards: Reward[]
  requirements?: QuestRequirements
  startTime?: number
  completeTime?: number
  type?: string
  giver?: string
  timeLimit?: number
}

export interface QuestObjective {
  id: string
  description: string
  target: number | string
  current: number
  completed: boolean
  optional: boolean
  type?: string
}

export interface Reward {
  type: 'experience' | 'gold' | 'item' | 'skill' | 'reputation'
  amount: number
  value?: number // Add value property for backward compatibility
  itemId?: string
  skillId?: string
  quantity?: number
}

export interface QuestRequirements {
  level?: number
  skills?: Record<string, number>
  items?: string[]
  location?: string
}

export interface SaveData {
  version: string
  timestamp: number
  gameState: GameState
  metadata: SaveMetadata
}

export interface SaveMetadata {
  playTime: number
  saveCount: number
  gameVersion: string
  playerName: string
}

// ============================================================================
// AGENT TYPES
// ============================================================================

export interface Agent {
  id: string
  name: string
  email: string
  reputation: number
  charisma: number
  negotiation_skill: number
  media_savvy: number
  funds: number
  monthly_overhead: number
  total_earnings: number
  agency_name: string
  office_location: string
  staff_count: number
  max_clients: number
  primary_sports: string[]
  industry_connections: Record<string, any>
  is_active: boolean
  created_at: Date
  updated_at: Date
}

// ============================================================================
// CLIENT TYPES
// ============================================================================

export interface Client {
  id: string
  agent_id: string
  name: string
  nickname?: string
  sport: string
  nationality: string
  age: number
  height_cm?: number
  weight_kg?: number
  overall: number
  potential: number
  form: number
  condition: number
  ambition: number
  loyalty: number
  ego: number
  discipline: number
  professionalism: number
  morale: number
  stress_level: number
  burnout_risk: number
  market_value: number
  fame_rating: number
  social_media_followers: number
  career_stage: 'rising' | 'star' | 'superstar' | 'icon' | 'legend' | 'declining' | 'retired'
  total_earnings: number
  current_salary: number
  personal_issues: Record<string, any>
  family_situation: Record<string, any>
  lifestyle_choices: Record<string, any>
  ai_portrait_url?: string
  ai_voice_profile: Record<string, any>
  ai_personality_traits: Record<string, any>
  created_at: Date
  updated_at: Date
}

// ============================================================================
// CONTRACT TYPES
// ============================================================================

export interface Contract {
  id: string
  client_id: string
  agent_id: string
  club_team: string
  contract_type: 'playing' | 'coaching' | 'endorsement' | 'appearance'
  years: number
  start_date: Date
  end_date: Date
  wage_weekly: number
  signing_bonus: number
  appearance_fee: number
  performance_bonus: number
  release_clause?: number
  loyalty_bonus?: number
  image_rights_percentage: number
  media_obligations: Record<string, any>
  goals_bonus?: number
  wins_bonus?: number
  mvp_bonus?: number
  championship_bonus?: number
  agent_commission_percentage: number
  agent_commission_amount: number
  status: 'active' | 'expired' | 'terminated' | 'renegotiated'
  is_negotiable: boolean
  negotiation_rounds: number
  final_offer_accepted: boolean
  created_at: Date
  updated_at: Date
}

// ============================================================================
// NEGOTIATION TYPES
// ============================================================================

export interface Negotiation {
  id: string
  contract_id: string
  client_id: string
  agent_id: string
  round_number: number
  status: 'in_progress' | 'accepted' | 'rejected' | 'stalled'
  offered_years?: number
  offered_wage_weekly?: number
  offered_signing_bonus?: number
  offered_clauses: Record<string, any>
  client_mood: number
  client_patience: number
  agent_pressure_level: number
  bluff_attempts: number
  relationship_impact: number
  ai_negotiation_coach: Record<string, any>
  ai_counter_suggestions: Record<string, any>
  created_at: Date
  updated_at: Date
}

// ============================================================================
// ENDORSEMENT TYPES
// ============================================================================

export interface Sponsor {
  id: string
  name: string
  industry: string
  slogan?: string
  brand_value?: number
  market_reach: 'local' | 'national' | 'international' | 'global'
  target_demographics: Record<string, any>
  minimum_fame_rating: number
  minimum_reputation: number
  preferred_sports: string[]
  sponsorship_budget?: number
  max_deal_value?: number
  scandal_sensitivity: number
  controversy_threshold: number
  created_at: Date
  updated_at: Date
}

export interface Endorsement {
  id: string
  client_id: string
  sponsor_id: string
  agent_id: string
  deal_value: number
  duration_months: number
  start_date: Date
  end_date: Date
  shoot_days: number
  social_media_posts: number
  public_appearances: number
  interview_obligations: number
  performance_targets: Record<string, any>
  bonus_conditions: Record<string, any>
  penalty_clauses: Record<string, any>
  risk_level: number
  reputation_requirements: number
  status: 'active' | 'suspended' | 'terminated' | 'expired'
  is_fulfilling_obligations: boolean
  created_at: Date
  updated_at: Date
}

// ============================================================================
// MEDIA TYPES
// ============================================================================

export interface NewsEvent {
  id: string
  title: string
  content: string
  event_type: 'transfer' | 'scandal' | 'achievement' | 'injury' | 'contract' | 'personal' | 'performance'
  affected_clients: string[]
  affected_agents: string[]
  affected_clubs: string[]
  severity_level: number
  reputation_impact: number
  market_value_impact: number
  media_outlets: string[]
  viral_potential: number
  controversy_level: number
  event_date: Date
  media_cycle_duration: number
  is_breaking_news: boolean
  ai_generated: boolean
  ai_analysis: Record<string, any>
  created_at: Date
  updated_at: Date
}

export interface PressStatement {
  id: string
  client_id: string
  agent_id: string
  news_event_id?: string
  statement_text: string
  tone: 'contrite' | 'neutral' | 'defiant' | 'apologetic' | 'defensive' | 'celebratory'
  target_audience: 'fans' | 'sponsors' | 'media' | 'general' | 'club'
  pr_strategy: 'damage_control' | 'image_boost' | 'crisis_management' | 'celebration' | 'clarification'
  risk_level: number
  reputation_effect: number
  sponsor_satisfaction: number
  media_reaction_score: number
  ai_generated: boolean
  ai_prompt_used?: string
  ai_confidence_score?: number
  created_at: Date
  updated_at: Date
}

export interface SocialMediaPost {
  id: string
  client_id: string
  agent_id: string
  post_text: string
  post_type: 'general' | 'promotional' | 'personal' | 'controversial' | 'charity'
  likes_count: number
  shares_count: number
  comments_count: number
  viral_score: number
  controversy_risk: number
  sponsor_impact: number
  ai_generated: boolean
  ai_prompt_used?: string
  created_at: Date
  updated_at: Date
}

// ============================================================================
// TRAINING TYPES
// ============================================================================

export interface TrainingSession {
  id: string
  client_id: string
  agent_id: string
  training_type: 'strength' | 'cardio' | 'skills' | 'tactics' | 'recovery' | 'mental'
  intensity_level: number
  duration_minutes: number
  coach_name?: string
  coach_specialization?: string
  coach_quality: number
  performance_gain: number
  fatigue_increase: number
  injury_risk: number
  client_satisfaction: number
  morale_effect: number
  created_at: Date
  updated_at: Date
}

export interface Injury {
  id: string
  client_id: string
  injury_type: string
  severity: number
  body_part: string
  injury_date: Date
  estimated_recovery_weeks: number
  actual_recovery_weeks?: number
  performance_impact: number
  training_restrictions: Record<string, any>
  match_availability: boolean
  treatment_plan?: string
  medical_staff?: string
  rehabilitation_progress: number
  insurance_coverage: boolean
  lost_earnings: number
  created_at: Date
  updated_at: Date
}

// ============================================================================
// FINANCIAL TYPES
// ============================================================================

export interface FinancialTransaction {
  id: string
  agent_id: string
  client_id?: string
  transaction_type: 'income' | 'expense' | 'investment' | 'loan' | 'tax' | 'commission'
  amount: number
  description: string
  category: string
  subcategory?: string
  transaction_date: Date
  due_date?: Date
  related_contract_id?: string
  related_endorsement_id?: string
  status: 'pending' | 'completed' | 'cancelled' | 'overdue'
  created_at: Date
  updated_at: Date
}

export interface Investment {
  id: string
  agent_id: string
  investment_type: 'real_estate' | 'startup' | 'stocks' | 'crypto' | 'business_venture'
  investment_name: string
  initial_amount: number
  current_value?: number
  return_percentage?: number
  risk_level: number
  investment_date: Date
  expected_return_date?: Date
  actual_return_date?: Date
  status: 'active' | 'matured' | 'failed' | 'liquidated'
  created_at: Date
  updated_at: Date
}

// ============================================================================
// WORLD EVENT TYPES
// ============================================================================

export interface WorldEvent {
  id: string
  event_name: string
  event_type: 'economic' | 'political' | 'social' | 'sporting' | 'natural_disaster' | 'pandemic'
  description: string
  severity: number
  affected_regions: string[]
  affected_sports: string[]
  market_impact: number
  sponsorship_impact: number
  travel_restrictions: boolean
  start_date: Date
  end_date?: Date
  is_ongoing: boolean
  ai_generated: boolean
  ai_impact_analysis: Record<string, any>
  created_at: Date
  updated_at: Date
}

// ============================================================================
// SAVE SYSTEM TYPES
// ============================================================================

export interface SaveSlot {
  id: string
  slotName: string
  timestamp: number
  version: string
  gameState: GameState
}

export interface SaveData {
  slotName: string
  gameState: GameState
  timestamp: number
  version: string
}

// ============================================================================
// AI INTEGRATION TYPES
// ============================================================================

export interface AINegotiationCoach {
  suggestions: string[]
  riskAssessment: 'low' | 'medium' | 'high'
  confidence: number
  reasoning: string
}

export interface AIPRWriter {
  statement: string
  tone: string
  riskLevel: number
  expectedImpact: Record<string, number>
}

export interface AIScoutingReport {
  strengths: string[]
  weaknesses: string[]
  idealFit: string
  developmentPotential: number
  contractRecommendation: string
}

// ============================================================================
// ENUM TYPES
// ============================================================================

export type SportType = 'boxing' | 'football' | 'basketball' | 'baseball' | 'tennis' | 'golf' | 'mma' | 'soccer'
export type CareerStage = 'rising' | 'star' | 'superstar' | 'icon' | 'legend' | 'declining' | 'retired'
export type ContractStatus = 'active' | 'expired' | 'terminated' | 'renegotiated'
export type NegotiationStatus = 'in_progress' | 'accepted' | 'rejected' | 'stalled'
export type EndorsementStatus = 'active' | 'suspended' | 'terminated' | 'expired'
export type TransactionStatus = 'pending' | 'completed' | 'cancelled' | 'overdue'
export type InvestmentStatus = 'active' | 'matured' | 'failed' | 'liquidated'
export type WorldEventType = 'economic' | 'political' | 'social' | 'sporting' | 'natural_disaster' | 'pandemic'
