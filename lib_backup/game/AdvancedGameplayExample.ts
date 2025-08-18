import { AdvancedGameplayEngine } from './AdvancedGameplayEngine'

/**
 * Advanced Gameplay Mechanics Example
 * 
 * This file demonstrates how to use the comprehensive advanced gameplay
 * mechanics system for the sports management simulation game.
 */

export class AdvancedGameplayExample {
  private engine: AdvancedGameplayEngine

  constructor() {
    this.engine = new AdvancedGameplayEngine()
    this.setupEventListeners()
  }

  private setupEventListeners(): void {
    // Listen for gameplay events
    this.engine.on('gameplayEventCreated', (event) => {
      console.log(`🎯 New ${event.type} Event: ${event.description}`)
      console.log(`Severity: ${event.severity}, Impact:`, event.impact)
    })

    // Listen for metrics updates
    this.engine.on('metricsUpdated', (metrics) => {
      console.log('📊 Metrics Updated:', {
        profit: `$${metrics.businessMetrics.profit.toLocaleString()}`,
        reputation: metrics.businessMetrics.promoterReputation,
        fighterMorale: metrics.fighterMetrics.averageMorale,
        fanSentiment: metrics.mediaMetrics.fanSentiment
      })
    })

    // Listen for settings updates
    this.engine.on('settingsUpdated', (settings) => {
      console.log('⚙️ Settings Updated:', settings)
    })
  }

  /**
   * Example 1: Basic Business Management
   */
  demonstrateBusinessManagement(): void {
    console.log('\n🏢 === Business Management Demo ===')
    
    const businessManager = this.engine.getBusinessManager()
    
    // PPV Pricing Strategy
    const ppvRevenue = businessManager.calculatePPVRevenue(80, 75, 59.99)
    console.log('PPV Revenue Analysis:', {
      revenue: `$${ppvRevenue.revenue.toLocaleString()}`,
      buyRate: `${(ppvRevenue.buyRate * 100).toFixed(1)}%`,
      risk: `${ppvRevenue.risk}%`
    })

    // Ticket Scalping Simulation
    const scalping = businessManager.simulateTicketScalping(20000, 150)
    console.log('Ticket Scalping Impact:', {
      actualAttendance: scalping.actualAttendance.toLocaleString(),
      resellRevenue: `$${scalping.resellRevenue.toLocaleString()}`,
      fanSentiment: `${scalping.fanSentiment}%`,
      securityCosts: `$${scalping.securityCosts.toLocaleString()}`
    })

    // Insurance Costs
    const insurance = businessManager.calculateInsuranceCosts('Madison Square Garden', ['fighter_1', 'fighter_2'], 30)
    console.log('Insurance Analysis:', {
      totalPremium: `$${insurance.totalPremium.toLocaleString()}`,
      coverage: `$${insurance.coverage.toLocaleString()}`,
      riskAssessment: `${insurance.riskAssessment}%`
    })
  }

  /**
   * Example 2: Fighter Management
   */
  demonstrateFighterManagement(): void {
    console.log('\n🥊 === Fighter Management Demo ===')
    
    const fighterManagement = this.engine.getFighterManagement()
    
    // Lifestyle Choices
    const lifestyleResult = fighterManagement.applyLifestyleChoice('fighter_1', {
      type: 'Partying',
      impact: { stamina: -15, chin: -10, discipline: -20, morale: 5, socialMediaFollowers: 1000 },
      risk: 25,
      cost: 5000
    })
    console.log('Lifestyle Change Result:', {
      newStats: lifestyleResult.newStats,
      riskTriggered: lifestyleResult.riskTriggered,
      consequences: lifestyleResult.consequences
    })

    // Family Event
    const familyEvent = fighterManagement.triggerFamilyEvent('fighter_2', 'Divorce')
    console.log('Family Event Triggered:', {
      type: familyEvent.type,
      severity: familyEvent.severity,
      impact: familyEvent.impact,
      duration: `${familyEvent.duration} days`
    })

    // Training Injury
    const injury = fighterManagement.simulateTrainingInjury('fighter_3', 85)
    if (injury) {
      console.log('Training Injury Occurred:', {
        type: injury.type,
        bodyPart: injury.bodyPart,
        severity: `${injury.severity}%`,
        recoveryTime: `${injury.recoveryTime} days`
      })
    }
  }

  /**
   * Example 3: Media Dynamics
   */
  demonstrateMediaDynamics(): void {
    console.log('\n📰 === Media Dynamics Demo ===')
    
    const mediaDynamics = this.engine.getMediaDynamics()
    
    // Press Conference
    const pressEvent = mediaDynamics.simulatePressConference('Pre-Fight', ['fighter_1', 'fighter_2'], 70)
    console.log('Press Conference Results:', {
      type: pressEvent.type,
      controversyLevel: pressEvent.controversyLevel,
      fines: `$${pressEvent.fines.toLocaleString()}`,
      suspensions: `${pressEvent.suspensions} days`,
      viralPotential: `${pressEvent.viralPotential}%`
    })

    // Tabloid Scandal
    const scandal = mediaDynamics.generateTabloidScandal('fighter_1', 'Club Fight')
    console.log('Tabloid Scandal:', {
      type: scandal.type,
      severity: scandal.severity,
      marketabilityImpact: `${scandal.marketabilityImpact}%`,
      sponsorReaction: scandal.sponsorReaction,
      duration: `${scandal.duration} days`
    })

    // Social Media Metrics
    const socialMedia = mediaDynamics.updateSocialMediaMetrics('fighter_1', 'Instagram', {
      followers: 50000,
      engagement: 8,
      viralPosts: 3,
      brandDeals: 2
    })
    console.log('Social Media Update:', {
      influenceChange: socialMedia.influenceChange,
      monetizationChange: socialMedia.monetizationChange,
      newMetrics: socialMedia.newMetrics
    })
  }

  /**
   * Example 4: Multi-Sport Expansion
   */
  demonstrateMultiSportExpansion(): void {
    console.log('\n⚽ === Multi-Sport Expansion Demo ===')
    
    const multiSport = this.engine.getMultiSport()
    
    // Football Hooligan Clash
    const clash = multiSport.simulateHooliganClash(['Manchester United', 'Manchester City'], 'Derby')
    console.log('Hooligan Clash Simulation:', {
      teams: clash.teams,
      severity: clash.severity,
      securityCosts: `$${clash.securityCosts.toLocaleString()}`,
      stadiumDamage: `$${clash.stadiumDamage.toLocaleString()}`,
      mediaCoverage: clash.mediaCoverage
    })

    // Venue Transition (Boxing to MMA)
    const transition = multiSport.calculateVenueTransition('Boxing', 'MMA')
    console.log('Venue Transition Analysis:', {
      setupTime: `${transition.setupTime} hours`,
      teardownTime: `${transition.teardownTime} hours`,
      totalCost: `$${transition.totalCost.toLocaleString()}`,
      conflicts: transition.conflicts
    })

    // Athlete Crossover Evaluation
    const crossover = multiSport.evaluateCrossoverPotential('athlete_1', 'Boxing', 'MMA')
    console.log('Crossover Evaluation:', {
      potential: `${crossover.potential}%`,
      risks: crossover.risks,
      marketability: `${crossover.marketability}%`,
      requirements: crossover.requirements
    })

    // Governing Body Navigation
    const governingChallenges = multiSport.navigateGoverningBodies(['Boxing', 'MMA'])
    console.log('Governing Body Challenges:', {
      challenges: governingChallenges.challenges,
      costs: `$${governingChallenges.costs.toLocaleString()}`,
      timeDelays: `${governingChallenges.timeDelays} days`,
      corruptionRisk: `${governingChallenges.corruptionRisk}%`
    })
  }

  /**
   * Example 5: Complex Scenario Simulation
   */
  demonstrateComplexScenarios(): void {
    console.log('\n🎭 === Complex Scenario Demo ===')
    
    // Championship Fight Week
    const championshipScenario = this.engine.simulateComplexScenario('Championship Fight Week')
    console.log('Championship Fight Week Simulation:', {
      events: championshipScenario.events.length,
      recommendations: championshipScenario.recommendations
    })

    // Cross-Sport Event
    const crossSportScenario = this.engine.simulateComplexScenario('Cross-Sport Event')
    console.log('Cross-Sport Event Simulation:', {
      events: crossSportScenario.events.length,
      recommendations: crossSportScenario.recommendations
    })

    // Crisis Management
    const crisisScenario = this.engine.simulateComplexScenario('Crisis Management')
    console.log('Crisis Management Simulation:', {
      events: crisisScenario.events.length,
      recommendations: crisisScenario.recommendations
    })
  }

  /**
   * Example 6: Performance Monitoring
   */
  demonstratePerformanceMonitoring(): void {
    console.log('\n📈 === Performance Monitoring Demo ===')
    
    // Get current metrics
    const metrics = this.engine.getGameplayMetrics()
    console.log('Current Gameplay Metrics:', {
      business: {
        revenue: `$${metrics.businessMetrics.revenue.toLocaleString()}`,
        expenses: `$${metrics.businessMetrics.expenses.toLocaleString()}`,
        profit: `$${metrics.businessMetrics.profit.toLocaleString()}`,
        reputation: metrics.businessMetrics.promoterReputation
      },
      fighters: {
        total: metrics.fighterMetrics.totalFighters,
        active: metrics.fighterMetrics.activeFighters,
        injured: metrics.fighterMetrics.injuredFighters,
        morale: metrics.fighterMetrics.averageMorale
      },
      media: {
        engagement: metrics.mediaMetrics.socialMediaEngagement,
        coverage: metrics.mediaMetrics.pressCoverage,
        sentiment: metrics.mediaMetrics.fanSentiment,
        viral: metrics.mediaMetrics.viralPotential
      }
    })

    // Get performance report
    const performance = this.engine.getPerformanceReport()
    console.log('Performance Report:', {
      businessHealth: `${performance.businessHealth}%`,
      fighterMorale: `${performance.fighterMorale}%`,
      mediaSentiment: `${performance.mediaSentiment}%`,
      multiSportEfficiency: `${performance.multiSportEfficiency}%`,
      overallScore: `${performance.overallScore}%`
    })
  }

  /**
   * Example 7: Settings and Configuration
   */
  demonstrateSettingsConfiguration(): void {
    console.log('\n⚙️ === Settings Configuration Demo ===')
    
    // Get current settings
    const currentSettings = this.engine.getGameplaySettings()
    console.log('Current Settings:', currentSettings)

    // Update settings for high complexity
    this.engine.updateGameplaySettings({
      businessComplexity: 95,
      fighterManagementDepth: 90,
      mediaDynamicsIntensity: 85,
      multiSportExpansion: 80,
      eventFrequency: 90,
      riskTolerance: 30
    })

    // Export gameplay state
    const exportedState = this.engine.exportGameplayState()
    console.log('Exported Gameplay State:', {
      timestamp: exportedState.timestamp,
      settings: exportedState.settings,
      metrics: exportedState.metrics,
      events: exportedState.events.length
    })
  }

  /**
   * Run all demonstrations
   */
  runAllDemonstrations(): void {
    console.log('🚀 Starting Advanced Gameplay Mechanics Demonstrations...\n')
    
    // Start the gameplay engine
    this.engine.startGameplay()
    
    // Run all demos
    this.demonstrateBusinessManagement()
    this.demonstrateFighterManagement()
    this.demonstrateMediaDynamics()
    this.demonstrateMultiSportExpansion()
    this.demonstrateComplexScenarios()
    this.demonstratePerformanceMonitoring()
    this.demonstrateSettingsConfiguration()
    
    // Stop the gameplay engine
    this.engine.stopGameplay()
    
    console.log('\n✅ All demonstrations completed!')
  }
}

// Example usage
if (require.main === module) {
  const example = new AdvancedGameplayExample()
  example.runAllDemonstrations()
}

export default AdvancedGameplayExample
