import { Router } from 'express'
import { TournamentService } from '../services/TournamentService'

const router = Router()
const tournamentService = new TournamentService()

// POST /api/tournaments - Create a new tournament
router.post('/', async (req, res) => {
  try {
    const { name, type, weightClass, maxParticipants, prizePool, startDate } = req.body

    if (!name || !type || !weightClass || !maxParticipants || !prizePool || !startDate) {
      return res.status(400).json({
        success: false,
        error: 'All tournament details are required'
      })
    }

    const tournament = await tournamentService.createTournament({
      name,
      type,
      weightClass,
      maxParticipants: parseInt(maxParticipants),
      prizePool: parseFloat(prizePool),
      startDate
    })

    res.status(201).json({
      success: true,
      data: tournament,
      message: 'Tournament created successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create tournament'
    })
  }
})

// POST /api/tournaments/:id/register - Register a fighter for tournament
router.post('/:id/register', async (req, res) => {
  try {
    const { id } = req.params
    const { fighterId, fighterName } = req.body

    if (!fighterId || !fighterName) {
      return res.status(400).json({
        success: false,
        error: 'Fighter ID and name are required'
      })
    }

    const tournament = await tournamentService.registerFighter(id, fighterId, fighterName)

    res.json({
      success: true,
      data: tournament,
      message: 'Fighter registered successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to register fighter'
    })
  }
})

// POST /api/tournaments/:id/start - Start a tournament
router.post('/:id/start', async (req, res) => {
  try {
    const { id } = req.params

    const tournament = await tournamentService.startTournament(id)

    res.json({
      success: true,
      data: tournament,
      message: 'Tournament started successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to start tournament'
    })
  }
})

// POST /api/tournaments/:id/matches/:matchId/simulate - Simulate a tournament match
router.post('/:id/matches/:matchId/simulate', async (req, res) => {
  try {
    const { id, matchId } = req.params

    const result = await tournamentService.simulateMatch(id, matchId)

    res.json({
      success: true,
      data: result,
      message: 'Match simulated successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to simulate match'
    })
  }
})

// GET /api/tournaments/:id/bracket - Get tournament bracket
router.get('/:id/bracket', async (req, res) => {
  try {
    const { id } = req.params

    const bracket = await tournamentService.getTournamentBracket(id)

    res.json({
      success: true,
      data: bracket,
      message: 'Tournament bracket retrieved successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get tournament bracket'
    })
  }
})

// GET /api/tournaments/:id/standings - Get tournament standings
router.get('/:id/standings', async (req, res) => {
  try {
    const { id } = req.params

    const standings = await tournamentService.getTournamentStandings(id)

    res.json({
      success: true,
      data: standings,
      message: 'Tournament standings retrieved successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get tournament standings'
    })
  }
})

// GET /api/tournaments - List all tournaments (mock endpoint)
router.get('/', async (req, res) => {
  try {
    // Mock tournaments list
    const tournaments = [
      {
        id: 'tournament_1',
        name: 'World Championship Tournament',
        type: 'SINGLE_ELIMINATION',
        weightClass: 'HEAVYWEIGHT',
        maxParticipants: 8,
        prizePool: 5000000,
        status: 'REGISTRATION',
        startDate: '2024-03-15',
        participantCount: 6
      },
      {
        id: 'tournament_2',
        name: 'Rising Stars Cup',
        type: 'SINGLE_ELIMINATION',
        weightClass: 'MIDDLEWEIGHT',
        maxParticipants: 16,
        prizePool: 2000000,
        status: 'IN_PROGRESS',
        startDate: '2024-02-28',
        participantCount: 16
      }
    ]

    res.json({
      success: true,
      data: tournaments,
      message: 'Tournaments retrieved successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get tournaments'
    })
  }
})

export default router