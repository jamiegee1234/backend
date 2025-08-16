import { EventEmitter } from "events"
import { AnalyticsEngine } from "./analytics/AnalyticsEngine"
import { WorldEventEngine } from "./events/WorldEventEngine"
import { AIDecisionEngine } from "./ai/AIDecisionEngine"
import { AdvancedCareerProgressionEngine } from "./career/AdvancedCareerProgressionEngine"
import { MarketEconomicsEngine } from "./economics/MarketEconomicsEngine"
import { FightSimulationEngine } from "./combat/FightSimulationEngine"

export class EnhancedGameEngine extends EventEmitter {
  // Core Systems
  private analyticsEngine: AnalyticsEngine
  private worldEventEngine: WorldEventEngine
  private aiDecisionEngine: AIDecisionEngine
  private careerProgressionEngine: AdvancedCareerProgressionEngine
  private marketEconomicsEngine: MarketEconomicsEngine
  private fightSimulationEngine: FightSimulationEngine

  // Game State
  private isRunning: boolean = false
  private gameSpeed: number = 1.0
  private currentTick: number = 0
  private lastUpdateTime: number = Date.now()
  private gameState: any = {}
  private players: Map<string, any> = new Map()
  private teams: Map<string, any> = new Map()
  private worldState: any = {}

  // Configuration
  private tickRate: number = 1000 // milliseconds
  private maxTicksPerSecond: number = 10
  private autoSaveInterval: number = 30000 // 30 seconds

  constructor() {
    super()
    this.initializeSystems()
    this.setupEventListeners()
  }

  // ============================================================================
  // SYSTEM INITIALIZATION
  // ============================================================================

  private initializeSystems(): void {
    // Initialize all game systems
    this.analyticsEngine = new AnalyticsEngine()
    this.worldEventEngine = new WorldEventEngine()
    this.aiDecisionEngine = new AIDecisionEngine()
    this.careerProgressionEngine = new AdvancedCareerProgressionEngine()
    this.marketEconomicsEngine = new MarketEconomicsEngine()
    this.fightSimulationEngine = new FightSimulationEngine()

    console.log("🚀 Enhanced Game Engine initialized with all systems")
  }

  private setupEventListeners(): void {
    // Analytics events
    this.analyticsEngine.on('metricUpdated', (data) => {
      this.emit('analyticsMetricUpdated', data)
    })

    // World event events
    this.worldEventEngine.on('eventStarted', (event) => {
      this.emit('worldEventStarted', event)
    })

    this.worldEventEngine.on('eventCompleted', (event) => {
      this.emit('worldEventCompleted', event)
    })

    this.worldEventEngine.on('choiceMade', (data) => {
      this.emit('playerChoiceMade', data)
    })

    // AI decision events
    this.aiDecisionEngine.on('decisionMade', (decision) => {
      this.emit('aiDecisionMade', decision)
    })

    this.aiDecisionEngine.on('decisionExecuted', (data) => {
      this.emit('aiDecisionExecuted', data)
    })

    // Career progression events
    this.careerProgressionEngine.on('skillLevelUp', (data) => {
      this.emit('skillLevelUp', data)
    })

    this.careerProgressionEngine.on('achievementUnlocked', (data) => {
      this.emit('achievementUnlocked', data)
    })

    this.careerProgressionEngine.on('legacyBuilt', (data) => {
      this.emit('legacyBuilt', data)
    })

    // Market economics events
    this.marketEconomicsEngine.on('marketUpdated', (data) => {
      this.emit('marketUpdated', data)
    })

    this.marketEconomicsEngine.on('economicPhaseChanged', (data) => {
      this.emit('economicPhaseChanged', data)
    })

    // Fight simulation events
    this.fightSimulationEngine.on('fightStarted', (fight) => {
      this.emit('fightStarted', fight)
    })

    this.fightSimulationEngine.on('fightFinished', (fight) => {
      this.emit('fightFinished', fight)
    })
  }

  // ============================================================================
  // GAME LIFE CYCLE MANAGEMENT
  // ============================================================================

  async startGame(): Promise<void> {
    if (this.isRunning) {
      console.warn("Game is already running")
      return
    }

    console.log("🎮 Starting Enhanced Game Engine...")
    
    try {
      // Initialize game state
      await this.initializeGameState()
      
      // Start game loop
      this.isRunning = true
      this.currentTick = 0
      this.lastUpdateTime = Date.now()
      
      // Start auto-save
      this.startAutoSave()
      
      // Emit game started event
      this.emit('gameStarted', { timestamp: Date.now() })
      
      console.log("✅ Enhanced Game Engine started successfully")
    } catch (error) {
      console.error("❌ Failed to start game:", error)
      throw error
    }
  }

  async stopGame(): Promise<void> {
    if (!this.isRunning) {
      console.warn("Game is not running")
      return
    }

    console.log("🛑 Stopping Enhanced Game Engine...")
    
    try {
      // Stop game loop
      this.isRunning = false
      
      // Stop auto-save
      this.stopAutoSave()
      
      // Save final game state
      await this.saveGameState()
      
      // Emit game stopped event
      this.emit('gameStopped', { timestamp: Date.now() })
      
      console.log("✅ Enhanced Game Engine stopped successfully")
    } catch (error) {
      console.error("❌ Failed to stop game:", error)
      throw error
    }
  }

  async pauseGame(): Promise<void> {
    if (!this.isRunning) return
    
    this.isRunning = false
    this.emit('gamePaused', { timestamp: Date.now() })
    console.log("⏸️ Game paused")
  }

  async resumeGame(): Promise<void> {
    if (this.isRunning) return
    
    this.isRunning = true
    this.lastUpdateTime = Date.now()
    this.emit('gameResumed', { timestamp: Date.now() })
    console.log("▶️ Game resumed")
  }

  // ============================================================================
  // GAME LOOP AND TICK SYSTEM
  // ============================================================================

  private startGameLoop(): void {
    if (!this.isRunning) return
    
    const gameLoop = async () => {
      if (!this.isRunning) return
      
      const currentTime = Date.now()
      const deltaTime = currentTime - this.lastUpdateTime
      
      // Calculate how many ticks to process
      const ticksToProcess = Math.min(
        Math.floor(deltaTime / this.tickRate),
        this.maxTicksPerSecond
      )
      
      // Process ticks
      for (let i = 0; i < ticksToProcess; i++) {
        await this.processGameTick()
        this.currentTick++
      }
      
      this.lastUpdateTime = currentTime
      
      // Continue game loop
      requestAnimationFrame(gameLoop)
    }
    
    gameLoop()
  }

  private async processGameTick(): Promise<void> {
    try {
      // Update world events
      await this.updateWorldEvents()
      
      // Update market economics
      await this.updateMarketEconomics()
      
      // Update AI decisions
      await this.updateAIDecisions()
      
      // Update career progression
      await this.updateCareerProgression()
      
      // Update analytics
      await this.updateAnalytics()
      
      // Emit tick processed event
      this.emit('gameTickProcessed', { 
        tickNumber: this.currentTick, 
        timestamp: Date.now() 
      })
    } catch (error) {
      console.error(`Error processing game tick ${this.currentTick}:`, error)
      this.emit('gameTickError', { tickNumber: this.currentTick, error })
    }
  }

  private async updateWorldEvents(): Promise<void> {
    // Generate new world events
    const context = this.createEventContext()
    const newEvents = await this.worldEventEngine.generateWorldEvents(context)
    
    // Process new events
    for (const event of newEvents) {
      await this.worldEventEngine.processEvent(event)
    }
  }

  private async updateMarketEconomics(): Promise<void> {
    // Simulate market tick
    await this.marketEconomicsEngine.simulateMarketTick(this.currentTick)
  }

  private async updateAIDecisions(): Promise<void> {
    // Process AI decisions for all entities
    for (const [entityId, entity] of this.players) {
      if (entity.needsDecision) {
        const context = this.createDecisionContext(entity)
        const decision = await this.aiDecisionEngine.makeDecision(context, entityId)
        await this.aiDecisionEngine.executeDecision(decision, entityId)
      }
    }
  }

  private async updateCareerProgression(): Promise<void> {
    // Update career progression for all players
    for (const [playerId, player] of this.players) {
      // Check for achievements
      await this.careerProgressionEngine.checkAchievements(playerId)
      
      // Update skill development
      if (player.isTraining) {
        const skillEffects = await this.careerProgressionEngine.developSkill(
          playerId, 
          player.trainingSkill, 
          player.trainingHours
        )
        
        if (skillEffects.length > 0) {
          this.emit('playerSkillDeveloped', { playerId, skillEffects })
        }
      }
    }
  }

  private async updateAnalytics(): Promise<void> {
    // Update analytics for all entities
    for (const [entityId, entity] of this.players) {
      // Track performance metrics
      this.analyticsEngine.trackPerformanceMetric({
        id: `perf_${entityId}_${Date.now()}`,
        playerId: entityId,
        type: 'performance',
        value: entity.performance || 0,
        context: {
          matchId: entity.lastMatchId,
          opponent: entity.lastOpponent,
          venue: entity.lastVenue
        }
      })
    }
  }

  // ============================================================================
  // GAME STATE MANAGEMENT
  // ============================================================================

  private async initializeGameState(): Promise<void> {
    // Initialize basic game state
    this.gameState = {
      version: "2.0.0",
      startTime: Date.now(),
      currentSeason: "2024-25",
      gameSpeed: this.gameSpeed,
      difficulty: "normal",
      autoSave: true
    }

    // Initialize world state
    this.worldState = {
      currentDate: new Date(),
      economicPhase: "expansion",
      globalEvents: [],
      marketConditions: "stable"
    }

    // Initialize players and teams
    await this.initializePlayersAndTeams()

    console.log("🎯 Game state initialized")
  }

  private async initializePlayersAndTeams(): Promise<void> {
    // Create sample players
    const samplePlayers = [
      {
        id: "player_001",
        name: "Marcus 'Lightning' Torres",
        age: 24,
        position: "Forward",
        team: "team_001",
        performance: 85,
        skills: { passing: 80, shooting: 85, dribbling: 82 },
        needsDecision: false,
        isTraining: false
      },
      {
        id: "player_002",
        name: "Elena 'Storm' Petrov",
        age: 22,
        position: "Midfielder",
        team: "team_002",
        performance: 82,
        skills: { passing: 85, shooting: 78, dribbling: 80 },
        needsDecision: false,
        isTraining: false
      }
    ]

    // Create sample teams
    const sampleTeams = [
      {
        id: "team_001",
        name: "Horizon FC",
        league: "Premier League",
        reputation: 75,
        finances: { budget: 50000000, wages: 20000000 }
      },
      {
        id: "team_002",
        name: "Storm United",
        league: "Premier League",
        reputation: 70,
        finances: { budget: 40000000, wages: 18000000 }
      }
    ]

    // Add to collections
    for (const player of samplePlayers) {
      this.players.set(player.id, player)
      
      // Initialize career progression for player
      await this.careerProgressionEngine.initializePlayerSkillTrees(player.id)
    }

    for (const team of sampleTeams) {
      this.teams.set(team.id, team)
    }

    console.log(`👥 Initialized ${samplePlayers.length} players and ${sampleTeams.length} teams`)
  }

  private createEventContext(): any {
    return {
      players: Array.from(this.players.values()),
      teams: Array.from(this.teams.values()),
      worldState: this.worldState,
      gameState: this.gameState,
      currentTick: this.currentTick
    }
  }

  private createDecisionContext(entity: any): any {
    return {
      situation: this.determineEntitySituation(entity),
      urgency: this.calculateUrgency(entity),
      complexity: this.assessComplexity(entity),
      timePressure: this.calculateTimePressure(entity),
      availableResources: this.getAvailableResources(entity),
      constraints: this.getConstraints(entity),
      goals: this.getEntityGoals(entity)
    }
  }

  private determineEntitySituation(entity: any): string {
    // Determine what situation the entity is in
    if (entity.isInTransfer) return 'transfer_negotiation'
    if (entity.isInMatch) return 'tactical_decision'
    if (entity.isTraining) return 'player_development'
    if (entity.isInContract) return 'financial_management'
    if (entity.hasCrisis) return 'crisis_management'
    
    return 'general_decision'
  }

  private calculateUrgency(entity: any): 'low' | 'medium' | 'high' | 'critical' {
    // Calculate urgency based on entity state
    if (entity.isInMatch) return 'high'
    if (entity.isInTransfer) return 'medium'
    if (entity.hasCrisis) return 'critical'
    
    return 'low'
  }

  private assessComplexity(entity: any): 'simple' | 'moderate' | 'complex' | 'very_complex' {
    // Assess complexity based on entity state and context
    if (entity.isInTransfer && entity.value > 50000000) return 'very_complex'
    if (entity.isInMatch) return 'complex'
    if (entity.isTraining) return 'moderate'
    
    return 'simple'
  }

  private calculateTimePressure(entity: any): number {
    // Calculate time pressure (0 = no pressure, 100 = extreme pressure)
    if (entity.isInMatch) return 80
    if (entity.isInTransfer) return 60
    if (entity.hasCrisis) return 90
    
    return 20
  }

  private getAvailableResources(entity: any): string[] {
    // Get available resources for the entity
    const resources = ['time', 'energy', 'money']
    
    if (entity.team) {
      const team = this.teams.get(entity.team)
      if (team && team.finances.budget > 10000000) {
        resources.push('high_budget')
      }
    }
    
    return resources
  }

  private getConstraints(entity: any): string[] {
    // Get constraints for the entity
    const constraints = []
    
    if (entity.contract) constraints.push('contract_terms')
    if (entity.injuries > 0) constraints.push('injury_restrictions')
    if (entity.suspension > 0) constraints.push('suspension')
    
    return constraints
  }

  private getEntityGoals(entity: any): string[] {
    // Get goals for the entity
    const goals = ['improve_performance', 'maintain_fitness', 'build_reputation']
    
    if (entity.age > 30) goals.push('extend_career')
    if (entity.performance < 80) goals.push('regain_form')
    
    return goals
  }

  // ============================================================================
  // AUTO-SAVE SYSTEM
  // ============================================================================

  private autoSaveIntervalId: NodeJS.Timeout | null = null

  private startAutoSave(): void {
    if (this.autoSaveIntervalId) return
    
    this.autoSaveIntervalId = setInterval(async () => {
      try {
        await this.saveGameState()
        console.log("💾 Auto-save completed")
      } catch (error) {
        console.error("❌ Auto-save failed:", error)
      }
    }, this.autoSaveInterval)
  }

  private stopAutoSave(): void {
    if (this.autoSaveIntervalId) {
      clearInterval(this.autoSaveIntervalId)
      this.autoSaveIntervalId = null
    }
  }

  private async saveGameState(): Promise<void> {
    // Save game state to storage
    const gameData = {
      gameState: this.gameState,
      worldState: this.worldState,
      players: Object.fromEntries(this.players),
      teams: Object.fromEntries(this.teams),
      currentTick: this.currentTick,
      timestamp: Date.now()
    }
    
    // In a real implementation, this would save to a database or file
    localStorage.setItem('enhancedGameState', JSON.stringify(gameData))
    
    this.emit('gameStateSaved', { timestamp: Date.now() })
  }

  // ============================================================================
  // GAME SPEED CONTROL
  // ============================================================================

  setGameSpeed(speed: number): void {
    this.gameSpeed = Math.max(0.1, Math.min(10.0, speed))
    this.tickRate = 1000 / this.gameSpeed
    
    this.gameState.gameSpeed = this.gameSpeed
    this.emit('gameSpeedChanged', { speed: this.gameSpeed })
    
    console.log(`⚡ Game speed set to ${this.gameSpeed}x`)
  }

  getGameSpeed(): number {
    return this.gameSpeed
  }

  // ============================================================================
  // PLAYER AND TEAM MANAGEMENT
  // ============================================================================

  async addPlayer(playerData: any): Promise<string> {
    const playerId = `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const player = {
      id: playerId,
      ...playerData,
      needsDecision: false,
      isTraining: false,
      isInMatch: false,
      isInTransfer: false,
      isInContract: false,
      hasCrisis: false,
      injuries: 0,
      suspension: 0,
      lastMatchId: null,
      lastOpponent: null,
      lastVenue: null
    }
    
    this.players.set(playerId, player)
    
    // Initialize career progression
    await this.careerProgressionEngine.initializePlayerSkillTrees(playerId)
    
    this.emit('playerAdded', { playerId, player })
    return playerId
  }

  async addTeam(teamData: any): Promise<string> {
    const teamId = `team_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const team = {
      id: teamId,
      ...teamData,
      finances: {
        budget: teamData.finances?.budget || 10000000,
        wages: teamData.finances?.wages || 5000000,
        ...teamData.finances
      }
    }
    
    this.teams.set(teamId, team)
    
    this.emit('teamAdded', { teamId, team })
    return teamId
  }

  getPlayer(playerId: string): any {
    return this.players.get(playerId)
  }

  getTeam(teamId: string): any {
    return this.teams.get(teamId)
  }

  getAllPlayers(): any[] {
    return Array.from(this.players.values())
  }

  getAllTeams(): any[] {
    return Array.from(this.teams.values())
  }

  // ============================================================================
  // FIGHT SIMULATION INTEGRATION
  // ============================================================================

  async simulateFight(fighterAId: string, fighterBId: string, settings: any): Promise<any> {
    const fighterA = this.players.get(fighterAId)
    const fighterB = this.players.get(fighterBId)
    
    if (!fighterA || !fighterB) {
      throw new Error("One or both fighters not found")
    }
    
    // Convert player data to fighter format
    const fighterAFormatted = this.convertPlayerToFighter(fighterA)
    const fighterBFormatted = this.convertPlayerToFighter(fighterB)
    
    // Simulate fight
    const fightResult = await this.fightSimulationEngine.simulateFight(
      fighterAFormatted,
      fighterBFormatted,
      settings
    )
    
    // Update player stats based on fight result
    await this.updatePlayerStatsFromFight(fighterAId, fighterBId, fightResult)
    
    return fightResult
  }

  private convertPlayerToFighter(player: any): any {
    return {
      id: player.id,
      name: player.name,
      weightClass: "Middleweight", // Default
      record: {
        wins: player.wins || 0,
        losses: player.losses || 0,
        draws: player.draws || 0,
        knockouts: player.knockouts || 0,
        tkos: player.tkos || 0
      },
      attributes: {
        power: player.skills?.shooting || 50,
        speed: player.skills?.dribbling || 50,
        stamina: 80,
        defense: 70,
        technique: player.skills?.passing || 50,
        chin: 75,
        determination: 80,
        aggression: 70,
        composure: 75,
        ringIQ: 70,
        footwork: 75,
        headMovement: 70
      },
      fightingStyle: "Boxer-Puncher",
      signatureMoves: [],
      currentCondition: {
        health: 100,
        energy: 100,
        cuts: 0,
        swelling: 0,
        stamina: 100,
        morale: 80,
        confidence: 75
      },
      aiPersonality: {
        aggression: 70,
        patience: 60,
        adaptability: 75,
        riskTolerance: 65,
        cornerAdviceReceptiveness: 80
      }
    }
  }

  private async updatePlayerStatsFromFight(fighterAId: string, fighterBId: string, fightResult: any): Promise<void> {
    const fighterA = this.players.get(fighterAId)
    const fighterB = this.players.get(fighterBId)
    
    if (!fighterA || !fighterB) return
    
    // Update records
    if (fightResult.winner === fighterAId) {
      fighterA.wins = (fighterA.wins || 0) + 1
      fighterB.losses = (fighterB.losses || 0) + 1
      
      if (fightResult.result === "KO" || fightResult.result === "TKO") {
        fighterA.knockouts = (fighterA.knockouts || 0) + 1
      }
    } else if (fightResult.winner === fighterBId) {
      fighterB.wins = (fighterB.wins || 0) + 1
      fighterA.losses = (fighterA.losses || 0) + 1
      
      if (fightResult.result === "KO" || fightResult.result === "TKO") {
        fighterB.knockouts = (fighterB.knockouts || 0) + 1
    } else {
      // Draw
      fighterA.draws = (fighterA.draws || 0) + 1
      fighterB.draws = (fighterB.draws || 0) + 1
    }
    
    // Update performance based on fight performance
    const fighterAPerformance = this.calculateFightPerformance(fighterAId, fightResult)
    const fighterBPerformance = this.calculateFightPerformance(fighterBId, fightResult)
    
    fighterA.performance = Math.min(100, Math.max(0, (fighterA.performance || 50) + fighterAPerformance))
    fighterB.performance = Math.min(100, Math.max(0, (fighterB.performance || 50) + fighterBPerformance))
    
    // Emit events
    this.emit('playerStatsUpdated', { fighterAId, fighterBId, fightResult })
  }

  private calculateFightPerformance(fighterId: string, fightResult: any): number {
    // Calculate performance change based on fight result
    if (fightResult.winner === fighterId) {
      return Math.random() * 5 + 2 // +2 to +7
    } else if (fightResult.winner) {
      return -(Math.random() * 3 + 1) // -1 to -4
    } else {
      return Math.random() * 2 - 1 // -1 to +1
    }
  }

  // ============================================================================
  // PUBLIC API METHODS
  // ============================================================================

  isGameRunning(): boolean {
    return this.isRunning
  }

  getCurrentTick(): number {
    return this.currentTick
  }

  getGameState(): any {
    return this.gameState
  }

  getWorldState(): any {
    return this.worldState
  }

  // ============================================================================
  // SYSTEM ACCESS METHODS
  // ============================================================================

  getAnalyticsEngine(): AnalyticsEngine {
    return this.analyticsEngine
  }

  getWorldEventEngine(): WorldEventEngine {
    return this.worldEventEngine
  }

  getAIDecisionEngine(): AIDecisionEngine {
    return this.aiDecisionEngine
  }

  getCareerProgressionEngine(): AdvancedCareerProgressionEngine {
    return this.careerProgressionEngine
  }

  getMarketEconomicsEngine(): MarketEconomicsEngine {
    return this.marketEconomicsEngine
  }

  getFightSimulationEngine(): FightSimulationEngine {
    return this.fightSimulationEngine
  }

  // ============================================================================
  // DEBUGGING AND TESTING METHODS
  // ============================================================================

  async runTestScenario(scenario: string): Promise<void> {
    console.log(`🧪 Running test scenario: ${scenario}`)
    
    switch (scenario) {
      case 'market_crash':
        await this.testMarketCrash()
        break
      case 'player_development':
        await this.testPlayerDevelopment()
        break
      case 'world_events':
        await this.testWorldEvents()
        break
      case 'ai_decisions':
        await this.testAIDecisions()
        break
      default:
        console.warn(`Unknown test scenario: ${scenario}`)
    }
  }

  private async testMarketCrash(): Promise<void> {
    // Simulate a market crash
    this.marketEconomicsEngine.setMarketSupply('player_transfers', 2000)
    this.marketEconomicsEngine.setMarketDemand('player_transfers', 500)
    
    console.log("📉 Market crash scenario triggered")
  }

  private async testPlayerDevelopment(): Promise<void> {
    // Test player skill development
    const playerId = Array.from(this.players.keys())[0]
    if (playerId) {
      const effects = await this.careerProgressionEngine.developSkill(playerId, 'passing', 10)
      console.log(`🎯 Player development test completed: ${effects.length} effects applied`)
    }
  }

  private async testWorldEvents(): Promise<void> {
    // Test world event generation
    const context = this.createEventContext()
    const events = await this.worldEventEngine.generateWorldEvents(context)
    console.log(`🌍 World events test: ${events.length} events generated`)
  }

  private async testAIDecisions(): Promise<void> {
    // Test AI decision making
    const playerId = Array.from(this.players.keys())[0]
    if (playerId) {
      const player = this.players.get(playerId)
      player.needsDecision = true
      
      const context = this.createDecisionContext(player)
      const decision = await this.aiDecisionEngine.makeDecision(context, playerId)
      console.log(`🤖 AI decision test completed: ${decision.reasoning}`)
    }
  }

  // ============================================================================
  // EXPORT/IMPORT METHODS
  // ============================================================================

  exportGameData(): any {
    return {
      gameState: this.gameState,
      worldState: this.worldState,
      players: Object.fromEntries(this.players),
      teams: Object.fromEntries(this.teams),
      currentTick: this.currentTick,
      analytics: this.analyticsEngine.exportLearningData(),
      aiDecisions: this.aiDecisionEngine.exportLearningData(),
      careerProgression: this.careerProgressionEngine.exportPlayerData('all'),
      marketData: this.marketEconomicsEngine.exportMarketData(),
      timestamp: Date.now()
    }
  }

  async importGameData(data: any): Promise<void> {
    try {
      if (data.gameState) this.gameState = data.gameState
      if (data.worldState) this.worldState = data.worldState
      if (data.players) this.players = new Map(Object.entries(data.players))
      if (data.teams) this.teams = new Map(Object.entries(data.teams))
      if (data.currentTick) this.currentTick = data.currentTick
      
      // Import system data
      if (data.analytics) this.analyticsEngine.importLearningData(data.analytics)
      if (data.aiDecisions) this.aiDecisionEngine.importLearningData(data.aiDecisions)
      if (data.marketData) this.marketEconomicsEngine.importMarketData(data.marketData)
      
      console.log("📥 Game data imported successfully")
      this.emit('gameDataImported', { timestamp: Date.now() })
    } catch (error) {
      console.error("❌ Failed to import game data:", error)
      throw error
    }
  }
}
