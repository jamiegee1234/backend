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

// Import the JGP Hype Engine service
import { generateHype } from './jgp-hype-engine/services/geminiService'

export class IntegratedFightService {
  private fightEngine: FightSimulationEngine

  constructor() {
    this.fightEngine = new FightSimulationEngine()
  }

  /**
   * Simulate a complete fight with integrated hype generation
   */
  async simulateFightWithHype(
    fighterA: Fighter,
    fighterB: Fighter,
    settings: FightSettings,
    userId: string
  ): Promise<IntegratedFightResult> {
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

      // 3. Combine results
      const integratedResult: IntegratedFightResult = {
        fightSimulation,
        mediaFallout,
        timestamp: new Date().toISOString(),
        userId
      }

      return integratedResult
    } catch (error) {
      console.error('Error in integrated fight simulation:', error)
      throw new Error(`Integrated fight simulation failed: ${error.message}`)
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
        `${settings.venue.name} Crowd Witnesses Unforgettable Showdown`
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
   * Get integrated fight report with media fallout
   */
  async getIntegratedFightReport(fightId: string, userId: string): Promise<IntegratedFightResult | null> {
    try {
      // This would typically fetch from database and combine with hype data
      // For now, return null as this would need database integration
      return null
    } catch (error) {
      console.error('Error getting integrated fight report:', error)
      return null
    }
  }

  /**
   * Simulate a single round with hype preview
   */
  async simulateRoundWithHype(
    fighterA: Fighter,
    fighterB: Fighter,
    settings: FightSettings,
    roundNumber: number,
    userId: string
  ): Promise<{
    roundResult: any,
    mediaPreview: any
  }> {
    try {
      // Simulate the round
      const roundResult = await this.fightEngine.simulateRound(
        fighterA,
        fighterB,
        settings,
        roundNumber
      )

      // Generate hype preview for the round
      const mediaPreview = await this.generateRoundHypePreview(
        fighterA,
        fighterB,
        roundResult,
        roundNumber
      )

      return {
        roundResult,
        mediaPreview
      }
    } catch (error) {
      console.error('Error in round simulation with hype:', error)
      throw new Error(`Round simulation with hype failed: ${error.message}`)
    }
  }

  /**
   * Generate hype preview for a single round
   */
  private async generateRoundHypePreview(
    fighterA: Fighter,
    fighterB: Fighter,
    roundResult: any,
    roundNumber: number
  ): Promise<any> {
    // Simple round hype preview
    const highlights = roundResult.highlights || []
    const knockdowns = roundResult.knockdowns || []

    let roundHeadline = `Round ${roundNumber} Complete`
    if (knockdowns.length > 0) {
      roundHeadline = `Round ${roundNumber}: KNOCKDOWN!`
    } else if (highlights.length > 0) {
      roundHeadline = `Round ${roundNumber}: ${highlights[0]}`
    }

    return {
      roundHeadline,
      socialPreview: `Round ${roundNumber} is in the books! ${highlights.length > 0 ? highlights[0] : 'Action continues!'}`,
      crowdReaction: roundResult.crowdExcitement > 70 ? 'Crowd is loving this!' : 'Crowd is engaged'
    }
  }
}
