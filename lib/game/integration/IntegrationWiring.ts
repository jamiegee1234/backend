import { EventEmitter } from 'events'
import { ulid } from 'ulid'

// ============================================================================
// INTEGRATION WIRING - ONE SYSTEM
// ============================================================================
// Centralized event bus and orchestration for all engines
// ============================================================================

// Shared Conventions
export const INTEGRATION_CONSTANTS = {
  ID_FORMAT: 'ulid',
  TIME_FORMAT: 'ISO 8601 UTC',
  MONEY_UNIT: 'minor_units_pennies',
  CURRENCY: 'GBP',
  WEIGHT_UNIT: 'canonical_kg',
  API_VERSION: 'v1',
  AUTH_TYPE: 'JWT_Bearer',
  TRANSPORT: 'REST_EventBus'
} as const

// Event Bus Topic Names
export const EVENT_TOPICS = {
  ENGINE_MAIN: 'engine.main.*',
  ENGINE_SIM: 'engine.sim.*',
  ENGINE_SCOUTING: 'engine.scouting.*',
  ENGINE_CONTRACTS: 'engine.contracts.*',
  ENGINE_MEDIA: 'engine.media.*',
  ENGINE_MULTISPORT: 'engine.multisport.*',
  ENGINE_STORY: 'engine.story.*'
} as const

// Key Event Types
export const EVENT_TYPES = {
  // Fight Events
  FIGHT_SCHEDULED: 'fight.scheduled',
  FIGHT_LOCKED: 'fight.locked',
  FIGHT_SIM_REQUESTED: 'fight.sim.requested',
  FIGHT_SIM_COMPLETED: 'fight.sim.completed',
  
  // Ranking & Title Events
  RANKING_UPDATED: 'ranking.updated',
  TITLE_MANDATORY_DUE: 'title.mandatory.due',
  
  // Contract Events
  CONTRACT_OFFER_CREATED: 'contract.offer.created',
  CONTRACT_SIGNED: 'contract.signed',
  CONTRACT_FAILED: 'contract.failed',
  
  // Media Events
  MEDIA_HEADLINE_CREATED: 'media.headline.created',
  REPUTATION_CHANGED: 'reputation.changed',
  
  // Scouting Events
  SCOUTING_TRIP_CREATED: 'scouting.trip.created',
  PROSPECT_DISCOVERED: 'prospect.discovered',
  RECRUIT_SIGNED: 'recruit.signed',
  
  // Multi-Sport Events
  SPORT_ADDED: 'sport.added',
  LEAGUE_CREATED: 'league.created',
  TRANSFER_COMPLETED: 'transfer.completed',
  
  // Story/Dream World Events
  STORY_TRIGGERED: 'story.triggered',
  STORY_CHOICE_MADE: 'story.choice.made'
} as const

// GameEvent Envelope Structure
export interface GameEvent {
  id: string // ULID
  type: string // Event type from EVENT_TYPES
  source: string // Engine source (e.g., 'engine.main')
  ts: string // ISO 8601 UTC timestamp
  correlation_id?: string // ULID for workflow correlation
  actor?: {
    user_id: string
    role: 'promoter' | 'matchmaker' | 'commission' | 'analyst'
  }
  tenant_id?: string // Organization ID
  payload: Record<string, any> // Event-specific data
  schema_version: string // '1.0'
}

// Event Bus Implementation
export class IntegrationEventBus extends EventEmitter {
  private static instance: IntegrationEventBus
  private eventHistory: GameEvent[] = []
  private deadLetterQueue: GameEvent[] = []
  private maxHistorySize = 1000

  private constructor() {
    super()
    this.setupEventHandlers()
  }

  static getInstance(): IntegrationEventBus {
    if (!IntegrationEventBus.instance) {
      IntegrationEventBus.instance = new IntegrationEventBus()
    }
    return IntegrationEventBus.instance
  }

  private setupEventHandlers(): void {
    // Handle all events for logging and monitoring
    this.on('*', (event: GameEvent) => {
      this.logEvent(event)
      this.addToHistory(event)
    })

    // Handle dead letter queue
    this.on('error', (error: Error, event: GameEvent) => {
      console.error('Event processing error:', error, event)
      this.addToDeadLetterQueue(event)
    })
  }

  // Publish event to specific topic
  publish(topic: string, event: GameEvent): void {
    try {
      // Validate event structure
      this.validateEvent(event)
      
      // Emit to topic
      this.emit(topic, event)
      
      // Also emit to wildcard for global handlers
      this.emit('*', event)
      
      console.log(`📡 Event published: ${event.type} to ${topic}`)
    } catch (error) {
      console.error('Event publishing error:', error)
      this.addToDeadLetterQueue(event)
    }
  }

  // Subscribe to topic
  subscribe(topic: string, handler: (event: GameEvent) => void): void {
    this.on(topic, handler)
    console.log(`📥 Subscribed to topic: ${topic}`)
  }

  // Subscribe to wildcard (all events)
  subscribeToAll(handler: (event: GameEvent) => void): void {
    this.on('*', handler)
    console.log('📥 Subscribed to all events')
  }

  // Create standardized event
  createEvent(
    type: string,
    source: string,
    payload: Record<string, any>,
    correlationId?: string,
    actor?: GameEvent['actor'],
    tenantId?: string
  ): GameEvent {
    return {
      id: ulid(),
      type,
      source,
      ts: new Date().toISOString(),
      correlation_id: correlationId,
      actor,
      tenant_id: tenantId,
      payload,
      schema_version: '1.0'
    }
  }

  private validateEvent(event: GameEvent): void {
    if (!event.id || !event.type || !event.source || !event.ts) {
      throw new Error('Invalid event structure')
    }
    
    if (!Object.values(EVENT_TYPES).includes(event.type)) {
      console.warn(`Unknown event type: ${event.type}`)
    }
  }

  private logEvent(event: GameEvent): void {
    console.log(`📋 Event: ${event.type} from ${event.source} at ${event.ts}`)
  }

  private addToHistory(event: GameEvent): void {
    this.eventHistory.push(event)
    if (this.eventHistory.length > this.maxHistorySize) {
      this.eventHistory.shift()
    }
  }

  private addToDeadLetterQueue(event: GameEvent): void {
    this.deadLetterQueue.push(event)
    console.warn(`⚠️ Event added to DLQ: ${event.type}`)
  }

  // Get event history
  getEventHistory(): GameEvent[] {
    return [...this.eventHistory]
  }

  // Get dead letter queue
  getDeadLetterQueue(): GameEvent[] {
    return [...this.deadLetterQueue]
  }

  // Clear dead letter queue
  clearDeadLetterQueue(): void {
    this.deadLetterQueue = []
  }
}

// Service Orchestrator
export class ServiceOrchestrator {
  private eventBus: IntegrationEventBus
  private services: Map<string, any> = new Map()
  private workflows: Map<string, any[]> = new Map()

  constructor() {
    this.eventBus = IntegrationEventBus.getInstance()
    this.setupWorkflowHandlers()
  }

  // Register a service
  registerService(name: string, service: any): void {
    this.services.set(name, service)
    console.log(`🔧 Service registered: ${name}`)
  }

  // Get a service
  getService<T>(name: string): T | undefined {
    return this.services.get(name) as T
  }

  // Define a workflow
  defineWorkflow(name: string, steps: any[]): void {
    this.workflows.set(name, steps)
    console.log(`🔄 Workflow defined: ${name}`)
  }

  // Execute a workflow
  async executeWorkflow(name: string, initialData: any): Promise<any> {
    const workflow = this.workflows.get(name)
    if (!workflow) {
      throw new Error(`Workflow not found: ${name}`)
    }

    const correlationId = ulid()
    let currentData = { ...initialData, correlationId }

    console.log(`🚀 Executing workflow: ${name} (${correlationId})`)

    for (const step of workflow) {
      try {
        const result = await this.executeStep(step, currentData)
        currentData = { ...currentData, ...result }
        
        // Emit workflow progress event
        this.eventBus.publish('engine.main.workflow.progress', 
          this.eventBus.createEvent(
            'workflow.progress',
            'engine.main',
            { workflow: name, step: step.name, data: currentData },
            correlationId
          )
        )
      } catch (error) {
        console.error(`Workflow step failed: ${step.name}`, error)
        
        // Emit workflow failure event
        this.eventBus.publish('engine.main.workflow.failed',
          this.eventBus.createEvent(
            'workflow.failed',
            'engine.main',
            { workflow: name, step: step.name, error: error.message },
            correlationId
          )
        )
        
        throw error
      }
    }

    console.log(`✅ Workflow completed: ${name} (${correlationId})`)
    return currentData
  }

  private async executeStep(step: any, data: any): Promise<any> {
    const service = this.services.get(step.service)
    if (!service) {
      throw new Error(`Service not found: ${step.service}`)
    }

    const method = service[step.method]
    if (typeof method !== 'function') {
      throw new Error(`Method not found: ${step.method} on ${step.service}`)
    }

    return await method.call(service, data)
  }

  private setupWorkflowHandlers(): void {
    // Handle fight scheduling workflow
    this.eventBus.subscribe('engine.main.fight.scheduled', async (event) => {
      try {
        await this.executeWorkflow('fight_scheduling', event.payload)
      } catch (error) {
        console.error('Fight scheduling workflow failed:', error)
      }
    })

    // Handle fight simulation workflow
    this.eventBus.subscribe('engine.main.fight.sim.requested', async (event) => {
      try {
        await this.executeWorkflow('fight_simulation', event.payload)
      } catch (error) {
        console.error('Fight simulation workflow failed:', error)
      }
    })
  }
}

// Integration Wiring Manager
export class IntegrationWiringManager {
  private eventBus: IntegrationEventBus
  private orchestrator: ServiceOrchestrator
  private isInitialized: boolean = false

  constructor() {
    this.eventBus = IntegrationEventBus.getInstance()
    this.orchestrator = new ServiceOrchestrator()
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return

    try {
      console.log('🔌 Initializing Integration Wiring...')

      // Set up default workflows
      this.setupDefaultWorkflows()

      // Set up cross-engine event handlers
      this.setupCrossEngineHandlers()

      this.isInitialized = true
      console.log('✅ Integration Wiring initialized')
    } catch (error) {
      console.error('❌ Integration Wiring initialization failed:', error)
      throw error
    }
  }

  private setupDefaultWorkflows(): void {
    // Fight Scheduling Workflow: Schedule → Contracts → Lock
    this.orchestrator.defineWorkflow('fight_scheduling', [
      { name: 'create_contracts', service: 'contracts', method: 'createBoutOffers' },
      { name: 'wait_for_signatures', service: 'contracts', method: 'waitForSignatures' },
      { name: 'lock_event', service: 'main', method: 'lockEvent' }
    ])

    // Fight Simulation Workflow: Sim → Results → Media → Rankings
    this.orchestrator.defineWorkflow('fight_simulation', [
      { name: 'simulate_fight', service: 'sim', method: 'simulateFight' },
      { name: 'generate_media', service: 'media', method: 'generateHeadlines' },
      { name: 'update_rankings', service: 'main', method: 'updateRankings' }
    ])
  }

  private setupCrossEngineHandlers(): void {
    // Fight Simulation → Media
    this.eventBus.subscribe('engine.sim.fight.sim.completed', async (event) => {
      try {
        const mediaService = this.orchestrator.getService('media')
        if (mediaService) {
          await mediaService.generateHeadlines(event.payload)
        }
      } catch (error) {
        console.error('Media generation failed:', error)
      }
    })

    // Fight Simulation → Rankings
    this.eventBus.subscribe('engine.sim.fight.sim.completed', async (event) => {
      try {
        const mainService = this.orchestrator.getService('main')
        if (mainService) {
          await mainService.updateRankings(event.payload)
        }
      } catch (error) {
        console.error('Rankings update failed:', error)
      }
    })

    // Multi-Sport → Scouting
    this.eventBus.subscribe('engine.multisport.sport.added', async (event) => {
      try {
        const scoutingService = this.orchestrator.getService('scouting')
        if (scoutingService) {
          await scoutingService.initializeSportScouting(event.payload)
        }
      } catch (error) {
        console.error('Sport scouting initialization failed:', error)
      }
    })

    // Dream World → Story
    this.eventBus.subscribe('engine.story.dream.triggered', async (event) => {
      try {
        const storyService = this.orchestrator.getService('story')
        if (storyService) {
          await storyService.processDreamEvent(event.payload)
        }
      } catch (error) {
        console.error('Dream story processing failed:', error)
      }
    })
  }

  // Get event bus instance
  getEventBus(): IntegrationEventBus {
    return this.eventBus
  }

  // Get orchestrator instance
  getOrchestrator(): ServiceOrchestrator {
    return this.orchestrator
  }

  // Check if system is ready
  isReady(): boolean {
    return this.isInitialized
  }

  // Get system status
  getStatus(): Record<string, any> {
    return {
      isInitialized: this.isInitialized,
      eventBusStatus: 'active',
      orchestratorStatus: 'active',
      registeredServices: Array.from(this.orchestrator.getService('services')?.keys() || []),
      activeWorkflows: Array.from(this.orchestrator.getService('workflows')?.keys() || [])
    }
  }
}

// Export singleton instance
export const integrationWiring = new IntegrationWiringManager()
