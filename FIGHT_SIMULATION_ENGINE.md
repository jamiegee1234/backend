# 🥊 Fight Simulation Engine

A comprehensive, realistic boxing simulation system that provides round-by-round fight simulation with AI fighters, corner advice, and detailed statistics.

## 🎯 Features

### Core Simulation
- **Round-by-Round Simulation**: Realistic 3-minute rounds with time-step simulation
- **AI Fighter Tactics**: Intelligent fighter behavior based on attributes and fighting style
- **Dynamic Strategy Changes**: Fighters adapt their approach based on fight progress
- **Corner Advice System**: Realistic corner advice between rounds
- **Injury & Stamina System**: Cuts, swelling, stamina loss, and morale effects

### Fighting Styles
- **Power**: Aggressive, high-damage fighters
- **Slick**: Defensive, counter-punching specialists
- **Brawler**: High-volume, pressure fighters
- **Counter-Puncher**: Patient, timing-based fighters
- **Technical**: Balanced, skilled fighters
- **Boxer-Puncher**: Versatile, adaptable fighters

### Statistics & Analytics
- **Punch Statistics**: Jabs, hooks, uppercuts, body shots, power shots
- **Accuracy Tracking**: Shot-by-shot accuracy percentages
- **Damage Calculation**: Realistic damage based on power, target, and defense
- **Crowd Excitement**: Dynamic crowd reaction scoring
- **Fight Reports**: Comprehensive post-fight analysis

## 🏗️ Architecture

### Database Schema
```sql
-- Fight Results
fight_results (id, user_id, match_id, boxer_a_id, boxer_b_id, weight_class, 
              rounds_scheduled, rounds_completed, winner_id, result, 
              crowd_excitement_score, total_fight_time)

-- Round by Round Data
round_by_round (id, fight_id, round_number, boxer_a_score, boxer_b_score,
                punches_thrown/landed, knockdowns, highlights, corner_advice, 
                strategy_changes)

-- Punch Statistics
punch_stats (id, fight_id, boxer_id, punch_type, total_thrown, total_landed,
             total_damage, accuracy_percentage, power_rating)

-- Fighter Attributes
fighter_attributes (id, user_id, fighter_id, attributes, fighting_style, 
                   signature_moves, record, current_condition)
```

### API Endpoints

#### `/api/simulate/fight`
- **POST**: Simulate a complete fight
- **GET**: Retrieve fight results and statistics

#### `/api/simulate/round`
- **POST**: Simulate a single round
- **GET**: Get round-specific data

#### `/api/stats/fight_report`
- **GET**: Generate comprehensive fight analysis and recommendations

## 🚀 Usage

### Basic Fight Simulation
```typescript
import { FightSimulationEngine } from '@/lib/game/combat/FightSimulationEngine'

const engine = new FightSimulationEngine()

const fightResult = await engine.simulateFight(fighterA, fighterB, settings)
```

### Fighter Configuration
```typescript
const fighter: Fighter = {
  id: "fighter_1",
  name: "Mike 'The Hammer' Johnson",
  attributes: {
    power: 85,        // Punching power (1-100)
    speed: 75,        // Movement and reaction speed
    stamina: 80,      // Endurance and recovery
    defense: 70,      // Blocking and evasion
    technique: 80,    // Boxing skill and form
    chin: 75,         // Ability to take punches
    determination: 90, // Mental toughness
    aggression: 85,   // Attack frequency
    composure: 70,    // Pressure handling
    ringIQ: 75,       // Strategic thinking
    footwork: 70,     // Movement efficiency
    headMovement: 65  // Head defense
  },
  fightingStyle: "Power",
  aiPersonality: {
    aggression: 85,           // Attack tendency
    patience: 40,            // Wait for openings
    adaptability: 60,        // Strategy changes
    riskTolerance: 80,       // High-risk moves
    cornerAdviceReceptiveness: 70
  }
}
```

### Fight Settings
```typescript
const settings: FightSettings = {
  rounds: 12,
  roundTime: 180, // 3 minutes
  weightClass: "Welterweight",
  rules: {
    allowLowBlows: false,
    allowClinching: true,
    knockdownCount: 3,
    standing8Count: true,
    threeKnockdownRule: true
  },
  venue: {
    name: "Madison Square Garden",
    crowdSize: 20000,
    homeAdvantage: "fighter_a_id"
  }
}
```

## 📊 Key Performance Indicators (KPIs)

### Fighter Performance
- **Accuracy %**: Shots landed vs. thrown
- **Damage Dealt**: Total damage inflicted
- **Stamina Loss**: Energy depletion over rounds
- **Power Rating**: Damage per landed shot
- **Defense Rating**: Damage avoidance effectiveness

### Fight Quality
- **Crowd Excitement Score**: 0-100 rating
- **Action Level**: Punches thrown per round
- **Competitiveness**: Score differentials
- **Drama Factor**: Knockdowns and comebacks

## 🎮 React Component

The `FightSimulationPanel` component provides a complete UI for:
- Fighter selection and comparison
- Fight simulation controls
- Round-by-round display
- Real-time statistics
- Comprehensive fight reports

```tsx
import { FightSimulationPanel } from '@/components/combat/FightSimulationPanel'

<FightSimulationPanel 
  onFightComplete={(result) => console.log('Fight finished:', result)} 
/>
```

## 🔧 Customization

### Adding New Fighting Styles
```typescript
// Extend the FightingStyle type
export type FightingStyle = 
  | "Boxer-Puncher" | "Swarm" | "Out-Boxer" | "Brawler" 
  | "Counter-Puncher" | "Southpaw" | "Slick" | "Power" 
  | "Volume" | "Technical" | "YourCustomStyle"

// Add style-specific logic in selectAction method
private determineActionType(fighter: Fighter, opponent: Fighter, roundResult: RoundResult) {
  switch (fighter.fightingStyle) {
    case "YourCustomStyle":
      return this.customStyleLogic(fighter, opponent)
    // ... existing cases
  }
}
```

### Custom Corner Advice
```typescript
private generateCornerAdvice(fighter: Fighter, opponent: Fighter, roundNumber: number): CornerAdvice {
  // Add your custom corner advice logic
  if (fighter.fightingStyle === "YourCustomStyle") {
    return this.customCornerAdvice(fighter, opponent, roundNumber)
  }
  // ... existing logic
}
```

## 🧪 Testing

### Sample Fighters
The system includes sample fighters for testing:
- **Mike 'The Hammer' Johnson**: Power fighter with high aggression
- **Carlos 'El Slick' Rodriguez**: Technical fighter with high defense

### Simulation Testing
```typescript
// Test individual rounds
const roundResult = await engine.simulateRound(1)

// Test complete fights
const fightResult = await engine.simulateFight(fighterA, fighterB, settings)

// Test corner advice
const advice = engine.generateCornerAdvice(fighter, opponent, 3)
```

## 📈 Performance Considerations

- **Time Steps**: Configurable simulation granularity (default: 100ms)
- **Round Limits**: Maximum rounds to prevent infinite loops
- **Memory Management**: Efficient fighter cloning and state management
- **Database Optimization**: Indexed queries for fast data retrieval

## 🔮 Future Enhancements

- **Real-time Multiplayer**: Live fight spectating
- **Advanced AI**: Machine learning for fighter behavior
- **3D Visualization**: 3D fight replays
- **Historical Analysis**: Fighter career progression
- **Tournament System**: Multi-fighter competitions
- **Broadcast Mode**: Commentary and analysis

## 🚨 Error Handling

The system includes comprehensive error handling for:
- Invalid fighter data
- Simulation failures
- Database connection issues
- API request failures
- Invalid fight settings

## 📝 License

This Fight Simulation Engine is part of the WORLD-SIM project and follows the same licensing terms.

---

**Ready to step into the ring?** 🥊

The Fight Simulation Engine provides everything you need to create realistic, engaging boxing simulations with deep tactical gameplay and comprehensive analytics.
