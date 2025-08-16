export type SeasonMilestone = 'pre-season' | 'mid-season' | 'playoffs' | 'championship' | 'off-season';

export interface DreamWorldGameState {
  careerProgress: number; // 0-100
  seasonMilestone: SeasonMilestone;
  storyProgression: number; // 0-100 (KPI)
  playerImmersion: number; // 0-100 (KPI)
  branchingCompletion: number; // 0-100 (KPI)
  lastPlayerChoice: string | null;
  dreamWorldAccess: number; // 0-100 (how much access to dream world)
  lucidityLevel: number; // 0-100 (player's dream control)
}

export interface Choice {
  text: string;
  consequence: string;
  dreamImpact?: number; // How much this choice affects dream world
  storyBranch?: string; // Which story branch this leads to
}

export type EventType = 'STORY_BEAT' | 'DREAM_SEQUENCE' | 'CHOICE_POINT' | 'HIDDEN_CHALLENGE' | 'DREAM_MERGE' | 'REALITY_SHIFT';

export interface DreamData {
  type: 'flashback' | 'lucid_path' | 'nightmare' | 'dream_fight' | 'time_travel' | 'shared_dream' | 'prophetic_vision';
  mood: string;
  symbolism: string;
  intensity: number; // 0-100
  duration: number; // minutes
  participants: string[]; // NPCs involved
}

export interface StoryEvent {
  eventType: EventType;
  title: string;
  description: string;
  choices?: Choice[];
  dreamData?: DreamData;
  realWorldImpact?: {
    careerProgress: number;
    mentalHealth: number;
    relationships: number;
    skills: number;
  };
}

export interface LogEntry {
  id: number;
  type: 'event' | 'choice' | 'dream' | 'reality_shift';
  title: string;
  description: string;
  timestamp: Date;
  dreamWorldInfluence?: number;
}

// Enhanced Dream Types for NPCs
export interface Dream {
  id: string
  type: DreamType
  theme: string
  intensity: number // 0-100
  lucidityRequired: number // 0-100
  duration: number // minutes
  emotionalTone: string
  environment: DreamEnvironment
  narrative: DreamNarrative
  participants: string[]
  surrealElements: string[]
  createdAt: Date
  endedAt?: Date
}

export type DreamType = 
  | 'flashback' 
  | 'prophetic' 
  | 'processing' 
  | 'escapist' 
  | 'nightmare' 
  | 'lucid' 
  | 'shared'
  | 'lucid_path'
  | 'dream_fight'
  | 'time_travel'
  | 'prophetic_vision'

export interface DreamEnvironment {
  location: string
  weather: string
  lighting: string
  atmosphere: string
  surrealElements: string[]
}

export interface DreamNarrative {
  mainStory: string
  subplots: string[]
  recurringThemes: string[]
  emotionalArcs: string[]
}

export interface DreamMemory {
  id: string
  dreamId: string
  content: string
  clarity: number // 0-100
  significance: number // 0-100
  emotionalImpact: number // -100 to 100
  timestamp: Date
  recurringFrequency: number
}

export interface DreamSymbol {
  id: string
  symbol: string
  meaning: string
  emotionalWeight: number // 0-100
  personalSignificance: number // 0-100
  recurringFrequency: number
  associatedDreams: string[]
}

export interface DreamWorldState {
  isActive: boolean
  currentDream: Dream | null
  dreamIntensity: number // 0-100
  lucidityLevel: number // 0-100 (how aware the NPC is that they're dreaming)
  dreamMemories: DreamMemory[]
  dreamSymbols: DreamSymbol[]
  dreamWorldAccess: number // 0-100
  realityStability: number // 0-100 (how stable the boundary between dream and reality is)
}

export interface DreamInfluence {
  dreamFrequency: number // 0-100
  dreamIntensity: number // 0-100
  lucidDreaming: number // 0-100
  dreamSharing: number // 0-100
  propheticDreams: number // 0-100
  realityBending: number // 0-100
}

export interface DreamWorldKPIs {
  totalDreams: number
  averageDreamIntensity: number
  lucidDreamRate: number
  dreamSharingRate: number
  propheticAccuracy: number
  realityStabilityScore: number
  playerImmersionLevel: number
  storyBranchingDepth: number
}

export interface DreamWorldConfig {
  maxDreamIntensity: number
  minLucidityForControl: number
  dreamSharingEnabled: boolean
  propheticDreamsEnabled: boolean
  realityBendingEnabled: boolean
  aiNarrativeEnabled: boolean
  geminiApiKey?: string
}

export interface DreamWorldRequest {
  userId: string
  npcId?: string
  dreamType?: DreamType
  intensity?: number
  duration?: number
  participants?: string[]
  customElements?: string[]
}

export interface DreamWorldResponse {
  success: boolean
  dream?: Dream
  storyEvent?: StoryEvent
  kpis?: DreamWorldKPIs
  error?: string
}
