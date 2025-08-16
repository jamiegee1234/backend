import { EventEmitter } from 'events'
import type { Client, JGPGameEngine } from '../types/GameTypes'

export class ClientManager extends EventEmitter {
  private gameEngine: JGPGameEngine
  private clients: Map<string, Client> = new Map()

  constructor(gameEngine: JGPGameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  // ============================================================================
  // CLIENT MANAGEMENT
  // ============================================================================

  async createClient(clientData: Partial<Client>): Promise<Client> {
    const id = crypto.randomUUID()
    const now = new Date()
    
    const client: Client = {
      id,
      agent_id: clientData.agent_id || '',
      name: clientData.name || 'New Client',
      nickname: clientData.nickname,
      sport: clientData.sport || 'football',
      nationality: clientData.nationality || 'Unknown',
      age: clientData.age || 25,
      height_cm: clientData.height_cm,
      weight_kg: clientData.weight_kg,
      overall: clientData.overall || 50,
      potential: clientData.potential || 50,
      form: clientData.form || 50,
      condition: clientData.condition || 100,
      ambition: clientData.ambition || 50,
      loyalty: clientData.loyalty || 50,
      ego: clientData.ego || 50,
      discipline: clientData.discipline || 50,
      professionalism: clientData.professionalism || 50,
      morale: clientData.morale || 50,
      stress_level: clientData.stress_level || 0,
      burnout_risk: clientData.burnout_risk || 0,
      market_value: clientData.market_value || 0,
      fame_rating: clientData.fame_rating || 10,
      social_media_followers: clientData.social_media_followers || 0,
      career_stage: clientData.career_stage || 'rising',
      total_earnings: clientData.total_earnings || 0,
      current_salary: clientData.current_salary || 0,
      personal_issues: clientData.personal_issues || {},
      family_situation: clientData.family_situation || {},
      lifestyle_choices: clientData.lifestyle_choices || {},
      ai_portrait_url: clientData.ai_portrait_url,
      ai_voice_profile: clientData.ai_voice_profile || {},
      ai_personality_traits: clientData.ai_personality_traits || {},
      created_at: now,
      updated_at: now
    }

    this.clients.set(id, client)
    this.emit('clientCreated', client)
    return client
  }

  getClient(id: string): Client | null {
    return this.clients.get(id) || null
  }

  getAllClients(): Client[] {
    return Array.from(this.clients.values())
  }

  getClientsByAgent(agentId: string): Client[] {
    return Array.from(this.clients.values()).filter(client => client.agent_id === agentId)
  }

  getActiveClients(): Client[] {
    return Array.from(this.clients.values()).filter(client => client.condition > 0)
  }

  getClientsBySport(sport: string): Client[] {
    return Array.from(this.clients.values()).filter(client => client.sport === sport)
  }

  // ============================================================================
  // CLIENT OPERATIONS
  // ============================================================================

  updateClient(id: string, updates: Partial<Client>): boolean {
    const client = this.clients.get(id)
    if (!client) return false

    const updatedClient: Client = {
      ...client,
      ...updates,
      updated_at: new Date()
    }

    this.clients.set(id, updatedClient)
    this.emit('clientUpdated', id)
    return true
  }

  signClient(clientId: string, agentId: string): boolean {
    const client = this.clients.get(clientId)
    if (!client) return false

    // Check if agent can sign more clients
    const agent = this.gameEngine.getAgentManager().getAgent(agentId)
    if (!agent || !this.gameEngine.getAgentManager().canSignClient(agentId)) {
      return false
    }

    this.updateClient(clientId, { agent_id: agentId })
    this.emit('clientSigned', clientId)
    return true
  }

  releaseClient(clientId: string): boolean {
    const client = this.clients.get(clientId)
    if (!client) return false

    this.updateClient(clientId, { agent_id: '' })
    this.emit('clientReleased', clientId)
    return true
  }

  // ============================================================================
  // CLIENT DEVELOPMENT
  // ============================================================================

  improveClient(clientId: string, attribute: keyof Pick<Client, 'overall' | 'form' | 'condition' | 'morale'>, amount: number): boolean {
    const client = this.clients.get(clientId)
    if (!client) return false

    const currentValue = client[attribute]
    const maxValue = attribute === 'overall' || attribute === 'form' ? 99 : 100
    const newValue = Math.max(1, Math.min(maxValue, currentValue + amount))
    
    this.updateClient(clientId, { [attribute]: newValue })
    this.emit('clientImproved', clientId, attribute, newValue)
    
    return true
  }

  trainClient(clientId: string, trainingType: string, intensity: number): boolean {
    const client = this.clients.get(clientId)
    if (!client) return false

    // Calculate training effects
    const formGain = Math.min(5, intensity * 0.1)
    const conditionLoss = Math.min(10, intensity * 0.2)
    const moraleGain = Math.min(3, intensity * 0.05)

    // Apply training effects
    this.improveClient(clientId, 'form', formGain)
    this.updateClient(clientId, { 
      condition: Math.max(0, client.condition - conditionLoss),
      morale: Math.min(100, client.morale + moraleGain)
    })

    this.emit('clientTrained', clientId, trainingType, { formGain, conditionLoss, moraleGain })
    return true
  }

  // ============================================================================
  // CLIENT PERFORMANCE
  // ============================================================================

  calculateClientPerformance(clientId: string): number {
    const client = this.clients.get(clientId)
    if (!client) return 0

    let performance = client.overall * 0.4
    performance += client.form * 0.3
    performance += client.condition * 0.2
    performance += client.morale * 0.1

    // Apply form modifiers
    if (client.form > 80) performance *= 1.2
    else if (client.form < 30) performance *= 0.8

    // Apply condition modifiers
    if (client.condition < 50) performance *= 0.7

    return Math.round(performance)
  }

  updateClientMarketValue(clientId: string): boolean {
    const client = this.clients.get(clientId)
    if (!client) return false

    const performance = this.calculateClientPerformance(clientId)
    const ageModifier = client.age < 25 ? 1.2 : client.age < 30 ? 1.0 : client.age < 35 ? 0.8 : 0.6
    const fameModifier = 1 + (client.fame_rating / 100)
    const careerModifier = client.career_stage === 'legend' ? 2.0 : 
                          client.career_stage === 'superstar' ? 1.5 : 
                          client.career_stage === 'star' ? 1.2 : 1.0

    const newMarketValue = Math.round(performance * 10000 * ageModifier * fameModifier * careerModifier)
    
    this.updateClient(clientId, { market_value: newMarketValue })
    return true
  }

  // ============================================================================
  // CLIENT RELATIONSHIPS
  // ============================================================================

  updateClientMorale(clientId: string, change: number): boolean {
    const client = this.clients.get(clientId)
    if (!client) return false

    const newMorale = Math.max(0, Math.min(100, client.morale + change))
    this.updateClient(clientId, { morale: newMorale })
    
    if (newMorale < 20) {
      this.emit('clientUnhappy', clientId)
    } else if (newMorale > 80) {
      this.emit('clientHappy', clientId)
    }
    
    return true
  }

  handleClientCrisis(clientId: string, crisisType: string): boolean {
    const client = this.clients.get(clientId)
    if (!client) return false

    let moraleChange = 0
    let reputationChange = 0

    switch (crisisType) {
      case 'injury':
        moraleChange = -15
        reputationChange = -5
        break
      case 'scandal':
        moraleChange = -25
        reputationChange = -20
        break
      case 'family_issue':
        moraleChange = -10
        reputationChange = -2
        break
      case 'performance_drop':
        moraleChange = -20
        reputationChange = -10
        break
      default:
        moraleChange = -10
        reputationChange = -5
    }

    this.updateClientMorale(clientId, moraleChange)
    this.emit('clientCrisis', clientId, crisisType, { moraleChange, reputationChange })
    
    return true
  }

  // ============================================================================
  // CLIENT SCouting
  // ============================================================================

  generateScoutingReport(clientId: string): Record<string, any> {
    const client = this.clients.get(clientId)
    if (!client) return {}

    const performance = this.calculateClientPerformance(clientId)
    const potential = client.potential
    const development = potential - client.overall

    return {
      clientId,
      name: client.name,
      sport: client.sport,
      age: client.age,
      currentPerformance: performance,
      potential: potential,
      developmentPotential: development,
      strengths: this.analyzeClientStrengths(client),
      weaknesses: this.analyzeClientWeaknesses(client),
      recommendations: this.generateClientRecommendations(client),
      riskAssessment: this.assessClientRisk(client),
      estimatedValue: client.market_value,
      scoutingDate: new Date()
    }
  }

  private analyzeClientStrengths(client: Client): string[] {
    const strengths: string[] = []
    
    if (client.overall > 80) strengths.push('Elite talent level')
    if (client.potential > 90) strengths.push('Exceptional potential')
    if (client.form > 80) strengths.push('Excellent current form')
    if (client.condition > 90) strengths.push('Peak physical condition')
    if (client.morale > 80) strengths.push('High morale and motivation')
    if (client.discipline > 80) strengths.push('Strong work ethic')
    if (client.fame_rating > 70) strengths.push('High marketability')
    
    return strengths
  }

  private analyzeClientWeaknesses(client: Client): string[] {
    const weaknesses: string[] = []
    
    if (client.overall < 40) weaknesses.push('Limited current ability')
    if (client.potential < 60) weaknesses.push('Low development ceiling')
    if (client.form < 30) weaknesses.push('Poor current form')
    if (client.condition < 50) weaknesses.push('Physical concerns')
    if (client.morale < 30) weaknesses.push('Low motivation')
    if (client.discipline < 40) weaknesses.push('Work ethic issues')
    if (client.age > 35) weaknesses.push('Age-related decline')
    
    return weaknesses
  }

  private generateClientRecommendations(client: Client): string[] {
    const recommendations: string[] = []
    
    if (client.form < 50) recommendations.push('Focus on form improvement')
    if (client.condition < 70) recommendations.push('Prioritize conditioning')
    if (client.morale < 50) recommendations.push('Address morale issues')
    if (client.discipline < 60) recommendations.push('Improve work ethic')
    if (client.overall < client.potential - 20) recommendations.push('High development potential')
    
    return recommendations
  }

  private assessClientRisk(client: Client): 'low' | 'medium' | 'high' {
    let riskScore = 0
    
    if (client.age > 35) riskScore += 3
    if (client.condition < 50) riskScore += 2
    if (client.morale < 30) riskScore += 2
    if (client.discipline < 40) riskScore += 2
    if (client.form < 30) riskScore += 1
    
    if (riskScore <= 2) return 'low'
    if (riskScore <= 5) return 'medium'
    return 'high'
  }

  // ============================================================================
  // GAME LOOP UPDATES
  // ============================================================================

  update(deltaTime: number): void {
    // Process client updates based on time
    this.clients.forEach((client, id) => {
      // Natural form decay
      if (client.form > 30) {
        this.improveClient(id, 'form', -0.05 * (deltaTime / 1000))
      }

      // Natural condition recovery
      if (client.condition < 100) {
        this.improveClient(id, 'condition', 0.1 * (deltaTime / 1000))
      }

      // Morale changes based on performance
      if (client.form > 80 && client.morale < 100) {
        this.updateClientMorale(id, 0.02 * (deltaTime / 1000))
      } else if (client.form < 30 && client.morale > 0) {
        this.updateClientMorale(id, -0.03 * (deltaTime / 1000))
      }

      // Update market value periodically
      if (Math.random() < 0.001) { // 0.1% chance per update
        this.updateClientMarketValue(id)
      }
    })
  }

  // ============================================================================
  // WEEKLY & MONTHLY UPDATES
  // ============================================================================

  processWeeklyUpdates(): void {
    this.clients.forEach((client, id) => {
      // Weekly form adjustment
      const formChange = Math.random() > 0.5 ? 1 : -1
      this.improveClient(id, 'form', formChange)

      // Weekly morale adjustment
      const moraleChange = Math.random() > 0.5 ? 1 : -1
      this.updateClientMorale(id, moraleChange)
    })
  }

  processMonthlyPerformance(): void {
    this.clients.forEach((client, id) => {
      // Monthly market value update
      this.updateClientMarketValue(id)

      // Monthly career stage assessment
      this.assessCareerStage(id)
    })
  }

  private assessCareerStage(clientId: string): void {
    const client = this.clients.get(clientId)
    if (!client) return

    let newStage = client.career_stage

    if (client.age < 22 && client.overall > 70) {
      newStage = 'rising'
    } else if (client.age >= 22 && client.age < 28 && client.overall > 80) {
      newStage = 'star'
    } else if (client.age >= 28 && client.age < 35 && client.overall > 85) {
      newStage = 'superstar'
    } else if (client.age >= 35 && client.overall > 90) {
      newStage = 'icon'
    } else if (client.age >= 40) {
      newStage = 'legend'
    } else if (client.condition < 20 || client.form < 20) {
      newStage = 'declining'
    }

    if (newStage !== client.career_stage) {
      this.updateClient(clientId, { career_stage: newStage })
      this.emit('careerStageChanged', clientId, newStage)
    }
  }

  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================

  async restoreState(clients: Client[]): Promise<void> {
    this.clients.clear()
    clients.forEach(client => {
      this.clients.set(client.id, client)
    })
  }

  getState(): Client[] {
    return Array.from(this.clients.values())
  }

  // ============================================================================
  // CLEANUP
  // ============================================================================

  destroy(): void {
    this.clients.clear()
    this.removeAllListeners()
  }
}

