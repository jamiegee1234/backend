import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'
import dotenv from 'dotenv'
import cron from 'node-cron'

// Load environment variables
dotenv.config()

// Import routes
import fighterRoutes from './routes/fighters'
import eventRoutes from './routes/events'
import refereeRoutes from './routes/referees'
import medicalRoutes from './routes/medical'
import notificationRoutes from './routes/notifications'
import userRoutes from './routes/users'
import timelineRoutes from './routes/timeline'
import fightRoutes from './routes/fights'
import tournamentRoutes from './routes/tournaments'

// Import services
import { NotificationService } from './services/NotificationService'
import { FightSimulationService } from './services/FightSimulationService'

// Import middleware
import { errorHandler } from './middleware/errorHandler'
import { notFoundHandler } from './middleware/notFoundHandler'
import { validateRequest } from './middleware/validateRequest'

const app = express()
const server = createServer(app)
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

const PORT = process.env.PORT || 5000
const NODE_ENV = process.env.NODE_ENV || 'development'

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}))

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api/', limiter)

// Body parsing middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Compression middleware
app.use(compression())

// Logging middleware
if (NODE_ENV === 'development') {
  app.use(morgan('dev'))
} else {
  app.use(morgan('combined'))
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    uptime: process.uptime()
  })
})

// API routes
app.use('/api/fighters', fighterRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/referees', refereeRoutes)
app.use('/api/medical', medicalRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/users', userRoutes)
app.use('/api/timeline', timelineRoutes)
app.use('/api/fights', fightRoutes)
app.use('/api/tournaments', tournamentRoutes)

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`)

  // Join room for specific events
  socket.on('join-event', (eventId: string) => {
    socket.join(`event-${eventId}`)
    console.log(`Client ${socket.id} joined event ${eventId}`)
  })

  // Join room for specific fighters
  socket.on('join-fighter', (fighterId: string) => {
    socket.join(`fighter-${fighterId}`)
    console.log(`Client ${socket.id} joined fighter ${fighterId}`)
  })

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`)
  })
})

// Make io available to routes
app.set('io', io)

// Error handling middleware
app.use(notFoundHandler)
app.use(errorHandler)

// Background jobs using cron
if (NODE_ENV === 'production') {
  // Check for medical issues every hour
  cron.schedule('0 * * * *', async () => {
    try {
      console.log('Running scheduled medical check...')
      // TODO: Implement medical check logic
    } catch (error) {
      console.error('Error in scheduled medical check:', error)
    }
  })

  // Check for weight issues every 6 hours
  cron.schedule('0 */6 * * *', async () => {
    try {
      console.log('Running scheduled weight check...')
      // TODO: Implement weight check logic
    } catch (error) {
      console.error('Error in scheduled weight check:', error)
    }
  })

  // Clean up expired notifications daily at 2 AM
  cron.schedule('0 2 * * *', async () => {
    try {
      console.log('Running scheduled notification cleanup...')
      // TODO: Implement notification cleanup logic
    } catch (error) {
      console.error('Error in scheduled notification cleanup:', error)
    }
  })
}

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Sports Manager Backend Server running on port ${PORT}`)
  console.log(`🌍 Environment: ${NODE_ENV}`)
  console.log(`🔌 WebSocket server ready`)
  console.log(`📊 Health check available at /health`)
  
  if (NODE_ENV === 'development') {
    console.log(`🔗 API Documentation: http://localhost:${PORT}/api`)
  }
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...')
  server.close(() => {
    console.log('Process terminated')
  })
})

export { app, io }
