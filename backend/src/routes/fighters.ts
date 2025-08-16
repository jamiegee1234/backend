import { Router } from 'express'
import { FighterController } from '../controllers/FighterController'
import { validateBody, validateQuery, validateParams } from '../middleware/validateRequest'
import { schemas } from '../schemas'
import { authenticate } from '../middleware/auth'
import { z } from 'zod'

const router = Router()
const fighterController = new FighterController()

// Apply authentication to all fighter routes
router.use(authenticate)

// GET /api/fighters - List all fighters with filtering and pagination
router.get('/', 
  validateQuery(schemas.fighterFilters),
  fighterController.getFighters
)

// GET /api/fighters/search - Search fighters by name, nationality, etc.
router.get('/search',
  validateQuery(schemas.queryParams),
  fighterController.searchFighters
)

// GET /api/fighters/:id - Get fighter by ID
router.get('/:id',
  validateParams(schemas.id),
  fighterController.getFighterById
)

// GET /api/fighters/:id/profile - Get detailed fighter profile
router.get('/:id/profile',
  validateParams(schemas.id),
  fighterController.getFighterProfile
)

// GET /api/fighters/:id/medical-history - Get fighter's medical history
router.get('/:id/medical-history',
  validateParams(schemas.id),
  fighterController.getFighterMedicalHistory
)

// GET /api/fighters/:id/events - Get fighter's event history
router.get('/:id/events',
  validateParams(schemas.id),
  fighterController.getFighterEvents
)

// GET /api/fighters/:id/attributes - Get fighter's attributes
router.get('/:id/attributes',
  validateParams(schemas.id),
  fighterController.getFighterAttributes
)

// GET /api/fighters/:id/team - Get fighter's team information
router.get('/:id/team',
  validateParams(schemas.id),
  fighterController.getFighterTeam
)

// POST /api/fighters - Create a new fighter
router.post('/',
  validateBody(schemas.createFighter),
  fighterController.createFighter
)

// PUT /api/fighters/:id - Update fighter information
router.put('/:id',
  validateParams(schemas.id),
  validateBody(schemas.updateFighter),
  fighterController.updateFighter
)

// PATCH /api/fighters/:id/morale - Update fighter morale
router.patch('/:id/morale',
  validateParams(schemas.id),
  validateBody(z.object({ morale: z.number().int().min(1).max(100) })),
  fighterController.updateFighterMorale
)

// PATCH /api/fighters/:id/attributes - Update fighter attributes
router.patch('/:id/attributes',
  validateParams(schemas.id),
  validateBody(schemas.fighterAttributes),
  fighterController.updateFighterAttributes
)

// PATCH /api/fighters/:id/team - Update fighter team
router.patch('/:id/team',
  validateParams(schemas.id),
  validateBody(schemas.team),
  fighterController.updateFighterTeam
)

// DELETE /api/fighters/:id - Soft delete fighter (set as retired)
router.delete('/:id',
  validateParams(schemas.id),
  fighterController.retireFighter
)

// POST /api/fighters/:id/retire - Retire a fighter
router.post('/:id/retire',
  validateParams(schemas.id),
  fighterController.retireFighter
)

// POST /api/fighters/:id/activate - Reactivate a retired fighter
router.post('/:id/activate',
  validateParams(schemas.id),
  fighterController.activateFighter
)

// GET /api/fighters/weight-class/:weightClass - Get fighters by weight class
router.get('/weight-class/:weightClass',
  validateParams(z.object({ weightClass: schemas.weightClassSchema })),
  fighterController.getFightersByWeightClass
)

// GET /api/fighters/nationality/:nationality - Get fighters by nationality
router.get('/nationality/:nationality',
  validateParams(z.object({ nationality: z.string() })),
  fighterController.getFightersByNationality
)

// GET /api/fighters/active - Get only active fighters
router.get('/status/active',
  fighterController.getActiveFighters
)

// GET /api/fighters/retired - Get only retired fighters
router.get('/status/retired',
  fighterController.getRetiredFighters
)

// GET /api/fighters/top/:limit - Get top fighters by various criteria
router.get('/top/:limit',
  validateParams(z.object({ limit: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1).max(100)) })),
  validateQuery(z.object({ 
    criteria: z.enum(['morale', 'technical', 'mental', 'physical', 'record']).optional().default('morale'),
    weightClass: schemas.weightClassSchema.optional()
  })),
  fighterController.getTopFighters
)

// POST /api/fighters/bulk-create - Create multiple fighters at once
router.post('/bulk-create',
  validateBody(z.object({
    fighters: z.array(schemas.createFighter).min(1).max(50)
  })),
  fighterController.createBulkFighters
)

// POST /api/fighters/:id/duplicate - Duplicate a fighter (for testing)
router.post('/:id/duplicate',
  validateParams(schemas.id),
  fighterController.duplicateFighter
)

export default router
