import { Router } from 'express'
import { FightSimulationService } from '../services/FightSimulationService'

const router = Router()
const fightSimulationService = new FightSimulationService()

// POST /api/fights/simulate - Simulate a fight between two fighters
router.post('/simulate', async (req, res) => {
  try {
    const { fighter1Id, fighter2Id, eventId } = req.body

    if (!fighter1Id || !fighter2Id) {
      return res.status(400).json({
        success: false,
        error: 'Both fighter1Id and fighter2Id are required'
      })
    }

    if (fighter1Id === fighter2Id) {
      return res.status(400).json({
        success: false,
        error: 'A fighter cannot fight themselves'
      })
    }

    const result = await fightSimulationService.simulateFight(fighter1Id, fighter2Id, eventId)

    res.json({
      success: true,
      data: result,
      message: 'Fight simulation completed successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to simulate fight'
    })
  }
})

// GET /api/fights/odds/:fighter1Id/:fighter2Id - Get fight odds
router.get('/odds/:fighter1Id/:fighter2Id', async (req, res) => {
  try {
    const { fighter1Id, fighter2Id } = req.params

    const odds = await fightSimulationService.calculateFightOdds(fighter1Id, fighter2Id)

    res.json({
      success: true,
      data: odds,
      message: 'Fight odds calculated successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to calculate fight odds'
    })
  }
})

// POST /api/fights/quick - Quick fight simulation (simplified)
router.post('/quick', async (req, res) => {
  try {
    const { fighterId } = req.body

    if (!fighterId) {
      return res.status(400).json({
        success: false,
        error: 'Fighter ID is required'
      })
    }

    // Generate a random opponent for quick fight
    const opponents = ['1', '2', '3', '4', '5']
    const availableOpponents = opponents.filter(id => id !== fighterId)
    const opponentId = availableOpponents[Math.floor(Math.random() * availableOpponents.length)]

    const result = await fightSimulationService.simulateFight(fighterId, opponentId)

    res.json({
      success: true,
      data: result,
      message: 'Quick fight completed successfully'
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to simulate quick fight'
    })
  }
})

export default router