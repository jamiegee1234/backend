// Boxing Manager Game UI Components
// A comprehensive, Football Manager-style boxing management interface

export { BoxingManagerDashboard } from './BoxingManagerDashboard'
export { UpcomingFightCountdown } from './UpcomingFightCountdown'
export { StableOverview } from './StableOverview'
export { MediaBuzzScore } from './MediaBuzzScore'
export { NotificationsPanel } from './NotificationsPanel'
export { FighterProfile } from './FighterProfile'
export { FightSimulationSetup } from './FightSimulationSetup'
export { FightWeekTimeline } from './FightWeekTimeline'
export { FighterCard } from './FighterCard'

// Types and interfaces for the boxing manager system
export type {
  Fighter,
  FightWeekEvent,
  Notification,
  TeamMember,
  Injury,
  Cut,
  DrugTest,
  Referee,
  Venue,
  SanctioningBody
} from './types'

// Utility functions and constants
export * from './utils'
