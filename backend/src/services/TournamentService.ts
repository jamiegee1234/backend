import prisma from '../lib/prisma'
import { FightSimulationService } from './FightSimulationService'
import { createError } from '../middleware/errorHandler'

interface Tournament {
  id: string
  name: string
  type: 'SINGLE_ELIMINATION' | 'ROUND_ROBIN' | 'DOUBLE_ELIMINATION'
  weightClass: string
  maxParticipants: number
  prizePool: number
  status: 'UPCOMING' | 'REGISTRATION' | 'IN_PROGRESS' | 'COMPLETED'
  startDate: string
  participants: TournamentParticipant[]
  brackets: TournamentBracket[]
  currentRound: number
  totalRounds: number
}

interface TournamentParticipant {
  id: string
  fighterId: string
  fighterName: string
  seed: number
  isEliminated: boolean
  wins: number
  losses: number
}

interface TournamentBracket {
  id: string
  round: number
  matchNumber: number
  fighter1Id: string
  fighter2Id: string
  winnerId?: string
  fightResult?: any
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'
}

export class TournamentService {
  private fightSimulationService: FightSimulationService

  constructor() {
    this.fightSimulationService = new FightSimulationService()
  }

  async createTournament(tournamentData: {
    name: string
    type: Tournament['type']
    weightClass: string
    maxParticipants: number
    prizePool: number
    startDate: string
  }): Promise<Tournament> {
    try {
      const tournament: Tournament = {
        id: `tournament_${Date.now()}`,
        ...tournamentData,
        status: 'REGISTRATION',
        participants: [],
        brackets: [],
        currentRound: 0,
        totalRounds: this.calculateTotalRounds(tournamentData.maxParticipants, tournamentData.type)
      }

      // In real implementation, save to database
      console.log('Creating tournament:', tournament)

      return tournament
    } catch (error) {
      throw createError('Failed to create tournament', 500)
    }
  }

  async registerFighter(tournamentId: string, fighterId: string, fighterName: string): Promise<Tournament> {
    try {
      // In real implementation, this would fetch from database and update
      const tournament = await this.getTournament(tournamentId)
      
      if (tournament.status !== 'REGISTRATION') {
        throw createError('Tournament registration is closed', 400)
      }

      if (tournament.participants.length >= tournament.maxParticipants) {
        throw createError('Tournament is full', 400)
      }

      if (tournament.participants.some(p => p.fighterId === fighterId)) {
        throw createError('Fighter already registered', 400)
      }

      const participant: TournamentParticipant = {
        id: `participant_${Date.now()}`,
        fighterId,
        fighterName,
        seed: tournament.participants.length + 1,
        isEliminated: false,
        wins: 0,
        losses: 0
      }

      tournament.participants.push(participant)

      // If tournament is full, generate brackets
      if (tournament.participants.length === tournament.maxParticipants) {
        tournament.brackets = this.generateBrackets(tournament)
        tournament.status = 'UPCOMING'
      }

      return tournament
    } catch (error) {
      throw error
    }
  }

  async startTournament(tournamentId: string): Promise<Tournament> {
    try {
      const tournament = await this.getTournament(tournamentId)
      
      if (tournament.status !== 'UPCOMING') {
        throw createError('Tournament cannot be started', 400)
      }

      tournament.status = 'IN_PROGRESS'
      tournament.currentRound = 1

      return tournament
    } catch (error) {
      throw error
    }
  }

  async simulateMatch(tournamentId: string, matchId: string): Promise<any> {
    try {
      const tournament = await this.getTournament(tournamentId)
      const match = tournament.brackets.find(b => b.id === matchId)

      if (!match) {
        throw createError('Match not found', 404)
      }

      if (match.status !== 'PENDING') {
        throw createError('Match already completed or in progress', 400)
      }

      match.status = 'IN_PROGRESS'

      // Simulate the fight
      const fightResult = await this.fightSimulationService.simulateFight(
        match.fighter1Id, 
        match.fighter2Id, 
        tournamentId
      )

      match.fightResult = fightResult
      match.winnerId = fightResult.winnerId
      match.status = 'COMPLETED'

      // Update participant records
      const winner = tournament.participants.find(p => p.fighterId === fightResult.winnerId)
      const loser = tournament.participants.find(p => p.fighterId === fightResult.loserId)

      if (winner) winner.wins += 1
      if (loser) {
        loser.losses += 1
        if (tournament.type === 'SINGLE_ELIMINATION') {
          loser.isEliminated = true
        }
      }

      // Check if round is complete
      const roundMatches = tournament.brackets.filter(b => b.round === tournament.currentRound)
      const completedMatches = roundMatches.filter(b => b.status === 'COMPLETED')

      if (completedMatches.length === roundMatches.length) {
        // Round complete, advance to next round or end tournament
        if (tournament.currentRound < tournament.totalRounds) {
          await this.advanceToNextRound(tournament)
        } else {
          tournament.status = 'COMPLETED'
        }
      }

      return {
        match,
        fightResult,
        tournament
      }
    } catch (error) {
      throw error
    }
  }

  private async getTournament(tournamentId: string): Promise<Tournament> {
    // Mock tournament data - in real implementation, fetch from database
    const mockTournament: Tournament = {
      id: tournamentId,
      name: 'Championship Tournament',
      type: 'SINGLE_ELIMINATION',
      weightClass: 'HEAVYWEIGHT',
      maxParticipants: 8,
      prizePool: 1000000,
      status: 'REGISTRATION',
      startDate: '2024-03-01',
      participants: [],
      brackets: [],
      currentRound: 0,
      totalRounds: 3
    }

    return mockTournament
  }

  private calculateTotalRounds(participants: number, type: Tournament['type']): number {
    switch (type) {
      case 'SINGLE_ELIMINATION':
        return Math.ceil(Math.log2(participants))
      case 'DOUBLE_ELIMINATION':
        return Math.ceil(Math.log2(participants)) * 2 - 1
      case 'ROUND_ROBIN':
        return participants - 1
      default:
        return Math.ceil(Math.log2(participants))
    }
  }

  private generateBrackets(tournament: Tournament): TournamentBracket[] {
    const brackets: TournamentBracket[] = []
    const participants = [...tournament.participants]

    // Shuffle participants for random seeding
    for (let i = participants.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [participants[i], participants[j]] = [participants[j], participants[i]]
    }

    let matchNumber = 1
    let currentRound = 1

    // Generate first round matches
    for (let i = 0; i < participants.length; i += 2) {
      if (i + 1 < participants.length) {
        brackets.push({
          id: `match_${matchNumber}`,
          round: currentRound,
          matchNumber: matchNumber,
          fighter1Id: participants[i].fighterId,
          fighter2Id: participants[i + 1].fighterId,
          status: 'PENDING'
        })
        matchNumber++
      }
    }

    // Generate subsequent rounds (for single elimination)
    if (tournament.type === 'SINGLE_ELIMINATION') {
      let remainingFighters = Math.floor(participants.length / 2)
      currentRound++

      while (remainingFighters > 1) {
        const matchesInRound = Math.floor(remainingFighters / 2)
        
        for (let i = 0; i < matchesInRound; i++) {
          brackets.push({
            id: `match_${matchNumber}`,
            round: currentRound,
            matchNumber: matchNumber,
            fighter1Id: 'TBD', // To be determined from previous round
            fighter2Id: 'TBD',
            status: 'PENDING'
          })
          matchNumber++
        }

        remainingFighters = matchesInRound
        currentRound++
      }
    }

    return brackets
  }

  private async advanceToNextRound(tournament: Tournament): Promise<void> {
    tournament.currentRound += 1

    // Get winners from current round
    const currentRoundMatches = tournament.brackets.filter(
      b => b.round === tournament.currentRound - 1 && b.status === 'COMPLETED'
    )

    const winners = currentRoundMatches.map(match => match.winnerId).filter(Boolean)

    // Update next round matches with winners
    const nextRoundMatches = tournament.brackets.filter(b => b.round === tournament.currentRound)
    
    for (let i = 0; i < nextRoundMatches.length && i * 2 + 1 < winners.length; i++) {
      nextRoundMatches[i].fighter1Id = winners[i * 2]
      nextRoundMatches[i].fighter2Id = winners[i * 2 + 1]
    }
  }

  async getTournamentBracket(tournamentId: string): Promise<any> {
    try {
      const tournament = await this.getTournament(tournamentId)
      
      // Organize brackets by rounds for display
      const bracketsByRound: { [round: number]: TournamentBracket[] } = {}
      
      tournament.brackets.forEach(bracket => {
        if (!bracketsByRound[bracket.round]) {
          bracketsByRound[bracket.round] = []
        }
        bracketsByRound[bracket.round].push(bracket)
      })

      return {
        tournament,
        bracketsByRound,
        participants: tournament.participants
      }
    } catch (error) {
      throw createError('Failed to get tournament bracket', 500)
    }
  }

  async getTournamentStandings(tournamentId: string): Promise<TournamentParticipant[]> {
    try {
      const tournament = await this.getTournament(tournamentId)
      
      // Sort participants by wins, then by losses
      const standings = tournament.participants
        .slice()
        .sort((a, b) => {
          if (b.wins !== a.wins) return b.wins - a.wins
          return a.losses - b.losses
        })

      return standings
    } catch (error) {
      throw createError('Failed to get tournament standings', 500)
    }
  }
}