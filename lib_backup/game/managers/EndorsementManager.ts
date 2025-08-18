import { EventEmitter } from 'events'
import type { Endorsement, JGPGameEngine } from '../types/GameTypes'

export class EndorsementManager extends EventEmitter {
  private gameEngine: JGPGameEngine
  private endorsements: Map<string, Endorsement> = new Map()

  constructor(gameEngine: JGPGameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  getAllEndorsements(): Endorsement[] {
    return Array.from(this.endorsements.values())
  }

  getEndorsementsByAgent(agentId: string): Endorsement[] {
    return Array.from(this.endorsements.values()).filter(endorsement => endorsement.agent_id === agentId)
  }

  update(deltaTime: number): void {
    // Endorsement updates
  }

  async restoreState(endorsements: Endorsement[]): Promise<void> {
    this.endorsements.clear()
    endorsements.forEach(endorsement => {
      this.endorsements.set(endorsement.id, endorsement)
    })
  }

  destroy(): void {
    this.endorsements.clear()
    this.removeAllListeners()
  }
}

