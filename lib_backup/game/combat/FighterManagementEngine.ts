import { EventEmitter } from "events"

export interface LifestyleChoice {
  type: "Partying" | "Drugs" | "Late Nights" | "Clean Living" | "Moderate"
  impact: {
    stamina: number
    chin: number
    discipline: number
    morale: number
    socialMediaFollowers: number
  }
  risk: number
  cost: number
}

export interface FamilyEvent {
  type: "Divorce" | "Death" | "Birth" | "Marriage" | "Illness"
  severity: "Minor" | "Major" | "Critical"
  impact: {
    trainingMorale: number
    fightWeekFocus: number
    mediaAvailability: number
    sponsorRelationships: number
  }
  duration: number // days
  resolution: string
}

export interface ManagerConflict {
  type: "Purse Split" | "Media Duties" | "Contract Terms" | "Training Schedule"
  severity: "Minor" | "Major" | "Critical"
  parties: string[]
  resolution: "Resolved" | "Escalated" | "Legal Battle"
  impact: {
    fighterMorale: number
    trainingEfficiency: number
    sponsorRelationships: number
    legalCosts: number
  }
}

export interface TrainingCamp {
  name: string
  location: string
  specialties: string[]
  quality: number // 1-100
  cost: number
  loyalty: number // 1-100
  sparringPartners: SparringPartner[]
  facilities: {
    gym: number
    recovery: number
    nutrition: number
    medical: number
  }
}

export interface SparringPartner {
  name: string
  skill: number // 1-100
  style: string
  cost: number
  availability: number // 1-100
  injuryRisk: number
}

export interface TrainingInjury {
  type: "Minor" | "Major" | "Career-Ending"
  bodyPart: string
  severity: number // 1-100
  recoveryTime: number // days
  impact: {
    training: number
    fightPerformance: number
    longTermHealth: number
  }
  treatment: {
    cost: number
    effectiveness: number
    sideEffects: string[]
  }
}

export interface FighterRivalry {
  opponent: string
  intensity: number // 1-100
  history: string[]
  socialMediaWars: boolean
  pressConferenceIncidents: number
  hypeBoost: number
  stressPenalty: number
  resolution: "Ongoing" | "Resolved" | "Escalated"
}

export interface WeightManagement {
  currentWeight: number
  targetWeight: number
  weightClass: string
  hydrationLevel: number // 1-100
  weightCutIntensity: "Light" | "Moderate" | "Severe" | "Extreme"
  impact: {
    chin: number
    stamina: number
    focus: number
    health: number
  }
  teamDoctorWarnings: string[]
}

export interface RetirementDecision {
  age: number
  health: number
  performance: number
  financialSecurity: number
  familyPressure: number
  legacy: number
  refusalCount: number
  consequences: {
    health: number
    legacy: number
    financial: number
  }
}

export class FighterManagementEngine extends EventEmitter {
  private lifestyleChoices: Map<string, LifestyleChoice>
  private familyEvents: Map<string, FamilyEvent[]>
  private managerConflicts: Map<string, ManagerConflict[]>
  private trainingCamps: Map<string, TrainingCamp>
  private injuries: Map<string, TrainingInjury[]>
  private rivalries: Map<string, FighterRivalry[]>
  private weightManagement: Map<string, WeightManagement>
  private retirementDecisions: Map<string, RetirementDecision>

  constructor() {
    super()
    this.initializeDefaultValues()
  }

  private initializeDefaultValues(): void {
    this.lifestyleChoices = new Map()
    this.familyEvents = new Map()
    this.managerConflicts = new Map()
    this.trainingCamps = new Map()
    this.injuries = new Map()
    this.rivalries = new Map()
    this.weightManagement = new Map()
    this.retirementDecisions = new Map()
  }

  // Lifestyle Management System
  applyLifestyleChoice(fighterId: string, choice: LifestyleChoice): {
    newStats: any
    riskTriggered: boolean
    consequences: string[]
  } {
    const currentStats = this.getFighterStats(fighterId)
    const consequences: string[] = []
    let riskTriggered = false

    // Apply lifestyle impacts
    const newStats = {
      stamina: Math.max(0, Math.min(100, currentStats.stamina + choice.impact.stamina)),
      chin: Math.max(0, Math.min(100, currentStats.chin + choice.impact.chin)),
      discipline: Math.max(0, Math.min(100, currentStats.discipline + choice.impact.discipline)),
      morale: Math.max(0, Math.min(100, currentStats.morale + choice.impact.morale)),
      socialMediaFollowers: Math.max(0, currentStats.socialMediaFollowers + choice.impact.socialMediaFollowers)
    }

    // Check for risk triggers
    if (Math.random() * 100 < choice.risk) {
      riskTriggered = true
      consequences.push(this.triggerLifestyleRisk(choice.type))
    }

    // Add cost consequences
    if (choice.cost > 0) {
      consequences.push(`Financial cost: $${choice.cost.toLocaleString()}`)
    }

    this.lifestyleChoices.set(fighterId, choice)
    this.emit("lifestyleChanged", { fighterId, choice, newStats, consequences })

    return { newStats, riskTriggered, consequences }
  }

  private triggerLifestyleRisk(lifestyleType: string): string {
    const risks = {
      Partying: "Random drug test triggered - potential suspension",
      Drugs: "Failed drug test - immediate suspension and fine",
      Late Nights: "Training injury due to fatigue",
      Clean Living: "Sponsor bonus for clean image",
      Moderate: "Balanced lifestyle - no additional risks"
    }
    return risks[lifestyleType] || "Unknown lifestyle risk"
  }

  // Family Event System
  triggerFamilyEvent(fighterId: string, eventType: string): FamilyEvent {
    const event: FamilyEvent = this.generateFamilyEvent(eventType)
    
    if (!this.familyEvents.has(fighterId)) {
      this.familyEvents.set(fighterId, [])
    }
    this.familyEvents.get(fighterId)!.push(event)

    this.emit("familyEventTriggered", { fighterId, event })
    return event
  }

  private generateFamilyEvent(eventType: string): FamilyEvent {
    const events = {
      Divorce: {
        severity: "Major" as const,
        impact: { trainingMorale: -30, fightWeekFocus: -25, mediaAvailability: -20, sponsorRelationships: -15 },
        duration: 90,
        resolution: "Legal proceedings ongoing"
      },
      Death: {
        severity: "Critical" as const,
        impact: { trainingMorale: -50, fightWeekFocus: -40, mediaAvailability: -30, sponsorRelationships: -25 },
        duration: 180,
        resolution: "Grieving process"
      },
      Birth: {
        severity: "Minor" as const,
        impact: { trainingMorale: 10, fightWeekFocus: -10, mediaAvailability: -5, sponsorRelationships: 5 },
        duration: 30,
        resolution: "New family member"
      },
      Marriage: {
        severity: "Minor" as const,
        impact: { trainingMorale: 15, fightWeekFocus: -15, mediaAvailability: -10, sponsorRelationships: 10 },
        duration: 45,
        resolution: "Honeymoon period"
      },
      Illness: {
        severity: "Major" as const,
        impact: { trainingMorale: -20, fightWeekFocus: -30, mediaAvailability: -25, sponsorRelationships: -20 },
        duration: 60,
        resolution: "Medical treatment"
      }
    }

    const event = events[eventType as keyof typeof events] || events.Illness
    return {
      type: eventType as any,
      ...event
    }
  }

  // Manager Conflict System
  createManagerConflict(fighterId: string, conflictType: string, parties: string[]): ManagerConflict {
    const conflict: ManagerConflict = this.generateManagerConflict(conflictType, parties)
    
    if (!this.managerConflicts.has(fighterId)) {
      this.managerConflicts.set(fighterId, [])
    }
    this.managerConflicts.get(fighterId)!.push(conflict)

    this.emit("managerConflictCreated", { fighterId, conflict })
    return conflict
  }

  private generateManagerConflict(conflictType: string, parties: string[]): ManagerConflict {
    const conflicts = {
      "Purse Split": {
        severity: "Major" as const,
        impact: { fighterMorale: -25, trainingEfficiency: -20, sponsorRelationships: -15, legalCosts: 10000 }
      },
      "Media Duties": {
        severity: "Minor" as const,
        impact: { fighterMorale: -10, trainingEfficiency: -5, sponsorRelationships: -10, legalCosts: 0 }
      },
      "Contract Terms": {
        severity: "Critical" as const,
        impact: { fighterMorale: -40, trainingEfficiency: -30, sponsorRelationships: -25, legalCosts: 25000 }
      },
      "Training Schedule": {
        severity: "Minor" as const,
        impact: { fighterMorale: -15, trainingEfficiency: -10, sponsorRelationships: -5, legalCosts: 0 }
      }
    }

    const conflict = conflicts[conflictType as keyof typeof conflicts] || conflicts["Media Duties"]
    return {
      type: conflictType as any,
      ...conflict,
      parties,
      resolution: "Resolved",
      severity: conflict.severity
    }
  }

  // Training Camp System
  switchTrainingCamp(fighterId: string, newCamp: TrainingCamp): {
    statBoosts: any
    chemistryImpact: number
    cost: number
  } {
    const oldCamp = this.trainingCamps.get(fighterId)
    const statBoosts = this.calculateCampBenefits(newCamp)
    const chemistryImpact = this.calculateChemistryImpact(oldCamp, newCamp)
    const cost = newCamp.cost

    this.trainingCamps.set(fighterId, newCamp)
    this.emit("trainingCampChanged", { fighterId, oldCamp, newCamp, statBoosts, chemistryImpact })

    return { statBoosts, chemistryImpact, cost }
  }

  private calculateCampBenefits(camp: TrainingCamp): any {
    const baseBoost = camp.quality / 100
    return {
      power: camp.specialties.includes("Power") ? baseBoost * 15 : baseBoost * 5,
      cardio: camp.specialties.includes("Cardio") ? baseBoost * 15 : baseBoost * 5,
      technique: camp.specialties.includes("Technique") ? baseBoost * 15 : baseBoost * 5,
      recovery: camp.facilities.recovery * baseBoost * 0.1
    }
  }

  private calculateChemistryImpact(oldCamp: TrainingCamp | undefined, newCamp: TrainingCamp): number {
    if (!oldCamp) return 0
    
    const loyaltyPenalty = oldCamp.loyalty * 0.5
    const qualityDifference = newCamp.quality - oldCamp.quality
    
    return Math.max(-50, Math.min(50, qualityDifference - loyaltyPenalty))
  }

  // Sparring Partner System
  assignSparringPartners(fighterId: string, partners: SparringPartner[]): {
    preparationScore: number
    injuryRisk: number
    cost: number
  } {
    let preparationScore = 0
    let injuryRisk = 0
    let totalCost = 0

    partners.forEach(partner => {
      preparationScore += partner.skill * (partner.availability / 100)
      injuryRisk += partner.injuryRisk * (partner.skill / 100)
      totalCost += partner.cost
    })

    // Average the scores
    preparationScore = Math.min(100, preparationScore / partners.length)
    injuryRisk = Math.min(100, injuryRisk / partners.length)

    this.emit("sparringPartnersAssigned", { fighterId, partners, preparationScore, injuryRisk, totalCost })

    return { preparationScore, injuryRisk, cost: totalCost }
  }

  // Training Injury System
  simulateTrainingInjury(fighterId: string, intensity: number): TrainingInjury | null {
    const injuryChance = intensity * 0.1 // 10% chance at max intensity
    
    if (Math.random() * 100 < injuryChance) {
      const injury = this.generateTrainingInjury(intensity)
      
      if (!this.injuries.has(fighterId)) {
        this.injuries.set(fighterId, [])
      }
      this.injuries.get(fighterId)!.push(injury)

      this.emit("trainingInjuryOccurred", { fighterId, injury })
      return injury
    }

    return null
  }

  private generateTrainingInjury(intensity: number): TrainingInjury {
    const injuryTypes = [
      { type: "Minor", bodyPart: "Ankle", severity: 20, recoveryTime: 7 },
      { type: "Minor", bodyPart: "Wrist", severity: 25, recoveryTime: 10 },
      { type: "Major", bodyPart: "Knee", severity: 60, recoveryTime: 45 },
      { type: "Major", bodyPart: "Shoulder", severity: 70, recoveryTime: 60 },
      { type: "Career-Ending", bodyPart: "Brain", severity: 95, recoveryTime: 365 }
    ]

    const selectedInjury = injuryTypes[Math.floor(Math.random() * injuryTypes.length)]
    const severityModifier = intensity / 100

    return {
      ...selectedInjury,
      severity: Math.min(100, selectedInjury.severity * severityModifier),
      recoveryTime: Math.ceil(selectedInjury.recoveryTime * severityModifier),
      impact: this.calculateInjuryImpact(selectedInjury.type, selectedInjury.severity),
      treatment: this.calculateTreatment(selectedInjury.type, selectedInjury.severity)
    }
  }

  private calculateInjuryImpact(type: string, severity: number): any {
    const multiplier = severity / 100
    return {
      training: -(100 * multiplier),
      fightPerformance: -(80 * multiplier),
      longTermHealth: -(60 * multiplier)
    }
  }

  private calculateTreatment(type: string, severity: number): any {
    const baseCost = severity * 100
    return {
      cost: baseCost,
      effectiveness: Math.max(50, 100 - severity),
      sideEffects: severity > 70 ? ["Long recovery time", "Potential complications"] : []
    }
  }

  // Fighter Rivalry System
  createRivalry(fighterId: string, opponentId: string, intensity: number): FighterRivalry {
    const rivalry: FighterRivalry = {
      opponent: opponentId,
      intensity,
      history: [`Rivalry initiated with intensity ${intensity}`],
      socialMediaWars: intensity > 70,
      pressConferenceIncidents: 0,
      hypeBoost: intensity * 0.8,
      stressPenalty: intensity * 0.3,
      resolution: "Ongoing"
    }

    if (!this.rivalries.has(fighterId)) {
      this.rivalries.set(fighterId, [])
    }
    this.rivalries.get(fighterId)!.push(rivalry)

    this.emit("rivalryCreated", { fighterId, rivalry })
    return rivalry
  }

  escalateRivalry(fighterId: string, opponentId: string, event: string): {
    newIntensity: number
    hypeBoost: number
    stressPenalty: number
  } {
    const rivalry = this.findRivalry(fighterId, opponentId)
    if (!rivalry) return { newIntensity: 0, hypeBoost: 0, stressPenalty: 0 }

    rivalry.intensity = Math.min(100, rivalry.intensity + 10)
    rivalry.history.push(event)
    
    if (event.includes("Press Conference")) {
      rivalry.pressConferenceIncidents++
    }

    rivalry.hypeBoost = rivalry.intensity * 0.8
    rivalry.stressPenalty = rivalry.intensity * 0.3

    this.emit("rivalryEscalated", { fighterId, rivalry })
    
    return {
      newIntensity: rivalry.intensity,
      hypeBoost: rivalry.hypeBoost,
      stressPenalty: rivalry.stressPenalty
    }
  }

  private findRivalry(fighterId: string, opponentId: string): FighterRivalry | undefined {
    const rivalries = this.rivalries.get(fighterId) || []
    return rivalries.find(r => r.opponent === opponentId)
  }

  // Weight Management System
  updateWeightManagement(fighterId: string, weight: number, hydration: number): {
    weightCutImpact: any
    warnings: string[]
    healthRisk: number
  } {
    const current = this.weightManagement.get(fighterId) || this.initializeWeightManagement(fighterId)
    
    current.currentWeight = weight
    current.hydrationLevel = hydration
    
    const weightCutImpact = this.calculateWeightCutImpact(current)
    const warnings = this.generateWeightWarnings(current)
    const healthRisk = this.calculateHealthRisk(current)

    this.weightManagement.set(fighterId, current)
    this.emit("weightManagementUpdated", { fighterId, current, weightCutImpact, warnings, healthRisk })

    return { weightCutImpact, warnings, healthRisk }
  }

  private initializeWeightManagement(fighterId: string): WeightManagement {
    return {
      currentWeight: 0,
      targetWeight: 0,
      weightClass: "Unknown",
      hydrationLevel: 100,
      weightCutIntensity: "Light",
      impact: { chin: 0, stamina: 0, focus: 0, health: 0 },
      teamDoctorWarnings: []
    }
  }

  private calculateWeightCutImpact(weight: WeightManagement): any {
    const weightDifference = weight.currentWeight - weight.targetWeight
    const intensity = Math.abs(weightDifference) / 10

    if (intensity > 5) weight.weightCutIntensity = "Extreme"
    else if (intensity > 3) weight.weightCutIntensity = "Severe"
    else if (intensity > 1) weight.weightCutIntensity = "Moderate"
    else weight.weightCutIntensity = "Light"

    const impactMultiplier = intensity * 0.1
    return {
      chin: -(20 * impactMultiplier),
      stamina: -(30 * impactMultiplier),
      focus: -(25 * impactMultiplier),
      health: -(15 * impactMultiplier)
    }
  }

  private generateWeightWarnings(weight: WeightManagement): string[] {
    const warnings: string[] = []
    
    if (weight.hydrationLevel < 70) warnings.push("Severe dehydration detected")
    if (weight.weightCutIntensity === "Extreme") warnings.push("Extreme weight cut - high health risk")
    if (weight.hydrationLevel < 50) warnings.push("Critical hydration levels - fight cancellation recommended")
    
    return warnings
  }

  private calculateHealthRisk(weight: WeightManagement): number {
    let risk = 0
    
    if (weight.hydrationLevel < 70) risk += 30
    if (weight.weightCutIntensity === "Extreme") risk += 40
    if (weight.weightCutIntensity === "Severe") risk += 25
    
    return Math.min(100, risk)
  }

  // Retirement Decision System
  evaluateRetirement(fighterId: string, currentStats: any): {
    shouldRetire: boolean
    pressure: number
    consequences: any
  } {
    const retirement = this.retirementDecisions.get(fighterId) || this.initializeRetirementDecision(fighterId)
    
    const pressure = this.calculateRetirementPressure(currentStats, retirement)
    const shouldRetire = pressure > 80 && retirement.refusalCount > 2
    
    if (shouldRetire) {
      retirement.consequences = this.calculateRetirementConsequences(retirement)
    }

    this.retirementDecisions.set(fighterId, retirement)
    this.emit("retirementEvaluated", { fighterId, retirement, shouldRetire, pressure })

    return { shouldRetire, pressure, consequences: retirement.consequences }
  }

  private initializeRetirementDecision(fighterId: string): RetirementDecision {
    return {
      age: 35,
      health: 100,
      performance: 100,
      financialSecurity: 100,
      familyPressure: 0,
      legacy: 100,
      refusalCount: 0,
      consequences: { health: 0, legacy: 0, financial: 0 }
    }
  }

  private calculateRetirementPressure(stats: any, retirement: RetirementDecision): number {
    let pressure = 0
    
    pressure += (retirement.age - 25) * 2 // Age factor
    pressure += (100 - stats.health) * 0.5 // Health factor
    pressure += (100 - stats.performance) * 0.3 // Performance factor
    pressure += retirement.familyPressure * 0.2 // Family pressure
    
    return Math.min(100, pressure)
  }

  private calculateRetirementConsequences(retirement: RetirementDecision): any {
    return {
      health: Math.max(0, retirement.health - (retirement.refusalCount * 10)),
      legacy: Math.max(0, retirement.legacy - (retirement.refusalCount * 15)),
      financial: Math.max(0, retirement.financialSecurity - (retirement.refusalCount * 20))
    }
  }

  // Utility methods
  private getFighterStats(fighterId: string): any {
    // This would typically get stats from the fighter data
    return {
      stamina: 80,
      chin: 75,
      discipline: 70,
      morale: 85,
      socialMediaFollowers: 10000
    }
  }

  // Getters for UI integration
  getLifestyleChoices(fighterId: string): LifestyleChoice | undefined {
    return this.lifestyleChoices.get(fighterId)
  }

  getFamilyEvents(fighterId: string): FamilyEvent[] {
    return this.familyEvents.get(fighterId) || []
  }

  getManagerConflicts(fighterId: string): ManagerConflict[] {
    return this.managerConflicts.get(fighterId) || []
  }

  getTrainingCamp(fighterId: string): TrainingCamp | undefined {
    return this.trainingCamps.get(fighterId)
  }

  getInjuries(fighterId: string): TrainingInjury[] {
    return this.injuries.get(fighterId) || []
  }

  getRivalries(fighterId: string): FighterRivalry[] {
    return this.rivalries.get(fighterId) || []
  }

  getWeightManagement(fighterId: string): WeightManagement | undefined {
    return this.weightManagement.get(fighterId)
  }

  getRetirementDecision(fighterId: string): RetirementDecision | undefined {
    return this.retirementDecisions.get(fighterId)
  }
}
