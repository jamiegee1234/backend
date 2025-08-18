import { EventEmitter } from "events"

export interface PPVPricingStrategy {
  basePrice: number
  riskMultiplier: number
  demandElasticity: number
  competitorPricing: number
  fighterStarPower: number
  eventHype: number
}

export interface TicketScalpingSystem {
  botActivityLevel: number
  resellMarkup: number
  fanSentimentImpact: number
  securityMeasures: number
  blackMarketTracking: boolean
}

export interface InsurancePolicy {
  type: "Basic" | "Premium" | "Elite"
  coverage: number
  premium: number
  deductible: number
  riskAssessment: number
  claimsHistory: number[]
}

export interface TVNetworkDeal {
  network: "DAZN" | "Sky" | "ESPN" | "Showtime" | "PPV"
  exclusivity: boolean
  globalReach: number
  licensingRevenue: number
  reputationRisk: number
  contractLength: number
  negotiationStatus: "Pending" | "Active" | "Expired" | "Blacklisted"
}

export interface SponsorDemand {
  sponsor: string
  eventPreferences: string[]
  fighterRequirements: {
    minSocialMediaFollowers: number
    minWinRate: number
    maxControversyLevel: number
  }
  loyaltyScore: number
  contractValue: number
  terminationRisk: number
}

export interface PromoterReputation {
  tier: "Respected" | "Controversial" | "Shady" | "Infamous"
  trustScore: number
  dirtyTricksUnlocked: string[]
  auditRisk: number
  sponsorRetention: number
  publicPerception: number
}

export interface FinancialAudit {
  type: "Random" | "Reputation-Based" | "Complaint-Triggered"
  severity: "Minor" | "Major" | "Critical"
  findings: string[]
  penalties: {
    fines: number
    suspensionDays: number
    reputationDamage: number
  }
  riskFactors: string[]
}

export class BusinessManager extends EventEmitter {
  private ppvPricing: PPVPricingStrategy
  private ticketScalping: TicketScalpingSystem
  private insurancePolicies: Map<string, InsurancePolicy>
  private tvDeals: TVNetworkDeal[]
  private sponsors: SponsorDemand[]
  private promoterReputation: PromoterReputation
  private auditHistory: FinancialAudit[]
  private revenue: number
  private expenses: number

  constructor() {
    super()
    this.initializeDefaultValues()
  }

  private initializeDefaultValues(): void {
    this.ppvPricing = {
      basePrice: 49.99,
      riskMultiplier: 1.0,
      demandElasticity: -0.8,
      competitorPricing: 49.99,
      fighterStarPower: 50,
      eventHype: 50
    }

    this.ticketScalping = {
      botActivityLevel: 0.3,
      resellMarkup: 1.5,
      fanSentimentImpact: 0,
      securityMeasures: 50,
      blackMarketTracking: false
    }

    this.insurancePolicies = new Map()
    this.tvDeals = []
    this.sponsors = []
    this.auditHistory = []
    
    this.promoterReputation = {
      tier: "Respected",
      trustScore: 75,
      dirtyTricksUnlocked: [],
      auditRisk: 10,
      sponsorRetention: 85,
      publicPerception: 75
    }

    this.revenue = 0
    this.expenses = 0
  }

  // PPV Pricing Strategy
  calculatePPVRevenue(eventHype: number, fighterStarPower: number, basePrice: number): {
    revenue: number
    buyRate: number
    risk: number
  } {
    const adjustedPrice = basePrice * this.ppvPricing.riskMultiplier
    const demandFactor = (eventHype + fighterStarPower) / 100
    
    // Calculate buy rate based on price elasticity
    const priceElasticity = this.ppvPricing.demandElasticity
    const buyRate = Math.max(0.1, demandFactor * Math.pow(adjustedPrice / this.ppvPricing.basePrice, priceElasticity))
    
    const revenue = adjustedPrice * buyRate * 1000000 // Assume 1M potential buyers
    const risk = this.calculatePricingRisk(adjustedPrice, basePrice)
    
    return { revenue, buyRate, risk }
  }

  private calculatePricingRisk(adjustedPrice: number, basePrice: number): number {
    const priceRatio = adjustedPrice / basePrice
    if (priceRatio > 1.5) return 80 // High risk of overpricing
    if (priceRatio < 0.7) return 60 // Risk of underpricing
    return 20 // Low risk
  }

  // Ticket Scalping System
  simulateTicketScalping(venueCapacity: number, ticketPrice: number): {
    actualAttendance: number
    resellRevenue: number
    fanSentiment: number
    securityCosts: number
  } {
    const botPurchases = Math.floor(venueCapacity * this.ticketScalping.botActivityLevel)
    const actualAttendance = venueCapacity - botPurchases
    
    const resellRevenue = botPurchases * ticketPrice * this.ticketScalping.resellMarkup
    const fanSentiment = Math.max(0, 100 - (botPurchases / venueCapacity) * 100)
    const securityCosts = this.ticketScalping.securityMeasures * 1000
    
    this.ticketScalping.fanSentimentImpact = fanSentiment - 50
    
    return { actualAttendance, resellRevenue, fanSentiment, securityCosts }
  }

  // Insurance System
  calculateInsuranceCosts(venue: string, fighters: string[], eventRisk: number): {
    totalPremium: number
    coverage: number
    riskAssessment: number
  } {
    let totalPremium = 0
    let totalCoverage = 0
    let totalRisk = 0

    // Venue insurance
    const venuePolicy = this.insurancePolicies.get(venue) || this.createDefaultPolicy("Basic")
    totalPremium += venuePolicy.premium
    totalCoverage += venuePolicy.coverage
    totalRisk += venuePolicy.riskAssessment

    // Fighter insurance
    fighters.forEach(fighterId => {
      const fighterPolicy = this.insurancePolicies.get(fighterId) || this.createDefaultPolicy("Basic")
      totalPremium += fighterPolicy.premium
      totalCoverage += fighterPolicy.coverage
      totalRisk += fighterPolicy.riskAssessment
    })

    // Event risk modifier
    totalRisk = Math.min(100, totalRisk + eventRisk)
    totalPremium = totalPremium * (1 + totalRisk / 100)

    return { totalPremium, coverage: totalCoverage, riskAssessment: totalRisk }
  }

  private createDefaultPolicy(type: "Basic" | "Premium" | "Elite"): InsurancePolicy {
    const policies = {
      Basic: { coverage: 100000, premium: 5000, deductible: 10000 },
      Premium: { coverage: 500000, premium: 15000, deductible: 5000 },
      Elite: { coverage: 1000000, premium: 30000, deductible: 2000 }
    }

    return {
      type,
      ...policies[type],
      riskAssessment: 50,
      claimsHistory: []
    }
  }

  // TV Network Deals
  negotiateTVDeal(network: string, terms: Partial<TVNetworkDeal>): {
    success: boolean
    deal: TVNetworkDeal | null
    reputationRisk: number
  } {
    const baseDeal: TVNetworkDeal = {
      network: network as any,
      exclusivity: terms.exclusivity || false,
      globalReach: terms.globalReach || 50,
      licensingRevenue: terms.licensingRevenue || 100000,
      reputationRisk: terms.reputationRisk || 20,
      contractLength: terms.contractLength || 12,
      negotiationStatus: "Pending"
    }

    // Simulate negotiation success based on reputation and terms
    const negotiationSuccess = this.calculateNegotiationSuccess(baseDeal)
    
    if (negotiationSuccess > 70) {
      baseDeal.negotiationStatus = "Active"
      this.tvDeals.push(baseDeal)
      this.emit("tvDealSigned", baseDeal)
      
      return {
        success: true,
        deal: baseDeal,
        reputationRisk: baseDeal.reputationRisk
      }
    }

    return {
      success: false,
      deal: null,
      reputationRisk: baseDeal.reputationRisk
    }
  }

  private calculateNegotiationSuccess(deal: TVNetworkDeal): number {
    let success = 50
    
    // Reputation bonus
    success += this.promoterReputation.trustScore * 0.3
    
    // Terms penalty
    if (deal.exclusivity) success -= 10
    if (deal.globalReach > 80) success -= 15
    if (deal.licensingRevenue > 500000) success -= 20
    
    return Math.max(0, Math.min(100, success))
  }

  // Sponsor Management
  manageSponsorRelationships(eventPerformance: number, fighterImage: number): {
    sponsorRetention: number
    newSponsors: number
    revenueImpact: number
  } {
    let sponsorRetention = 0
    let newSponsors = 0
    let revenueImpact = 0

    this.sponsors.forEach(sponsor => {
      const performanceScore = (eventPerformance + fighterImage) / 2
      
      if (performanceScore > 80) {
        sponsor.loyaltyScore = Math.min(100, sponsor.loyaltyScore + 10)
        sponsor.terminationRisk = Math.max(0, sponsor.terminationRisk - 5)
      } else if (performanceScore < 40) {
        sponsor.loyaltyScore = Math.max(0, sponsor.loyaltyScore - 15)
        sponsor.terminationRisk = Math.min(100, sponsor.terminationRisk + 10)
      }

      // Calculate revenue impact
      revenueImpact += sponsor.contractValue * (sponsor.loyaltyScore / 100)
      
      if (sponsor.loyaltyScore > 70) sponsorRetention++
      if (sponsor.loyaltyScore > 90) newSponsors++
    })

    return { sponsorRetention, newSponsors, revenueImpact }
  }

  // Promoter Reputation System
  updatePromoterReputation(action: string, outcome: "Success" | "Failure" | "Controversy"): {
    newTier: string
    trustScore: number
    unlockedTricks: string[]
  } {
    let reputationChange = 0
    let newTricks: string[] = []

    switch (action) {
      case "Clean Event":
        reputationChange = outcome === "Success" ? 5 : -10
        break
      case "Dirty Trick":
        reputationChange = outcome === "Success" ? -15 : -25
        if (outcome === "Success" && this.promoterReputation.trustScore < 50) {
          newTricks.push("Rigged Cards", "Fake Injuries", "Bribe Officials")
        }
        break
      case "Sponsor Scandal":
        reputationChange = -20
        break
      case "Financial Mismanagement":
        reputationChange = -30
        break
    }

    this.promoterReputation.trustScore = Math.max(0, Math.min(100, 
      this.promoterReputation.trustScore + reputationChange))

    // Update tier based on trust score
    if (this.promoterReputation.trustScore >= 80) {
      this.promoterReputation.tier = "Respected"
    } else if (this.promoterReputation.trustScore >= 60) {
      this.promoterReputation.tier = "Controversial"
    } else if (this.promoterReputation.trustScore >= 40) {
      this.promoterReputation.tier = "Shady"
    } else {
      this.promoterReputation.tier = "Infamous"
    }

    // Unlock dirty tricks for shady promoters
    if (this.promoterReputation.tier === "Shady" || this.promoterReputation.tier === "Infamous") {
      this.promoterReputation.dirtyTricksUnlocked = [
        "Rigged Cards", "Fake Injuries", "Bribe Officials", "Hide Drug Tests"
      ]
    }

    this.emit("reputationChanged", {
      tier: this.promoterReputation.tier,
      trustScore: this.promoterReputation.trustScore,
      unlockedTricks: this.promoterReputation.dirtyTricksUnlocked
    })

    return {
      newTier: this.promoterReputation.tier,
      trustScore: this.promoterReputation.trustScore,
      unlockedTricks: this.promoterReputation.dirtyTricksUnlocked
    }
  }

  // Financial Audit System
  triggerFinancialAudit(trigger: "Random" | "Reputation" | "Complaint"): FinancialAudit | null {
    const auditChance = this.calculateAuditChance(trigger)
    
    if (Math.random() * 100 < auditChance) {
      const audit = this.generateAudit(trigger)
      this.auditHistory.push(audit)
      
      // Apply penalties
      this.revenue -= audit.penalties.fines
      this.promoterReputation.trustScore -= audit.penalties.reputationDamage
      
      this.emit("auditTriggered", audit)
      return audit
    }

    return null
  }

  private calculateAuditChance(trigger: string): number {
    let baseChance = 5 // 5% base chance
    
    switch (trigger) {
      case "Random":
        return baseChance
      case "Reputation":
        return baseChance + (100 - this.promoterReputation.trustScore) * 0.5
      case "Complaint":
        return baseChance + 30
      default:
        return baseChance
    }
  }

  private generateAudit(trigger: string): FinancialAudit {
    const severity = this.determineAuditSeverity(trigger)
    
    const penalties = {
      Minor: { fines: 10000, suspensionDays: 0, reputationDamage: 5 },
      Major: { fines: 50000, suspensionDays: 30, reputationDamage: 15 },
      Critical: { fines: 200000, suspensionDays: 90, reputationDamage: 30 }
    }

    return {
      type: trigger === "Random" ? "Random" : "Reputation-Based",
      severity,
      findings: this.generateAuditFindings(severity),
      penalties: penalties[severity],
      riskFactors: this.identifyRiskFactors()
    }
  }

  private determineAuditSeverity(trigger: string): "Minor" | "Major" | "Critical" {
    if (trigger === "Complaint") return "Major"
    if (this.promoterReputation.trustScore < 30) return "Critical"
    if (this.promoterReputation.trustScore < 60) return "Major"
    return "Minor"
  }

  private generateAuditFindings(severity: string): string[] {
    const findings = {
      Minor: ["Minor accounting discrepancies", "Late filing of reports"],
      Major: ["Suspicious financial transactions", "Incomplete record keeping", "Tax irregularities"],
      Critical: ["Evidence of fraud", "Money laundering suspicions", "Major tax evasion", "Criminal activity"]
    }
    
    return findings[severity] || findings.Minor
  }

  private identifyRiskFactors(): string[] {
    const factors: string[] = []
    
    if (this.promoterReputation.trustScore < 50) factors.push("Low promoter trust score")
    if (this.auditHistory.length > 2) factors.push("Multiple previous audits")
    if (this.expenses > this.revenue * 2) factors.push("High expense ratio")
    
    return factors
  }

  // Getters for UI integration
  getPPVPricing(): PPVPricingStrategy {
    return { ...this.ppvPricing }
  }

  getTicketScalping(): TicketScalpingSystem {
    return { ...this.ticketScalping }
  }

  getPromoterReputation(): PromoterReputation {
    return { ...this.promoterReputation }
  }

  getFinancialSummary(): { revenue: number; expenses: number; profit: number } {
    return {
      revenue: this.revenue,
      expenses: this.expenses,
      profit: this.revenue - this.expenses
    }
  }

  // Update methods for UI controls
  updatePPVPricing(updates: Partial<PPVPricingStrategy>): void {
    this.ppvPricing = { ...this.ppvPricing, ...updates }
    this.emit("ppvPricingUpdated", this.ppvPricing)
  }

  updateTicketScalping(updates: Partial<TicketScalpingSystem>): void {
    this.ticketScalping = { ...this.ticketScalping, ...updates }
    this.emit("ticketScalpingUpdated", this.ticketScalping)
  }

  addRevenue(amount: number): void {
    this.revenue += amount
    this.emit("revenueUpdated", this.revenue)
  }

  addExpense(amount: number): void {
    this.expenses += amount
    this.emit("expensesUpdated", this.expenses)
  }
}
