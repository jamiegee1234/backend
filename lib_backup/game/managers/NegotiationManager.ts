import { EventEmitter } from 'events'
import type { Negotiation, JGPGameEngine } from '../types/GameTypes'

export class NegotiationManager extends EventEmitter {
  private gameEngine: JGPGameEngine
  private negotiations: Map<string, Negotiation> = new Map()

  constructor(gameEngine: JGPGameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  getAllNegotiations(): Negotiation[] {
    return Array.from(this.negotiations.values())
  }

  update(deltaTime: number): void {
    // Negotiation updates
  }

  async restoreState(negotiations: Negotiation[]): Promise<void> {
    this.negotiations.clear()
    negotiations.forEach(negotiation => {
      this.negotiations.set(negotiation.id, negotiation)
    })
  }

  destroy(): void {
    this.negotiations.clear()
    this.removeAllListeners()
  }
}

