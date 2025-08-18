import { EventEmitter } from "events"
import type { 
  AIDecision, 
  DecisionContext, 
  DecisionOption, 
  DecisionConsequence, 
  DecisionRequirement,
  DecisionOutcome 
} from "../analytics/AnalyticsTypes"

export class AIDecisionEngine extends EventEmitter {
  private decisionHistory: AIDecision[] = []
  private learningModels: Map<string, any> = new Map()
  private personalityProfiles: Map<string, any> = new Map()
  private decisionPatterns: Map<string, any[]> = new Map()
  private confidenceThresholds: Map<string, number> = new Map()
  private adaptiveLearning: boolean = true

  constructor() {
    super()
    this.initializeLearningModels()
    this.initializeConfidenceThresholds()
  }

  // ============================================================================
  // MAIN DECISION MAKING INTERFACE
  // ============================================================================

  async makeDecision(context: DecisionContext, entityId: string): Promise<AIDecision> {
    // Generate decision options based on context
    const options = await this.generateDecisionOptions(context, entityId)
    
    // Evaluate options using multiple models
    const evaluatedOptions = await this.evaluateOptions(options, context, entityId)
    
    // Apply personality influence
    const personalityInfluencedOptions = this.applyPersonalityInfluence(
      evaluatedOptions, 
      entityId
    )
    
    // Select best option
    const selectedOption = this.selectBestOption(personalityInfluencedOptions, context)
    
    // Create decision record
    const decision: AIDecision = {
      id: this.generateDecisionId(),
      context,
      options: evaluatedOptions,
      selectedOption: selectedOption.id,
      reasoning: this.generateReasoning(selectedOption, context),
      confidence: selectedOption.confidence || 0.5,
      timestamp: Date.now()
    }
    
    // Store decision for learning
    this.decisionHistory.push(decision)
    
    // Emit decision made event
    this.emit('decisionMade', decision)
    
    return decision
  }

  async executeDecision(decision: AIDecision, entityId: string): Promise<DecisionOutcome> {
    const selectedOption = decision.options.find(o => o.id === decision.selectedOption)
    if (!selectedOption) {
      throw new Error('Selected option not found in decision')
    }
    
    // Execute the selected option
    const outcome = await this.executeOption(selectedOption, entityId, decision.context)
    
    // Update decision with outcome
    decision.outcome = outcome
    
    // Learn from the outcome
    if (this.adaptiveLearning) {
      await this.learnFromOutcome(decision, outcome)
    }
    
    // Emit decision executed event
    this.emit('decisionExecuted', { decision, outcome })
    
    return outcome
  }

  // ============================================================================
  // DECISION OPTION GENERATION
  // ============================================================================

  private async generateDecisionOptions(context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    const options: DecisionOption[] = []
    
    // Generate options based on context type
    switch (context.situation) {
      case 'transfer_negotiation':
        options.push(...await this.generateTransferOptions(context, entityId))
        break
      case 'tactical_decision':
        options.push(...await this.generateTacticalOptions(context, entityId))
        break
      case 'player_development':
        options.push(...await this.generateDevelopmentOptions(context, entityId))
        break
      case 'financial_management':
        options.push(...await this.generateFinancialOptions(context, entityId))
        break
      case 'crisis_management':
        options.push(...await this.generateCrisisOptions(context, entityId))
        break
      default:
        options.push(...await this.generateGenericOptions(context, entityId))
    }
    
    // Filter options based on requirements
    const validOptions = options.filter(option => 
      this.checkOptionRequirements(option, entityId)
    )
    
    return validOptions
  }

  private async generateTransferOptions(context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    const options: DecisionOption[] = []
    
    // Accept offer option
    options.push({
      id: 'accept_transfer',
      text: 'Accept the transfer offer',
      probability: 0.7,
      expectedValue: 0.8,
      risk: 0.2,
      cost: 0,
      timeRequired: 24 * 60 * 60 * 1000, // 1 day
      consequences: [
        {
          type: 'player_movement',
          target: 'player',
          value: 1.0,
          probability: 1.0,
          description: 'Player transfers to new club'
        }
      ],
      requirements: []
    })
    
    // Negotiate better terms
    options.push({
      id: 'negotiate_transfer',
      text: 'Negotiate for better transfer terms',
      probability: 0.6,
      expectedValue: 0.9,
      risk: 0.4,
      cost: 100000,
      timeRequired: 48 * 60 * 60 * 1000, // 2 days
      consequences: [
        {
          type: 'transfer_improvement',
          target: 'transfer_terms',
          value: 0.2,
          probability: 0.6,
          description: 'Improved transfer terms'
        }
      ],
      requirements: [
        {
          type: 'negotiation_skill',
          target: 'agent',
          value: 70,
          operator: 'gte'
        }
      ]
    })
    
    // Reject offer
    options.push({
      id: 'reject_transfer',
      text: 'Reject the transfer offer',
      probability: 1.0,
      expectedValue: 0.5,
      risk: 0.1,
      cost: 0,
      timeRequired: 0,
      consequences: [
        {
          type: 'player_retention',
          target: 'player',
          value: 1.0,
          probability: 1.0,
          description: 'Player remains at current club'
        }
      ],
      requirements: []
    })
    
    return options
  }

  private async generateTacticalOptions(context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    const options: DecisionOption[] = []
    
    // Attack-focused tactics
    options.push({
      id: 'attack_focus',
      text: 'Focus on attacking play',
      probability: 0.6,
      expectedValue: 0.7,
      risk: 0.5,
      cost: 0,
      timeRequired: 0,
      consequences: [
        {
          type: 'tactical_change',
          target: 'team',
          value: 0.3,
          probability: 0.8,
          description: 'Increased attacking effectiveness'
        }
      ],
      requirements: [
        {
          type: 'attacking_players',
          target: 'team',
          value: 3,
          operator: 'gte'
        }
      ]
    })
    
    // Defensive tactics
    options.push({
      id: 'defense_focus',
      text: 'Focus on defensive solidity',
      probability: 0.7,
      expectedValue: 0.6,
      risk: 0.3,
      cost: 0,
      timeRequired: 0,
      consequences: [
        {
          type: 'tactical_change',
          target: 'team',
          value: 0.2,
          probability: 0.8,
          description: 'Improved defensive organization'
        }
      ],
      requirements: [
        {
          type: 'defensive_players',
          target: 'team',
          value: 4,
          operator: 'gte'
        }
      ]
    })
    
    // Balanced approach
    options.push({
      id: 'balanced_tactics',
      text: 'Maintain balanced approach',
      probability: 0.8,
      expectedValue: 0.65,
      risk: 0.2,
      cost: 0,
      timeRequired: 0,
      consequences: [
        {
          type: 'tactical_stability',
          target: 'team',
          value: 0.1,
          probability: 0.9,
          description: 'Maintains current tactical balance'
        }
      ],
      requirements: []
    })
    
    return options
  }

  private async generateDevelopmentOptions(context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    const options: DecisionOption[] = []
    
    // Individual training
    options.push({
      id: 'individual_training',
      text: 'Focus on individual player development',
      probability: 0.8,
      expectedValue: 0.7,
      risk: 0.2,
      cost: 50000,
      timeRequired: 7 * 24 * 60 * 60 * 1000, // 1 week
      consequences: [
        {
          type: 'skill_development',
          target: 'player',
          value: 0.15,
          probability: 0.8,
          description: 'Individual skills improve'
        }
      ],
      requirements: [
        {
          type: 'training_facilities',
          target: 'club',
          value: 60,
          operator: 'gte'
        }
      ]
    })
    
    // Team training
    options.push({
      id: 'team_training',
      text: 'Focus on team cohesion and tactics',
      probability: 0.7,
      expectedValue: 0.6,
      risk: 0.3,
      cost: 30000,
      timeRequired: 5 * 24 * 60 * 60 * 1000, // 5 days
      consequences: [
        {
          type: 'team_cohesion',
          target: 'team',
          value: 0.2,
          probability: 0.7,
          description: 'Team cohesion improves'
        }
      ],
      requirements: [
        {
          type: 'coaching_quality',
          target: 'club',
          value: 50,
          operator: 'gte'
        }
      ]
    })
    
    return options
  }

  private async generateFinancialOptions(context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    const options: DecisionOption[] = []
    
    // Conservative investment
    options.push({
      id: 'conservative_investment',
      text: 'Make conservative financial investments',
      probability: 0.9,
      expectedValue: 0.5,
      risk: 0.1,
      cost: 1000000,
      timeRequired: 30 * 24 * 60 * 60 * 1000, // 30 days
      consequences: [
        {
          type: 'financial_growth',
          target: 'club',
          value: 0.05,
          probability: 0.9,
          description: 'Steady financial growth'
        }
      ],
      requirements: [
        {
          type: 'available_capital',
          target: 'club',
          value: 1000000,
          operator: 'gte'
        }
      ]
    })
    
    // Aggressive investment
    options.push({
      id: 'aggressive_investment',
      text: 'Make aggressive financial investments',
      probability: 0.6,
      expectedValue: 0.8,
      risk: 0.7,
      cost: 2000000,
      timeRequired: 30 * 24 * 60 * 60 * 1000, // 30 days
      consequences: [
        {
          type: 'financial_growth',
          target: 'club',
          value: 0.15,
          probability: 0.6,
          description: 'High potential financial growth'
        }
      ],
      requirements: [
        {
          type: 'available_capital',
          target: 'club',
          value: 2000000,
          operator: 'gte'
        }
      ]
    })
    
    return options
  }

  private async generateCrisisOptions(context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    const options: DecisionOption[] = []
    
    // Immediate response
    options.push({
      id: 'immediate_response',
      text: 'Respond immediately to the crisis',
      probability: 0.8,
      expectedValue: 0.6,
      risk: 0.4,
      cost: 200000,
      timeRequired: 24 * 60 * 60 * 1000, // 1 day
      consequences: [
        {
          type: 'crisis_mitigation',
          target: 'club',
          value: 0.3,
          probability: 0.8,
          description: 'Crisis impact reduced'
        }
      ],
      requirements: [
        {
          type: 'crisis_response_team',
          target: 'club',
          value: 1,
          operator: 'gte'
        }
      ]
    })
    
    // Strategic response
    options.push({
      id: 'strategic_response',
      text: 'Develop strategic response to crisis',
      probability: 0.6,
      expectedValue: 0.8,
      risk: 0.6,
      cost: 500000,
      timeRequired: 7 * 24 * 60 * 60 * 1000, // 1 week
      consequences: [
        {
          type: 'crisis_resolution',
          target: 'club',
          value: 0.5,
          probability: 0.6,
          description: 'Long-term crisis resolution'
        }
      ],
      requirements: [
        {
          type: 'strategic_planning',
          target: 'club',
          value: 70,
          operator: 'gte'
        }
      ]
    })
    
    return options
  }

  private async generateGenericOptions(context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    // Generate generic options for unknown context types
    return [
      {
        id: 'default_option',
        text: 'Take default action',
        probability: 0.5,
        expectedValue: 0.5,
        risk: 0.5,
        cost: 0,
        timeRequired: 0,
        consequences: [],
        requirements: []
      }
    ]
  }

  // ============================================================================
  // OPTION EVALUATION AND SELECTION
  // ============================================================================

  private async evaluateOptions(options: DecisionOption[], context: DecisionContext, entityId: string): Promise<DecisionOption[]> {
    const evaluatedOptions = options.map(option => ({
      ...option,
      confidence: this.calculateOptionConfidence(option, context, entityId),
      riskAdjustedValue: this.calculateRiskAdjustedValue(option),
      timeEfficiency: this.calculateTimeEfficiency(option, context),
      resourceEfficiency: this.calculateResourceEfficiency(option, context)
    }))
    
    return evaluatedOptions
  }

  private calculateOptionConfidence(option: DecisionOption, context: DecisionContext, entityId: string): number {
    let confidence = 0.5 // Base confidence
    
    // Adjust based on probability
    confidence += option.probability * 0.3
    
    // Adjust based on historical success
    const historicalSuccess = this.getHistoricalSuccess(option.id, entityId)
    confidence += historicalSuccess * 0.2
    
    // Adjust based on context complexity
    const complexityFactor = this.getComplexityFactor(context.complexity)
    confidence *= complexityFactor
    
    // Adjust based on available resources
    const resourceFactor = this.getResourceFactor(option, context)
    confidence *= resourceFactor
    
    return Math.min(Math.max(confidence, 0), 1)
  }

  private calculateRiskAdjustedValue(option: DecisionOption): number {
    // Risk-adjusted value = expected value - (risk * risk penalty)
    const riskPenalty = 0.5
    return option.expectedValue - (option.risk * riskPenalty)
  }

  private calculateTimeEfficiency(option: DecisionOption, context: DecisionContext): number {
    if (context.timePressure === 0) return 1.0
    
    const timeRatio = option.timeRequired / context.timePressure
    return Math.max(0, 1 - timeRatio)
  }

  private calculateResourceEfficiency(option: DecisionOption, context: DecisionContext): number {
    const availableResources = context.availableResources.length
    if (availableResources === 0) return 1.0
    
    const resourceUsage = option.cost > 0 ? 1 : 0
    return 1 - (resourceUsage / availableResources)
  }

  private applyPersonalityInfluence(options: DecisionOption[], entityId: string): DecisionOption[] {
    const personality = this.personalityProfiles.get(entityId)
    if (!personality) return options
    
    return options.map(option => {
      let adjustedOption = { ...option }
      
      // Adjust based on risk tolerance
      if (personality.riskTolerance) {
        const riskAdjustment = (personality.riskTolerance - 0.5) * 0.2
        adjustedOption.riskAdjustedValue = (option.riskAdjustedValue || option.expectedValue) + riskAdjustment
      }
      
      // Adjust based on aggression
      if (personality.aggression) {
        const aggressionAdjustment = (personality.aggression - 0.5) * 0.15
        adjustedOption.expectedValue = option.expectedValue + aggressionAdjustment
      }
      
      // Adjust based on patience
      if (personality.patience) {
        const patienceAdjustment = (personality.patience - 0.5) * 0.1
        adjustedOption.timeEfficiency = (option.timeEfficiency || 1.0) + patienceAdjustment
      }
      
      return adjustedOption
    })
  }

  private selectBestOption(options: DecisionOption[], context: DecisionContext): DecisionOption {
    // Score each option based on multiple factors
    const scoredOptions = options.map(option => ({
      ...option,
      score: this.calculateOptionScore(option, context)
    }))
    
    // Sort by score and return the best
    scoredOptions.sort((a, b) => b.score - a.score)
    return scoredOptions[0]
  }

  private calculateOptionScore(option: DecisionOption, context: DecisionContext): number {
    let score = 0
    
    // Base score from risk-adjusted value
    score += (option.riskAdjustedValue || option.expectedValue) * 0.4
    
    // Time efficiency score
    score += (option.timeEfficiency || 1.0) * 0.2
    
    // Resource efficiency score
    score += (option.resourceEfficiency || 1.0) * 0.2
    
    // Confidence score
    score += (option.confidence || 0.5) * 0.2
    
    return score
  }

  // ============================================================================
  // OPTION EXECUTION
  // ============================================================================

  private async executeOption(option: DecisionOption, entityId: string, context: DecisionContext): Promise<DecisionOutcome> {
    try {
      // Simulate option execution
      const success = Math.random() <= option.probability
      const actualValue = success ? option.expectedValue : option.expectedValue * 0.5
      
      // Generate actual consequences
      const actualConsequences = option.consequences.map(consequence => ({
        ...consequence,
        actualValue: consequence.value * (success ? 1 : 0.5)
      }))
      
      // Calculate learning points
      const learning = this.generateLearningPoints(option, success, actualValue)
      
      // Calculate confidence adjustment
      const confidenceAdjustment = this.calculateConfidenceAdjustment(option, success, actualValue)
      
      const outcome: DecisionOutcome = {
        success,
        actualValue,
        actualConsequences,
        learning,
        confidenceAdjustment
      }
      
      return outcome
    } catch (error) {
      // Handle execution errors
      const outcome: DecisionOutcome = {
        success: false,
        actualValue: 0,
        actualConsequences: [],
        learning: [`Execution error: ${error}`],
        confidenceAdjustment: -0.1
      }
      
      return outcome
    }
  }

  // ============================================================================
  // LEARNING AND ADAPTATION
  // ============================================================================

  private async learnFromOutcome(decision: AIDecision, outcome: DecisionOutcome): Promise<void> {
    // Update learning models
    await this.updateLearningModels(decision, outcome)
    
    // Update personality profiles
    this.updatePersonalityProfile(decision, outcome)
    
    // Update decision patterns
    this.updateDecisionPatterns(decision, outcome)
    
    // Emit learning event
    this.emit('learningUpdated', { decision, outcome })
  }

  private async updateLearningModels(decision: AIDecision, outcome: DecisionOutcome): Promise<void> {
    // Update various learning models based on the outcome
    for (const [modelName, model] of this.learningModels) {
      try {
        await this.updateModel(modelName, model, decision, outcome)
      } catch (error) {
        console.error(`Error updating model ${modelName}:`, error)
      }
    }
  }

  private updatePersonalityProfile(decision: AIDecision, outcome: DecisionOutcome): void {
    const entityId = decision.context.affectedEntities?.[0]
    if (!entityId) return
    
    let personality = this.personalityProfiles.get(entityId) || {
      riskTolerance: 0.5,
      aggression: 0.5,
      patience: 0.5,
      adaptability: 0.5
    }
    
    // Adjust personality based on decision outcomes
    if (outcome.success) {
      personality.adaptability += 0.02
      if (decision.context.complexity === 'complex' || decision.context.complexity === 'very_complex') {
        personality.riskTolerance += 0.01
      }
    } else {
      personality.adaptability -= 0.01
      personality.riskTolerance -= 0.02
    }
    
    // Clamp values between 0 and 1
    personality.riskTolerance = Math.max(0, Math.min(1, personality.riskTolerance))
    personality.adaptability = Math.max(0, Math.min(1, personality.adaptability))
    
    this.personalityProfiles.set(entityId, personality)
  }

  private updateDecisionPatterns(decision: AIDecision, outcome: DecisionOutcome): void {
    const patternKey = `${decision.context.situation}_${decision.context.complexity}`
    
    if (!this.decisionPatterns.has(patternKey)) {
      this.decisionPatterns.set(patternKey, [])
    }
    
    const patterns = this.decisionPatterns.get(patternKey)!
    patterns.push({
      decision,
      outcome,
      timestamp: Date.now()
    })
    
    // Keep only recent patterns
    if (patterns.length > 100) {
      patterns.splice(0, patterns.length - 100)
    }
  }

  // ============================================================================
  // HELPER METHODS
  // ============================================================================

  private initializeLearningModels(): void {
    // Initialize various learning models
    this.learningModels.set('linear_regression', { type: 'linear', data: [] })
    this.learningModels.set('neural_network', { type: 'neural', layers: [10, 5, 1] })
    this.learningModels.set('decision_tree', { type: 'tree', maxDepth: 5 })
    this.learningModels.set('reinforcement_learning', { type: 'rl', epsilon: 0.1 })
  }

  private initializeConfidenceThresholds(): void {
    // Set confidence thresholds for different decision types
    this.confidenceThresholds.set('transfer_negotiation', 0.7)
    this.confidenceThresholds.set('tactical_decision', 0.6)
    this.confidenceThresholds.set('player_development', 0.8)
    this.confidenceThresholds.set('financial_management', 0.75)
    this.confidenceThresholds.set('crisis_management', 0.8)
    this.confidenceThresholds.set('default', 0.5)
  }

  private generateDecisionId(): string {
    return `decision_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private generateReasoning(option: DecisionOption, context: DecisionContext): string {
    const reasons: string[] = []
    
    if (option.riskAdjustedValue && option.riskAdjustedValue > 0.7) {
      reasons.push('High potential value with acceptable risk')
    }
    
    if (option.timeEfficiency && option.timeEfficiency > 0.8) {
      reasons.push('Efficient use of available time')
    }
    
    if (option.resourceEfficiency && option.resourceEfficiency > 0.8) {
      reasons.push('Efficient use of available resources')
    }
    
    if (option.confidence && option.confidence > 0.7) {
      reasons.push('High confidence in successful execution')
    }
    
    if (reasons.length === 0) {
      reasons.push('Best available option given current constraints')
    }
    
    return reasons.join('. ')
  }

  private generateLearningPoints(option: DecisionOption, success: boolean, actualValue: number): string[] {
    const learning: string[] = []
    
    if (success) {
      learning.push('Decision execution was successful')
      if (actualValue > option.expectedValue) {
        learning.push('Actual outcome exceeded expectations')
      }
    } else {
      learning.push('Decision execution encountered issues')
      if (actualValue < option.expectedValue * 0.5) {
        learning.push('Outcome significantly below expectations')
      }
    }
    
    if (option.risk > 0.6 && !success) {
      learning.push('High-risk decisions require additional consideration')
    }
    
    return learning
  }

  private calculateConfidenceAdjustment(option: DecisionOption, success: boolean, actualValue: number): number {
    let adjustment = 0
    
    if (success) {
      if (actualValue >= option.expectedValue) {
        adjustment = 0.05 // Increase confidence
      } else {
        adjustment = -0.02 // Slight decrease
      }
    } else {
      adjustment = -0.1 // Decrease confidence
    }
    
    return adjustment
  }

  private checkOptionRequirements(option: DecisionOption, entityId: string): boolean {
    for (const requirement of option.requirements) {
      if (!this.checkRequirement(requirement, entityId)) {
        return false
      }
    }
    return true
  }

  private checkRequirement(requirement: DecisionRequirement, entityId: string): boolean {
    // Implementation would check if the requirement is met
    // This is a simplified version
    return true
  }

  private getHistoricalSuccess(optionId: string, entityId: string): number {
    const relevantDecisions = this.decisionHistory.filter(d => 
      d.options.some(o => o.id === optionId) &&
      d.context.affectedEntities?.includes(entityId)
    )
    
    if (relevantDecisions.length === 0) return 0.5
    
    const successfulDecisions = relevantDecisions.filter(d => d.outcome?.success)
    return successfulDecisions.length / relevantDecisions.length
  }

  private getComplexityFactor(complexity: string): number {
    switch (complexity) {
      case 'simple': return 1.0
      case 'moderate': return 0.9
      case 'complex': return 0.8
      case 'very_complex': return 0.7
      default: return 0.8
    }
  }

  private getResourceFactor(option: DecisionOption, context: DecisionContext): number {
    if (option.cost === 0) return 1.0
    
    const availableResources = context.availableResources.length
    if (availableResources === 0) return 0.5
    
    return Math.min(1.0, availableResources / option.cost)
  }

  private async updateModel(modelName: string, model: any, decision: AIDecision, outcome: DecisionOutcome): Promise<void> {
    // Update specific learning models based on their type
    switch (model.type) {
      case 'linear':
        this.updateLinearModel(model, decision, outcome)
        break
      case 'neural':
        this.updateNeuralModel(model, decision, outcome)
        break
      case 'tree':
        this.updateDecisionTreeModel(model, decision, outcome)
        break
      case 'rl':
        this.updateReinforcementModel(model, decision, outcome)
        break
    }
  }

  private updateLinearModel(model: any, decision: AIDecision, outcome: DecisionOutcome): void {
    // Update linear regression model
    model.data.push({
      input: this.extractFeatures(decision),
      output: outcome.success ? 1 : 0
    })
    
    // Keep only recent data
    if (model.data.length > 1000) {
      model.data.splice(0, model.data.length - 1000)
    }
  }

  private updateNeuralModel(model: any, decision: AIDecision, outcome: DecisionOutcome): void {
    // Update neural network model
    // This would involve backpropagation in a real implementation
    model.lastUpdate = Date.now()
  }

  private updateDecisionTreeModel(model: any, decision: AIDecision, outcome: DecisionOutcome): void {
    // Update decision tree model
    model.lastUpdate = Date.now()
  }

  private updateReinforcementModel(model: any, decision: AIDecision, outcome: DecisionOutcome): void {
    // Update reinforcement learning model
    const reward = outcome.success ? 1 : -1
    model.rewards.push({ decision, reward, timestamp: Date.now() })
    
    // Keep only recent rewards
    if (model.rewards.length > 1000) {
      model.rewards.splice(0, model.rewards.length - 1000)
    }
  }

  private extractFeatures(decision: AIDecision): number[] {
    // Extract numerical features from decision for machine learning
    const features: number[] = []
    
    // Context features
    features.push(this.encodeUrgency(decision.context.urgency))
    features.push(this.encodeComplexity(decision.context.complexity))
    features.push(decision.context.timePressure / 100) // Normalize time pressure
    
    // Option features
    const selectedOption = decision.options.find(o => o.id === decision.selectedOption)
    if (selectedOption) {
      features.push(selectedOption.probability)
      features.push(selectedOption.expectedValue)
      features.push(selectedOption.risk)
      features.push(selectedOption.cost / 1000000) // Normalize cost
      features.push(selectedOption.timeRequired / (7 * 24 * 60 * 60 * 1000)) // Normalize time
    }
    
    return features
  }

  private encodeUrgency(urgency: string): number {
    switch (urgency) {
      case 'low': return 0.25
      case 'medium': return 0.5
      case 'high': return 0.75
      case 'critical': return 1.0
      default: return 0.5
    }
  }

  private encodeComplexity(complexity: string): number {
    switch (complexity) {
      case 'simple': return 0.25
      case 'moderate': return 0.5
      case 'complex': return 0.75
      case 'very_complex': return 1.0
      default: return 0.5
    }
  }

  // ============================================================================
  // PUBLIC API METHODS
  // ============================================================================

  getDecisionHistory(): AIDecision[] {
    return this.decisionHistory
  }

  getPersonalityProfile(entityId: string): any {
    return this.personalityProfiles.get(entityId)
  }

  setPersonalityProfile(entityId: string, profile: any): void {
    this.personalityProfiles.set(entityId, profile)
  }

  getDecisionPatterns(): Map<string, any[]> {
    return this.decisionPatterns
  }

  setAdaptiveLearning(enabled: boolean): void {
    this.adaptiveLearning = enabled
  }

  isAdaptiveLearningEnabled(): boolean {
    return this.adaptiveLearning
  }

  clearDecisionHistory(): void {
    this.decisionHistory = []
  }

  exportLearningData(): any {
    return {
      decisionHistory: this.decisionHistory,
      personalityProfiles: Object.fromEntries(this.personalityProfiles),
      decisionPatterns: Object.fromEntries(this.decisionPatterns),
      learningModels: Object.fromEntries(this.learningModels)
    }
  }

  importLearningData(data: any): void {
    if (data.decisionHistory) {
      this.decisionHistory = data.decisionHistory
    }
    if (data.personalityProfiles) {
      this.personalityProfiles = new Map(Object.entries(data.personalityProfiles))
    }
    if (data.decisionPatterns) {
      this.decisionPatterns = new Map(Object.entries(data.decisionPatterns))
    }
    if (data.learningModels) {
      this.learningModels = new Map(Object.entries(data.learningModels))
    }
  }
}
