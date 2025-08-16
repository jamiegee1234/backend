import { FightSimulationEngine } from './FightSimulationEngine'
import { 
  Fighter, 
  FightSettings, 
  FightSimulation, 
  FightReport, 
  MediaFallout,
  HypeEngineInput,
  IntegratedFightResult
} from './FightSimulationTypes'

// Import scouting engine types and services
import type { 
  Prospect, 
  ScoutingParams, 
  Sport, 
  ScoutingResult, 
  KPIs as ScoutingKPIs 
} from './scouting-&-recruitment-engine/types'
import { simulateScoutingTrip } from './scouting-&-recruitment-engine/services/geminiService'
import { SPORTS, STAT_METRICS } from './scouting-&-recruitment-engine/constants'

// Import the JGP Hype Engine service
import { generateHype } from './jgp-hype-engine/services/geminiService'

export interface EnhancedFightResult extends IntegratedFightResult {
  scoutingResults?: {
    discoveredProspects: Prospect[]
    scoutingKPIs: ScoutingKPIs
    scoutingTripSummary: string
  }
}

export interface FighterScoutingProfile {
  fighter: Fighter
  scoutingReport: {
    potentialRating: number
    marketValue: number
    signingDifficulty: number
    scoutingNotes: string[]
    recommendedTraining: string[]
  }
}

export class EnhancedIntegratedFightService {
  private fightEngine: FightSimulationEngine

  constructor() {
    this.fightEngine = new FightSimulationEngine()
  }

  /**
   * Simulate a complete fight with integrated hype generation and scouting
   */
  async simulateFightWithHypeAndScouting(
    fighterA: Fighter,
    fighterB: Fighter,
    settings: FightSettings,
    scoutingParams?: ScoutingParams,
    userId: string
  ): Promise<EnhancedFightResult> {
    try {
      // 1. Simulate the fight using the existing engine
      const fightSimulation = await this.fightEngine.simulateFight(
        fighterA,
        fighterB,
        settings
      )

      // 2. Generate hype and media fallout
      const mediaFallout = await this.generateFightHype(
        fighterA,
        fighterB,
        settings,
        fightSimulation
      )

      // 3. Perform scouting if parameters provided
      let scoutingResults = undefined
      if (scoutingParams) {
        scoutingResults = await this.performFightScouting(
          fighterA,
          fighterB,
          fightSimulation,
          scoutingParams
        )
      }

      // 4. Combine results
      const enhancedResult: EnhancedFightResult = {
        fightSimulation,
        mediaFallout,
        timestamp: new Date().toISOString(),
        userId,
        scoutingResults
      }

      return enhancedResult
    } catch (error) {
      console.error('Error in enhanced fight simulation:', error)
      throw new Error(`Enhanced fight simulation failed: ${error.message}`)
    }
  }

  /**
   * Perform scouting specifically for fight-related prospects
   */
  private async performFightScouting(
    fighterA: Fighter,
    fighterB: Fighter,
    fightSimulation: FightSimulation,
    scoutingParams: ScoutingParams
  ): Promise<{
    discoveredProspects: Prospect[]
    scoutingKPIs: ScoutingKPIs
    scoutingTripSummary: string
  }> {
    try {
      // Enhance scouting params for fight context
      const enhancedParams: ScoutingParams = {
        ...scoutingParams,
        sport: { name: 'MMA', icon: null }, // Focus on MMA/combat sports
        eventType: this.determineEventType(fightSimulation),
        location: this.determineScoutingLocation(fighterA, fighterB)
      }

      // Perform scouting trip
      const scoutingResult = await simulateScoutingTrip(enhancedParams)

      // Analyze discovered prospects for fight potential
      const analyzedProspects = scoutingResult.discoveredProspects.map(prospect => 
        this.analyzeProspectForFighting(prospect, fighterA, fighterB, fightSimulation)
      )

      // Calculate scouting KPIs
      const scoutingKPIs = this.calculateScoutingKPIs(analyzedProspects, scoutingParams.budget)

      return {
        discoveredProspects: analyzedProspects,
        scoutingKPIs,
        scoutingTripSummary: scoutingResult.tripSummary
      }
    } catch (error) {
      console.error('Error in fight scouting:', error)
      // Return fallback scouting results
      return this.generateFallbackScoutingResults(fighterA, fighterB, fightSimulation)
    }
  }

  /**
   * Analyze a prospect's potential for fighting based on current fighters
   */
  private analyzeProspectForFighting(
    prospect: Prospect,
    fighterA: Fighter,
    fighterB: Fighter,
    fightSimulation: FightSimulation
  ): Prospect {
    // Enhance prospect with fight-specific analysis
    const enhancedProspect = { ...prospect }
    
    // Calculate fight potential based on stats and current fighters
    const avgFighterPower = (fighterA.attributes.power + fighterB.attributes.power) / 2
    const avgFighterSpeed = (fighterA.attributes.speed + fighterB.attributes.speed) / 2
    
    // Adjust potential rating based on comparison to current fighters
    const powerComparison = (prospect.stats['Striking'] || 50) / avgFighterPower
    const speedComparison = (prospect.stats['Agility'] || 50) / avgFighterSpeed
    
    // Enhance prospect with fight-specific attributes
    enhancedProspect.stats = {
      ...prospect.stats,
      'Fight Potential': Math.round((powerComparison + speedComparison) * 50),
      'Market Appeal': Math.round(prospect.potentialRating * 0.8),
      'Signing Priority': Math.round(prospect.potentialRating * 0.9)
    }

    return enhancedProspect
  }

  /**
   * Determine event type for scouting based on fight simulation
   */
  private determineEventType(fightSimulation: FightSimulation): string {
    const crowdExcitement = fightSimulation.crowdExcitement
    const rounds = fightSimulation.roundResults.length
    
    if (crowdExcitement > 90 && rounds >= 10) {
      return 'World Championship'
    } else if (crowdExcitement > 80 && rounds >= 8) {
      return 'International Championship'
    } else if (crowdExcitement > 70) {
      return 'Regional Championship'
    } else {
      return 'Local Showcase'
    }
  }

  /**
   * Determine optimal scouting location based on fighters
   */
  private determineScoutingLocation(fighterA: Fighter, fighterB: Fighter): string {
    // Simple logic - could be enhanced with more sophisticated location analysis
    const locations = ['USA', 'Brazil', 'Canada', 'Australia', 'UK', 'Japan', 'Nigeria']
    const randomIndex = Math.floor(Math.random() * locations.length)
    return locations[randomIndex]
  }

  /**
   * Calculate scouting KPIs
   */
  private calculateScoutingKPIs(prospects: Prospect[], budget: number): ScoutingKPIs {
    const totalScouted = prospects.length
    const hiddenGems = prospects.filter(p => p.potentialRating > 85).length
    const highValueProspects = prospects.filter(p => 
      (p.stats['Fight Potential'] || 0) > 70
    ).length

    const estimatedValue = prospects.reduce((total, p) => {
      return total + (p.potentialRating * 1000) + (p.stats['Market Appeal'] || 0) * 500
    }, 0)

    return {
      scoutingROI: estimatedValue - budget,
      prospectSuccessRate: highValueProspects / totalScouted * 100,
      hiddenGemsDiscovered: hiddenGems,
      prospectsSigned: 0, // Will be updated when prospects are actually signed
      totalScouted: totalScouted,
      highValueProspects,
      estimatedValue
    }
  }

  /**
   * Generate fallback scouting results if scouting fails
   */
  private generateFallbackScoutingResults(
    fighterA: Fighter,
    fighterB: Fighter,
    fightSimulation: FightSimulation
  ) {
    const fallbackProspects: Prospect[] = [
      {
        name: "Local Talent Scout",
        age: 19,
        sport: "MMA",
        country: "USA",
        backstory: "Young fighter discovered during post-fight scouting. Shows promise in striking and has good footwork.",
        stats: {
          'Striking': 75,
          'Grappling': 65,
          'Submissions': 60,
          'Endurance': 80,
          'Fight Potential': 70,
          'Market Appeal': 65,
          'Signing Priority': 75
        },
        potentialRating: 78,
        scoutingSuccessChance: 0.8,
        isSigned: false
      }
    ]

    return {
      discoveredProspects: fallbackProspects,
      scoutingKPIs: {
        scoutingROI: 25000,
        prospectSuccessRate: 75,
        hiddenGemsDiscovered: 0,
        prospectsSigned: 0,
        totalScouted: 1,
        highValueProspects: 1,
        estimatedValue: 75000
      },
      scoutingTripSummary: "Fallback scouting completed. One promising prospect discovered in local area."
    }
  }

  /**
   * Generate hype and media fallout for a fight
   */
  private async generateFightHype(
    fighterA: Fighter,
    fighterB: Fighter,
    settings: FightSettings,
    fightSimulation: FightSimulation
  ): Promise<MediaFallout> {
    try {
      // Prepare input for the hype engine
      const hypeInput: HypeEngineInput = {
        fighterA: {
          name: fighterA.name,
          nickname: fighterA.nickname || '',
          record: fighterA.record,
          fightingStyle: fighterA.fightingStyle,
          weightClass: fighterA.weightClass
        },
        fighterB: {
          name: fighterB.name,
          nickname: fighterB.nickname || '',
          record: fighterB.record,
          fightingStyle: fighterB.fightingStyle,
          weightClass: fighterB.weightClass
        },
        fightSettings: {
          rounds: settings.rounds,
          weightClass: settings.weightClass,
          venue: settings.venue.name,
          eventSize: settings.hypeSettings.eventSize,
          controversyLevel: settings.hypeSettings.controversyLevel,
          mediaFocus: settings.hypeSettings.mediaFocus
        },
        fightResult: {
          winner: fightSimulation.winner,
          result: fightSimulation.result,
          roundsCompleted: fightSimulation.roundResults.length,
          crowdExcitement: fightSimulation.crowdExcitement,
          keyHighlights: this.extractKeyHighlights(fightSimulation)
        }
      }

      // Generate hype using the JGP engine
      const hypeOutput = await generateHype(hypeInput)

      // Convert to our MediaFallout format
      const mediaFallout: MediaFallout = {
        headlines: hypeOutput.headlines || [],
        socialPosts: this.convertToSocialPosts(hypeOutput.socialPosts || []),
        pressConferenceQuotes: hypeOutput.pressConferenceQuotes || [],
        scandalNarratives: hypeOutput.scandalNarratives || [],
        kpis: {
          reputationChange: hypeOutput.kpis?.reputationChange || 0,
          ppvInterest: hypeOutput.kpis?.ppvInterest || 0,
          socialReach: hypeOutput.kpis?.socialReach || 0,
          scandalImpact: hypeOutput.kpis?.scandalImpact || 0
        },
        generatedAt: new Date().toISOString()
      }

      return mediaFallout
    } catch (error) {
      console.error('Error generating fight hype:', error)
      // Return a fallback media fallout if hype generation fails
      return this.generateFallbackMediaFallout(fighterA, fighterB, fightSimulation)
    }
  }

  /**
   * Extract key highlights from fight simulation for hype generation
   */
  private extractKeyHighlights(fightSimulation: FightSimulation): string[] {
    const highlights: string[] = []
    
    // Add fight result highlight
    if (fightSimulation.result) {
      highlights.push(`${fightSimulation.result} - ${fightSimulation.winner ? 'Winner: ' + fightSimulation.winner : 'Draw'}`)
    }

    // Add round highlights
    fightSimulation.roundResults.forEach((round, index) => {
      if (round.knockdowns && round.knockdowns.length > 0) {
        highlights.push(`Round ${index + 1}: Knockdown!`)
      }
      if (round.highlights && round.highlights.length > 0) {
        highlights.push(`Round ${index + 1}: ${round.highlights[0]}`)
      }
    })

    // Add crowd excitement highlight
    if (fightSimulation.crowdExcitement > 80) {
      highlights.push('Fight of the Night contender!')
    }

    return highlights.slice(0, 5) // Limit to top 5 highlights
  }

  /**
   * Convert JGP hype engine social posts to our format
   */
  private convertToSocialPosts(jgpPosts: any[]): any[] {
    return jgpPosts.map(post => ({
      platform: post.platform || 'Unknown',
      content: post.content || '',
      engagement: post.engagement || 0,
      timestamp: post.timestamp || new Date().toISOString()
    }))
  }

  /**
   * Generate fallback media fallout if hype engine fails
   */
  private generateFallbackMediaFallout(
    fighterA: Fighter,
    fighterB: Fighter,
    fightSimulation: FightSimulation
  ): MediaFallout {
    const winner = fightSimulation.winner === fighterA.id ? fighterA.name : fighterB.name
    const loser = fightSimulation.winner === fighterA.id ? fighterB.name : fighterA.name

    return {
      headlines: [
        `${winner} Triumphs in Epic Battle Against ${loser}`,
        `Fight Night Delivers: ${fightSimulation.result} Victory for ${winner}`,
        `Crowd Witnesses Unforgettable Showdown`
      ],
      socialPosts: [
        {
          platform: 'Twitter',
          content: `🔥 What a fight! ${winner} showed incredible heart tonight! #Boxing #FightNight`,
          engagement: 1500,
          timestamp: new Date().toISOString()
        }
      ],
      pressConferenceQuotes: [
        `${winner}: "I knew I had to dig deep tonight. ${loser} is a warrior."`,
        `${loser}: "I'll be back stronger. This is just the beginning."`
      ],
      scandalNarratives: [],
      kpis: {
        reputationChange: 15,
        ppvInterest: 75,
        socialReach: 2500,
        scandalImpact: 0
      },
      generatedAt: new Date().toISOString()
    }
  }

  /**
   * Scout for new fighters based on current roster analysis
   */
  async scoutForNewFighters(
    currentFighters: Fighter[],
    scoutingParams: ScoutingParams,
    userId: string
  ): Promise<{
    prospects: Prospect[]
    scoutingKPIs: ScoutingKPIs
    recommendations: string[]
  }> {
    try {
      // Analyze current roster to identify gaps
      const rosterAnalysis = this.analyzeRosterGaps(currentFighters)
      
      // Enhance scouting params based on analysis
      const enhancedParams: ScoutingParams = {
        ...scoutingParams,
        sport: { name: 'MMA', icon: null },
        eventType: 'Talent Scouting',
        location: scoutingParams.location
      }

      // Perform scouting
      const scoutingResult = await simulateScoutingTrip(enhancedParams)
      
      // Filter prospects based on roster needs
      const targetedProspects = scoutingResult.discoveredProspects.filter(prospect => 
        this.matchesRosterNeeds(prospect, rosterAnalysis)
      )

      // Generate recommendations
      const recommendations = this.generateScoutingRecommendations(
        targetedProspects,
        rosterAnalysis,
        scoutingParams.budget
      )

      return {
        prospects: targetedProspects,
        scoutingKPIs: this.calculateScoutingKPIs(targetedProspects, scoutingParams.budget),
        recommendations
      }
    } catch (error) {
      console.error('Error in fighter scouting:', error)
      throw new Error(`Fighter scouting failed: ${error.message}`)
    }
  }

  /**
   * Analyze roster gaps to identify scouting needs
   */
  private analyzeRosterGaps(fighters: Fighter[]): {
    weightClassGaps: string[]
    styleGaps: string[]
    ageGaps: { min: number; max: number }
    skillGaps: string[]
  } {
    const weightClasses = fighters.map(f => f.weightClass)
    const styles = fighters.map(f => f.fightingStyle)
    const ages = fighters.map(f => {
      // Estimate age from record and attributes
      const estimatedAge = 25 + Math.floor(f.record.wins / 5)
      return estimatedAge
    })

    const allWeightClasses = [
      "Heavyweight", "Light Heavyweight", "Super Middleweight", "Middleweight",
      "Super Welterweight", "Welterweight", "Super Lightweight", "Lightweight",
      "Super Featherweight", "Featherweight", "Super Bantamweight", "Bantamweight",
      "Super Flyweight", "Flyweight", "Light Flyweight", "Minimumweight"
    ]

    const allStyles = [
      "Boxer-Puncher", "Swarm", "Out-Boxer", "Brawler", "Counter-Puncher",
      "Southpaw", "Slick", "Power", "Volume", "Technical"
    ]

    return {
      weightClassGaps: allWeightClasses.filter(wc => !weightClasses.includes(wc)),
      styleGaps: allStyles.filter(style => !styles.includes(style)),
      ageGaps: { min: Math.min(...ages), max: Math.max(...ages) },
      skillGaps: this.identifySkillGaps(fighters)
    }
  }

  /**
   * Identify skill gaps in the roster
   */
  private identifySkillGaps(fighters: Fighter[]): string[] {
    const avgAttributes = {
      power: 0, speed: 0, stamina: 0, defense: 0, technique: 0,
      chin: 0, determination: 0, aggression: 0, composure: 0, ringIQ: 0
    }

    fighters.forEach(fighter => {
      Object.keys(avgAttributes).forEach(key => {
        avgAttributes[key as keyof typeof avgAttributes] += fighter.attributes[key as keyof typeof fighter.attributes]
      })
    })

    Object.keys(avgAttributes).forEach(key => {
      avgAttributes[key as keyof typeof avgAttributes] /= fighters.length
    })

    const gaps: string[] = []
    Object.entries(avgAttributes).forEach(([skill, avg]) => {
      if (avg < 70) {
        gaps.push(`Low ${skill} (${avg.toFixed(1)})`)
      }
    })

    return gaps
  }

  /**
   * Check if prospect matches roster needs
   */
  private matchesRosterNeeds(prospect: Prospect, rosterAnalysis: any): boolean {
    // Simple matching logic - could be enhanced
    const hasGoodStats = Object.values(prospect.stats).some(stat => 
      typeof stat === 'number' && stat > 75
    )
    
    return hasGoodStats && prospect.potentialRating > 70
  }

  /**
   * Generate scouting recommendations
   */
  private generateScoutingRecommendations(
    prospects: Prospect[],
    rosterAnalysis: any,
    budget: number
  ): string[] {
    const recommendations: string[] = []

    if (prospects.length === 0) {
      recommendations.push("No suitable prospects found. Consider increasing budget or expanding search area.")
      return recommendations
    }

    if (prospects.length < 3) {
      recommendations.push("Limited prospects found. Consider additional scouting trips.")
    }

    const highPotentialProspects = prospects.filter(p => p.potentialRating > 85)
    if (highPotentialProspects.length > 0) {
      recommendations.push(`Found ${highPotentialProspects.length} high-potential prospects. Prioritize signing these fighters.`)
    }

    if (budget > 100000) {
      recommendations.push("High budget allows for extensive scouting. Consider multiple locations or events.")
    }

    if (rosterAnalysis.weightClassGaps.length > 5) {
      recommendations.push("Significant weight class gaps detected. Focus scouting on underrepresented divisions.")
    }

    return recommendations
  }
}
