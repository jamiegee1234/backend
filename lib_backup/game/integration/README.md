# 🔌 Integration Wiring System

## Overview

The Integration Wiring System is the central nervous system of the WORLD-SIM platform, providing seamless communication and orchestration between all engines. It implements the "One System" architecture as specified in the Integration Wiring requirements.

## 🏗️ Architecture

### Core Components

1. **IntegrationEventBus** - Centralized event bus with pub/sub pattern
2. **ServiceOrchestrator** - Manages workflows and service interactions
3. **IntegrationWiringManager** - Main coordinator and initialization manager
4. **APIGateway** - Routes requests and adds context to all API calls
5. **SharedDataContracts** - Common interfaces and data structures

### Event Bus Topics

```
engine.main.*          - Main Boxing Engine events
engine.sim.*           - Fight Simulation Engine events
engine.scouting.*      - Scouting & Recruitment events
engine.contracts.*     - Contracts & Negotiation events
engine.media.*         - Media & Reputation events
engine.multisport.*    - Multi-Sport Expansion events
engine.story.*         - Story/Dream World events
```

### Key Event Types

- `fight.scheduled` - Fight event scheduled
- `fight.sim.requested` - Fight simulation requested
- `fight.sim.completed` - Fight simulation completed
- `contract.offer.created` - Contract offer created
- `contract.signed` - Contract signed
- `media.headline.created` - Media headline generated
- `sport.added` - New sport added
- `story.triggered` - Story event triggered

## 🚀 Getting Started

### Installation

The Integration Wiring system is automatically installed with the WORLD-SIM platform.

### Basic Usage

```typescript
import { integrationWiring } from '@/lib/game/integration/IntegrationWiring'

// Initialize the system
await integrationWiring.initialize()

// Get event bus instance
const eventBus = integrationWiring.getEventBus()

// Subscribe to events
eventBus.subscribe('engine.sim.fight.sim.completed', (event) => {
  console.log('Fight simulation completed:', event)
})

// Publish events
eventBus.publish('engine.main.fight.scheduled', {
  id: 'evt_123',
  type: 'fight.scheduled',
  source: 'engine.main',
  payload: { /* fight data */ }
})
```

## 📡 Event Bus

### GameEvent Envelope

All events follow a standardized envelope structure:

```typescript
interface GameEvent {
  id: string                    // ULID
  type: string                  // Event type
  source: string                // Engine source
  ts: string                    // ISO 8601 UTC timestamp
  correlation_id?: string       // Workflow correlation ID
  actor?: {                     // User context
    user_id: string
    role: 'promoter' | 'matchmaker' | 'commission' | 'analyst'
  }
  tenant_id?: string            // Organization ID
  payload: Record<string, any>  // Event-specific data
  schema_version: string        // '1.0'
}
```

### Publishing Events

```typescript
const eventBus = integrationWiring.getEventBus()

// Create and publish event
const event = eventBus.createEvent(
  'fight.scheduled',
  'engine.main',
  { eventId: 'evt_123', fighters: ['f1', 'f2'] },
  'corr_456',
  { user_id: 'user_123', role: 'promoter' },
  'org_789'
)

eventBus.publish('engine.main.fight.scheduled', event)
```

### Subscribing to Events

```typescript
// Subscribe to specific topic
eventBus.subscribe('engine.sim.fight.sim.completed', (event) => {
  // Handle fight simulation completion
  updateRankings(event.payload)
  generateMediaHeadlines(event.payload)
})

// Subscribe to all events
eventBus.subscribeToAll((event) => {
  console.log('All events:', event)
})
```

## 🔄 Workflows

### Predefined Workflows

1. **Fight Scheduling Workflow**
   ```
   Schedule → Contracts → Lock
   ```

2. **Fight Simulation Workflow**
   ```
   Sim → Results → Media → Rankings
   ```

### Custom Workflows

```typescript
const orchestrator = integrationWiring.getOrchestrator()

// Define custom workflow
orchestrator.defineWorkflow('custom_workflow', [
  { name: 'step1', service: 'service1', method: 'method1' },
  { name: 'step2', service: 'service2', method: 'method2' },
  { name: 'step3', service: 'service3', method: 'method3' }
])

// Execute workflow
const result = await orchestrator.executeWorkflow('custom_workflow', {
  initialData: 'data'
})
```

## 🌐 API Gateway

### Request Routing

The API Gateway automatically routes requests to the appropriate engines:

- `/v1/events/*` → Main Boxing Engine
- `/v1/sim/*` → Fight Simulation Engine
- `/v1/scouting/*` → Scouting Engine
- `/v1/contracts/*` → Contracts Engine
- `/v1/media/*` → Media Engine
- `/v1/sports/*` → Multi-Sport Engine
- `/v1/story/*` → Story Engine

### Authentication & Context

All requests automatically include:

- User ID and role
- Tenant ID (organization)
- Correlation ID for tracking
- Timestamp
- Audit logging

### Example Request

```typescript
const response = await fetch('/v1/events/schedule', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer <token>',
    'X-User-ID': 'user_123',
    'X-User-Role': 'promoter',
    'X-Tenant-ID': 'org_789',
    'X-Correlation-ID': 'corr_456'
  },
  body: JSON.stringify({
    date: '2025-10-12T20:00:00Z',
    venue_id: 'ven_123',
    fighters: ['f1', 'f2']
  })
})
```

## 📊 Monitoring & Status

### Integration Status Dashboard

The system provides a comprehensive dashboard showing:

- Engine health and status
- Event bus metrics
- Workflow statistics
- System performance metrics
- Error rates and dead letter queue

### Status API

```typescript
// Get system status
const response = await fetch('/api/integration/status')
const status = await response.json()

// Perform actions
await fetch('/api/integration/status', {
  method: 'POST',
  body: JSON.stringify({ action: 'refresh' })
})
```

## 🔧 Configuration

### Environment Variables

```bash
# Integration Wiring Configuration
INTEGRATION_EVENT_BUS_MAX_HISTORY=1000
INTEGRATION_AUTO_RECOVERY=true
INTEGRATION_DEAD_LETTER_QUEUE_MAX_SIZE=100
INTEGRATION_WORKFLOW_TIMEOUT=30000
```

### Custom Configuration

```typescript
import { integrationWiring } from '@/lib/game/integration/IntegrationWiring'

// Update configuration
integrationWiring.updateConfig({
  maxEventHistory: 2000,
  enableDeadLetterQueue: true,
  workflowTimeout: 60000
})
```

## 🚨 Error Handling

### Dead Letter Queue

Failed events are automatically moved to a dead letter queue for:

- Invalid event structure
- Processing errors
- Service unavailability
- Timeout failures

### Retry Policy

- Automatic retry for transient failures
- Exponential backoff
- Maximum retry attempts: 3
- Dead letter queue after max retries

### Error Recovery

```typescript
const eventBus = integrationWiring.getEventBus()

// Get failed events
const failedEvents = eventBus.getDeadLetterQueue()

// Clear dead letter queue
eventBus.clearDeadLetterQueue()

// Reprocess specific event
eventBus.publish('engine.main.fight.scheduled', failedEvent)
```

## 📈 Performance

### Optimization Features

- Event batching for high-volume scenarios
- Lazy loading of event handlers
- Memory-efficient event history
- Configurable event retention policies

### Monitoring

- Real-time event processing metrics
- Response time tracking
- Memory usage monitoring
- Database connection pooling

## 🔒 Security

### Access Control

- Role-based access control (RBAC)
- JWT token validation
- Tenant isolation
- Audit logging for all operations

### Data Validation

- Schema validation for all events
- Input sanitization
- Rate limiting
- SQL injection prevention

## 🧪 Testing

### Unit Tests

```typescript
import { IntegrationWiringManager } from './IntegrationWiring'

describe('IntegrationWiringManager', () => {
  let manager: IntegrationWiringManager

  beforeEach(() => {
    manager = new IntegrationWiringManager()
  })

  test('should initialize successfully', async () => {
    await expect(manager.initialize()).resolves.not.toThrow()
    expect(manager.isReady()).toBe(true)
  })
})
```

### Integration Tests

```typescript
describe('Event Bus Integration', () => {
  test('should process fight scheduling workflow', async () => {
    // Test complete workflow from event to completion
  })
})
```

## 🚀 Deployment

### Production Considerations

- High availability configuration
- Load balancing
- Database clustering
- Monitoring and alerting
- Backup and recovery procedures

### Scaling

- Horizontal scaling of event processors
- Database sharding
- Cache layer implementation
- Message queue integration

## 🔮 Future Enhancements

### Planned Features

- WebSocket support for real-time updates
- GraphQL integration
- Advanced workflow engine
- Machine learning for event prediction
- Multi-region deployment support

### Extensibility

- Plugin system for custom engines
- Custom event types
- Advanced workflow definitions
- Third-party integrations

## 📚 API Reference

### IntegrationWiringManager

```typescript
class IntegrationWiringManager {
  async initialize(): Promise<void>
  getEventBus(): IntegrationEventBus
  getOrchestrator(): ServiceOrchestrator
  isReady(): boolean
  getStatus(): Record<string, any>
}
```

### IntegrationEventBus

```typescript
class IntegrationEventBus {
  publish(topic: string, event: GameEvent): void
  subscribe(topic: string, handler: (event: GameEvent) => void): void
  subscribeToAll(handler: (event: GameEvent) => void): void
  createEvent(type: string, source: string, payload: any, ...): GameEvent
  getEventHistory(): GameEvent[]
  getDeadLetterQueue(): GameEvent[]
  clearDeadLetterQueue(): void
}
```

### ServiceOrchestrator

```typescript
class ServiceOrchestrator {
  registerService(name: string, service: any): void
  getService<T>(name: string): T | undefined
  defineWorkflow(name: string, steps: any[]): void
  executeWorkflow(name: string, initialData: any): Promise<any>
}
```

## 🤝 Contributing

### Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run tests: `npm test`
5. Start development server: `npm run dev`

### Code Standards

- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Comprehensive test coverage
- Documentation for all public APIs

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Getting Help

- Check the troubleshooting section
- Review existing issues
- Create a new issue with detailed information
- Contact the development team

### Common Issues

1. **Event not being processed**
   - Check event structure
   - Verify topic subscription
   - Review error logs

2. **Workflow failing**
   - Check service availability
   - Review workflow definition
   - Check error messages

3. **Performance issues**
   - Monitor event volume
   - Check system resources
   - Review configuration settings
