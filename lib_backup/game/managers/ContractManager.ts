import { EventEmitter } from 'events'
import type { Contract, JGPGameEngine } from '../types/GameTypes'

export class ContractManager extends EventEmitter {
  private gameEngine: JGPGameEngine
  private contracts: Map<string, Contract> = new Map()

  constructor(gameEngine: JGPGameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  getAllContracts(): Contract[] {
    return Array.from(this.contracts.values())
  }

  getContractsByAgent(agentId: string): Contract[] {
    return Array.from(this.contracts.values()).filter(contract => contract.agent_id === agentId)
  }

  getSuccessfulContracts(agentId: string): Contract[] {
    return Array.from(this.contracts.values()).filter(contract => 
      contract.agent_id === agentId && contract.status === 'active'
    )
  }

  update(deltaTime: number): void {
    // Contract updates
  }

  processWeeklyUpdates(): void {
    // Weekly contract processing
  }

  async restoreState(contracts: Contract[]): Promise<void> {
    this.contracts.clear()
    contracts.forEach(contract => {
      this.contracts.set(contract.id, contract)
    })
  }

  destroy(): void {
    this.contracts.clear()
    this.removeAllListeners()
  }
}

