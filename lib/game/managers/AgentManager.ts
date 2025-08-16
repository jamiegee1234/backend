import { EventEmitter } from 'events'
import type { Agent, JGPGameEngine } from '../types/GameTypes'

export class AgentManager extends EventEmitter {
  private gameEngine: JGPGameEngine
  private agents: Map<string, Agent> = new Map()
  private currentAgentId: string | null = null

  constructor(gameEngine: JGPGameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  // ============================================================================
  // AGENT MANAGEMENT
  // ============================================================================

  async createAgent(agentData: Partial<Agent>): Promise<Agent> {
    const id = crypto.randomUUID()
    const now = new Date()
    
    const agent: Agent = {
      id,
      name: agentData.name || 'New Agent',
      email: agentData.email || `agent${id}@example.com`,
      reputation: agentData.reputation || 10,
      charisma: agentData.charisma || 50,
      negotiation_skill: agentData.negotiation_skill || 50,
      media_savvy: agentData.media_savvy || 50,
      funds: agentData.funds || 50000.00,
      monthly_overhead: agentData.monthly_overhead || 5000.00,
      total_earnings: agentData.total_earnings || 0,
      agency_name: agentData.agency_name || 'Independent Agency',
      office_location: agentData.office_location || 'Unknown',
      staff_count: agentData.staff_count || 1,
      max_clients: agentData.max_clients || 10,
      primary_sports: agentData.primary_sports || [],
      industry_connections: agentData.industry_connections || {},
      is_active: true,
      created_at: now,
      updated_at: now
    }

    this.agents.set(id, agent)
    
    if (!this.currentAgentId) {
      this.currentAgentId = id
    }

    this.emit('agentCreated', agent)
    return agent
  }

  getAgent(id: string): Agent | null {
    return this.agents.get(id) || null
  }

  getCurrentAgent(): Agent | null {
    if (!this.currentAgentId) return null
    return this.agents.get(this.currentAgentId) || null
  }

  setCurrentAgent(agentId: string): boolean {
    if (this.agents.has(agentId)) {
      this.currentAgentId = agentId
      this.emit('currentAgentChanged', agentId)
      return true
    }
    return false
  }

  getAllAgents(): Agent[] {
    return Array.from(this.agents.values())
  }

  getActiveAgents(): Agent[] {
    return Array.from(this.agents.values()).filter(agent => agent.is_active)
  }

  // ============================================================================
  // AGENT OPERATIONS
  // ============================================================================

  updateAgent(id: string, updates: Partial<Agent>): boolean {
    const agent = this.agents.get(id)
    if (!agent) return false

    const updatedAgent: Agent = {
      ...agent,
      ...updates,
      updated_at: new Date()
    }

    this.agents.set(id, updatedAgent)
    this.emit('agentUpdated', id)
    return true
  }

  updateReputation(agentId: string, change: number): boolean {
    const agent = this.agents.get(agentId)
    if (!agent) return false

    const newReputation = Math.max(0, Math.min(100, agent.reputation + change))
    
    this.updateAgent(agentId, { reputation: newReputation })
    this.emit('reputationChanged', agentId, newReputation)
    
    return true
  }

  updateFunds(agentId: string, amount: number): boolean {
    const agent = this.agents.get(agentId)
    if (!agent) return false

    const newFunds = agent.funds + amount
    if (newFunds < 0) {
      this.emit('bankruptcyRisk', agentId)
      return false
    }

    this.updateAgent(agentId, { funds: newFunds })
    return true
  }

  addEarnings(agentId: string, amount: number): boolean {
    const agent = this.agents.get(agentId)
    if (!agent) return false

    const newTotal = agent.total_earnings + amount
    this.updateAgent(agentId, { total_earnings: newTotal })
    
    return true
  }

  // ============================================================================
  // CLIENT MANAGEMENT
  // ============================================================================

  canSignClient(agentId: string): boolean {
    const agent = this.agents.get(agentId)
    if (!agent) return false

    const currentClients = this.gameEngine.getClientManager().getClientsByAgent(agentId)
    return currentClients.length < agent.max_clients
  }

  getAvailableClientSlots(agentId: string): number {
    const agent = this.agents.get(agentId)
    if (!agent) return 0

    const currentClients = this.gameEngine.getClientManager().getClientsByAgent(agentId)
    return Math.max(0, agent.max_clients - currentClients.length)
  }

  // ============================================================================
  // SKILL DEVELOPMENT
  // ============================================================================

  improveSkill(agentId: string, skill: keyof Pick<Agent, 'charisma' | 'negotiation_skill' | 'media_savvy'>, amount: number): boolean {
    const agent = this.agents.get(agentId)
    if (!agent) return false

    const currentValue = agent[skill]
    const newValue = Math.max(1, Math.min(100, currentValue + amount))
    
    this.updateAgent(agentId, { [skill]: newValue })
    this.emit('skillImproved', agentId, skill, newValue)
    
    return true
  }

  // ============================================================================
  // FINANCIAL OPERATIONS
  // ============================================================================

  processMonthlyOverhead(agentId: string): boolean {
    const agent = this.agents.get(agentId)
    if (!agent) return false

    return this.updateFunds(agentId, -agent.monthly_overhead)
  }

  takeLoan(agentId: string, amount: number, interestRate: number = 0.05): boolean {
    const agent = this.agents.get(agentId)
    if (!agent) return false

    // Add loan to financial manager
    this.gameEngine.getFinancialManager().addLoan(agentId, amount, interestRate)
    
    // Add funds to agent
    return this.updateFunds(agentId, amount)
  }

  // ============================================================================
  // REPUTATION SYSTEM
  // ============================================================================

  calculateReputationModifier(agentId: string): number {
    const agent = this.agents.get(agentId)
    if (!agent) return 0

    let modifier = 0

    // Base reputation
    modifier += agent.reputation * 0.1

    // Skill bonuses
    modifier += agent.charisma * 0.05
    modifier += agent.negotiation_skill * 0.05
    modifier += agent.media_savvy * 0.05

    // Financial stability
    if (agent.funds > 100000) modifier += 10
    else if (agent.funds < 10000) modifier -= 10

    // Client success rate
    const clients = this.gameEngine.getClientManager().getClientsByAgent(agentId)
    const successfulContracts = this.gameEngine.getContractManager().getSuccessfulContracts(agentId)
    
    if (clients.length > 0) {
      const successRate = successfulContracts.length / clients.length
      modifier += successRate * 20
    }

    return Math.max(-50, Math.min(50, modifier))
  }

  // ============================================================================
  // PERFORMANCE REPORTS
  // ============================================================================

  generatePerformanceReport(agentId: string): Record<string, any> {
    const agent = this.agents.get(agentId)
    if (!agent) return {}

    const clients = this.gameEngine.getClientManager().getClientsByAgent(agentId)
    const contracts = this.gameEngine.getContractManager().getContractsByAgent(agentId)
    const endorsements = this.gameEngine.getEndorsementManager().getEndorsementsByAgent(agentId)

    const totalContractValue = contracts.reduce((sum, contract) => sum + contract.wage_weekly * 52 * contract.years, 0)
    const totalEndorsementValue = endorsements.reduce((sum, endorsement) => sum + endorsement.deal_value, 0)

    return {
      agentId,
      period: 'monthly',
      clientsCount: clients.length,
      activeContracts: contracts.filter(c => c.status === 'active').length,
      activeEndorsements: endorsements.filter(e => e.status === 'active').length,
      totalContractValue,
      totalEndorsementValue,
      monthlyIncome: agent.total_earnings / 12,
      reputation: agent.reputation,
      skillLevels: {
        charisma: agent.charisma,
        negotiation: agent.negotiation_skill,
        mediaSavvy: agent.media_savvy
      },
      financialHealth: agent.funds > 10000 ? 'healthy' : agent.funds > 0 ? 'warning' : 'critical'
    }
  }

  // ============================================================================
  // GAME LOOP UPDATES
  // ============================================================================

  update(deltaTime: number): void {
    // Process agent updates based on time
    this.agents.forEach((agent, id) => {
      // Natural reputation decay
      if (agent.reputation > 10) {
        this.updateReputation(id, -0.1 * (deltaTime / 1000)) // Decay per second
      }

      // Skill improvement from experience
      if (agent.total_earnings > 100000) {
        this.improveSkill(id, 'negotiation_skill', 0.01 * (deltaTime / 1000))
      }
    })
  }

  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================

  async restoreState(agents: Agent[]): Promise<void> {
    this.agents.clear()
    agents.forEach(agent => {
      this.agents.set(agent.id, agent)
    })
    
    if (agents.length > 0) {
      this.currentAgentId = agents[0].id
    }
  }

  getState(): Agent[] {
    return Array.from(this.agents.values())
  }

  // ============================================================================
  // CLEANUP
  // ============================================================================

  destroy(): void {
    this.agents.clear()
    this.currentAgentId = null
    this.removeAllListeners()
  }
}
