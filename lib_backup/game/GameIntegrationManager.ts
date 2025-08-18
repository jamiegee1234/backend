import { EnhancedGameEngine } from "./EnhancedGameEngine"
import { AnalyticsEngine } from "./analytics/AnalyticsEngine"
import { WorldEventEngine } from "./events/WorldEventEngine"
import { AIDecisionEngine } from "./ai/AIDecisionEngine"
import { AdvancedCareerProgressionEngine } from "./career/AdvancedCareerProgressionEngine"
import { MarketEconomicsEngine } from "./economics/MarketEconomicsEngine"

export class GameIntegrationManager {
  private gameEngine: EnhancedGameEngine
  private isInitialized: boolean = false
  private systemHealth: Map<string, boolean> = new Map()
  private performanceMetrics: Map<string, number> = new Map()

  constructor() {
    this.gameEngine = new EnhancedGameEngine()
    this.initializeSystemHealth()
  }

  // ============================================================================
  // SYSTEM INITIALIZATION AND HEALTH MONITORING
  // ============================================================================

  private initializeSystemHealth(): void {
    const systems = [
      'analytics',
      'worldEvents',
      'aiDecisions',
      'careerProgression',
      'marketEconomics',
      'fightSimulation',
      'gameEngine'
    ]

    for (const system of systems) {
      this.systemHealth.set(system, true)
      this.performanceMetrics.set(system, 0)
    }
  }

  async initializeAllSystems(): Promise<void> {
    if (this.isInitialized) {
      console.warn("Systems already initialized")
      return
    }

    console.log("🚀 Initializing all high-grade game systems...")

    try {
      // Initialize each system
      await this.initializeAnalyticsSystem()
      await this.initializeWorldEventSystem()
      await this.initializeAIDecisionSystem()
      await this.initializeCareerProgressionSystem()
      await this.initializeMarketEconomicsSystem()
      await this.initializeFightSimulationSystem()

      // Start the game engine
      await this.gameEngine.startGame()

      this.isInitialized = true
      console.log("✅ All systems initialized successfully")
      
      // Start system health monitoring
      this.startHealthMonitoring()
      
    } catch (error) {
      console.error("❌ Failed to initialize systems:", error)
      throw error
    }
  }

  private async initializeAnalyticsSystem(): Promise<void> {
    console.log("📊 Initializing Analytics System...")
    
    try {
      const analyticsEngine = this.gameEngine.getAnalyticsEngine()
      
      // Set up analytics event listeners
      analyticsEngine.on('metricUpdated', (data) => {
        this.updatePerformanceMetric('analytics', 1)
        this.emit('analyticsUpdate', data)
      })
      
      this.systemHealth.set('analytics', true)
      console.log("✅ Analytics System initialized")
    } catch (error) {
      console.error("❌ Analytics System initialization failed:", error)
      this.systemHealth.set('analytics', false)
      throw error
    }
  }

  private async initializeWorldEventSystem(): Promise<void> {
    console.log("🌍 Initializing World Event System...")
    
    try {
      const worldEventEngine = this.gameEngine.getWorldEventEngine()
      
      // Set up world event listeners
      worldEventEngine.on('eventStarted', (event) => {
        this.updatePerformanceMetric('worldEvents', 1)
        this.emit('worldEventStarted', event)
      })
      
      worldEventEngine.on('eventCompleted', (event) => {
        this.emit('worldEventCompleted', event)
      })
      
      this.systemHealth.set('worldEvents', true)
      console.log("✅ World Event System initialized")
    } catch (error) {
      console.error("❌ World Event System initialization failed:", error)
      this.systemHealth.set('worldEvents', false)
      throw error
    }
  }

  private async initializeAIDecisionSystem(): Promise<void> {
    console.log("🤖 Initializing AI Decision System...")
    
    try {
      const aiDecisionEngine = this.gameEngine.getAIDecisionEngine()
      
      // Set up AI decision listeners
      aiDecisionEngine.on('decisionMade', (decision) => {
        this.updatePerformanceMetric('aiDecisions', 1)
        this.emit('aiDecisionMade', decision)
      })
      
      aiDecisionEngine.on('decisionExecuted', (data) => {
        this.emit('aiDecisionExecuted', data)
      })
      
      this.systemHealth.set('aiDecisions', true)
      console.log("✅ AI Decision System initialized")
    } catch (error) {
      console.error("❌ AI Decision System initialization failed:", error)
      this.systemHealth.set('aiDecisions', false)
      throw error
    }
  }

  private async initializeCareerProgressionSystem(): Promise<void> {
    console.log("🎯 Initializing Career Progression System...")
    
    try {
      const careerProgressionEngine = this.gameEngine.getCareerProgressionEngine()
      
      // Set up career progression listeners
      careerProgressionEngine.on('skillLevelUp', (data) => {
        this.updatePerformanceMetric('careerProgression', 1)
        this.emit('skillLevelUp', data)
      })
      
      careerProgressionEngine.on('achievementUnlocked', (data) => {
        this.emit('achievementUnlocked', data)
      })
      
      careerProgressionEngine.on('legacyBuilt', (data) => {
        this.emit('legacyBuilt', data)
      })
      
      this.systemHealth.set('careerProgression', true)
      console.log("✅ Career Progression System initialized")
    } catch (error) {
      console.error("❌ Career Progression System initialization failed:", error)
      this.systemHealth.set('careerProgression', false)
      throw error
    }
  }

  private async initializeMarketEconomicsSystem(): Promise<void> {
    console.log("💰 Initializing Market Economics System...")
    
    try {
      const marketEconomicsEngine = this.gameEngine.getMarketEconomicsEngine()
      
      // Set up market economics listeners
      marketEconomicsEngine.on('marketUpdated', (data) => {
        this.updatePerformanceMetric('marketEconomics', 1)
        this.emit('marketUpdated', data)
      })
      
      marketEconomicsEngine.on('economicPhaseChanged', (data) => {
        this.emit('economicPhaseChanged', data)
      })
      
      this.systemHealth.set('marketEconomics', true)
      console.log("✅ Market Economics System initialized")
    } catch (error) {
      console.error("❌ Market Economics System initialization failed:", error)
      this.systemHealth.set('marketEconomics', false)
      throw error
    }
  }

  private async initializeFightSimulationSystem(): Promise<void> {
    console.log("🥊 Initializing Fight Simulation System...")
    
    try {
      const fightSimulationEngine = this.gameEngine.getFightSimulationEngine()
      
      // Set up fight simulation listeners
      fightSimulationEngine.on('fightStarted', (fight) => {
        this.updatePerformanceMetric('fightSimulation', 1)
        this.emit('fightStarted', fight)
      })
      
      fightSimulationEngine.on('fightFinished', (fight) => {
        this.emit('fightFinished', fight)
      })
      
      this.systemHealth.set('fightSimulation', true)
      console.log("✅ Fight Simulation System initialized")
    } catch (error) {
      console.error("❌ Fight Simulation System initialization failed:", error)
      this.systemHealth.set('fightSimulation', false)
      throw error
    }
  }

  // ============================================================================
  // SYSTEM HEALTH MONITORING
  // ============================================================================

  private startHealthMonitoring(): void {
    setInterval(() => {
      this.checkSystemHealth()
    }, 30000) // Check every 30 seconds
  }

  private checkSystemHealth(): void {
    const unhealthySystems: string[] = []
    
    for (const [system, isHealthy] of this.systemHealth) {
      if (!isHealthy) {
        unhealthySystems.push(system)
      }
    }
    
    if (unhealthySystems.length > 0) {
      console.warn(`⚠️ Unhealthy systems detected: ${unhealthySystems.join(', ')}`)
      this.emit('systemHealthWarning', { unhealthySystems })
      
      // Attempt to recover unhealthy systems
      this.attemptSystemRecovery(unhealthySystems)
    } else {
      console.log("✅ All systems healthy")
    }
  }

  private async attemptSystemRecovery(unhealthySystems: string[]): Promise<void> {
    console.log("🔄 Attempting system recovery...")
    
    for (const system of unhealthySystems) {
      try {
        await this.recoverSystem(system)
        this.systemHealth.set(system, true)
        console.log(`✅ System ${system} recovered`)
      } catch (error) {
        console.error(`❌ Failed to recover system ${system}:`, error)
        this.systemHealth.set(system, false)
      }
    }
  }

  private async recoverSystem(system: string): Promise<void> {
    switch (system) {
      case 'analytics':
        await this.initializeAnalyticsSystem()
        break
      case 'worldEvents':
        await this.initializeWorldEventSystem()
        break
      case 'aiDecisions':
        await this.initializeAIDecisionSystem()
        break
      case 'careerProgression':
        await this.initializeCareerProgressionSystem()
        break
      case 'marketEconomics':
        await this.initializeMarketEconomicsSystem()
        break
      case 'fightSimulation':
        await this.initializeFightSimulationSystem()
        break
      default:
        throw new Error(`Unknown system: ${system}`)
    }
  }

  // ============================================================================
  // PERFORMANCE MONITORING
  // ============================================================================

  private updatePerformanceMetric(system: string, value: number): void {
    const current = this.performanceMetrics.get(system) || 0
    this.performanceMetrics.set(system, current + value)
  }

  getSystemPerformance(): Map<string, number> {
    return new Map(this.performanceMetrics)
  }

  getSystemHealth(): Map<string, boolean> {
    return new Map(this.systemHealth)
  }

  // ============================================================================
  // GAME ENGINE ACCESS
  // ============================================================================

  getGameEngine(): EnhancedGameEngine {
    return this.gameEngine
  }

  async startGame(): Promise<void> {
    if (!this.isInitialized) {
      await this.initializeAllSystems()
    }
    
    await this.gameEngine.startGame()
  }

  async stopGame(): Promise<void> {
    await this.gameEngine.stopGame()
  }

  async pauseGame(): Promise<void> {
    await this.gameEngine.pauseGame()
  }

  async resumeGame(): Promise<void> {
    await this.gameEngine.resumeGame()
  }

  // ============================================================================
  // HIGH-LEVEL GAME OPERATIONS
  // ============================================================================

  async createNewGame(config: any): Promise<void> {
    console.log("🎮 Creating new game...")
    
    try {
      // Initialize all systems
      await this.initializeAllSystems()
      
      // Create initial game world
      await this.createInitialGameWorld(config)
      
      // Start the game
      await this.startGame()
      
      console.log("✅ New game created successfully")
    } catch (error) {
      console.error("❌ Failed to create new game:", error)
      throw error
    }
  }

  private async createInitialGameWorld(config: any): Promise<void> {
    // Create initial players
    const player1Id = await this.gameEngine.addPlayer({
      name: "Marcus 'Lightning' Torres",
      age: 24,
      position: "Forward",
      team: "team_001",
      performance: 85,
      skills: { passing: 80, shooting: 85, dribbling: 82 }
    })

    const player2Id = await this.gameEngine.addPlayer({
      name: "Elena 'Storm' Petrov",
      age: 22,
      position: "Midfielder",
      team: "team_002",
      performance: 82,
      skills: { passing: 85, shooting: 78, dribbling: 80 }
    })

    // Create initial teams
    const team1Id = await this.gameEngine.addTeam({
      name: "Horizon FC",
      league: "Premier League",
      reputation: 75,
      finances: { budget: 50000000, wages: 20000000 }
    })

    const team2Id = await this.gameEngine.addTeam({
      name: "Storm United",
      league: "Premier League",
      reputation: 70,
      finances: { budget: 40000000, wages: 18000000 }
    })

    console.log(`🌍 Initial game world created with ${2} players and ${2} teams`)
  }

  async loadGame(saveData: any): Promise<void> {
    console.log("📥 Loading game...")
    
    try {
      // Import game data
      await this.gameEngine.importGameData(saveData)
      
      // Initialize systems if needed
      if (!this.isInitialized) {
        await this.initializeAllSystems()
      }
      
      // Start the game
      await this.startGame()
      
      console.log("✅ Game loaded successfully")
    } catch (error) {
      console.error("❌ Failed to load game:", error)
      throw error
    }
  }

  async saveGame(): Promise<any> {
    console.log("💾 Saving game...")
    
    try {
      const saveData = this.gameEngine.exportGameData()
      console.log("✅ Game saved successfully")
      return saveData
    } catch (error) {
      console.error("❌ Failed to save game:", error)
      throw error
    }
  }

  // ============================================================================
  // SYSTEM-SPECIFIC OPERATIONS
  // ============================================================================

  async generateWorldEvents(): Promise<any[]> {
    const worldEventEngine = this.gameEngine.getWorldEventEngine()
    const context = this.createEventContext()
    return await worldEventEngine.generateWorldEvents(context)
  }

  async makeAIDecision(entityId: string, context: any): Promise<any> {
    const aiDecisionEngine = this.gameEngine.getAIDecisionEngine()
    return await aiDecisionEngine.makeDecision(context, entityId)
  }

  async developPlayerSkill(playerId: string, skillId: string, hours: number): Promise<any[]> {
    const careerProgressionEngine = this.gameEngine.getCareerProgressionEngine()
    return await careerProgressionEngine.developSkill(playerId, skillId, hours)
  }

  async getMarketAnalysis(marketId: string): Promise<any> {
    const marketEconomicsEngine = this.gameEngine.getMarketEconomicsEngine()
    return {
      data: marketEconomicsEngine.getMarketData(marketId),
      trend: marketEconomicsEngine.getMarketTrend(marketId),
      volatility: marketEconomicsEngine.getMarketVolatility(marketId),
      forecast: marketEconomicsEngine.getMarketForecast(marketId)
    }
  }

  async simulateFight(fighterAId: string, fighterBId: string, settings: any): Promise<any> {
    return await this.gameEngine.simulateFight(fighterAId, fighterBId, settings)
  }

  // ============================================================================
  // UTILITY METHODS
  // ============================================================================

  private createEventContext(): any {
    return {
      players: this.gameEngine.getAllPlayers(),
      teams: this.gameEngine.getAllTeams(),
      worldState: this.gameEngine.getWorldState(),
      gameState: this.gameEngine.getGameState(),
      currentTick: this.gameEngine.getCurrentTick()
    }
  }

  getGameStatus(): any {
    return {
      isInitialized: this.isInitialized,
      isRunning: this.gameEngine.isGameRunning(),
      systemHealth: Object.fromEntries(this.systemHealth),
      systemPerformance: Object.fromEntries(this.performanceMetrics),
      currentTick: this.gameEngine.getCurrentTick(),
      gameSpeed: this.gameEngine.getGameSpeed()
    }
  }

  // ============================================================================
  // EVENT EMITTER IMPLEMENTATION
  // ============================================================================

  private emit(event: string, data: any): void {
    // This would integrate with a proper event system
    console.log(`📡 Event emitted: ${event}`, data)
  }

  // ============================================================================
  // TESTING AND DEBUGGING
  // ============================================================================

  async runSystemTests(): Promise<any> {
    console.log("🧪 Running system tests...")
    
    const testResults: any = {}
    
    try {
      // Test Analytics System
      testResults.analytics = await this.testAnalyticsSystem()
      
      // Test World Event System
      testResults.worldEvents = await this.testWorldEventSystem()
      
      // Test AI Decision System
      testResults.aiDecisions = await this.testAIDecisionSystem()
      
      // Test Career Progression System
      testResults.careerProgression = await this.testCareerProgressionSystem()
      
      // Test Market Economics System
      testResults.marketEconomics = await this.testMarketEconomicsSystem()
      
      console.log("✅ All system tests completed")
      return testResults
    } catch (error) {
      console.error("❌ System tests failed:", error)
      throw error
    }
  }

  private async testAnalyticsSystem(): Promise<boolean> {
    try {
      const analyticsEngine = this.gameEngine.getAnalyticsEngine()
      
      // Test metric tracking
      analyticsEngine.trackPerformanceMetric({
        id: 'test_metric',
        playerId: 'test_player',
        type: 'performance',
        value: 85
      })
      
      return true
    } catch (error) {
      console.error("Analytics system test failed:", error)
      return false
    }
  }

  private async testWorldEventSystem(): Promise<boolean> {
    try {
      const worldEventEngine = this.gameEngine.getWorldEventEngine()
      
      // Test event generation
      const events = await worldEventEngine.generateWorldEvents({})
      
      return events.length >= 0
    } catch (error) {
      console.error("World event system test failed:", error)
      return false
    }
  }

  private async testAIDecisionSystem(): Promise<boolean> {
    try {
      const aiDecisionEngine = this.gameEngine.getAIDecisionEngine()
      
      // Test decision making
      const context = {
        situation: 'test_decision',
        urgency: 'low',
        complexity: 'simple',
        timePressure: 0,
        availableResources: ['time'],
        constraints: [],
        goals: ['test_goal']
      }
      
      const decision = await aiDecisionEngine.makeDecision(context, 'test_entity')
      
      return decision !== null
    } catch (error) {
      console.error("AI decision system test failed:", error)
      return false
    }
  }

  private async testCareerProgressionSystem(): Promise<boolean> {
    try {
      const careerProgressionEngine = this.gameEngine.getCareerProgressionEngine()
      
      // Test skill development
      const testPlayerId = 'test_player'
      await careerProgressionEngine.initializePlayerSkillTrees(testPlayerId)
      
      return true
    } catch (error) {
      console.error("Career progression system test failed:", error)
      return false
    }
  }

  private async testMarketEconomicsSystem(): Promise<boolean> {
    try {
      const marketEconomicsEngine = this.gameEngine.getMarketEconomicsEngine()
      
      // Test market data retrieval
      const marketData = marketEconomicsEngine.getMarketData('player_transfers')
      
      return marketData !== undefined
    } catch (error) {
      console.error("Market economics system test failed:", error)
      return false
    }
  }
}
