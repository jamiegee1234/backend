import { NextRequest, NextResponse } from 'next/server'
import { integrationWiring, EVENT_TYPES } from './IntegrationWiring'
import { SHARED_CONVENTIONS } from './SharedDataContracts'

// ============================================================================
// API GATEWAY - INTEGRATION WIRING
// ============================================================================
// Routes /v1/* to correct engines, adds auth/tenant context, logs, emits audit events
// ============================================================================

export interface GatewayContext {
  userId: string
  role: 'promoter' | 'matchmaker' | 'commission' | 'analyst'
  tenantId?: string
  correlationId: string
  timestamp: string
}

export interface GatewayResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  correlationId: string
  timestamp: string
}

// API Gateway Class
export class APIGateway {
  private static instance: APIGateway
  private isInitialized: boolean = false

  private constructor() {}

  static getInstance(): APIGateway {
    if (!APIGateway.instance) {
      APIGateway.instance = new APIGateway()
    }
    return APIGateway.instance
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return

    try {
      // Initialize integration wiring
      await integrationWiring.initialize()
      
      this.isInitialized = true
      console.log('✅ API Gateway initialized')
    } catch (error) {
      console.error('❌ API Gateway initialization failed:', error)
      throw error
    }
  }

  // Extract authentication and context from request
  private extractContext(request: NextRequest): GatewayContext | null {
    try {
      const authHeader = request.headers.get('authorization')
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null
      }

      // TODO: Implement proper JWT validation
      // For now, extract from header or query params
      const token = authHeader.substring(7)
      const userId = request.headers.get('x-user-id') || 'anonymous'
      const role = (request.headers.get('x-user-role') as any) || 'analyst'
      const tenantId = request.headers.get('x-tenant-id')

      return {
        userId,
        role,
        tenantId,
        correlationId: request.headers.get('x-correlation-id') || this.generateCorrelationId(),
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      console.error('Context extraction failed:', error)
      return null
    }
  }

  // Generate correlation ID for request tracking
  private generateCorrelationId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  // Route request to appropriate engine
  private async routeRequest(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    try {
      const eventBus = integrationWiring.getEventBus()
      
      // Emit audit event
      eventBus.publish('gateway.request.received', 
        eventBus.createEvent(
          'gateway.request.received',
          'gateway',
          { path, method, userId: context.userId, role: context.role },
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      // Route based on path pattern
      if (path.startsWith('/v1/events')) {
        return await this.routeToMainEngine(path, method, body, context)
      } else if (path.startsWith('/v1/sim')) {
        return await this.routeToSimEngine(path, method, body, context)
      } else if (path.startsWith('/v1/scouting')) {
        return await this.routeToScoutingEngine(path, method, body, context)
      } else if (path.startsWith('/v1/contracts')) {
        return await this.routeToContractsEngine(path, method, body, context)
      } else if (path.startsWith('/v1/media')) {
        return await this.routeToMediaEngine(path, method, body, context)
      } else if (path.startsWith('/v1/sports')) {
        return await this.routeToMultiSportEngine(path, method, body, context)
      } else if (path.startsWith('/v1/story')) {
        return await this.routeToStoryEngine(path, method, body, context)
      } else {
        throw new Error(`Unknown route: ${path}`)
      }
    } catch (error) {
      console.error('Request routing failed:', error)
      
      // Emit error event
      const eventBus = integrationWiring.getEventBus()
      eventBus.publish('gateway.request.failed',
        eventBus.createEvent(
          'gateway.request.failed',
          'gateway',
          { path, method, error: error.message, userId: context.userId },
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: false,
        error: error.message,
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }
  }

  // Route to Main Boxing Engine
  private async routeToMainEngine(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    const eventBus = integrationWiring.getEventBus()
    
    if (path === '/v1/events/schedule' && method === 'POST') {
      // Emit fight.scheduled event
      eventBus.publish('engine.main.fight.scheduled',
        eventBus.createEvent(
          EVENT_TYPES.FIGHT_SCHEDULED,
          'engine.main',
          body,
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Event scheduled, contracts being created' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    if (path.match(/\/v1\/events\/(.+)\/lock$/) && method === 'POST') {
      const eventId = path.split('/')[3]
      
      // Emit fight.locked event
      eventBus.publish('engine.main.fight.locked',
        eventBus.createEvent(
          EVENT_TYPES.FIGHT_LOCKED,
          'engine.main',
          { event_id: eventId, ...body },
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Event locked, simulation requested' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    throw new Error(`Unsupported main engine route: ${path} ${method}`)
  }

  // Route to Fight Simulation Engine
  private async routeToSimEngine(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    const eventBus = integrationWiring.getEventBus()
    
    if (path === '/v1/sim/fight' && method === 'POST') {
      // Emit fight.sim.requested event
      eventBus.publish('engine.sim.fight.sim.requested',
        eventBus.createEvent(
          EVENT_TYPES.FIGHT_SIM_REQUESTED,
          'engine.sim',
          body,
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Fight simulation requested' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    throw new Error(`Unsupported sim engine route: ${path} ${method}`)
  }

  // Route to Scouting Engine
  private async routeToScoutingEngine(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    const eventBus = integrationWiring.getEventBus()
    
    if (path === '/v1/scouting/trips' && method === 'POST') {
      // Emit scouting.trip.created event
      eventBus.publish('engine.scouting.scouting.trip.created',
        eventBus.createEvent(
          EVENT_TYPES.SCOUTING_TRIP_CREATED,
          'engine.scouting',
          body,
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Scouting trip created' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    throw new Error(`Unsupported scouting engine route: ${path} ${method}`)
  }

  // Route to Contracts Engine
  private async routeToContractsEngine(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    const eventBus = integrationWiring.getEventBus()
    
    if (path === '/v1/contracts/offers' && method === 'POST') {
      // Emit contract.offer.created event
      eventBus.publish('engine.contracts.contract.offer.created',
        eventBus.createEvent(
          EVENT_TYPES.CONTRACT_OFFER_CREATED,
          'engine.contracts',
          body,
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Contract offer created' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    throw new Error(`Unsupported contracts engine route: ${path} ${method}`)
  }

  // Route to Media Engine
  private async routeToMediaEngine(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    const eventBus = integrationWiring.getEventBus()
    
    if (path === '/v1/media/headlines' && method === 'POST') {
      // Emit media.headline.created event
      eventBus.publish('engine.media.media.headline.created',
        eventBus.createEvent(
          EVENT_TYPES.MEDIA_HEADLINE_CREATED,
          'engine.media',
          body,
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Media headline created' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    throw new Error(`Unsupported media engine route: ${path} ${method}`)
  }

  // Route to Multi-Sport Engine
  private async routeToMultiSportEngine(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    const eventBus = integrationWiring.getEventBus()
    
    if (path === '/v1/sports' && method === 'POST') {
      // Emit sport.added event
      eventBus.publish('engine.multisport.sport.added',
        eventBus.createEvent(
          EVENT_TYPES.SPORT_ADDED,
          'engine.multisport',
          body,
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Sport added' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    throw new Error(`Unsupported multi-sport engine route: ${path} ${method}`)
  }

  // Route to Story Engine
  private async routeToStoryEngine(
    path: string,
    method: string,
    body: any,
    context: GatewayContext
  ): Promise<GatewayResponse> {
    const eventBus = integrationWiring.getEventBus()
    
    if (path === '/v1/story/trigger' && method === 'POST') {
      // Emit story.triggered event
      eventBus.publish('engine.story.story.triggered',
        eventBus.createEvent(
          EVENT_TYPES.STORY_TRIGGERED,
          'engine.story',
          body,
          context.correlationId,
          { user_id: context.userId, role: context.role },
          context.tenantId
        )
      )

      return {
        success: true,
        data: { message: 'Story triggered' },
        correlationId: context.correlationId,
        timestamp: context.timestamp
      }
    }

    throw new Error(`Unsupported story engine route: ${path} ${method}`)
  }

  // Main gateway handler
  async handleRequest(request: NextRequest): Promise<NextResponse> {
    try {
      // Ensure gateway is initialized
      if (!this.isInitialized) {
        await this.initialize()
      }

      // Extract context
      const context = this.extractContext(request)
      if (!context) {
        return NextResponse.json(
          { error: 'Unauthorized', message: 'Valid authentication required' },
          { status: 401 }
        )
      }

      // Extract request details
      const url = new URL(request.url)
      const path = url.pathname
      const method = request.method
      const body = method === 'POST' || method === 'PUT' ? await request.json() : {}

      // Route request
      const response = await this.routeRequest(path, method, body, context)

      // Return response
      if (response.success) {
        return NextResponse.json(response, { status: 200 })
      } else {
        return NextResponse.json(response, { status: 400 })
      }
    } catch (error) {
      console.error('Gateway error:', error)
      
      return NextResponse.json(
        { 
          error: 'Internal Server Error',
          message: error.message,
          timestamp: new Date().toISOString()
        },
        { status: 500 }
      )
    }
  }

  // Get gateway status
  getStatus(): Record<string, any> {
    return {
      isInitialized: this.isInitialized,
      integrationWiringStatus: integrationWiring.getStatus(),
      timestamp: new Date().toISOString()
    }
  }
}

// Export singleton instance
export const apiGateway = APIGateway.getInstance()

// ============================================================================
// NEXT.JS API ROUTE HANDLERS
// ============================================================================

// Generic API route handler that uses the gateway
export async function handleAPIRoute(request: NextRequest): Promise<NextResponse> {
  return await apiGateway.handleRequest(request)
}

// Example usage in Next.js API routes:
// export { handleAPIRoute as GET, handleAPIRoute as POST }
