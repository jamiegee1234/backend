import { EventEmitter } from "events"
import type { 
  GameEvent, 
  EventType, 
  EventCategory, 
  EventConsequence, 
  EventChoice, 
  EventRequirement 
} from "../analytics/AnalyticsTypes"

export class WorldEventEngine extends EventEmitter {
  private activeEvents: Map<string, GameEvent> = new Map()
  private eventHistory: GameEvent[] = []
  private eventTemplates: Map<string, GameEvent> = new Map()
  private eventChains: Map<string, string[]> = new Map()
  private globalEventCooldowns: Map<string, number> = new Map()
  private playerEventPreferences: Map<string, EventType[]> = new Map()

  constructor() {
    super()
    this.initializeEventTemplates()
    this.initializeEventChains()
  }

  // ============================================================================
  // EVENT GENERATION AND MANAGEMENT
  // ============================================================================

  async generateWorldEvents(context: any): Promise<GameEvent[]> {
    const events: GameEvent[] = []
    
    // Generate global events based on world state
    const globalEvents = await this.generateGlobalEvents(context)
    events.push(...globalEvents)
    
    // Generate sport-specific events
    const sportEvents = await this.generateSportEvents(context)
    events.push(...sportEvents)
    
    // Generate player-specific events
    const playerEvents = await this.generatePlayerEvents(context)
    events.push(...playerEvents)
    
    // Check for event chains and triggers
    const chainEvents = await this.checkEventChains(context)
    events.push(...chainEvents)
    
    // Filter events based on probability and cooldowns
    const filteredEvents = this.filterEvents(events, context)
    
    return filteredEvents
  }

  async generateGlobalEvents(context: any): Promise<GameEvent[]> {
    const events: GameEvent[] = []
    const currentTime = Date.now()
    
    // Economic events
    if (this.shouldTriggerEvent('economic_recession', currentTime)) {
      const recessionEvent = this.createEconomicEvent('recession', context)
      events.push(recessionEvent)
      this.globalEventCooldowns.set('economic_recession', currentTime + recessionEvent.cooldown)
    }
    
    if (this.shouldTriggerEvent('economic_boom', currentTime)) {
      const boomEvent = this.createEconomicEvent('boom', context)
      events.push(boomEvent)
      this.globalEventCooldowns.set('economic_boom', currentTime + boomEvent.cooldown)
    }
    
    // Health events
    if (this.shouldTriggerEvent('pandemic_outbreak', currentTime)) {
      const pandemicEvent = this.createHealthEvent('pandemic', context)
      events.push(pandemicEvent)
      this.globalEventCooldowns.set('pandemic_outbreak', currentTime + pandemicEvent.cooldown)
    }
    
    // Political events
    if (this.shouldTriggerEvent('political_change', currentTime)) {
      const politicalEvent = this.createPoliticalEvent('change', context)
      events.push(politicalEvent)
      this.globalEventCooldowns.set('political_change', currentTime + politicalEvent.cooldown)
    }
    
    // Environmental events
    if (this.shouldTriggerEvent('natural_disaster', currentTime)) {
      const disasterEvent = this.createEnvironmentalEvent('disaster', context)
      events.push(disasterEvent)
      this.globalEventCooldowns.set('natural_disaster', currentTime + disasterEvent.cooldown)
    }
    
    return events
  }

  async generateSportEvents(context: any): Promise<GameEvent[]> {
    const events: GameEvent[] = []
    const currentTime = Date.now()
    
    // Rule changes
    if (this.shouldTriggerEvent('rule_changes', currentTime)) {
      const ruleEvent = this.createSportEvent('rule_changes', context)
      events.push(ruleEvent)
      this.globalEventCooldowns.set('rule_changes', currentTime + ruleEvent.cooldown)
    }
    
    // New competitions
    if (this.shouldTriggerEvent('new_competition', currentTime)) {
      const competitionEvent = this.createSportEvent('new_competition', context)
      events.push(competitionEvent)
      this.globalEventCooldowns.set('new_competition', currentTime + competitionEvent.cooldown)
    }
    
    // Scandal outbreaks
    if (this.shouldTriggerEvent('scandal_outbreak', currentTime)) {
      const scandalEvent = this.createSportEvent('scandal', context)
      events.push(scandalEvent)
      this.globalEventCooldowns.set('scandal_outbreak', currentTime + scandalEvent.cooldown)
    }
    
    // Technology adoption
    if (this.shouldTriggerEvent('tech_adoption', currentTime)) {
      const techEvent = this.createSportEvent('tech_adoption', context)
      events.push(techEvent)
      this.globalEventCooldowns.set('tech_adoption', currentTime + techEvent.cooldown)
    }
    
    return events
  }

  async generatePlayerEvents(context: any): Promise<GameEvent[]> {
    const events: GameEvent[] = []
    const players = context.players || []
    
    for (const player of players) {
      // Family issues
      if (this.shouldTriggerPlayerEvent(player, 'family_issues')) {
        const familyEvent = this.createPlayerEvent('family_issues', player, context)
        events.push(familyEvent)
      }
      
      // Legal problems
      if (this.shouldTriggerPlayerEvent(player, 'legal_problems')) {
        const legalEvent = this.createPlayerEvent('legal_problems', player, context)
        events.push(legalEvent)
      }
      
      // Career opportunities
      if (this.shouldTriggerPlayerEvent(player, 'career_opportunity')) {
        const careerEvent = this.createPlayerEvent('career_opportunity', player, context)
        events.push(careerEvent)
      }
      
      // Health issues
      if (this.shouldTriggerPlayerEvent(player, 'health_issues')) {
        const healthEvent = this.createPlayerEvent('health_issues', player, context)
        events.push(healthEvent)
      }
      
      // Relationship events
      if (this.shouldTriggerPlayerEvent(player, 'relationship_event')) {
        const relationshipEvent = this.createPlayerEvent('relationship_event', player, context)
        events.push(relationshipEvent)
      }
    }
    
    return events
  }

  // ============================================================================
  // EVENT PROCESSING AND EXECUTION
  // ============================================================================

  async processEvent(event: GameEvent, playerChoices?: Record<string, string>): Promise<void> {
    // Add event to active events
    this.activeEvents.set(event.id, event)
    
    // Emit event started
    this.emit('eventStarted', event)
    
    // Process player choices if provided
    if (playerChoices) {
      await this.processPlayerChoices(event, playerChoices)
    }
    
    // Apply event consequences
    await this.applyEventConsequences(event)
    
    // Check for event chains
    await this.triggerEventChains(event)
    
    // Move to event history
    this.activeEvents.delete(event.id)
    this.eventHistory.push(event)
    
    // Emit event completed
    this.emit('eventCompleted', event)
  }

  async processPlayerChoices(event: GameEvent, choices: Record<string, string>): Promise<void> {
    for (const [choiceId, selectedOption] of Object.entries(choices)) {
      const choice = event.choices?.find(c => c.id === choiceId)
      if (!choice) continue
      
      // Apply choice consequences
      for (const consequence of choice.consequences) {
        await this.applyConsequence(consequence, event.affectedEntities)
      }
      
      // Emit choice made event
      this.emit('choiceMade', { event, choice, selectedOption })
    }
  }

  async applyEventConsequences(event: GameEvent): Promise<void> {
    for (const consequence of event.consequences) {
      await this.applyConsequence(consequence, event.affectedEntities)
    }
  }

  private async applyConsequence(consequence: EventConsequence, affectedEntities: string[]): Promise<void> {
    // Apply consequence to all affected entities
    for (const entityId of affectedEntities) {
      switch (consequence.type) {
        case 'stat_change':
          await this.applyStatChange(entityId, consequence.target, consequence.value)
          break
        case 'relationship_change':
          await this.applyRelationshipChange(entityId, consequence.target, consequence.value)
          break
        case 'financial_change':
          await this.applyFinancialChange(entityId, consequence.value)
          break
        case 'career_change':
          await this.applyCareerChange(entityId, consequence.value)
          break
      }
    }
    
    // Emit consequence applied
    this.emit('consequenceApplied', { consequence, affectedEntities })
  }

  // ============================================================================
  // EVENT CHAIN SYSTEM
  // ============================================================================

  async checkEventChains(context: any): Promise<GameEvent[]> {
    const chainEvents: GameEvent[] = []
    
    for (const [triggerEvent, chainEventIds] of this.eventChains) {
      if (this.shouldTriggerChain(triggerEvent, context)) {
        for (const eventId of chainEventIds) {
          const chainEvent = this.eventTemplates.get(eventId)
          if (chainEvent) {
            const contextualizedEvent = this.contextualizeEvent(chainEvent, context)
            chainEvents.push(contextualizedEvent)
          }
        }
      }
    }
    
    return chainEvents
  }

  async triggerEventChains(triggerEvent: GameEvent): Promise<void> {
    const chainEventIds = this.eventChains.get(triggerEvent.type)
    if (!chainEventIds) return
    
    for (const eventId of chainEventIds) {
      const chainEvent = this.eventTemplates.get(eventId)
      if (chainEvent) {
        // Create a delayed chain event
        setTimeout(() => {
          this.emit('chainEventTriggered', { triggerEvent, chainEvent })
        }, Math.random() * 5000 + 2000) // 2-7 second delay
      }
    }
  }

  // ============================================================================
  // EVENT TEMPLATES AND CREATION
  // ============================================================================

  private initializeEventTemplates(): void {
    // Economic Events
    this.eventTemplates.set('economic_recession', {
      id: 'economic_recession',
      type: 'market',
      title: 'Economic Recession',
      description: 'A global economic downturn affects all markets and player values',
      severity: 'high',
      category: 'negative',
      timestamp: Date.now(),
      duration: 30 * 24 * 60 * 60 * 1000, // 30 days
      affectedEntities: [],
      consequences: [
        {
          type: 'financial_change',
          target: 'all',
          value: -0.15,
          duration: 30 * 24 * 60 * 60 * 1000,
          description: '15% reduction in all financial metrics'
        }
      ],
      choices: [
        {
          id: 'invest_defensive',
          text: 'Invest in defensive assets',
          consequences: [
            {
              type: 'financial_change',
              target: 'player',
              value: -0.05,
              duration: 30 * 24 * 60 * 60 * 1000,
              description: '5% reduction in financial metrics'
            }
          ],
          requirements: [],
          probability: 0.8,
          cost: 1000000,
          timeRequired: 24 * 60 * 60 * 1000
        },
        {
          id: 'wait_out',
          text: 'Wait out the recession',
          consequences: [
            {
              type: 'financial_change',
              target: 'player',
              value: -0.20,
              duration: 30 * 24 * 60 * 60 * 1000,
              description: '20% reduction in financial metrics'
            }
          ],
          requirements: [],
          probability: 1.0,
          cost: 0,
          timeRequired: 0
        }
      ],
      requirements: [],
      probability: 0.1,
      cooldown: 365 * 24 * 60 * 60 * 1000 // 1 year
    })

    // Health Events
    this.eventTemplates.set('pandemic_outbreak', {
      id: 'pandemic_outbreak',
      type: 'health',
      title: 'Global Health Crisis',
      description: 'A health crisis affects player fitness and match availability',
      severity: 'critical',
      category: 'negative',
      timestamp: Date.now(),
      duration: 60 * 24 * 60 * 60 * 1000, // 60 days
      affectedEntities: [],
      consequences: [
        {
          type: 'stat_change',
          target: 'fitness',
          value: -0.20,
          duration: 60 * 24 * 60 * 60 * 1000,
          description: '20% reduction in player fitness'
        }
      ],
      choices: [
        {
          id: 'implement_protocols',
          text: 'Implement strict health protocols',
          consequences: [
            {
              type: 'stat_change',
              target: 'fitness',
              value: -0.10,
              duration: 60 * 24 * 60 * 60 * 1000,
              description: '10% reduction in player fitness'
            }
          ],
          requirements: [],
          probability: 0.9,
          cost: 500000,
          timeRequired: 24 * 60 * 60 * 1000
        }
      ],
      requirements: [],
      probability: 0.05,
      cooldown: 365 * 24 * 60 * 60 * 1000 // 1 year
    })

    // Sport Events
    this.eventTemplates.set('rule_changes', {
      id: 'rule_changes',
      type: 'sport',
      title: 'Rule Changes Announced',
      description: 'New rules affect gameplay and player strategies',
      severity: 'medium',
      category: 'mixed',
      timestamp: Date.now(),
      duration: 7 * 24 * 60 * 60 * 1000, // 7 days
      affectedEntities: [],
      consequences: [
        {
          type: 'stat_change',
          target: 'adaptability',
          value: 0.10,
          duration: 7 * 24 * 60 * 60 * 1000,
          description: '10% increase in player adaptability'
        }
      ],
      choices: [
        {
          id: 'adapt_strategy',
          text: 'Adapt team strategy to new rules',
          consequences: [
            {
              type: 'stat_change',
              target: 'performance',
              value: 0.15,
              duration: 7 * 24 * 60 * 60 * 1000,
              description: '15% increase in team performance'
            }
          ],
          requirements: [],
          probability: 0.8,
          cost: 200000,
          timeRequired: 24 * 60 * 60 * 1000
        }
      ],
      requirements: [],
      probability: 0.2,
      cooldown: 180 * 24 * 60 * 60 * 1000 // 6 months
    })
  }

  private initializeEventChains(): void {
    // Economic recession can trigger other events
    this.eventChains.set('economic_recession', [
      'player_contract_negotiations',
      'market_value_decline',
      'sponsorship_reduction'
    ])
    
    // Health crisis can trigger other events
    this.eventChains.set('pandemic_outbreak', [
      'match_cancellations',
      'training_restrictions',
      'fan_attendance_decline'
    ])
    
    // Rule changes can trigger other events
    this.eventChains.set('rule_changes', [
      'tactical_adaptation',
      'player_development_focus',
      'coaching_changes'
    ])
  }

  // ============================================================================
  // HELPER METHODS
  // ============================================================================

  private shouldTriggerEvent(eventType: string, currentTime: number): boolean {
    const lastOccurrence = this.globalEventCooldowns.get(eventType)
    if (!lastOccurrence) return true
    
    return currentTime >= lastOccurrence
  }

  private shouldTriggerPlayerEvent(player: any, eventType: string): boolean {
    // Check player's event history and preferences
    const playerHistory = this.eventHistory.filter(e => 
      e.affectedEntities.includes(player.id) && e.type === eventType
    )
    
    // Don't trigger same event type too frequently for same player
    if (playerHistory.length > 0) {
      const lastOccurrence = Math.max(...playerHistory.map(e => e.timestamp))
      const timeSinceLast = Date.now() - lastOccurrence
      if (timeSinceLast < 7 * 24 * 60 * 60 * 1000) return false // 7 days minimum
    }
    
    // Check player's current state for event triggers
    return this.checkPlayerEventTriggers(player, eventType)
  }

  private checkPlayerEventTriggers(player: any, eventType: string): boolean {
    switch (eventType) {
      case 'family_issues':
        return player.stress > 70 || player.happiness < 30
      case 'legal_problems':
        return player.reputation < 40 || player.controversies > 2
      case 'career_opportunity':
        return player.performance > 80 && player.ambition > 70
      case 'health_issues':
        return player.fitness < 50 || player.injuries > 0
      case 'relationship_event':
        return player.social < 40 || player.relationships.length < 2
      default:
        return Math.random() < 0.1 // 10% base chance
    }
  }

  private shouldTriggerChain(triggerEvent: string, context: any): boolean {
    // Check if the trigger event has occurred recently
    const recentEvents = this.eventHistory.filter(e => 
      e.type === triggerEvent && 
      Date.now() - e.timestamp < 24 * 60 * 60 * 1000 // Last 24 hours
    )
    
    return recentEvents.length > 0
  }

  private filterEvents(events: GameEvent[], context: any): GameEvent[] {
    return events.filter(event => {
      // Check probability
      if (Math.random() > event.probability) return false
      
      // Check cooldowns
      if (this.globalEventCooldowns.has(event.type)) {
        const lastOccurrence = this.globalEventCooldowns.get(event.type)!
        if (Date.now() < lastOccurrence) return false
      }
      
      // Check requirements
      if (event.requirements) {
        for (const requirement of event.requirements) {
          if (!this.checkRequirement(requirement, context)) return false
        }
      }
      
      return true
    })
  }

  private checkRequirement(requirement: EventRequirement, context: any): boolean {
    // Implementation would check if the requirement is met
    // This is a simplified version
    return true
  }

  private contextualizeEvent(event: GameEvent, context: any): GameEvent {
    // Create a copy of the event and customize it for the current context
    return {
      ...event,
      id: `${event.id}_${Date.now()}`,
      timestamp: Date.now(),
      affectedEntities: this.determineAffectedEntities(event, context)
    }
  }

  private determineAffectedEntities(event: GameEvent, context: any): string[] {
    // Determine which entities should be affected by this event
    // This would be based on the event type and current game state
    return context.players?.map((p: any) => p.id) || []
  }

  private createEconomicEvent(type: string, context: any): GameEvent {
    // Create economic events based on type
    const template = this.eventTemplates.get(`economic_${type}`)
    if (template) {
      return this.contextualizeEvent(template, context)
    }
    
    // Fallback event creation
    return {
      id: `economic_${type}_${Date.now()}`,
      type: 'market',
      title: `Economic ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      description: `An economic ${type} affects the market`,
      severity: 'medium',
      category: 'mixed',
      timestamp: Date.now(),
      duration: 30 * 24 * 60 * 60 * 1000,
      affectedEntities: [],
      consequences: [],
      probability: 0.1,
      cooldown: 365 * 24 * 60 * 60 * 1000
    }
  }

  private createHealthEvent(type: string, context: any): GameEvent {
    // Similar implementation for health events
    return this.createGenericEvent('health', type, context)
  }

  private createPoliticalEvent(type: string, context: any): GameEvent {
    // Similar implementation for political events
    return this.createGenericEvent('political', type, context)
  }

  private createEnvironmentalEvent(type: string, context: any): GameEvent {
    // Similar implementation for environmental events
    return this.createGenericEvent('environmental', type, context)
  }

  private createSportEvent(type: string, context: any): GameEvent {
    // Similar implementation for sport events
    return this.createGenericEvent('sport', type, context)
  }

  private createPlayerEvent(type: string, player: any, context: any): GameEvent {
    // Create player-specific events
    return {
      id: `player_${type}_${player.id}_${Date.now()}`,
      type: 'personal',
      title: `${player.name} - ${type.replace('_', ' ')}`,
      description: `A ${type.replace('_', ' ')} affects ${player.name}`,
      severity: 'medium',
      category: 'mixed',
      timestamp: Date.now(),
      duration: 7 * 24 * 60 * 60 * 1000,
      affectedEntities: [player.id],
      consequences: [],
      probability: 0.3,
      cooldown: 30 * 24 * 60 * 60 * 1000
    }
  }

  private createGenericEvent(category: string, type: string, context: any): GameEvent {
    return {
      id: `${category}_${type}_${Date.now()}`,
      type: category as EventType,
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} ${type.replace('_', ' ')}`,
      description: `A ${category} ${type.replace('_', ' ')} occurs`,
      severity: 'medium',
      category: 'neutral',
      timestamp: Date.now(),
      duration: 7 * 24 * 60 * 60 * 1000,
      affectedEntities: [],
      consequences: [],
      probability: 0.1,
      cooldown: 180 * 24 * 60 * 60 * 1000
    }
  }

  // Placeholder methods for applying consequences
  private async applyStatChange(entityId: string, target: string, value: number): Promise<void> {
    // Implementation would modify entity stats
    this.emit('statChanged', { entityId, target, value })
  }

  private async applyRelationshipChange(entityId: string, target: string, value: number): Promise<void> {
    // Implementation would modify entity relationships
    this.emit('relationshipChanged', { entityId, target, value })
  }

  private async applyFinancialChange(entityId: string, value: number): Promise<void> {
    // Implementation would modify entity finances
    this.emit('financialChanged', { entityId, value })
  }

  private async applyCareerChange(entityId: string, value: number): Promise<void> {
    // Implementation would modify entity career
    this.emit('careerChanged', { entityId, value })
  }

  // ============================================================================
  // PUBLIC API METHODS
  // ============================================================================

  getActiveEvents(): GameEvent[] {
    return Array.from(this.activeEvents.values())
  }

  getEventHistory(): GameEvent[] {
    return this.eventHistory
  }

  getEventTemplates(): Map<string, GameEvent> {
    return this.eventTemplates
  }

  addEventTemplate(id: string, template: GameEvent): void {
    this.eventTemplates.set(id, template)
  }

  removeEventTemplate(id: string): void {
    this.eventTemplates.delete(id)
  }

  clearEventHistory(): void {
    this.eventHistory = []
  }

  setPlayerEventPreferences(playerId: string, preferences: EventType[]): void {
    this.playerEventPreferences.set(playerId, preferences)
  }

  getPlayerEventPreferences(playerId: string): EventType[] {
    return this.playerEventPreferences.get(playerId) || []
  }
}
