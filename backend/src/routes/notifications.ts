import { Router } from 'express'

const router = Router()

// GET /api/notifications - Get notifications
router.get('/', async (req, res) => {
  try {
    res.json({ success: true, data: [], message: 'Notifications endpoint working' })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})

export default router