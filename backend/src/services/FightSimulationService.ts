import prisma from '../lib/prisma'
import { NotificationService } from './NotificationService'
import { createError } from '../middleware/errorHandler'

interface FightSimulationResult {
  winnerId: string
  loserId: string
  method: 'DECISION' | 'TKO' | 'KO' | 'SUBMISSION' | 'DISQUALIFICATION'
  round: number
  time: number // seconds into the round
  statistics: {
    fighter1: FighterStats
    fighter2: FighterStats
  }
  highlights: string[]
}

interface FighterStats {
  punchesLanded: number
  punchesThrown: number
  accuracy: number
  knockdowns: number
  damage: number
}

interface FighterAttributes {
  strength: number
  speed: number
  endurance: number
  technique: number
  chin: number
  power: number
}

export class FightSimulationService {
  private notificationService: NotificationService

  constructor() {
    this.notificationService = new NotificationService()
  }

  // Advanced fight simulation with realistic mechanics
  async simulateFight(fighter1Id: string, fighter2Id: string, eventId?: string): Promise<FightSimulationResult> {
    try {
      // Get fighter data (in real implementation, this would come from database)
      const fighter1 = await this.getFighterData(fighter1Id)
      const fighter2 = await this.getFighterData(fighter2Id)

      if (!fighter1 || !fighter2) {
        throw createError('Fighter not found', 404)
      }

      // Initialize fight statistics
      const fighter1Stats: FighterStats = {
        punchesLanded: 0,
        punchesThrown: 0,
        accuracy: 0,
        knockdowns: 0,
        damage: 0
      }

      const fighter2Stats: FighterStats = {
        punchesLanded: 0,
        punchesThrown: 0,
        accuracy: 0,
        knockdowns: 0,
        damage: 0
      }

      const highlights: string[] = []
      let currentRound = 1
      let fightEnded = false
      let winner: string = ''
      let loser: string = ''
      let method: FightSimulationResult['method'] = 'DECISION'
      let endTime = 0

      // Simulate up to 12 rounds
      while (currentRound <= 12 && !fightEnded) {
        const roundResult = this.simulateRound(
          fighter1, fighter2, fighter1Stats, fighter2Stats, currentRound
        )

        fighter1Stats.punchesLanded += roundResult.fighter1Landed
        fighter1Stats.punchesThrown += roundResult.fighter1Thrown
        fighter2Stats.punchesLanded += roundResult.fighter2Landed
        fighter2Stats.punchesThrown += roundResult.fighter2Thrown

        // Check for knockdowns
        if (roundResult.fighter1Knockdown) {
          fighter2Stats.knockdowns += 1
          highlights.push(`Round ${currentRound}: ${fighter1.name} scores a knockdown!`)
        }
        if (roundResult.fighter2Knockdown) {
          fighter1Stats.knockdowns += 1
          highlights.push(`Round ${currentRound}: ${fighter2.name} scores a knockdown!`)
        }

        // Check for knockout
        if (roundResult.knockout) {
          fightEnded = true
          winner = roundResult.knockout.winner
          loser = roundResult.knockout.loser
          method = roundResult.knockout.method
          endTime = roundResult.knockout.time
          highlights.push(`Round ${currentRound}: ${method} victory for ${winner === fighter1Id ? fighter1.name : fighter2.name}!`)
        }

        // Add round highlights
        if (roundResult.highlights.length > 0) {
          highlights.push(...roundResult.highlights.map(h => `Round ${currentRound}: ${h}`))
        }

        currentRound++
      }

      // If fight goes the distance, determine winner by points
      if (!fightEnded) {
        const fighter1Score = this.calculateScore(fighter1Stats, fighter1.attributes)
        const fighter2Score = this.calculateScore(fighter2Stats, fighter2.attributes)

        if (fighter1Score > fighter2Score) {
          winner = fighter1Id
          loser = fighter2Id
        } else {
          winner = fighter2Id
          loser = fighter1Id
        }
        method = 'DECISION'
        endTime = 180 // End of round 12
        highlights.push(`Fight goes the distance! ${winner === fighter1Id ? fighter1.name : fighter2.name} wins by decision.`)
      }

      // Calculate final accuracy
      fighter1Stats.accuracy = fighter1Stats.punchesThrown > 0 ? 
        (fighter1Stats.punchesLanded / fighter1Stats.punchesThrown) * 100 : 0
      fighter2Stats.accuracy = fighter2Stats.punchesThrown > 0 ? 
        (fighter2Stats.punchesLanded / fighter2Stats.punchesThrown) * 100 : 0

      const result: FightSimulationResult = {
        winnerId: winner,
        loserId: loser,
        method,
        round: currentRound - 1,
        time: endTime,
        statistics: {
          fighter1: fighter1Stats,
          fighter2: fighter2Stats
        },
        highlights
      }

      // Update fighter records
      await this.updateFighterRecords(result)

      // Create notification
      if (eventId) {
        await this.notificationService.createNotification({
          message: `Fight completed: ${winner === fighter1Id ? fighter1.name : fighter2.name} defeats ${loser === fighter1Id ? fighter1.name : fighter2.name} by ${method}`,
          title: 'Fight Result',
          type: 'FIGHT_UPDATE',
          linkedEvent: eventId
        })
      }

      return result
    } catch (error) {
      throw createError('Failed to simulate fight', 500)
    }
  }

  private simulateRound(
    fighter1: any, fighter2: any, 
    fighter1Stats: FighterStats, fighter2Stats: FighterStats, 
    round: number
  ) {
    // Fatigue factor - fighters get more tired as rounds progress
    const fatigueFactor1 = Math.max(0.6, 1 - (round * 0.05) - (fighter1Stats.damage * 0.01))
    const fatigueFactor2 = Math.max(0.6, 1 - (round * 0.05) - (fighter2Stats.damage * 0.01))

    // Effective attributes considering fatigue
    const f1Power = fighter1.attributes.power * fatigueFactor1
    const f1Speed = fighter1.attributes.speed * fatigueFactor1
    const f2Power = fighter2.attributes.power * fatigueFactor2
    const f2Speed = fighter2.attributes.speed * fatigueFactor2

    // Simulate exchanges (about 10-20 per round)
    const exchanges = Math.floor(Math.random() * 11) + 10
    let fighter1Landed = 0
    let fighter1Thrown = 0
    let fighter2Landed = 0
    let fighter2Thrown = 0
    let fighter1Knockdown = false
    let fighter2Knockdown = false
    let knockout = null
    const highlights: string[] = []

    for (let i = 0; i < exchanges; i++) {
      // Fighter 1 attacks
      if (Math.random() < 0.6) {
        fighter1Thrown += Math.floor(Math.random() * 3) + 1
        const hitChance = (f1Speed + fighter1.attributes.technique) / 200
        const punchesLanded = Math.floor(Math.random() * fighter1Thrown * hitChance)
        fighter1Landed += punchesLanded

        if (punchesLanded > 0) {
          const damage = punchesLanded * (f1Power / 100) * (Math.random() * 0.5 + 0.5)
          fighter2Stats.damage += damage

          // Check for knockdown
          if (damage > 15 && Math.random() < (damage / 100) * (1 - fighter2.attributes.chin / 100)) {
            fighter1Knockdown = true
            // Check for knockout
            if (fighter2Stats.damage > 50 && Math.random() < 0.3) {
              knockout = {
                winner: fighter1.id,
                loser: fighter2.id,
                method: 'KO' as const,
                time: Math.floor(Math.random() * 180)
              }
              break
            }
          }
        }
      }

      // Fighter 2 attacks
      if (Math.random() < 0.6) {
        fighter2Thrown += Math.floor(Math.random() * 3) + 1
        const hitChance = (f2Speed + fighter2.attributes.technique) / 200
        const punchesLanded = Math.floor(Math.random() * fighter2Thrown * hitChance)
        fighter2Landed += punchesLanded

        if (punchesLanded > 0) {
          const damage = punchesLanded * (f2Power / 100) * (Math.random() * 0.5 + 0.5)
          fighter1Stats.damage += damage

          // Check for knockdown
          if (damage > 15 && Math.random() < (damage / 100) * (1 - fighter1.attributes.chin / 100)) {
            fighter2Knockdown = true
            // Check for knockout
            if (fighter1Stats.damage > 50 && Math.random() < 0.3) {
              knockout = {
                winner: fighter2.id,
                loser: fighter1.id,
                method: 'KO' as const,
                time: Math.floor(Math.random() * 180)
              }
              break
            }
          }
        }
      }
    }

    // Add some round-specific highlights
    if (fighter1Landed > fighter2Landed * 1.5) {
      highlights.push(`${fighter1.name} dominates the round with superior striking`)
    } else if (fighter2Landed > fighter1Landed * 1.5) {
      highlights.push(`${fighter2.name} controls the pace with effective combinations`)
    }

    return {
      fighter1Landed,
      fighter1Thrown,
      fighter2Landed,
      fighter2Thrown,
      fighter1Knockdown,
      fighter2Knockdown,
      knockout,
      highlights
    }
  }

  private calculateScore(stats: FighterStats, attributes: FighterAttributes): number {
    // Scoring based on effective striking, knockdowns, and technical performance
    const strikingScore = (stats.punchesLanded * 2) + (stats.accuracy * 0.5)
    const knockdownBonus = stats.knockdowns * 10
    const technicalBonus = attributes.technique * 0.1
    
    return strikingScore + knockdownBonus + technicalBonus
  }

  private async getFighterData(fighterId: string) {
    // Mock data - in real implementation, this would come from database
    const mockFighters = {
      '1': {
        id: '1',
        name: 'Mike "Thunder" Johnson',
        attributes: { strength: 92, speed: 78, endurance: 85, technique: 82, chin: 88, power: 95 }
      },
      '2': {
        id: '2',
        name: 'Carlos "El Toro" Rodriguez',
        attributes: { strength: 85, speed: 90, endurance: 88, technique: 92, chin: 80, power: 87 }
      },
      '3': {
        id: '3',
        name: 'Ahmed "The Hammer" Hassan',
        attributes: { strength: 88, speed: 85, endurance: 82, technique: 90, chin: 85, power: 89 }
      }
    }

    return mockFighters[fighterId as keyof typeof mockFighters] || null
  }

  private async updateFighterRecords(result: FightSimulationResult) {
    // In real implementation, this would update the database
    console.log('Updating fighter records:', result)
    // TODO: Update fighter wins/losses/kos in database
  }

  // Calculate fight odds based on fighter attributes and records
  async calculateFightOdds(fighter1Id: string, fighter2Id: string): Promise<any> {
    try {
      const fighter1 = await this.getFighterData(fighter1Id)
      const fighter2 = await this.getFighterData(fighter2Id)

      if (!fighter1 || !fighter2) {
        throw createError('Fighter not found', 404)
      }

      // Simple odds calculation based on attributes
      const f1Total = Object.values(fighter1.attributes).reduce((sum, val) => sum + val, 0)
      const f2Total = Object.values(fighter2.attributes).reduce((sum, val) => sum + val, 0)
      
      const totalPoints = f1Total + f2Total
      const f1Percentage = f1Total / totalPoints
      const f2Percentage = f2Total / totalPoints

      // Convert to betting odds
      const f1Odds = f1Percentage > 0.5 ? 
        -(f1Percentage / (1 - f1Percentage)) * 100 : 
        ((1 - f1Percentage) / f1Percentage) * 100

      const f2Odds = f2Percentage > 0.5 ? 
        -(f2Percentage / (1 - f2Percentage)) * 100 : 
        ((1 - f2Percentage) / f2Percentage) * 100

      return {
        fighter1: {
          id: fighter1Id,
          name: fighter1.name,
          odds: Math.round(f1Odds),
          percentage: Math.round(f1Percentage * 100)
        },
        fighter2: {
          id: fighter2Id,
          name: fighter2.name,
          odds: Math.round(f2Odds),
          percentage: Math.round(f2Percentage * 100)
        }
      }
    } catch (error) {
      throw createError('Failed to calculate fight odds', 500)
    }
  }
}