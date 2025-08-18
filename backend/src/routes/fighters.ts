import { Router } from 'express'
import { FighterController } from '../controllers/FighterController'

const router = Router()
const fighterController = new FighterController()

// Basic routes that match the controller methods
router.get('/', fighterController.getFighters)
router.get('/search', fighterController.searchFighters)
router.get('/active', fighterController.getActiveFighters)
router.get('/retired', fighterController.getRetiredFighters)
router.get('/:id', fighterController.getFighterById)
router.post('/', fighterController.createFighter)
router.put('/:id', fighterController.updateFighter)

export default router