import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"
import type { GameNPC, NPCPersonality, NPCMemory, NPCRelationship, NPCGoal } from "./NPCData"

export interface DreamWorldState {
  isActive: boolean
  currentDream: Dream | null
  dreamIntensity: number // 0-100
  lucidityLevel: number // 0-100 (how aware the NPC is that they're dreaming)
  dreamMemories: DreamMemory[]
  dreamSymbols: DreamSymbol[]
}

export interface Dream {
  id: string
  type: DreamType
  theme: string
  intensity: number
  participants: string[]
  environment: DreamEnvironment
  narrative: DreamNarrative
  emotionalTone: EmotionalTone
  duration: number // in game minutes
  lucidityRequired: number
}

export type DreamType = 
  | "flashback" | "prophetic" | "processing" | "escapist" | "nightmare" | "lucid" | "shared"

export interface DreamEnvironment {
  location: string
  atmosphere: string
  lighting: string
  weather: string
  surrealElements: string[]
}

export interface DreamNarrative {
  mainStory: string
  subplots: string[]
  conflicts: string[]
  resolutions: string[]
  recurringThemes: string[]
}

export type EmotionalTone = 
  | "peaceful" | "anxious" | "excited" | "melancholic" | "furious" | "joyful" | "terrified" | "nostalgic"

export interface DreamMemory {
  id: string
  dreamId: string
  content: string
  emotionalImpact: number // -10 to +10
  clarity: number // 0-100
  significance: number // 0-100
  timestamp: number
  relatedMemories: string[]
  dreamSymbols: string[]
}

export interface DreamSymbol {
  id: string
  symbol: string
  meaning: string
  emotionalWeight: number
  personalSignificance: number
  culturalContext: string
  recurringFrequency: number
}

export interface AINPCBehavior {
  personality: NPCPersonality
  currentMood: number // -10 to +10
  emotionalState: EmotionalState
  socialEnergy: number // 0-100
  decisionMaking: DecisionMakingStyle
  memoryInfluence: MemoryInfluence
  dreamInfluence: DreamInfluence
}

export interface EmotionalState {
  primary: string
  secondary: string
  intensity: number // 0-100
  stability: number // 0-100
  triggers: string[]
  copingMechanisms: string[]
}

export type DecisionMakingStyle = 
  | "logical" | "emotional" | "intuitive" | "impulsive" | "cautious" | "risk-taking"

export interface MemoryInfluence {
  shortTerm: number // 0-100
  longTerm: number // 0-100
  emotionalBias: number // -10 to +10
  selectiveRecall: string[]
  repressedMemories: string[]
}

export interface DreamInfluence {
  dreamFrequency: number // 0-100
  dreamIntensity: number // 0-100
  lucidDreaming: number // 0-100
  dreamSharing: number // 0-100
  propheticDreams: number // 0-100
}

export class AdvancedNPCManager extends EventEmitter {
  private gameEngine: GameEngine
  private npcs: Map<string, GameNPC> = new Map()
  private dreamWorlds: Map<string, DreamWorldState> = new Map()
  private aiBehaviors: Map<string, AINPCBehavior> = new Map()
  private dreamDatabase: Dream[] = []
  private symbolDatabase: DreamSymbol[] = []
  private emotionalTriggers: Map<string, EmotionalTrigger[]> = new Map()

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  async initialize(): Promise<void> {
    console.log("🧠 Initializing Advanced NPC Manager...")
    await this.loadNPCs()
    await this.initializeDreamWorlds()
    await this.initializeAIBehaviors()
  }

  private async loadNPCs(): Promise<void> {
    // Load NPCs from the existing database
    const npcData = await this.gameEngine.getDialogueManager().getNPCDatabase()
    npcData.forEach(npc => {
      this.npcs.set(npc.id, npc)
      this.initializeNPC(npc)
    })
  }

  private initializeNPC(npc: GameNPC): void {
    // Initialize dream world state
    const dreamWorld: DreamWorldState = {
      isActive: false,
      currentDream: null,
      dreamIntensity: Math.random() * 50 + 25, // 25-75
      lucidityLevel: Math.random() * 30, // 0-30
      dreamMemories: [],
      dreamSymbols: []
    }
    this.dreamWorlds.set(npc.id, dreamWorld)

    // Initialize AI behavior
    const aiBehavior: AINPCBehavior = {
      personality: npc.personality,
      currentMood: Math.random() * 20 - 10, // -10 to +10
      emotionalState: this.generateEmotionalState(npc.personality),
      socialEnergy: Math.random() * 100,
      decisionMaking: this.determineDecisionStyle(npc.personality),
      memoryInfluence: this.generateMemoryInfluence(npc.personality),
      dreamInfluence: this.generateDreamInfluence(npc.personality)
    }
    this.aiBehaviors.set(npc.id, aiBehavior)
  }

  private generateEmotionalState(personality: NPCPersonality): EmotionalState {
    const emotionalTraits = []
    if (personality.neuroticism > 70) emotionalTraits.push("anxious", "volatile")
    if (personality.extraversion > 70) emotionalTraits.push("excited", "enthusiastic")
    if (personality.agreeableness > 70) emotionalTraits.push("peaceful", "content")
    if (personality.conscientiousness > 70) emotionalTraits.push("focused", "determined")

    return {
      primary: emotionalTraits[0] || "neutral",
      secondary: emotionalTraits[1] || "calm",
      intensity: Math.random() * 100,
      stability: Math.max(0, 100 - personality.neuroticism),
      triggers: this.generateEmotionalTriggers(personality),
      copingMechanisms: this.generateCopingMechanisms(personality)
    }
  }

  private determineDecisionStyle(personality: NPCPersonality): DecisionMakingStyle {
    if (personality.conscientiousness > 80) return "logical"
    if (personality.neuroticism > 70) return "cautious"
    if (personality.extraversion > 80) return "impulsive"
    if (personality.openness > 80) return "intuitive"
    if (personality.agreeableness > 80) return "emotional"
    return "logical"
  }

  private generateMemoryInfluence(personality: NPCPersonality): MemoryInfluence {
    return {
      shortTerm: Math.random() * 100,
      longTerm: Math.random() * 100,
      emotionalBias: (personality.neuroticism - 50) / 10, // -5 to +5
      selectiveRecall: [],
      repressedMemories: []
    }
  }

  private generateDreamInfluence(personality: NPCPersonality): DreamInfluence {
    return {
      dreamFrequency: Math.random() * 100,
      dreamIntensity: Math.random() * 100,
      lucidDreaming: Math.random() * 100,
      dreamSharing: personality.extraversion * 0.8 + personality.openness * 0.2,
      propheticDreams: Math.random() * 30
    }
  }

  private generateEmotionalTriggers(personality: NPCPersonality): string[] {
    const triggers = []
    if (personality.neuroticism > 70) triggers.push("criticism", "failure", "uncertainty")
    if (personality.extraversion > 70) triggers.push("isolation", "boredom", "rejection")
    if (personality.agreeableness > 70) triggers.push("conflict", "dishonesty", "injustice")
    if (personality.conscientiousness > 70) triggers.push("disorganization", "deadlines", "imperfection")
    return triggers
  }

  private generateCopingMechanisms(personality: NPCPersonality): string[] {
    const mechanisms = []
    if (personality.neuroticism > 70) mechanisms.push("meditation", "exercise", "social_support")
    if (personality.extraversion > 70) mechanisms.push("socializing", "physical_activity", "creative_expression")
    if (personality.agreeableness > 70) mechanisms.push("talking_it_out", "helping_others", "forgiveness")
    if (personality.conscientiousness > 70) mechanisms.push("planning", "organization", "goal_setting")
    return mechanisms
  }

  private async initializeDreamWorlds(): Promise<void> {
    // Initialize dream worlds for all NPCs
    for (const [npcId, npc] of this.npcs) {
      const dreamWorld = this.dreamWorlds.get(npcId)
      if (dreamWorld) {
        await this.generateDreamSequence(npcId)
      }
    }
  }

  private async initializeAIBehaviors(): Promise<void> {
    // Set up AI behavior patterns
    for (const [npcId, behavior] of this.aiBehaviors) {
      this.setupBehaviorPatterns(npcId, behavior)
    }
  }

  private setupBehaviorPatterns(npcId: string, behavior: AINPCBehavior): void {
    // Set up periodic behavior updates
    setInterval(() => {
      this.updateNPCBehavior(npcId)
    }, 30000) // Update every 30 seconds

    // Set up emotional state changes
    setInterval(() => {
      this.updateEmotionalState(npcId)
    }, 60000) // Update every minute

    // Set up dream world interactions
    setInterval(() => {
      this.processDreamWorld(npcId)
    }, 120000) // Process every 2 minutes
  }

  // Public API methods
  getNPCBehavior(npcId: string): AINPCBehavior | null {
    return this.aiBehaviors.get(npcId) || null
  }

  getDreamWorld(npcId: string): DreamWorldState | null {
    return this.dreamWorlds.get(npcId) || null
  }

  getCurrentDream(npcId: string): Dream | null {
    const dreamWorld = this.dreamWorlds.get(npcId)
    return dreamWorld?.currentDream || null
  }

  forceDreamState(npcId: string, dreamType?: DreamType): boolean {
    const dreamWorld = this.dreamWorlds.get(npcId)
    if (!dreamWorld) return false

    this.enterDreamState(npcId)
    if (dreamType) {
      // Override dream type
      const behavior = this.aiBehaviors.get(npcId)
      if (behavior) {
        this.generateDreamSequence(npcId)
      }
    }
    return true
  }

  shareDream(npcIdA: string, npcIdB: string): boolean {
    const dreamWorldA = this.dreamWorlds.get(npcIdA)
    const dreamWorldB = this.dreamWorlds.get(npcIdB)
    
    if (!dreamWorldA || !dreamWorldB) return false

    // Create shared dream
    const sharedDream: Dream = {
      id: `shared_dream_${Date.now()}`,
      type: "shared",
      theme: "connection",
      intensity: (dreamWorldA.dreamIntensity + dreamWorldB.dreamIntensity) / 2,
      participants: [npcIdA, npcIdB],
      environment: {
        location: "shared_space",
        atmosphere: "connected",
        lighting: "harmonious",
        weather: "perfect",
        surrealElements: ["shared_consciousness", "empathic_bond"]
      },
      narrative: {
        mainStory: "Two minds meet in a shared dream space",
        subplots: ["Understanding each other", "Sharing experiences", "Building connection"],
        conflicts: ["Different perspectives", "Emotional barriers", "Communication challenges"],
        resolutions: ["Mutual understanding", "Deeper connection", "Shared growth"],
        recurringThemes: ["Connection", "Understanding", "Unity"]
      },
      emotionalTone: "peaceful",
      duration: 60,
      lucidityRequired: Math.min(dreamWorldA.lucidityLevel, dreamWorldB.lucidityLevel)
    }

    dreamWorldA.isActive = true
    dreamWorldA.currentDream = sharedDream
    dreamWorldB.isActive = true
    dreamWorldB.currentDream = sharedDream

    this.emit("sharedDreamCreated", { npcIdA, npcIdB, dream: sharedDream })
    return true
  }

  // Memory and relationship management
  addMemory(npcId: string, memory: NPCMemory): void {
    const npc = this.npcs.get(npcId)
    if (!npc) return

    npc.memories.push(memory)
    
    // Check if memory should trigger a dream
    if (Math.abs(memory.emotionalWeight) > 7) {
      const behavior = this.aiBehaviors.get(npcId)
      if (behavior && Math.random() < 0.3) {
        this.enterDreamState(npcId)
      }
    }

    this.emit("memoryAdded", { npcId, memory })
  }

  updateRelationship(npcId: string, targetId: string, change: number): void {
    const npc = this.npcs.get(npcId)
    if (!npc) return

    const relationship = npc.relationships.get(targetId)
    if (relationship) {
      relationship.relationship = Math.max(0, Math.min(100, relationship.relationship + change))
      
      // Check if relationship change should trigger dream
      if (Math.abs(change) > 10) {
        const behavior = this.aiBehaviors.get(npcId)
        if (behavior && Math.random() < 0.4) {
          this.enterDreamState(npcId)
        }
      }
    }

    this.emit("relationshipUpdated", { npcId, targetId, change })
  }

  // Cleanup
  destroy(): void {
    // Clear all intervals and clean up resources
    this.emit("managerDestroyed")
  }
}

// Emotional trigger system
export interface EmotionalTrigger {
  id: string
  type: "event" | "memory" | "interaction" | "environment"
  description: string
  emotionalImpact: number
  conditions: TriggerCondition[]
  responses: EmotionalResponse[]
}

export interface TriggerCondition {
  type: "personality_trait" | "current_mood" | "relationship_status" | "time_of_day"
  value: any
  operator: "equals" | "greater_than" | "less_than" | "contains"
}

export interface EmotionalResponse {
  type: "mood_change" | "behavior_change" | "dream_trigger" | "social_action"
  value: any
  probability: number
}
