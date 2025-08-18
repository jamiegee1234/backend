import { EventEmitter } from 'events'
import type { JGPGameEngine } from '../types/GameTypes'

export class TimeManager extends EventEmitter {
  private gameEngine: JGPGameEngine
  private currentDate: Date
  private gameSpeed: number = 1
  private isRunning: boolean = false
  private lastUpdateTime: number = 0
  private timeInterval: NodeJS.Timeout | null = null
  
  // Time progression settings
  private readonly REAL_TIME_TO_GAME_TIME = 1 // 1 real second = 1 game day
  private readonly DAYS_PER_WEEK = 7
  private readonly DAYS_PER_MONTH = 30
  private readonly DAYS_PER_YEAR = 365

  constructor(gameEngine: JGPGameEngine) {
    super()
    this.gameEngine = gameEngine
    this.currentDate = new Date('2024-01-01')
  }

  // ============================================================================
  // TIME CONTROL
  // ============================================================================

  async start(): Promise<void> {
    if (this.isRunning) return

    this.isRunning = true
    this.lastUpdateTime = Date.now()
    
    // Start time progression
    this.startTimeProgression()
    
    this.emit('timeStarted')
  }

  pause(): void {
    if (!this.isRunning) return

    this.isRunning = false
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
      this.timeInterval = null
    }
    
    this.emit('timePaused')
  }

  resume(): void {
    if (this.isRunning) return

    this.isRunning = true
    this.startTimeProgression()
    
    this.emit('timeResumed')
  }

  stop(): void {
    this.isRunning = false
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
      this.timeInterval = null
    }
    
    this.emit('timeStopped')
  }

  private startTimeProgression(): void {
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
    }

    this.timeInterval = setInterval(() => {
      this.progressTime()
    }, 1000 / this.gameSpeed) // Update frequency based on game speed
  }

  private progressTime(): void {
    if (!this.isRunning) return

    const now = Date.now()
    const deltaTime = now - this.lastUpdateTime
    this.lastUpdateTime = now

    // Calculate game time progression
    const gameDaysToAdd = (deltaTime / 1000) * this.REAL_TIME_TO_GAME_TIME * this.gameSpeed
    
    if (gameDaysToAdd >= 1) {
      const daysToAdd = Math.floor(gameDaysToAdd)
      this.advanceDays(daysToAdd)
    }
  }

  private advanceDays(days: number): void {
    for (let i = 0; i < days; i++) {
      this.advanceOneDay()
    }
  }

  private advanceOneDay(): void {
    const previousDate = new Date(this.currentDate)
    this.currentDate.setDate(this.currentDate.getDate() + 1)
    
    // Emit day passed event
    this.emit('dayPassed', this.currentDate)
    
    // Check for week change
    if (this.isNewWeek(previousDate, this.currentDate)) {
      this.emit('weekPassed', this.currentDate)
    }
    
    // Check for month change
    if (this.isNewMonth(previousDate, this.currentDate)) {
      this.emit('monthPassed', this.currentDate)
    }
    
    // Check for year change
    if (this.isNewYear(previousDate, this.currentDate)) {
      this.emit('yearPassed', this.currentDate)
    }
  }

  // ============================================================================
  // TIME UTILITIES
  // ============================================================================

  getCurrentDate(): Date {
    return new Date(this.currentDate)
  }

  setDate(date: Date): void {
    this.currentDate = new Date(date)
    this.emit('dateChanged', this.currentDate)
  }

  getGameSpeed(): number {
    return this.gameSpeed
  }

  setGameSpeed(speed: number): void {
    this.gameSpeed = Math.max(0.1, Math.min(10, speed))
    
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
      this.startTimeProgression()
    }
    
    this.emit('gameSpeedChanged', this.gameSpeed)
  }

  // ============================================================================
  // DATE CALCULATIONS
  // ============================================================================

  private isNewWeek(previousDate: Date, currentDate: Date): boolean {
    const previousWeek = this.getWeekOfYear(previousDate)
    const currentWeek = this.getWeekOfYear(currentDate)
    return currentWeek !== previousWeek
  }

  private isNewMonth(previousDate: Date, currentDate: Date): boolean {
    return currentDate.getMonth() !== previousDate.getMonth()
  }

  private isNewYear(previousDate: Date, currentDate: Date): boolean {
    return currentDate.getFullYear() !== previousDate.getFullYear()
  }

  private getWeekOfYear(date: Date): number {
    const startOfYear = new Date(date.getFullYear(), 0, 1)
    const days = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000))
    return Math.ceil((days + startOfYear.getDay() + 1) / 7)
  }

  getDayOfWeek(): string {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    return days[this.currentDate.getDay()]
  }

  getMonthName(): string {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ]
    return months[this.currentDate.getMonth()]
  }

  getSeason(): string {
    const month = this.currentDate.getMonth()
    if (month >= 2 && month <= 4) return 'Spring'
    if (month >= 5 && month <= 7) return 'Summer'
    if (month >= 8 && month <= 10) return 'Autumn'
    return 'Winter'
  }

  // ============================================================================
  // TIME-BASED EVENTS
  // ============================================================================

  isTransferWindow(): boolean {
    // Transfer windows typically occur in summer (June-August) and winter (January)
    const month = this.currentDate.getMonth()
    return month === 0 || month === 5 || month === 6 || month === 7
  }

  isContractRenewalPeriod(): boolean {
    // Contract renewals typically happen 6 months before expiry
    // This is a simplified implementation
    return this.currentDate.getMonth() === 5 // June
  }

  isEndOfSeason(): boolean {
    // End of season typically in May
    return this.currentDate.getMonth() === 4 // May
  }

  isStartOfSeason(): boolean {
    // Start of season typically in August
    return this.currentDate.getMonth() === 7 // August
  }

  // ============================================================================
  // SCHEDULING
  // ============================================================================

  scheduleEvent(eventDate: Date, eventType: string, eventData: any): string {
    const eventId = crypto.randomUUID()
    
    // Schedule the event
    setTimeout(() => {
      this.emit('scheduledEvent', eventId, eventType, eventData)
    }, this.calculateTimeUntil(eventDate))
    
    return eventId
  }

  private calculateTimeUntil(targetDate: Date): number {
    const now = Date.now()
    const target = targetDate.getTime()
    const diff = target - now
    
    // Convert to real time based on game speed
    return Math.max(0, diff / this.gameSpeed)
  }

  // ============================================================================
  // GAME LOOP UPDATES
  // ============================================================================

  update(deltaTime: number): void {
    // Time manager updates are handled by the interval
    // This method is called by the main game loop for consistency
  }

  // ============================================================================
  // TIME FORMATTING
  // ============================================================================

  formatDate(date: Date = this.currentDate): string {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  formatShortDate(date: Date = this.currentDate): string {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  formatTime(date: Date = this.currentDate): string {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // ============================================================================
  // TIME TRAVEL (for debugging/testing)
  // ============================================================================

  fastForward(days: number): void {
    if (days <= 0) return
    
    for (let i = 0; i < days; i++) {
      this.advanceOneDay()
    }
    
    this.emit('timeFastForwarded', days)
  }

  rewind(days: number): void {
    if (days <= 0) return
    
    for (let i = 0; i < days; i++) {
      this.currentDate.setDate(this.currentDate.getDate() - 1)
    }
    
    this.emit('timeRewound', days)
  }

  // ============================================================================
  // CLEANUP
  // ============================================================================

  destroy(): void {
    this.stop()
    this.removeAllListeners()
  }
}

