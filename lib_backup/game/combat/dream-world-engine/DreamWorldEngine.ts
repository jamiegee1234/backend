import { EventEmitter } from 'events'
import type {
  DreamWorldGameState,
  StoryEvent,
  Choice,
  LogEntry,
  Dream,
  DreamWorldState,
  DreamMemory,
  DreamSymbol,
  DreamType,
  DreamWorldKPIs,
  DreamWorldConfig,
  DreamWorldRequest,
  DreamWorldResponse,
  DreamInfluence
} from './types'

export class DreamWorldEngine extends EventEmitter {
  private gameState: DreamWorldGameState
  private eventLog: LogEntry[] = []
  private currentEvent: StoryEvent | null = null
  private dreamWorlds: Map<string, DreamWorldState> = new Map()
  private dreamMemories: Map<string, DreamMemory[]> = new Map()
  private dreamSymbols: Map<string, DreamSymbol[]> = new Map()
  private config: DreamWorldConfig
  private isInitialized: boolean = false

  constructor(config: Partial<DreamWorldConfig> = {}) {
    super()
    
    this.config = {
      maxDreamIntensity: 100,
      minLucidityForControl: 50,
      dreamSharingEnabled: true,
      propheticDreamsEnabled: true,
      realityBendingEnabled: false,
      aiNarrativeEnabled: true,
      ...config
    }

    this.gameState = {
      careerProgress: 0,
      seasonMilestone: 'pre-season',
      storyProgression: 0,
      playerImmersion: 50,
      branchingCompletion: 0,
      lastPlayerChoice: null,
      dreamWorldAccess: 25,
      lucidityLevel: 30
    }
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return

    console.log('🌙 Initializing Dream World Engine...')
    
    try {
      // Initialize dream world states for existing NPCs
      await this.initializeDreamWorlds()
      
      // Set up event listeners
      this.setupEventListeners()
      
      this.isInitialized = true
      this.emit('dreamWorldInitialized')
      console.log('✅ Dream World Engine initialized successfully')
    } catch (error) {
      console.error('❌ Failed to initialize Dream World Engine:', error)
      throw error
    }
  }

  private async initializeDreamWorlds(): Promise<void> {
    // This would typically load from database
    // For now, we'll create some default dream worlds
    const defaultDreamWorld: DreamWorldState = {
      isActive: false,
      currentDream: null,
      dreamIntensity: 30,
      lucidityLevel: 20,
      dreamMemories: [],
      dreamSymbols: [],
      dreamWorldAccess: 25,
      realityStability: 85
    }

    // Initialize for player
    this.dreamWorlds.set('player', defaultDreamWorld)
    
    // Initialize for some default NPCs
    this.dreamWorlds.set('npc_001', { ...defaultDreamWorld, dreamIntensity: 45 })
    this.dreamWorlds.set('npc_002', { ...defaultDreamWorld, dreamIntensity: 60 })
  }

  private setupEventListeners(): void {
    // Listen for game state changes
    this.on('gameStateUpdate', this.handleGameStateUpdate.bind(this))
    
    // Listen for dream triggers
    this.on('dreamTriggered', this.handleDreamTriggered.bind(this))
    
    // Listen for reality shifts
    this.on('realityShift', this.handleRealityShift.bind(this))
  }

  // Core Dream World Management
  async triggerDream(request: DreamWorldRequest): Promise<DreamWorldResponse> {
    try {
      const { userId, npcId, dreamType, intensity = 50, duration = 30, participants = [], customElements = [] } = request

      // Validate request
      if (!userId) {
        throw new Error('User ID is required')
      }

      // Create dream
      const dream: Dream = {
        id: `dream_${Date.now()}`,
        type: dreamType || this.selectRandomDreamType(),
        theme: this.generateDreamTheme(dreamType),
        intensity: Math.min(intensity, this.config.maxDreamIntensity),
        lucidityRequired: this.calculateLucidityRequired(intensity),
        duration,
        emotionalTone: this.generateEmotionalTone(),
        environment: this.generateDreamEnvironment(customElements),
        narrative: this.generateDreamNarrative(dreamType),
        participants: participants.length > 0 ? participants : [userId],
        surrealElements: customElements.length > 0 ? customElements : this.generateSurrealElements(),
        createdAt: new Date()
      }

      // Update dream world state
      const dreamWorld = this.dreamWorlds.get(userId) || this.createDefaultDreamWorld()
      dreamWorld.currentDream = dream
      dreamWorld.isActive = true
      dreamWorld.dreamIntensity = intensity
      this.dreamWorlds.set(userId, dreamWorld)

      // Emit dream triggered event
      this.emit('dreamTriggered', { userId, dream, npcId })

      // Generate story event if AI narrative is enabled
      let storyEvent: StoryEvent | null = null
      if (this.config.aiNarrativeEnabled) {
        storyEvent = await this.generateStoryEvent(dream)
      }

      return {
        success: true,
        dream,
        storyEvent: storyEvent || undefined
      }

    } catch (error) {
      console.error('Error triggering dream:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  async shareDream(userIdA: string, userIdB: string, dreamType?: DreamType): Promise<DreamWorldResponse> {
    if (!this.config.dreamSharingEnabled) {
      return {
        success: false,
        error: 'Dream sharing is not enabled'
      }
    }

    try {
      // Create shared dream
      const sharedDream: Dream = {
        id: `shared_dream_${Date.now()}`,
        type: 'shared',
        theme: 'Shared Consciousness',
        intensity: 75,
        lucidityRequired: 60,
        duration: 45,
        emotionalTone: 'mystical',
        environment: {
          location: 'Liminal Space',
          weather: 'Ethereal Mist',
          lighting: 'Dimensional Glow',
          atmosphere: 'Connected Consciousness',
          surrealElements: ['Shared Memories', 'Emotional Resonance', 'Collective Unconscious']
        },
        narrative: {
          mainStory: 'Two minds meet in the dream realm',
          subplots: ['Memory exchange', 'Emotional bonding', 'Shared insights'],
          recurringThemes: ['Connection', 'Understanding', 'Unity'],
          emotionalArcs: ['Discovery', 'Connection', 'Transcendence']
        },
        participants: [userIdA, userIdB],
        surrealElements: ['Shared Memories', 'Emotional Resonance', 'Collective Unconscious'],
        createdAt: new Date()
      }

      // Update both users' dream worlds
      const dreamWorldA = this.dreamWorlds.get(userIdA) || this.createDefaultDreamWorld()
      const dreamWorldB = this.dreamWorlds.get(userIdB) || this.createDefaultDreamWorld()

      dreamWorldA.currentDream = sharedDream
      dreamWorldA.isActive = true
      dreamWorldA.dreamIntensity = 75

      dreamWorldB.currentDream = sharedDream
      dreamWorldB.isActive = true
      dreamWorldB.dreamIntensity = 75

      this.dreamWorlds.set(userIdA, dreamWorldA)
      this.dreamWorlds.set(userIdB, dreamWorldB)

      this.emit('dreamShared', { userIdA, userIdB, dream: sharedDream })

      return {
        success: true,
        dream: sharedDream
      }

    } catch (error) {
      console.error('Error sharing dream:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  async endDream(userId: string): Promise<boolean> {
    try {
      const dreamWorld = this.dreamWorlds.get(userId)
      if (!dreamWorld || !dreamWorld.currentDream) {
        return false
      }

      const dream = dreamWorld.currentDream
      dream.endedAt = new Date()

      // Create dream memory
      const memory: DreamMemory = {
        id: `memory_${Date.now()}`,
        dreamId: dream.id,
        content: `Dream: ${dream.theme} - ${dream.narrative.mainStory}`,
        clarity: Math.max(30, dreamWorld.lucidityLevel),
        significance: Math.min(100, dream.intensity),
        emotionalImpact: this.calculateEmotionalImpact(dream),
        timestamp: new Date(),
        recurringFrequency: 1
      }

      // Store memory
      const userMemories = this.dreamMemories.get(userId) || []
      userMemories.push(memory)
      this.dreamMemories.set(userId, userMemories)

      // Update dream world state
      dreamWorld.currentDream = null
      dreamWorld.isActive = false
      dreamWorld.dreamIntensity = Math.max(20, dreamWorld.dreamIntensity - 10)
      this.dreamWorlds.set(userId, dreamWorld)

      this.emit('dreamEnded', { userId, dream, memory })

      return true

    } catch (error) {
      console.error('Error ending dream:', error)
      return false
    }
  }

  // Story Event Generation
  private async generateStoryEvent(dream: Dream): Promise<StoryEvent> {
    try {
      // This would integrate with the JGP Narrative Service
      // For now, we'll create a basic story event
      const storyEvent: StoryEvent = {
        eventType: 'DREAM_SEQUENCE',
        title: `Dream: ${dream.theme}`,
        description: dream.narrative.mainStory,
        dreamData: {
          type: dream.type,
          mood: dream.emotionalTone,
          symbolism: this.extractSymbolism(dream),
          intensity: dream.intensity,
          duration: dream.duration,
          participants: dream.participants
        },
        realWorldImpact: {
          careerProgress: dream.intensity > 70 ? 5 : 2,
          mentalHealth: dream.emotionalTone === 'peaceful' ? 10 : -5,
          relationships: dream.participants.length > 1 ? 8 : 3,
          skills: dream.lucidityRequired > 60 ? 7 : 2
        }
      }

      return storyEvent

    } catch (error) {
      console.error('Error generating story event:', error)
      // Return fallback story event
      return {
        eventType: 'DREAM_SEQUENCE',
        title: 'Dream Sequence',
        description: 'A mysterious dream unfolds...',
        dreamData: {
          type: 'lucid',
          mood: 'mysterious',
          symbolism: 'Unknown',
          intensity: 50,
          duration: 30,
          participants: []
        }
      }
    }
  }

  // Dream Generation Helpers
  private selectRandomDreamType(): DreamType {
    const types: DreamType[] = ['flashback', 'prophetic', 'processing', 'escapist', 'nightmare', 'lucid']
    return types[Math.floor(Math.random() * types.length)]
  }

  private generateDreamTheme(dreamType?: DreamType): string {
    const themes = {
      flashback: ['Childhood Memory', 'Past Achievement', 'Lost Love', 'Family Moment'],
      prophetic: ['Future Vision', 'Warning Sign', 'Destiny Path', 'Fateful Meeting'],
      processing: ['Current Challenge', 'Emotional Processing', 'Decision Making', 'Inner Conflict'],
      escapist: ['Fantasy World', 'Adventure Land', 'Peaceful Garden', 'Magical Realm'],
      nightmare: ['Dark Forest', 'Chasing Shadow', 'Falling', 'Lost in Maze'],
      lucid: ['Conscious Creation', 'Reality Manipulation', 'Dream Control', 'Awareness']
    }

    const type = dreamType || 'lucid'
    const typeThemes = themes[type] || themes.lucid
    return typeThemes[Math.floor(Math.random() * typeThemes.length)]
  }

  private generateEmotionalTone(): string {
    const tones = ['peaceful', 'joyful', 'excited', 'anxious', 'melancholic', 'furious', 'terrified', 'nostalgic']
    return tones[Math.floor(Math.random() * tones.length)]
  }

  private generateDreamEnvironment(customElements: string[]): DreamEnvironment {
    const locations = ['Misty Forest', 'Ancient Temple', 'Floating Islands', 'Underground Cavern', 'Sky Palace']
    const weathers = ['Ethereal Mist', 'Golden Rain', 'Starlight Shower', 'Aurora Winds', 'Crystal Snow']
    const lightings = ['Dimensional Glow', 'Moonlight', 'Starlight', 'Firefly Light', 'Aurora Borealis']
    const atmospheres = ['Mystical', 'Serene', 'Energizing', 'Contemplative', 'Transcendent']

    return {
      location: locations[Math.floor(Math.random() * locations.length)],
      weather: weathers[Math.floor(Math.random() * weathers.length)],
      lighting: lightings[Math.floor(Math.random() * lightings.length)],
      atmosphere: atmospheres[Math.floor(Math.random() * atmospheres.length)],
      surrealElements: customElements.length > 0 ? customElements : this.generateSurrealElements()
    }
  }

  private generateSurrealElements(): string[] {
    const elements = [
      'Floating Objects', 'Gravity Defiance', 'Time Dilation', 'Shape Shifting',
      'Color Inversion', 'Sound Visualization', 'Memory Crystals', 'Emotion Orbs',
      'Thought Streams', 'Dream Bridges', 'Reality Portals', 'Consciousness Nodes'
    ]
    
    const count = Math.floor(Math.random() * 3) + 2
    const selected: string[] = []
    
    while (selected.length < count) {
      const element = elements[Math.floor(Math.random() * elements.length)]
      if (!selected.includes(element)) {
        selected.push(element)
      }
    }
    
    return selected
  }

  private generateDreamNarrative(dreamType?: DreamType): DreamNarrative {
    const narratives = {
      flashback: {
        mainStory: 'Reliving a significant moment from the past',
        subplots: ['Memory clarity', 'Emotional processing', 'New perspective'],
        recurringThemes: ['Nostalgia', 'Growth', 'Understanding'],
        emotionalArcs: ['Remembrance', 'Reflection', 'Acceptance']
      },
      prophetic: {
        mainStory: 'Catching a glimpse of what may come',
        subplots: ['Symbol interpretation', 'Warning signs', 'Future possibilities'],
        recurringThemes: ['Destiny', 'Choice', 'Fate'],
        emotionalArcs: ['Anticipation', 'Concern', 'Preparation']
      },
      processing: {
        mainStory: 'Working through current challenges and emotions',
        subplots: ['Problem solving', 'Emotional release', 'Inner dialogue'],
        recurringThemes: ['Growth', 'Resolution', 'Self-awareness'],
        emotionalArcs: ['Conflict', 'Processing', 'Resolution']
      }
    }

    const type = dreamType || 'processing'
    return narratives[type] || narratives.processing
  }

  // Utility Methods
  private calculateLucidityRequired(intensity: number): number {
    return Math.max(20, Math.min(90, intensity * 0.8))
  }

  private calculateEmotionalImpact(dream: Dream): number {
    let impact = 0
    
    // Base impact from intensity
    impact += (dream.intensity - 50) * 0.5
    
    // Emotional tone modifiers
    switch (dream.emotionalTone) {
      case 'peaceful': impact += 10; break
      case 'joyful': impact += 15; break
      case 'excited': impact += 20; break
      case 'anxious': impact -= 10; break
      case 'melancholic': impact -= 15; break
      case 'furious': impact -= 25; break
      case 'terrified': impact -= 30; break
      case 'nostalgic': impact += 5; break
    }
    
    return Math.max(-100, Math.min(100, impact))
  }

  private extractSymbolism(dream: Dream): string {
    const symbols = dream.surrealElements.slice(0, 3).join(', ')
    return symbols || 'Universal consciousness'
  }

  private createDefaultDreamWorld(): DreamWorldState {
    return {
      isActive: false,
      currentDream: null,
      dreamIntensity: 30,
      lucidityLevel: 20,
      dreamMemories: [],
      dreamSymbols: [],
      dreamWorldAccess: 25,
      realityStability: 85
    }
  }

  // Event Handlers
  private handleGameStateUpdate(gameState: Partial<DreamWorldGameState>): void {
    this.gameState = { ...this.gameState, ...gameState }
    this.emit('gameStateUpdated', this.gameState)
  }

  private handleDreamTriggered(data: { userId: string; dream: Dream; npcId?: string }): void {
    // Update game state based on dream
    if (data.dream.intensity > 70) {
      this.gameState.playerImmersion = Math.min(100, this.gameState.playerImmersion + 10)
    }
    
    // Log the event
    const logEntry: LogEntry = {
      id: Date.now(),
      type: 'dream',
      title: `Dream Triggered: ${data.dream.theme}`,
      description: data.dream.narrative.mainStory,
      timestamp: new Date(),
      dreamWorldInfluence: data.dream.intensity
    }
    
    this.eventLog.push(logEntry)
    this.emit('eventLogged', logEntry)
  }

  private handleRealityShift(data: { userId: string; intensity: number }): void {
    // Handle reality-bending events
    if (this.config.realityBendingEnabled) {
      const dreamWorld = this.dreamWorlds.get(data.userId)
      if (dreamWorld) {
        dreamWorld.realityStability = Math.max(0, dreamWorld.realityStability - data.intensity)
        this.dreamWorlds.set(data.userId, dreamWorld)
      }
    }
  }

  // Public API Methods
  getGameState(): DreamWorldGameState {
    return { ...this.gameState }
  }

  getDreamWorld(userId: string): DreamWorldState | null {
    return this.dreamWorlds.get(userId) || null
  }

  getDreamMemories(userId: string): DreamMemory[] {
    return this.dreamMemories.get(userId) || []
  }

  getDreamSymbols(userId: string): DreamSymbol[] {
    return this.dreamSymbols.get(userId) || []
  }

  getEventLog(): LogEntry[] {
    return [...this.eventLog]
  }

  getCurrentEvent(): StoryEvent | null {
    return this.currentEvent
  }

  calculateKPIs(): DreamWorldKPIs {
    const totalDreams = Array.from(this.dreamWorlds.values())
      .filter(dw => dw.currentDream).length
    
    const allDreams = Array.from(this.dreamWorlds.values())
      .map(dw => dw.currentDream)
      .filter(Boolean) as Dream[]
    
    const averageIntensity = allDreams.length > 0 
      ? allDreams.reduce((sum, dream) => sum + dream.intensity, 0) / allDreams.length 
      : 0
    
    const lucidDreams = allDreams.filter(dream => dream.lucidityRequired <= 50).length
    const lucidDreamRate = allDreams.length > 0 ? (lucidDreams / allDreams.length) * 100 : 0
    
    const sharedDreams = allDreams.filter(dream => dream.type === 'shared').length
    const dreamSharingRate = allDreams.length > 0 ? (sharedDreams / allDreams.length) * 100 : 0

    return {
      totalDreams,
      averageDreamIntensity: Math.round(averageIntensity),
      lucidDreamRate: Math.round(lucidDreamRate),
      dreamSharingRate: Math.round(dreamSharingRate),
      propheticAccuracy: 75, // Placeholder - would be calculated from actual prophetic dreams
      realityStabilityScore: 85, // Placeholder - would be calculated from reality stability
      playerImmersionLevel: this.gameState.playerImmersion,
      storyBranchingDepth: this.gameState.branchingCompletion
    }
  }

  updateConfig(newConfig: Partial<DreamWorldConfig>): void {
    this.config = { ...this.config, ...newConfig }
    this.emit('configUpdated', this.config)
  }

  isReady(): boolean {
    return this.isInitialized
  }
}
