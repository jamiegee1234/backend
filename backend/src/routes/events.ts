import { Router } from 'express'

const router = Router()

// GET /api/events - Get all events
router.get('/', async (req, res) => {
  try {
    res.json({ success: true, data: [], message: 'Events endpoint working' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

// GET /api/events/:id - Get event by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    res.json({ success: true, data: { id }, message: 'Event endpoint working' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

export default router