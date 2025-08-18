# Multi-Sport Expansion Engine

## Overview

The Multi-Sport Expansion Engine is a comprehensive system that extends the WORLD-SIM platform beyond boxing to support multiple sports, leagues, and cross-sport opportunities. It provides a unified management interface for sports organizations, teams, athletes, and events across different disciplines.

## Features

### 🏆 Multi-Sport Management
- **Core Sports**: Boxing (always available)
- **DLC Sports**: MMA, Football, Basketball, Tennis, Rugby
- **Sport Installation**: Easy DLC-style installation with sample data
- **Sport Configuration**: Customizable season structures, ranking systems, and rules

### 🏗️ League & Organization Management
- **League Creation**: Set up new leagues for any installed sport
- **Organization Types**: Sanctioning bodies, leagues, federations, associations, promotions
- **Level System**: Amateur, Semi-Pro, Professional, Elite
- **Season Management**: Annual, Split, Tournament structures

### 👥 Team & Athlete Management
- **Team Operations**: Create and manage teams across sports
- **Athlete Transfers**: Move athletes between teams with contract management
- **Multi-Sport Athletes**: Support for athletes participating in multiple sports
- **Contract System**: Salary, bonuses, and endorsement deals

### 🌍 Cross-Sport Integration
- **Unified Systems**: Shared finance, scouting, and contract management
- **Cross-Sport Events**: Organize events spanning multiple sports
- **Venue Sharing**: Optimize venue usage across different sports
- **Revenue Optimization**: Maximize income through cross-promotion

### 📊 Analytics & KPIs
- **Expansion Success**: Track sport installation and activation rates
- **Cross-Sport Revenue**: Monitor revenue from multi-sport activities
- **Athlete Crossover Value**: Measure athlete value across sports
- **System Integration Score**: Unified management efficiency metrics

## Architecture

### Core Components

```
multi-sport-expansion-engine/
├── types.ts                 # TypeScript interfaces and types
├── constants.ts             # Configuration constants and defaults
├── MultiSportExpansionEngine.ts  # Core engine logic
└── README.md               # This documentation
```

### Data Flow

1. **Sport Installation**: User selects DLC sport → Engine installs with sample data → Database updated
2. **League Creation**: User configures league → Engine validates and creates → Organization stored
3. **Team Management**: Teams created within leagues → Athletes assigned → Performance tracked
4. **Cross-Sport Events**: Events planned across sports → Revenue calculated → KPIs updated

### Database Integration

The engine integrates with the existing Supabase schema:
- `sports` table for sport registry
- `organizations` table for leagues and organizations
- `game_events` table for cross-sport events
- `transfers` table for athlete movements

## API Endpoints

### Sport Management
- `POST /api/sports/add` - Install new sport
- `GET /api/sports/add` - List installed sports

### League Management
- `POST /api/sports/league` - Create new league
- `GET /api/sports/league` - List leagues by sport

### Team Transfers
- `POST /api/sports/transfer` - Process athlete transfer
- `GET /api/sports/transfer` - List transfer history

### Cross-Sport Events
- `POST /api/sports/cross-sport` - Create cross-sport event
- `GET /api/sports/cross-sport` - List events

### Analytics
- `GET /api/sports/kpis` - Get multi-sport KPIs and opportunities

## Usage Examples

### Installing a New Sport

```typescript
import { MultiSportExpansionEngine } from './MultiSportExpansionEngine'

const engine = new MultiSportExpansionEngine()

const newSport = await engine.installSport({
  sportCode: 'mma',
  userId: 'user123',
  installOptions: {
    includeSampleData: true,
    includeHistoricalData: false
  }
})
```

### Creating a League

```typescript
const newLeague = await engine.createLeague({
  name: 'Premier MMA League',
  sportId: 'mma_sport_id',
  country: 'United States',
  level: 'professional',
  seasonType: 'annual',
  maxTeams: 16,
  promotionRelegation: false,
  userId: 'user123'
})
```

### Managing Athlete Transfers

```typescript
const transferredAthlete = await engine.transferAthlete({
  athleteId: 'athlete123',
  fromTeamId: 'team_a',
  toTeamId: 'team_b',
  transferFee: 1000000,
  contractTerms: {
    duration: 24, // months
    salary: 50000,
    bonuses: { performance: 10000 }
  },
  userId: 'user123'
})
```

## DLC Sports Available

### 🥋 MMA Expansion Pack ($19.99)
- UFC-style organization
- Multiple fighting styles
- Cage fighting venues
- Grappling mechanics

### ⚽ Football Manager Pack ($24.99)
- League management
- Transfer system
- Youth academy
- Tactical formations

### 🏀 Basketball Dynasty Pack ($24.99)
- NBA-style league
- Draft system
- Salary cap management
- Playoff brackets

### 🎾 Tennis Grand Slam Pack ($19.99)
- Grand Slam tournaments
- Surface specialization
- Ranking system
- Doubles partnerships

### 🏉 Rugby Union Pack ($19.99)
- International competitions
- Scrum mechanics
- Line-out system
- Penalty kicks

## Cross-Sport Opportunities

### Olympic-Style Multi-Sport Event
- **Revenue Potential**: $500,000
- **Difficulty**: Medium
- **Requirements**: Multi-sport venue, international broadcasting rights, athlete contracts

### Combat Sports Crossover
- **Revenue Potential**: $200,000
- **Difficulty**: Hard
- **Requirements**: Special rules agreement, athlete consent, regulatory approval

### Shared Venue Management
- **Revenue Potential**: $150,000
- **Difficulty**: Easy
- **Requirements**: Multi-purpose venue, scheduling coordination, equipment sharing

## Configuration

### Season Structures

Each sport can have customized season structures:

```typescript
const boxingSeason = {
  seasonType: 'annual',
  startMonth: 1,
  endMonth: 12,
  regularSeasonRounds: 12,
  breakPeriods: [
    {
      name: 'Summer Break',
      startDate: new Date(2024, 5, 1),
      endDate: new Date(2024, 7, 31),
      reason: 'Off-season training and recovery'
    }
  ]
}
```

### Ranking Systems

Customizable point systems for different sports:

```typescript
const footballRanking = {
  pointsForWin: 3,
  pointsForDraw: 1,
  pointsForLoss: 0,
  bonusPoints: {
    'Clean Sheet': 1,
    'Goals Scored': 0.1,
    'Goal Difference': 0.01
  },
  tiebreakerCriteria: ['Goal difference', 'Goals scored', 'Head-to-head record']
}
```

## Performance Considerations

- **Lazy Loading**: Sports and data loaded on-demand
- **Caching**: Frequently accessed data cached in memory
- **Batch Operations**: Bulk operations for data management
- **Async Processing**: Non-blocking operations for better UX

## Future Enhancements

### Planned Features
- **Real-time Multiplayer**: Multi-user league management
- **AI Opponents**: Computer-controlled teams and athletes
- **Advanced Analytics**: Machine learning for performance prediction
- **Mobile Support**: Responsive design for mobile devices

### Integration Opportunities
- **Social Features**: Team fan bases and social media integration
- **Marketplace**: Athlete trading and sponsorship deals
- **Broadcasting**: Live event streaming and commentary
- **International**: Multi-language and regional support

## Troubleshooting

### Common Issues

1. **Sport Installation Fails**
   - Check if sport is already installed
   - Verify user permissions
   - Ensure database connection

2. **League Creation Errors**
   - Validate sport ID exists
   - Check required field completion
   - Verify country/region data

3. **Transfer Failures**
   - Confirm athlete exists
   - Validate team IDs
   - Check financial constraints

### Debug Mode

Enable debug logging:

```typescript
const engine = new MultiSportExpansionEngine()
// Debug logging would be implemented here
```

## Contributing

To contribute to the Multi-Sport Expansion Engine:

1. Follow the existing code structure
2. Add comprehensive TypeScript types
3. Include unit tests for new features
4. Update documentation for API changes
5. Follow the established naming conventions

## License

This engine is part of the WORLD-SIM project and follows the same licensing terms.

---

**Multi-Sport Expansion Engine** - Expanding the world of sports simulation! 🏆
