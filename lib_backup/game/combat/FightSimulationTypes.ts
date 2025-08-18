export interface Fighter {
  id: string
  name: string
  nickname?: string
  weightClass: WeightClass
  record: {
    wins: number
    losses: number
    draws: number
    knockouts: number
    tkos: number
  }
  attributes: {
    power: number // 1-100
    speed: number // 1-100
    stamina: number // 1-100
    defense: number // 1-100
    technique: number // 1-100
    chin: number // 1-100
    determination: number // 1-100
    aggression: number // 1-100
    composure: number // 1-100
    ringIQ: number // 1-100
    footwork: number // 1-100
    headMovement: number // 1-100
  }
  fightingStyle: FightingStyle
  signatureMoves: string[]
  currentCondition: {
    health: number
    energy: number
    cuts: number
    swelling: number
    stamina: number
    morale: number
    confidence: number
  }
  aiPersonality: {
    aggression: number // 0-100
    patience: number // 0-100
    adaptability: number // 0-100
    riskTolerance: number // 0-100
    cornerAdviceReceptiveness: number // 0-100
  }
}

export type WeightClass = 
  | "Heavyweight" | "Light Heavyweight" | "Super Middleweight" | "Middleweight"
  | "Super Welterweight" | "Welterweight" | "Super Lightweight" | "Lightweight"
  | "Super Featherweight" | "Featherweight" | "Super Bantamweight" | "Bantamweight"
  | "Super Flyweight" | "Flyweight" | "Light Flyweight" | "Minimumweight"

export type FightingStyle = 
  | "Boxer-Puncher" | "Swarm" | "Out-Boxer" | "Brawler" | "Counter-Puncher" 
  | "Southpaw" | "Slick" | "Power" | "Volume" | "Technical"

export interface FightSettings {
  rounds: number
  roundTime: number // seconds
  weightClass: WeightClass
  rules: {
    allowLowBlows: boolean
    allowClinching: boolean
    knockdownCount: number
    standing8Count: boolean
    threeKnockdownRule: boolean
  }
  venue: {
    name: string
    crowdSize: number
    homeAdvantage?: string // fighter ID
  }
  // JGP Hype Engine settings
  hypeSettings: {
    eventSize: "Local" | "Regional" | "National" | "International" | "World Championship"
    controversyLevel: "Clean" | "Minor Controversy" | "Major Controversy" | "Scandal" | "Career-Ending"
    mediaFocus: "Sports" | "Entertainment" | "Drama" | "Scandal" | "Inspiration"
  }
}

export interface FightSimulation {
  id: string
  fighterA: Fighter
  fighterB: Fighter
  settings: FightSettings
  currentRound: number
  roundTime: number
  status: "pre-fight" | "in-progress" | "between-rounds" | "finished"
  winner?: string
  result?: FightResult
  roundResults: RoundResult[]
  statistics: FightStatistics
  crowdExcitement: number
  commentary: string[]
  // JGP Hype Engine integration
  mediaFallout?: MediaFallout
}

export type FightResult = "KO" | "TKO" | "UD" | "MD" | "SD" | "DQ" | "NC" | "Draw"

export interface RoundResult {
  round: number
  fighterAScore: number
  fighterBScore: number
  fighterAPunches: PunchStats
  fighterBPunches: PunchStats
  knockdowns: Knockdown[]
  highlights: string[]
  cornerAdvice: {
    fighterA: CornerAdvice
    fighterB: CornerAdvice
  }
  strategyChanges: StrategyChange[]
  crowdReaction: number
  roundCommentary: string[]
}

export interface PunchStats {
  jabs: { thrown: number; landed: number; damage: number }
  hooks: { thrown: number; landed: number; damage: number }
  uppercuts: { thrown: number; landed: number; damage: number }
  bodyShots: { thrown: number; landed: number; damage: number }
  powerShots: { thrown: number; landed: number; damage: number }
  total: { thrown: number; landed: number; damage: number }
  accuracy: number
}

export interface Knockdown {
  fighterId: string
  round: number
  time: number
  severity: "flash" | "light" | "heavy"
  recoveryTime: number
  wasStanding8Count: boolean
}

export interface CornerAdvice {
  strategy: string
  focus: string
  adjustments: string[]
  morale: number
  confidence: number
}

export interface StrategyChange {
  fighterId: string
  round: number
  oldStrategy: string
  newStrategy: string
  reason: string
  effectiveness: number
}

export interface FightStatistics {
  totalPunches: { [fighterId: string]: PunchStats }
  roundsWon: { [fighterId: string]: number }
  totalDamage: { [fighterId: string]: number }
  staminaLoss: { [fighterId: string]: number }
  accuracy: { [fighterId: string]: number }
  powerRating: { [fighterId: string]: number }
  defenseRating: { [fighterId: string]: number }
  crowdExcitement: number
}

export interface RoundSimulation {
  roundNumber: number
  fighterAActions: FighterAction[]
  fighterBActions: FighterAction[]
  exchanges: Exchange[]
  roundResult: RoundResult
}

export interface FighterAction {
  type: "punch" | "defend" | "move" | "counter" | "rest"
  target: "head" | "body" | "miss"
  power: number
  accuracy: number
  timing: number
  success: boolean
  damage?: number
  effect?: string
}

export interface Exchange {
  time: number
  fighterAAction: FighterAction
  fighterBAction: FighterAction
  winner?: string
  highlight: string
}

export interface FightReport {
  fightId: string
  summary: string
  keyMoments: string[]
  statistics: FightStatistics
  analysis: {
    fighterAStrengths: string[]
    fighterAWeaknesses: string[]
    fighterBStrengths: string[]
    fighterBWeaknesses: string[]
    turningPoint: string
    crowdReaction: string
  }
  recommendations: string[]
  // JGP Hype Engine integration
  mediaFallout?: MediaFallout
}

export interface CornerAdviceSystem {
  analyzeRound(roundResult: RoundResult, fighter: Fighter): CornerAdvice
  suggestStrategy(fighter: Fighter, opponent: Fighter, roundNumber: number): string
  adjustMorale(fighter: Fighter, roundResult: RoundResult): number
}

export interface AIFightTactics {
  selectAction(fighter: Fighter, opponent: Fighter, roundNumber: number): FighterAction
  adaptStrategy(fighter: Fighter, roundResult: RoundResult): StrategyChange
  cornerAdvice(fighter: Fighter, roundResult: RoundResult): CornerAdvice
}

// JGP Hype Engine Types
export interface SocialPost {
  username: string
  post: string
  sentiment: 'positive' | 'negative' | 'neutral'
}

export interface HypeKPIs {
  reputationChange: number
  ppvInterestScore: number
  socialReachMultiplier: number
  scandalImpactScore: number
}

export interface MediaFallout {
  headlines: string[]
  socialMediaBuzz: SocialPost[]
  pressConferenceSnippet: string
  scandalNarrative: string
  kpis: HypeKPIs
  generatedAt: Date
}

export interface HypeEngineInput {
  fighterA: string
  fighterB: string
  winner: 'fighterA' | 'fighterB' | 'draw'
  outcome: string
  eventSize: string
  controversyLevel: string
  fightDetails?: {
    rounds: number
    knockdowns: number
    crowdExcitement: number
    result: FightResult
  }
}

export interface IntegratedFightResult {
  fightSimulation: FightSimulation
  mediaFallout: MediaFallout
  combinedKPIs: {
    fightQuality: number
    mediaImpact: number
    overallRating: number
  }
}

// Advanced Boxing Simulation Mechanics - New Types

export interface Cutman {
  id: string
  name: string
  quality: number // 1-100
  reputation: "Unknown" | "Respected" | "Elite" | "Legendary"
  specialties: CutmanSpecialty[]
  experience: number // years
  cost: number // per fight
  availability: boolean
}

export type CutmanSpecialty = 
  | "Eye Cuts" | "Brow Cuts" | "Lip Cuts" | "Nose Bleeds" 
  | "Swelling Reduction" | "Quick Recovery" | "Prevention"

export interface Referee {
  id: string
  name: string
  riskTolerance: "Cautious" | "Neutral" | "Warrior-Friendly"
  foulTolerance: "Strict" | "Moderate" | "Lenient"
  stoppageTendency: number // 1-100 (higher = more likely to stop fights)
  experience: number // years
  reputation: "Controversial" | "Respected" | "Elite"
  homeRegion?: string
}

export interface SanctioningBody {
  id: string
  name: "WBA" | "WBC" | "IBF" | "WBO" | "IBO" | "The Ring"
  politics: SanctioningBodyPolitics
  titleRules: TitleRules
  mandatoryChallengerRules: MandatoryRules
  unificationPolicies: UnificationPolicies
  reputation: number // 1-100
}

export interface SanctioningBodyPolitics {
  corruptionLevel: number // 1-100
  favoritism: string[] // fighter IDs
  titleInflation: boolean
  multipleBelts: boolean
  silverTitles: boolean
  interimBelts: boolean
}

export interface TitleRules {
  mandatoryDefenseFrequency: number // months
  voluntaryDefenseLimit: number
  unificationRequirements: string[]
  strippingConditions: string[]
}

export interface MandatoryRules {
  strictness: "Very Strict" | "Strict" | "Moderate" | "Lenient"
  enforcementRate: number // 1-100
  exceptions: string[]
}

export interface UnificationPolicies {
  allowUnifications: boolean
  requirements: string[]
  restrictions: string[]
  mandatoryDefense: boolean
}

export interface DrugTesting {
  organization: "VADA" | "UKAD" | "USADA" | "Local Commission"
  frequency: "Pre-Fight Only" | "Random" | "Continuous"
  testingWindow: number // days before fight
  consequences: DrugTestConsequences
  fighterProfile: FighterDrugProfile
}

export interface DrugTestConsequences {
  purseFine: number // percentage
  titleStripping: boolean
  suspension: number // months
  reputationDamage: number // 1-100
  legalAction: boolean
}

export interface FighterDrugProfile {
  isClean: boolean
  riskLevel: "Low" | "Medium" | "High"
  previousViolations: number
  suspicionLevel: number // 1-100
  hiddenTraits: string[]
}

export interface LateReplacement {
  originalFighter: Fighter
  replacementFighter: Fighter
  preparationTime: number // days
  weightClassMatch: boolean
  skillGap: number // 1-100
  underdogBonus: number // morale/confidence boost
  mismatchRisk: "Low" | "Medium" | "High"
}

export interface UndercardEconomics {
  isUndercard: boolean
  expectedLoss: number
  starBuildingPotential: number // 1-100
  regionalImpact: number // 1-100
  broadcastTime: number // minutes
  promoterDilemma: "Pad Card" | "Cut Costs" | "Balanced"
}

export interface TravelFatigue {
  timezoneDifference: number // hours
  daysInLocation: number
  acclimationTime: number // days needed
  statDebuffs: {
    endurance: number
    focus: number
    reactionTime: number
    morale: number
  }
  recoveryRate: number // per day
}

export interface WeighInDrama {
  fighterAWeight: number
  fighterBWeight: number
  weightLimit: number
  weightClass: WeightClass
  consequences: WeighInConsequences
  mediaReaction: string[]
  fightStatus: "Proceeds" | "Cancelled" | "Modified"
}

export interface WeighInConsequences {
  pursePenalty: number // percentage
  titleStripping: boolean
  moraleImpact: number // -100 to 100
  opponentTension: number // 1-100
  mediaBlowback: number // 1-100
}

export interface RingWalkTheatrics {
  fighterA: RingWalkDetails
  fighterB: RingWalkDetails
  crowdHype: number // 1-100
  hometownAdvantage: number // 1-100
  introMusic: string
  walkoutStunts: string[]
  firstRoundPerformance: number // modifier
}

export interface RingWalkDetails {
  fighterId: string
  hometown: string
  introMusic: string
  walkoutStyle: "Simple" | "Dramatic" | "Controversial" | "Inspirational"
  crowdReaction: number // 1-100
  confidenceBoost: number // -100 to 100
}

export interface CornerTowelLogic {
  trainer: Trainer
  fighterCondition: FighterCondition
  roundNumber: number
  fightContext: FightContext
  decision: "Continue" | "Consider Stopping" | "Throw Towel"
  reasoning: string[]
}

export interface Trainer {
  id: string
  name: string
  personality: TrainerPersonality
  experience: number // years
  relationshipWithFighter: "New" | "Established" | "Long-term" | "Family"
  reputation: "Cautious" | "Balanced" | "Warrior" | "Controversial"
}

export type TrainerPersonality = 
  | "Cautious" | "Loyalist" | "Warrior Mentality" | "Analytical" 
  | "Emotional" | "Stubborn" | "Adaptive"

export interface FighterCondition {
  health: number
  cuts: number
  swelling: number
  stamina: number
  consciousness: number // 1-100
  abilityToContinue: boolean
  riskLevel: "Low" | "Medium" | "High" | "Critical"
}

export interface FightContext {
  roundNumber: number
  totalRounds: number
  scorecards: number[] // current scores
  knockdowns: number
  crowdReaction: number
  titleFight: boolean
  personalGrudge: boolean
}

// Enhanced Fight Settings with new mechanics
export interface EnhancedFightSettings extends FightSettings {
  cutman: {
    fighterA: Cutman
    fighterB: Cutman
  }
  referee: Referee
  sanctioningBody?: SanctioningBody
  drugTesting?: DrugTesting
  lateReplacement?: LateReplacement
  undercardEconomics?: UndercardEconomics
  travelFatigue?: {
    fighterA: TravelFatigue
    fighterB: TravelFatigue
  }
  weighInDrama?: WeighInDrama
  ringWalkTheatrics?: RingWalkTheatrics
  cornerTowelLogic?: {
    fighterA: CornerTowelLogic
    fighterB: CornerTowelLogic
  }
}

// Enhanced Fight Simulation with new mechanics
export interface EnhancedFightSimulation extends FightSimulation {
  settings: EnhancedFightSettings
  cutmanEffectiveness: {
    fighterA: number
    fighterB: number
  }
  refereeDecisions: RefereeDecision[]
  sanctioningBodyInfluence: SanctioningBodyInfluence
  drugTestingResults?: DrugTestResult
  lateReplacementImpact: LateReplacementImpact
  undercardEconomics: UndercardEconomics
  travelFatigueImpact: {
    fighterA: TravelFatigueImpact
    fighterB: TravelFatigueImpact
  }
  weighInDramaImpact: WeighInDramaImpact
  ringWalkImpact: RingWalkImpact
  cornerTowelDecisions: CornerTowelDecision[]
}

export interface RefereeDecision {
  round: number
  time: number
  decision: "Warning" | "Point Deduction" | "Fight Stoppage" | "No Action"
  reason: string
  fighterAffected?: string
  impact: number // 1-100
}

export interface SanctioningBodyInfluence {
  titleImplications: string[]
  mandatoryChallenger: string[]
  unificationPossibility: boolean
  politicalPressure: number // 1-100
  mediaScrutiny: number // 1-100
}

export interface DrugTestResult {
  fighterId: string
  testDate: Date
  result: "Clean" | "Failed" | "Suspicious"
  substance?: string
  consequences: DrugTestConsequences
  mediaReaction: string[]
}

export interface LateReplacementImpact {
  skillGapEffect: number // -100 to 100
  preparationTimeEffect: number // -100 to 100
  underdogMorale: number // 1-100
  mismatchRisk: "Low" | "Medium" | "High"
  fightQuality: number // 1-100
}

export interface TravelFatigueImpact {
  statReductions: {
    endurance: number
    focus: number
    reactionTime: number
    morale: number
  }
  acclimationProgress: number // 1-100
  recoveryRate: number
}

export interface WeighInDramaImpact {
  pursePenalties: {
    fighterA: number
    fighterB: number
  }
  moraleEffects: {
    fighterA: number
    fighterB: number
  }
  fightModifications: string[]
  mediaFallout: string[]
}

export interface RingWalkImpact {
  crowdHype: number
  firstRoundPerformance: {
    fighterA: number
    fighterB: number
  }
  hometownAdvantage: number
  confidenceEffects: {
    fighterA: number
    fighterB: number
  }
}

export interface CornerTowelDecision {
  round: number
  time: number
  trainerId: string
  decision: "Continue" | "Throw Towel" | "Consider Stopping"
  reasoning: string[]
  fighterCondition: FighterCondition
  fightContext: FightContext
}
