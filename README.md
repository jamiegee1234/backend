# 🎮 Aberdeen Life - Open World Life Simulation

An immersive open-world life simulation game built with Next.js, TypeScript, and Supabase. Experience life in the vibrant city of Aberdeen with advanced game systems, cloud saves, and real-time multiplayer features.

## ✨ Features

### 🎯 Core Game Systems
- **Character Management** - Stats, skills, equipment, and progression
- **World Exploration** - Dynamic world generation with multiple regions
- **Quest System** - Story-driven missions and side activities
- **Inventory Management** - Item collection, crafting, and trading
- **Career System** - Multiple career paths and advancement
- **Combat System** - Turn-based tactical combat
- **Crafting System** - Resource gathering and item creation
- **Mental Health System** - Emotional well-being and stress management

### 🌐 Advanced Features
- **Cloud Save System** - Automatic cloud synchronization with Supabase
- **User Authentication** - Secure login/signup with email verification
- **Real-time Updates** - Live game state synchronization
- **Multiplayer Ready** - Foundation for collaborative gameplay
- **Plugin System** - Extensible game architecture
- **Achievement System** - Progress tracking and rewards

### 🎨 UI/UX
- **Modern Design** - Beautiful, responsive interface with Tailwind CSS
- **Theme Support** - Light/dark mode with system preference detection
- **Mobile Responsive** - Optimized for all device sizes
- **Accessibility** - WCAG compliant with keyboard navigation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- Supabase account

### 1. Clone and Install
```bash
git clone <repository-url>
cd WORLD-SIM-main
pnpm install
```

### 2. Environment Setup
Copy the environment template and configure your Supabase credentials:
```bash
cp env.example .env.local
```

Update `.env.local` with your Supabase details:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Database Setup
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and run the contents of `supabase-schema.sql`
4. This will create all necessary tables and security policies

### 4. Run Development Server
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
WORLD-SIM-main/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Main game page
├── components/             # React components
│   ├── auth/              # Authentication components
│   ├── character/         # Character-related UI
│   ├── world/             # World and map components
│   ├── ui/                # Reusable UI components
│   └── ...                # Other game systems
├── lib/                    # Core game logic
│   ├── game/              # Game engine and systems
│   │   ├── GameEngine.ts  # Main game controller
│   │   ├── character/     # Character management
│   │   ├── world/         # World generation
│   │   └── ...            # Other game systems
│   └── supabase/          # Database integration
├── sports-manager-game/    # Sports management sub-game
└── public/                 # Static assets
```

## 🎮 Game Systems

### Character System
- **Stats**: Health, Energy, Strength, Intelligence, Charisma, Luck
- **Skills**: Combat, Crafting, Exploration, Social, Magic
- **Progression**: Level-based advancement with skill trees
- **Equipment**: Weapons, armor, accessories with stat bonuses

### World System
- **Regions**: Urban, Forest, Mountain, Coastal, Desert, Tundra, Swamp
- **Locations**: Towns, Dungeons, Landmarks, Resource nodes, Shops
- **Exploration**: Dynamic discovery with requirements and rewards
- **Weather**: Dynamic weather system affecting gameplay

### Quest System
- **Types**: Main story, Side missions, Daily tasks, Hidden quests
- **Objectives**: Kill, Collect, Deliver, Talk, Explore, Craft
- **Rewards**: Experience, Gold, Items, Skill points, Reputation
- **Branching**: Multiple paths and consequences

## 🔧 Development

### Adding New Features
1. Create new manager class in `lib/game/`
2. Add to `GameEngine.ts` initialization
3. Create corresponding UI components
4. Update types in `GameTypes.ts`

### Database Schema Changes
1. Modify `supabase-schema.sql`
2. Update TypeScript interfaces
3. Test with development data
4. Deploy to production

### Testing
```bash
# Run linting
pnpm lint

# Type checking
pnpm type-check

# Build for production
pnpm build
```

## 🌟 Sports Manager Game

The project includes a fully-featured sports management simulation:
- **Contract Management** - Advanced negotiation system
- **Player Development** - Skill progression and training
- **Team Management** - Roster optimization and strategy
- **Market Economics** - Dynamic pricing and transfers
- **Achievement System** - Progress tracking and rewards

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically on push

### Manual Deployment
```bash
pnpm build
pnpm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Issues**: Create GitHub issues for bugs or feature requests
- **Discussions**: Use GitHub Discussions for questions
- **Documentation**: Check the code comments and types

## 🎯 Roadmap

### Phase 1 (Current) ✅
- [x] Core game engine
- [x] Basic character system
- [x] World generation
- [x] Supabase integration
- [x] User authentication
- [x] Cloud save system

### Phase 2 (Next) 🚧
- [ ] Enhanced quest system
- [ ] NPC interactions
- [ ] Combat mechanics
- [ ] Crafting system
- [ ] Multiplayer foundation

### Phase 3 (Future) 🔮
- [ ] Advanced AI systems
- [ ] Procedural content generation
- [ ] Mobile app
- [ ] VR/AR support
- [ ] Modding tools

---

**Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Supabase**

*Experience life in Aberdeen - where every choice matters and every adventure awaits!*
