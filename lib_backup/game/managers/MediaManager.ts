import { EventEmitter } from 'events'
import type { NewsEvent, JGPGameEngine } from '../types/GameTypes'

export class MediaManager extends EventEmitter {
  private gameEngine: JGPGameEngine
  private newsEvents: Map<string, NewsEvent> = new Map()

  constructor(gameEngine: JGPGameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  getAllNewsEvents(): NewsEvent[] {
    return Array.from(this.newsEvents.values())
  }

  generateWeeklyNews(): void {
    // Generate weekly news
  }

  update(deltaTime: number): void {
    // Media updates
  }

  async restoreState(newsEvents: NewsEvent[]): Promise<void> {
    this.newsEvents.clear()
    newsEvents.forEach(event => {
      this.newsEvents.set(event.id, event)
    })
  }

  destroy(): void {
    this.newsEvents.clear()
    this.removeAllListeners()
  }
}

