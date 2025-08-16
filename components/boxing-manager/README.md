# 🥊 Boxing Manager Game UI System

A comprehensive, Football Manager-style boxing management game interface built with React, TypeScript, and Tailwind CSS. This system provides a clean, professional UI layout with deep simulation capabilities for managing boxing careers, fighters, and events.

## 🎯 Design Philosophy

- **Football Manager Inspired**: Clean, data-driven interface with deep simulation logic
- **Dark Mode First**: Professional dark theme with toggle to light mode
- **Modular Architecture**: Component-based design for easy expansion
- **Accessibility Focus**: High contrast, readable fonts, and intuitive navigation
- **Mobile Responsive**: Adaptive design for all screen sizes

## 🏗️ Architecture Overview

### Core Components

1. **BoxingManagerDashboard** - Main application shell with navigation and layout
2. **UpcomingFightCountdown** - Fight countdown timer with progress tracking
3. **StableOverview** - Fighter management and stable statistics
4. **MediaBuzzScore** - Public sentiment and media coverage tracking
5. **NotificationsPanel** - Real-time alerts and action items
6. **FighterProfile** - Comprehensive fighter management interface
7. **FightSimulationSetup** - Fight configuration and simulation controls
8. **FightWeekTimeline** - Pre-fight event management and timeline

### UI Components

- **Card System**: Consistent card-based layout for all content areas
- **Badge System**: Color-coded status indicators and labels
- **Progress Bars**: Visual representation of fighter attributes and progress
- **Tab Navigation**: Organized content sections with smooth transitions
- **Form Controls**: Interactive inputs for fight configuration

## 🎮 Interface Features

### Home Dashboard
- **Upcoming Fight Countdown**: Real-time countdown with fight details
- **Stable Overview**: Fighter roster, health, and morale tracking
- **Media Buzz Score**: Public perception and trending topics
- **Quick Actions**: Book bouts, schedule media, review contracts
- **Notifications Panel**: Priority-based alert system

### Fighter Management
- **Attribute Tabs**: Technical, Mental, and Physical attributes
- **Medical & Cuts**: Injury history and cut susceptibility tracking
- **Team Management**: Trainer, cutman, and support staff profiles
- **Drug Testing**: VADA/UKAD testing history and status
- **Performance Metrics**: Real-time health, energy, and morale tracking

### Fight Simulation
- **Referee Assignment**: Personality-based referee selection with tendencies
- **Sanctioning Body**: Belt prestige and mandatory pressure systems
- **Venue & Travel**: Location-based fatigue and home advantage effects
- **Ring Walk & Morale**: Theatrics and crowd reaction simulation
- **Weigh-In Results**: Weight penalties and title stripping mechanics
- **Drug Testing**: Random testing with public/private outcomes

### Fight Week Timeline
- **Event Management**: Press conferences, weigh-ins, medicals, drug tests
- **Morale Effects**: Dynamic fighter confidence and morale changes
- **Status Tracking**: Real-time event completion and outcome recording
- **Timeline Visualization**: Visual representation of pre-fight schedule

## 🔧 Technical Implementation

### Technology Stack
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Full type safety and interface definitions
- **Tailwind CSS**: Utility-first CSS framework with custom color schemes
- **Lucide Icons**: Consistent iconography throughout the interface
- **Radix UI**: Accessible component primitives

### State Management
- **React Hooks**: useState, useEffect for component state
- **Event-Driven**: Component communication through props and callbacks
- **Mock Data**: Comprehensive demo data for development and testing

### Styling System
- **CSS Variables**: Custom color schemes and design tokens
- **Responsive Grid**: CSS Grid and Flexbox for adaptive layouts
- **Dark Theme**: Primary dark mode with accent colors
- **Consistent Spacing**: 8px grid system for consistent spacing

## 🎨 Design System

### Color Palette
- **Primary**: Slate grays (900-400) for backgrounds and text
- **Accents**: Emerald (success), Red (danger), Blue (info), Yellow (warning)
- **Semantic Colors**: Green (positive), Red (negative), Purple (special)

### Typography
- **Fonts**: System fonts with fallbacks for optimal performance
- **Hierarchy**: Clear heading levels and text sizing
- **Contrast**: High contrast ratios for accessibility

### Spacing & Layout
- **Grid System**: 12-column responsive grid
- **Component Spacing**: Consistent 16px, 24px, 32px spacing
- **Card Layouts**: Standardized card dimensions and padding

## 🚀 Getting Started

### Installation
```bash
# Navigate to the boxing-manager directory
cd components/boxing-manager

# Install dependencies (if not already installed)
npm install
# or
pnpm install
```

### Usage
```tsx
import { BoxingManagerDashboard } from './components/boxing-manager/BoxingManagerDashboard'

function App() {
  return (
    <div className="App">
      <BoxingManagerDashboard />
    </div>
  )
}
```

### Component Integration
```tsx
// Import individual components as needed
import { FighterProfile } from './components/boxing-manager/FighterProfile'
import { FightSimulationSetup } from './components/boxing-manager/FightSimulationSetup'
import { FightWeekTimeline } from './components/boxing-manager/FightWeekTimeline'
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+
- **Large Desktop**: 1440px+

### Adaptive Features
- **Sidebar Collapse**: Navigation adapts to smaller screens
- **Grid Layouts**: Responsive grid systems for all content areas
- **Touch Optimization**: Touch-friendly controls for mobile devices
- **Font Scaling**: Responsive typography for all screen sizes

## 🔮 Future Enhancements

### Planned Features
- **Amateur Circuit**: Olympic and amateur boxing integration
- **Historical Modes**: Classic boxing eras and legendary fighters
- **Multi-Player**: Online career mode and stable competitions
- **Advanced Analytics**: Deep statistical analysis and predictions
- **Customization**: User-defined themes and interface layouts

### Technical Improvements
- **State Management**: Redux or Zustand for complex state
- **Real-time Updates**: WebSocket integration for live data
- **Performance**: Virtual scrolling for large fighter rosters
- **Accessibility**: Screen reader optimization and keyboard navigation

## 🧪 Development & Testing

### Development Mode
```bash
# Start development server
npm run dev
# or
pnpm dev
```

### Testing
```bash
# Run tests
npm test
# or
pnpm test
```

### Building
```bash
# Build for production
npm run build
# or
pnpm build
```

## 📚 Component Documentation

### BoxingManagerDashboard
The main application shell that provides:
- Top navigation bar with quick actions
- Left sidebar navigation
- Tab-based content management
- Responsive layout system

### FighterProfile
Comprehensive fighter management with:
- Attribute visualization (Technical, Mental, Physical)
- Medical history and cut tracking
- Team member management
- Drug testing history

### FightSimulationSetup
Advanced fight configuration including:
- Referee personality and tendencies
- Sanctioning body selection
- Venue and travel effects
- Ring walk theatrics and morale

### FightWeekTimeline
Pre-fight event management with:
- Timeline visualization
- Morale and confidence effects
- Event status tracking
- Interactive event management

## 🤝 Contributing

### Code Style
- **TypeScript**: Strict type checking enabled
- **ESLint**: Consistent code formatting
- **Prettier**: Automatic code formatting
- **Component Structure**: Consistent file organization

### Component Guidelines
- **Props Interface**: Always define TypeScript interfaces
- **Error Handling**: Graceful error states and fallbacks
- **Accessibility**: ARIA labels and keyboard navigation
- **Performance**: Memoization for expensive operations

## 📄 License

This project is part of the WORLD-SIM boxing management game system. All components are designed for educational and development purposes.

## 🆘 Support

For questions, issues, or contributions:
1. Check the existing documentation
2. Review component examples
3. Create detailed issue reports
4. Submit pull requests with clear descriptions

---

**Built with ❤️ for the boxing community**
