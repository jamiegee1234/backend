import { Router } from 'express'

const router = Router()

// GET /api/timeline - Get timeline events
router.get('/', async (req, res) => {
  try {
    res.json({ success: true, data: [], message: 'Timeline endpoint working' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

export default router