// ============================================================================
// ANALYTICS TYPES - Football Manager Style Data Analysis
// ============================================================================

export interface PerformanceMetric {
  id: string
  playerId: string
  type: MetricType
  value: number
  context?: {
    matchId?: string
    opponent?: string
    venue?: string
    conditions?: string
    importance?: 'low' | 'medium' | 'high' | 'critical'
  }
  metadata?: Record<string, any>
}

export interface TeamMetric {
  id: string
  teamId: string
  type: MetricType
  value: number
  context?: {
    season?: string
    competition?: string
    opponent?: string
    venue?: string
    formation?: string
    tactics?: string
  }
  metadata?: Record<string, any>
}

export interface MarketMetric {
  id: string
  category: string
  type: MetricType
  value: number
  context?: {
    market?: string
    region?: string
    economicConditions?: string
    seasonality?: string
  }
  metadata?: Record<string, any>
}

export type MetricType = 
  | 'performance' | 'financial' | 'reputation' | 'development'
  | 'attendance' | 'revenue' | 'profit' | 'market_value'
  | 'skill_level' | 'fitness' | 'morale' | 'form'
  | 'goals_scored' | 'goals_conceded' | 'possession' | 'passes'
  | 'tackles' | 'interceptions' | 'clearances' | 'saves'

// ============================================================================
// PREDICTIVE ANALYTICS TYPES
// ============================================================================

export interface DevelopmentPrediction {
  attribute: string
  timeframe: number // days
  predictedValue: number
  confidence: number // 0-1
  factors: string[]
  riskFactors: string[]
  timestamp: number
}

export interface MarketPrediction {
  category: string
  timeframe: number // days
  predictedValue: number
  confidence: number // 0-1
  factors: string[]
  riskLevel: 'low' | 'medium' | 'high' | 'extreme'
  timestamp: number
}

export interface SuccessPrediction {
  teamId: string
  timeframe: number // days
  predictedSuccess: number // 0-1
  confidence: number // 0-1
  keyFactors: string[]
  recommendations: string[]
  timestamp: number
}

// ============================================================================
// COMPARATIVE ANALYSIS TYPES
// ============================================================================

export interface ComparisonResult {
  type: 'player_vs_player' | 'team_vs_team' | 'season_vs_season'
  entityA: string
  entityB: string
  metrics: ComparisonMetrics
  strengths?: string[]
  weaknesses?: string[]
  trends?: any[]
  improvements?: string[]
  recommendations: string[]
  timestamp: number
}

export interface ComparisonMetrics {
  overall: {
    scoreA: number
    scoreB: number
    difference: number
    percentage: number
  }
  categories: {
    [category: string]: {
      scoreA: number
      scoreB: number
      difference: number
      winner: 'A' | 'B' | 'tie'
    }
  }
  trends: {
    [metric: string]: {
      trendA: 'improving' | 'declining' | 'stable'
      trendB: 'improving' | 'declining' | 'stable'
      rateA: number
      rateB: number
    }
  }
}

// ============================================================================
// ANALYTICS CONTEXT TYPES
// ============================================================================

export interface AnalyticsContext {
  gameState: {
    currentSeason: string
    currentDate: Date
    gameSpeed: number
    difficulty: string
  }
  userPreferences: {
    detailLevel: 'basic' | 'standard' | 'advanced' | 'expert'
    updateFrequency: number
    autoSave: boolean
    notifications: boolean
  }
  performanceSettings: {
    maxHistorySize: number
    cacheSize: number
    updateInterval: number
    threading: boolean
  }
}

// ============================================================================
// FOOTBALL MANAGER STYLE METRICS
// ============================================================================

export interface FootballMetrics {
  // Team Performance
  team: {
    formation: string
    tactics: string
    possession: number
    shots: number
    shotsOnTarget: number
    goals: number
    assists: number
    passes: number
    passAccuracy: number
    tackles: number
    interceptions: number
    clearances: number
    fouls: number
    yellowCards: number
    redCards: number
    offsides: number
    corners: number
    freeKicks: number
    penalties: number
  }
  
  // Player Performance
  player: {
    position: string
    rating: number
    goals: number
    assists: number
    passes: number
    passAccuracy: number
    tackles: number
    interceptions: number
    clearances: number
    shots: number
    shotsOnTarget: number
    crosses: number
    crossesAccuracy: number
    dribbles: number
    dribbleSuccess: number
    fouls: number
    yellowCards: number
    redCards: number
    offsides: number
    minutes: number
    distance: number
    sprints: number
  }
  
  // Financial Metrics
  financial: {
    revenue: number
    expenses: number
    profit: number
    transferBudget: number
    wageBudget: number
    sponsorship: number
    ticketSales: number
    merchandise: number
    tvRights: number
    prizeMoney: number
    debt: number
    assets: number
    marketValue: number
  }
  
  // Development Metrics
  development: {
    trainingLevel: number
    facilities: number
    youthAcademy: number
    scouting: number
    medical: number
    coaching: number
    reputation: number
    fanBase: number
    mediaPresence: number
    commercialSuccess: number
  }
}

// ============================================================================
// THE SIMS STYLE LIFE SIMULATION METRICS
// ============================================================================

export interface LifeSimulationMetrics {
  // Character State
  character: {
    age: number
    health: number
    energy: number
    mood: number
    stress: number
    happiness: number
    social: number
    career: number
    education: number
    skills: Record<string, number>
    relationships: Record<string, number>
    aspirations: string[]
    traits: string[]
    fears: string[]
  }
  
  // Life Balance
  lifeBalance: {
    workLife: number
    socialLife: number
    personalLife: number
    familyLife: number
    healthLife: number
    overallBalance: number
  }
  
  // Time Management
  timeManagement: {
    workHours: number
    sleepHours: number
    socialHours: number
    personalHours: number
    familyHours: number
    efficiency: number
    productivity: number
    satisfaction: number
  }
  
  // Emotional Intelligence
  emotionalIntelligence: {
    selfAwareness: number
    selfManagement: number
    socialAwareness: number
    relationshipManagement: number
    empathy: number
    emotionalControl: number
    motivation: number
    adaptability: number
  }
}

// ============================================================================
// MARKET ECONOMICS TYPES
// ============================================================================

export interface MarketEconomics {
  // Supply and Demand
  supplyDemand: {
    supply: number
    demand: number
    equilibrium: number
    shortage: number
    surplus: number
    elasticity: number
  }
  
  // Price Dynamics
  priceDynamics: {
    currentPrice: number
    basePrice: number
    volatility: number
    trend: 'rising' | 'falling' | 'stable'
    momentum: number
    support: number
    resistance: number
  }
  
  // Market Sentiment
  marketSentiment: {
    confidence: number
    optimism: number
    pessimism: number
    fear: number
    greed: number
    overall: 'bullish' | 'bearish' | 'neutral'
  }
  
  // Economic Cycles
  economicCycle: {
    phase: 'expansion' | 'peak' | 'contraction' | 'trough'
    duration: number
    strength: number
    impact: number
    nextPhase: string
    estimatedDuration: number
  }
}

// ============================================================================
// EVENT SYSTEM TYPES
// ============================================================================

export interface GameEvent {
  id: string
  type: EventType
  title: string
  description: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  category: EventCategory
  timestamp: number
  duration: number
  affectedEntities: string[]
  consequences: EventConsequence[]
  choices?: EventChoice[]
  requirements?: EventRequirement[]
  probability: number
  cooldown: number
  lastOccurrence?: number
}

export type EventType = 
  | 'random' | 'scheduled' | 'triggered' | 'chain' | 'crisis' | 'opportunity'
  | 'market' | 'social' | 'career' | 'health' | 'family' | 'financial'
  | 'sport' | 'media' | 'political' | 'environmental' | 'technological'

export type EventCategory = 
  | 'positive' | 'negative' | 'neutral' | 'mixed' | 'transformative'

export interface EventConsequence {
  type: 'stat_change' | 'relationship_change' | 'financial_change' | 'career_change'
  target: string
  value: number
  duration: number
  description: string
}

export interface EventChoice {
  id: string
  text: string
  consequences: EventConsequence[]
  requirements: EventRequirement[]
  probability: number
  cost: number
  timeRequired: number
}

export interface EventRequirement {
  type: 'skill' | 'relationship' | 'financial' | 'career' | 'reputation'
  target: string
  value: number
  operator: 'gte' | 'lte' | 'eq' | 'ne'
}

// ============================================================================
// AI DECISION MAKING TYPES
// ============================================================================

export interface AIDecision {
  id: string
  context: DecisionContext
  options: DecisionOption[]
  selectedOption?: string
  reasoning: string
  confidence: number
  timestamp: number
  outcome?: DecisionOutcome
}

export interface DecisionContext {
  situation: string
  urgency: 'low' | 'medium' | 'high' | 'critical'
  complexity: 'simple' | 'moderate' | 'complex' | 'very_complex'
  timePressure: number
  availableResources: string[]
  constraints: string[]
  goals: string[]
}

export interface DecisionOption {
  id: string
  text: string
  probability: number
  expectedValue: number
  risk: number
  cost: number
  timeRequired: number
  consequences: DecisionConsequence[]
  requirements: DecisionRequirement[]
}

export interface DecisionConsequence {
  type: string
  target: string
  value: number
  probability: number
  description: string
}

export interface DecisionRequirement {
  type: string
  target: string
  value: number
  operator: string
}

export interface DecisionOutcome {
  success: boolean
  actualValue: number
  actualConsequences: DecisionConsequence[]
  learning: string[]
  confidenceAdjustment: number
}

// ============================================================================
// CAREER PROGRESSION TYPES
// ============================================================================

export interface CareerProgression {
  // Skill Development
  skillTrees: {
    technical: SkillTree
    mental: SkillTree
    physical: SkillTree
    social: SkillTree
    leadership: SkillTree
    creativity: SkillTree
  }
  
  // Career Paths
  careerPaths: {
    current: CareerPath
    available: CareerPath[]
    requirements: CareerRequirement[]
    benefits: CareerBenefit[]
  }
  
  // Achievements and Records
  achievements: {
    unlocked: Achievement[]
    available: Achievement[]
    progress: AchievementProgress[]
    rewards: AchievementReward[]
  }
  
  // Legacy Building
  legacy: {
    influence: number
    disciples: string[]
    impact: LegacyImpact
    reputation: LegacyReputation
    contributions: LegacyContribution[]
  }
}

export interface SkillTree {
  name: string
  description: string
  skills: Skill[]
  maxLevel: number
  currentLevel: number
  experience: number
  nextLevel: number
  branches: SkillBranch[]
}

export interface Skill {
  id: string
  name: string
  description: string
  level: number
  maxLevel: number
  experience: number
  nextLevel: number
  effects: SkillEffect[]
  requirements: SkillRequirement[]
}

export interface SkillEffect {
  type: string
  target: string
  value: number
  description: string
}

export interface SkillRequirement {
  type: string
  target: string
  value: number
  operator: string
}

export interface SkillBranch {
  name: string
  description: string
  skills: Skill[]
  requirements: SkillRequirement[]
  benefits: SkillBenefit[]
}

export interface SkillBenefit {
  type: string
  description: string
  value: number
}

export interface CareerPath {
  id: string
  name: string
  description: string
  level: number
  maxLevel: number
  requirements: CareerRequirement[]
  benefits: CareerBenefit[]
  progression: CareerProgressionStep[]
}

export interface CareerRequirement {
  type: string
  target: string
  value: number
  operator: string
}

export interface CareerBenefit {
  type: string
  description: string
  value: number
}

export interface CareerProgressionStep {
  level: number
  title: string
  description: string
  requirements: CareerRequirement[]
  benefits: CareerBenefit[]
  challenges: CareerChallenge[]
}

export interface CareerChallenge {
  id: string
  title: string
  description: string
  difficulty: number
  rewards: CareerReward[]
  consequences: CareerConsequence[]
}

export interface CareerReward {
  type: string
  description: string
  value: number
}

export interface CareerConsequence {
  type: string
  description: string
  value: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  category: string
  difficulty: number
  progress: number
  maxProgress: number
  unlocked: boolean
  unlockedDate?: number
  rewards: AchievementReward[]
}

export interface AchievementProgress {
  achievementId: string
  current: number
  max: number
  percentage: number
  remaining: number
}

export interface AchievementReward {
  type: string
  description: string
  value: number
}

export interface LegacyImpact {
  level: number
  description: string
  reach: number
  duration: number
  influence: number
}

export interface LegacyReputation {
  overall: number
  categories: Record<string, number>
  trends: Record<string, string>
  highlights: string[]
  controversies: string[]
}

export interface LegacyContribution {
  type: string
  title: string
  description: string
  impact: number
  date: number
  recognition: string[]
}
