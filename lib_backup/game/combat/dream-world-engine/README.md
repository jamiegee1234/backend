# 🌙 Dream World Engine

A comprehensive dream simulation and narrative engine that integrates with the WORLD-SIM platform, providing immersive dream experiences, AI-generated storytelling, and subconscious exploration mechanics.

## 🎯 Overview

The Dream World Engine is a sophisticated system that allows players and NPCs to experience, control, and share dreams within the game world. It combines procedural dream generation with AI-powered narrative creation, creating a unique layer of gameplay that affects both the dream realm and reality.

## ✨ Features

### 🌙 Dream Types & Experiences
- **Flashback Dreams**: Relive past memories and experiences
- **Prophetic Dreams**: Gain insights into future events
- **Processing Dreams**: Work through current challenges and emotions
- **Escapist Dreams**: Escape to fantasy worlds and imagination
- **Nightmare Dreams**: Face fears and process anxieties
- **Lucid Dreams**: Conscious dreaming with full control
- **Shared Dreams**: Connect with other players/NPCs
- **Lucid Path Dreams**: Navigate complex dream realms
- **Dream Fights**: Combat experiences in dream space
- **Time Travel Dreams**: Journey through different time periods
- **Prophetic Visions**: Divine insights and revelations

### 🎮 Dream Control System
- **Intensity Control**: Adjust dream intensity from 0-100%
- **Duration Management**: Set dream length from 5-120 minutes
- **Custom Elements**: Add personalized surreal elements
- **Dream Sharing**: Share dreams between users
- **Reality Bending**: Enable reality-warping dream effects

### 🧠 AI Narrative Integration
- **Dynamic Story Generation**: AI-powered dream narratives
- **Choice-Based Progression**: Meaningful decisions with consequences
- **Emotional Impact**: Dreams affect mental health and relationships
- **Story Branching**: Multiple narrative paths and outcomes
- **Character Development**: Dreams influence personality and growth

### 📊 Analytics & KPIs
- **Dream Statistics**: Track total dreams, intensity, and duration
- **Lucid Dream Rate**: Monitor conscious dreaming frequency
- **Dream Sharing Metrics**: Measure collaborative dream experiences
- **Player Immersion**: Track engagement and emotional investment
- **Reality Stability**: Monitor dream-reality boundary integrity

## 🏗️ Architecture

### Core Components
```
dream-world-engine/
├── types.ts                    # TypeScript interfaces and types
├── DreamWorldEngine.ts         # Core engine logic
├── README.md                   # This documentation
└── api/                        # API endpoints
    ├── trigger/                # Dream triggering
    ├── share/                  # Dream sharing
    └── kpis/                   # Analytics and metrics
```

### Data Flow
1. **Dream Trigger**: User requests dream → Engine generates dream → Story event created → Reality impact calculated
2. **Dream Sharing**: Two users connect → Shared dream created → Both users experience → Collective memories formed
3. **Dream Ending**: Dream concludes → Memory created → Emotional impact applied → Game state updated

### Integration Points
- **Enhanced Game Engine**: Integrates with existing game systems
- **NPC Manager**: Provides dream experiences for AI characters
- **Mental Health System**: Dreams affect emotional well-being
- **Career System**: Dreams influence professional development
- **Multi-Sport Engine**: Cross-sport dream experiences

## 🚀 API Endpoints

### Dream Management
- `POST /api/dream-world/trigger` - Trigger a new dream
- `GET /api/dream-world/trigger?userId={id}` - Get user's dream world state
- `POST /api/dream-world/share` - Share dream between users
- `GET /api/dream-world/kpis?userId={id}` - Get dream world analytics

### Request Examples

#### Trigger Dream
```typescript
POST /api/dream-world/trigger
{
  "userId": "user123",
  "dreamType": "lucid",
  "intensity": 75,
  "duration": 45,
  "customElements": ["Floating Islands", "Time Dilation"],
  "participants": ["user123", "npc_001"]
}
```

#### Share Dream
```typescript
POST /api/dream-world/share
{
  "userIdA": "user123",
  "userIdB": "user456",
  "dreamType": "shared"
}
```

## 🎮 Usage Examples

### Basic Dream Triggering
```typescript
import { DreamWorldEngine } from '@/lib/game/combat/dream-world-engine/DreamWorldEngine'

const dreamEngine = new DreamWorldEngine()
await dreamEngine.initialize()

const dream = await dreamEngine.triggerDream({
  userId: 'player123',
  dreamType: 'lucid',
  intensity: 80,
  duration: 60
})
```

### Dream Sharing
```typescript
const sharedDream = await dreamEngine.shareDream(
  'player123', 
  'player456', 
  'shared'
)
```

### Getting Analytics
```typescript
const kpis = dreamEngine.calculateKPIs()
console.log(`Total Dreams: ${kpis.totalDreams}`)
console.log(`Lucid Dream Rate: ${kpis.lucidDreamRate}%`)
```

## 🌟 Dream Types Deep Dive

### Flashback Dreams
- **Purpose**: Process past experiences and gain new perspectives
- **Effects**: +5 to mental health, +3 to relationships
- **Requirements**: Minimum 20% lucidity
- **Duration**: 15-45 minutes

### Prophetic Dreams
- **Purpose**: Gain insights into future events and decisions
- **Effects**: +8 to career progress, +5 to skills
- **Requirements**: Minimum 60% lucidity
- **Duration**: 30-90 minutes

### Lucid Dreams
- **Purpose**: Full control over dream environment and narrative
- **Effects**: +10 to dream world access, +7 to all skills
- **Requirements**: Minimum 70% lucidity
- **Duration**: 20-120 minutes

### Shared Dreams
- **Purpose**: Connect with other players and share experiences
- **Effects**: +15 to relationships, +8 to social skills
- **Requirements**: Both users must have 50%+ lucidity
- **Duration**: 45-90 minutes

## 🔧 Configuration

### Engine Settings
```typescript
const config: DreamWorldConfig = {
  maxDreamIntensity: 100,
  minLucidityForControl: 50,
  dreamSharingEnabled: true,
  propheticDreamsEnabled: true,
  realityBendingEnabled: false,
  aiNarrativeEnabled: true,
  geminiApiKey: process.env.GEMINI_API_KEY
}
```

### Customization Options
- **Dream Intensity Limits**: Control maximum dream power
- **Lucidity Requirements**: Set thresholds for dream control
- **Feature Toggles**: Enable/disable specific dream types
- **AI Integration**: Configure narrative generation settings
- **Reality Bending**: Control dream-reality interaction levels

## 📈 Performance & Scalability

### Optimization Features
- **Lazy Loading**: Dreams generated on-demand
- **Memory Management**: Efficient dream state storage
- **Event Caching**: Frequently accessed data cached
- **Batch Operations**: Bulk dream operations supported
- **Async Processing**: Non-blocking dream generation

### Scaling Considerations
- **User Limits**: Support for thousands of concurrent users
- **Dream Complexity**: Adjustable based on system resources
- **AI Service Integration**: Fallback mechanisms for external services
- **Database Optimization**: Efficient storage and retrieval patterns

## 🔮 Future Enhancements

### Planned Features
- **Dream Recording**: Save and replay dream experiences
- **Dream Marketplaces**: Trade dream elements and experiences
- **Advanced AI**: More sophisticated narrative generation
- **Virtual Reality**: VR integration for immersive experiences
- **Dream Collaboration**: Multi-user dream creation tools

### Integration Opportunities
- **Social Features**: Dream sharing on social platforms
- **Achievement System**: Dream-based accomplishments and rewards
- **Trading System**: Exchange dream elements between users
- **Tournament Mode**: Competitive dream experiences
- **Educational Content**: Learning through dream scenarios

## 🛠️ Development & Testing

### Setup Requirements
```bash
# Install dependencies
pnpm install

# Set environment variables
GEMINI_API_KEY=your_api_key_here

# Run tests
pnpm test

# Start development server
pnpm dev
```

### Testing Strategy
- **Unit Tests**: Core engine functionality
- **Integration Tests**: API endpoint validation
- **Performance Tests**: Load testing and optimization
- **User Acceptance**: Dream experience validation
- **AI Service Tests**: External service integration

## 🚨 Troubleshooting

### Common Issues

#### Dream Generation Fails
- Check API key configuration
- Verify user permissions
- Ensure engine initialization
- Check system resources

#### Dream Sharing Issues
- Confirm both users exist
- Verify lucidity requirements
- Check dream sharing settings
- Validate user connections

#### Performance Problems
- Monitor dream complexity
- Check memory usage
- Optimize database queries
- Scale AI service calls

### Debug Mode
```typescript
const dreamEngine = new DreamWorldEngine({
  debugMode: true,
  logLevel: 'verbose'
})
```

## 📚 Contributing

### Development Guidelines
1. **Type Safety**: Maintain strict TypeScript compliance
2. **Testing**: Include comprehensive test coverage
3. **Documentation**: Update docs for all changes
4. **Performance**: Optimize for scalability
5. **Accessibility**: Ensure inclusive dream experiences

### Code Standards
- Follow existing code structure
- Use descriptive variable names
- Include JSDoc comments
- Maintain consistent formatting
- Follow error handling patterns

## 📄 License

This engine is part of the WORLD-SIM project and follows the same licensing terms.

---

**Dream World Engine** - Where reality meets imagination! 🌙✨

*"In dreams, we enter a world that's entirely our own. Let them swim in the deepest ocean or glide over the highest cloud."* - J.K. Rowling
