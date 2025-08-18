import { EventEmitter } from 'events'
import { AgentManager } from './managers/AgentManager'
import { ClientManager } from './managers/ClientManager'
import { ContractManager } from './managers/ContractManager'
import { NegotiationManager } from './managers/NegotiationManager'
import { EndorsementManager } from './managers/EndorsementManager'
import { MediaManager } from './managers/MediaManager'
import { TrainingManager } from './managers/TrainingManager'
import { FinancialManager } from './managers/FinancialManager'
import { WorldEventManager } from './managers/WorldEventManager'
import { TimeManager } from './managers/TimeManager'
import { SaveManager } from './managers/SaveManager'
import type { GameState, GameConfig } from './types/GameTypes'

export class JGPGameEngine extends EventEmitter {
  // Core Managers
  private agentManager: AgentManager
  private clientManager: ClientManager
  private contractManager: ContractManager
  private negotiationManager: NegotiationManager
  private endorsementManager: EndorsementManager
  private mediaManager: MediaManager
  private trainingManager: TrainingManager
  private financialManager: FinancialManager
  private worldEventManager: WorldEventManager
  private timeManager: TimeManager
  private saveManager: SaveManager

  // Game State
  private gameState: GameState | null = null
  private gameConfig: GameConfig
  private isRunning: boolean = false
  private gameSpeed: number = 1
  private lastUpdateTime: number = 0
  private gameLoopInterval: NodeJS.Timeout | null = null

  // Game Statistics
  private gameStats = {
    totalNegotiations: 0,
    successfulContracts: 0,
    totalEarnings: 0,
    clientsSigned: 0,
    crisesHandled: 0,
    endorsementsSecured: 0
  }

  constructor(config: Partial<GameConfig> = {}) {
    super()

    // Initialize game configuration
    this.gameConfig = {
      startDate: new Date('2024-01-01'),
      gameSpeed: 1,
      difficulty: 'normal',
      enableAI: true,
      enableWorldEvents: true,
      enableMediaCrises: true,
      ...config
    }

    // Initialize all game managers
    this.initializeManagers()

    // Set up event listeners
    this.setupEventListeners()

    // Initialize game state
    this.initializeGameState()
  }

  private initializeManagers(): void {
    // Create managers with engine reference
    this.agentManager = new AgentManager(this)
    this.clientManager = new ClientManager(this)
    this.contractManager = new ContractManager(this)
    this.negotiationManager = new NegotiationManager(this)
    this.endorsementManager = new EndorsementManager(this)
    this.mediaManager = new MediaManager(this)
    this.trainingManager = new TrainingManager(this)
    this.financialManager = new FinancialManager(this)
    this.worldEventManager = new WorldEventManager(this)
    this.timeManager = new TimeManager(this)
    this.saveManager = new SaveManager(this)
  }

  private setupEventListeners(): void {
    // Agent events
    this.agentManager.on('agentUpdated', (agentId: string) => {
      this.emit('agentUpdated', agentId)
    })

    this.agentManager.on('reputationChanged', (agentId: string, newReputation: number) => {
      this.emit('reputationChanged', agentId, newReputation)
    })

    // Client events
    this.clientManager.on('clientSigned', (clientId: string) => {
      this.gameStats.clientsSigned++
      this.emit('clientSigned', clientId)
    })

    this.clientManager.on('clientReleased', (clientId: string) => {
      this.emit('clientReleased', clientId)
    })

    // Contract events
    this.contractManager.on('contractSigned', (contractId: string) => {
      this.gameStats.successfulContracts++
      this.emit('contractSigned', contractId)
    })

    this.contractManager.on('contractExpired', (contractId: string) => {
      this.emit('contractExpired', contractId)
    })

    // Negotiation events
    this.negotiationManager.on('negotiationStarted', (negotiationId: string) => {
      this.gameStats.totalNegotiations++
      this.emit('negotiationStarted', negotiationId)
    })

    this.negotiationManager.on('negotiationCompleted', (negotiationId: string, success: boolean) => {
      this.emit('negotiationCompleted', negotiationId, success)
    })

    // Media events
    this.mediaManager.on('crisisOccurred', (crisisId: string) => {
      this.gameStats.crisesHandled++
      this.emit('crisisOccurred', crisisId)
    })

    this.mediaManager.on('newsPublished', (newsId: string) => {
      this.emit('newsPublished', newsId)
    })

    // Financial events
    this.financialManager.on('transactionCompleted', (transactionId: string) => {
      this.emit('transactionCompleted', transactionId)
    })

    this.financialManager.on('bankruptcyRisk', (agentId: string) => {
      this.emit('bankruptcyRisk', agentId)
    })

    // World events
    this.worldEventManager.on('worldEventOccurred', (eventId: string) => {
      this.emit('worldEventOccurred', eventId)
    })

    // Time events
    this.timeManager.on('dayPassed', (date: Date) => {
      this.emit('dayPassed', date)
    })

    this.timeManager.on('weekPassed', (date: Date) => {
      this.emit('weekPassed', date)
      this.processWeeklyUpdates()
    })

    this.timeManager.on('monthPassed', (date: Date) => {
      this.emit('monthPassed', date)
      this.processMonthlyUpdates()
    })
  }

  private initializeGameState(): void {
    this.gameState = {
      currentDate: this.gameConfig.startDate,
      gameSpeed: this.gameConfig.gameSpeed,
      difficulty: this.gameConfig.difficulty,
      isPaused: false,
      agents: [],
      clients: [],
      contracts: [],
      negotiations: [],
      endorsements: [],
      newsEvents: [],
      worldEvents: [],
      gameStats: this.gameStats,
      saveSlots: [],
      currentSaveSlot: null
    }
  }

  // ============================================================================
  // GAME CONTROL METHODS
  // ============================================================================

  async start(): Promise<void> {
    if (this.isRunning) return

    try {
      this.isRunning = true
      this.lastUpdateTime = Date.now()

      // Start time manager
      await this.timeManager.start()

      // Start game loop
      this.startGameLoop()

      // Emit start event
      this.emit('gameStarted')

      console.log('🎯 JGP Game Engine Started Successfully!')
    } catch (error) {
      console.error('Failed to start JGP Game Engine:', error)
      this.emit('gameStartError', error)
      throw error
    }
  }

  pause(): void {
    if (!this.isRunning) return

    this.isRunning = false
    this.timeManager.pause()
    
    if (this.gameLoopInterval) {
      clearInterval(this.gameLoopInterval)
      this.gameLoopInterval = null
    }

    this.emit('gamePaused')
  }

  resume(): void {
    if (this.isRunning) return

    this.isRunning = true
    this.timeManager.resume()
    this.startGameLoop()

    this.emit('gameResumed')
  }

  stop(): void {
    this.isRunning = false
    this.timeManager.stop()
    
    if (this.gameLoopInterval) {
      clearInterval(this.gameLoopInterval)
      this.gameLoopInterval = null
    }

    this.emit('gameStopped')
  }

  private startGameLoop(): void {
    if (this.gameLoopInterval) {
      clearInterval(this.gameLoopInterval)
    }

    this.gameLoopInterval = setInterval(() => {
      this.gameLoop()
    }, 1000 / this.gameSpeed) // Update frequency based on game speed
  }

  private gameLoop(): void {
    if (!this.isRunning) return

    const currentTime = Date.now()
    const deltaTime = currentTime - this.lastUpdateTime
    this.lastUpdateTime = currentTime

    try {
      // Update all managers
      this.agentManager.update(deltaTime)
      this.clientManager.update(deltaTime)
      this.contractManager.update(deltaTime)
      this.negotiationManager.update(deltaTime)
      this.endorsementManager.update(deltaTime)
      this.mediaManager.update(deltaTime)
      this.trainingManager.update(deltaTime)
      this.financialManager.update(deltaTime)
      this.worldEventManager.update(deltaTime)
      this.timeManager.update(deltaTime)

      // Update game state
      this.updateGameState()

      // Emit state update
      this.emit('stateUpdate', this.gameState)
    } catch (error) {
      console.error('Game loop error:', error)
      this.emit('gameLoopError', error)
    }
  }

  // ============================================================================
  // GAME STATE MANAGEMENT
  // ============================================================================

  getGameState(): GameState {
    if (!this.gameState) {
      this.initializeGameState()
    }
    return this.gameState!
  }

  private updateGameState(): void {
    if (!this.gameState) return

    this.gameState = {
      ...this.gameState,
      currentDate: this.timeManager.getCurrentDate(),
      gameSpeed: this.gameSpeed,
      agents: this.agentManager.getAllAgents(),
      clients: this.clientManager.getAllClients(),
      contracts: this.contractManager.getAllContracts(),
      negotiations: this.negotiationManager.getAllNegotiations(),
      endorsements: this.endorsementManager.getAllEndorsements(),
      newsEvents: this.mediaManager.getAllNewsEvents(),
      worldEvents: this.worldEventManager.getAllWorldEvents(),
      gameStats: this.gameStats
    }
  }

  // ============================================================================
  // GAME SPEED CONTROL
  // ============================================================================

  setGameSpeed(speed: number): void {
    this.gameSpeed = Math.max(0.1, Math.min(10, speed)) // Clamp between 0.1x and 10x
    
    if (this.gameLoopInterval) {
      clearInterval(this.gameLoopInterval)
      this.startGameLoop()
    }

    this.emit('gameSpeedChanged', this.gameSpeed)
  }

  getGameSpeed(): number {
    return this.gameSpeed
  }

  // ============================================================================
  // WEEKLY & MONTHLY UPDATES
  // ============================================================================

  private processWeeklyUpdates(): void {
    // Process weekly financial updates
    this.financialManager.processWeeklyUpdates()
    
    // Process weekly client updates
    this.clientManager.processWeeklyUpdates()
    
    // Process weekly contract updates
    this.contractManager.processWeeklyUpdates()
    
    // Generate weekly news
    this.mediaManager.generateWeeklyNews()
    
    this.emit('weeklyUpdateCompleted')
  }

  private processMonthlyUpdates(): void {
    // Process monthly financial reports
    this.financialManager.processMonthlyReports()
    
    // Process monthly client performance
    this.clientManager.processMonthlyPerformance()
    
    // Process monthly market changes
    this.worldEventManager.processMonthlyMarketChanges()
    
    // Generate monthly reports
    this.generateMonthlyReports()
    
    this.emit('monthlyUpdateCompleted')
  }

  private generateMonthlyReports(): void {
    const reports = {
      agentPerformance: this.agentManager.generatePerformanceReport(),
      clientStatus: this.clientManager.generateStatusReport(),
      financialSummary: this.financialManager.generateSummaryReport(),
      marketAnalysis: this.worldEventManager.generateMarketReport()
    }

    this.emit('monthlyReportsGenerated', reports)
  }

  // ============================================================================
  // SAVE & LOAD SYSTEM
  // ============================================================================

  async saveGame(slotName: string): Promise<boolean> {
    try {
      const gameData = {
        gameState: this.getGameState(),
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      }

      const success = await this.saveManager.saveGame(slotName, gameData)
      
      if (success) {
        this.emit('gameSaved', slotName)
      }
      
      return success
    } catch (error) {
      console.error('Save game error:', error)
      this.emit('saveError', error)
      return false
    }
  }

  async loadGame(slotName: string): Promise<boolean> {
    try {
      const gameData = await this.saveManager.loadGame(slotName)
      
      if (gameData) {
        // Restore game state to all managers
        await this.restoreGameState(gameData.gameState)
        
        this.emit('gameLoaded', slotName)
        return true
      }
      
      return false
    } catch (error) {
      console.error('Load game error:', error)
      this.emit('loadError', error)
      return false
    }
  }

  private async restoreGameState(gameState: GameState): Promise<void> {
    // Restore time
    this.timeManager.setDate(gameState.currentDate)
    
    // Restore all manager states
    await this.agentManager.restoreState(gameState.agents)
    await this.clientManager.restoreState(gameState.clients)
    await this.contractManager.restoreState(gameState.contracts)
    await this.negotiationManager.restoreState(gameState.negotiations)
    await this.endorsementManager.restoreState(gameState.endorsements)
    await this.mediaManager.restoreState(gameState.newsEvents)
    await this.worldEventManager.restoreState(gameState.worldEvents)
    
    // Update current game state
    this.gameState = gameState
  }

  // ============================================================================
  // MANAGER ACCESS METHODS
  // ============================================================================

  getAgentManager(): AgentManager {
    return this.agentManager
  }

  getClientManager(): ClientManager {
    return this.clientManager
  }

  getContractManager(): ContractManager {
    return this.contractManager
  }

  getNegotiationManager(): NegotiationManager {
    return this.negotiationManager
  }

  getEndorsementManager(): EndorsementManager {
    return this.endorsementManager
  }

  getMediaManager(): MediaManager {
    return this.mediaManager
  }

  getTrainingManager(): TrainingManager {
    return this.trainingManager
  }

  getFinancialManager(): FinancialManager {
    return this.financialManager
  }

  getWorldEventManager(): WorldEventManager {
    return this.worldEventManager
  }

  getTimeManager(): TimeManager {
    return this.timeManager
  }

  // ============================================================================
  // GAME STATISTICS
  // ============================================================================

  getGameStats() {
    return { ...this.gameStats }
  }

  resetGameStats(): void {
    this.gameStats = {
      totalNegotiations: 0,
      successfulContracts: 0,
      totalEarnings: 0,
      clientsSigned: 0,
      crisesHandled: 0,
      endorsementsSecured: 0
    }
  }

  // ============================================================================
  // CLEANUP
  // ============================================================================

  destroy(): void {
    this.stop()
    
    // Destroy all managers
    this.agentManager.destroy()
    this.clientManager.destroy()
    this.contractManager.destroy()
    this.negotiationManager.destroy()
    this.endorsementManager.destroy()
    this.mediaManager.destroy()
    this.trainingManager.destroy()
    this.financialManager.destroy()
    this.worldEventManager.destroy()
    this.timeManager.destroy()
    this.saveManager.destroy()
    
    this.emit('gameDestroyed')
  }
}
