import type { GameState, SaveData, SaveMetadata } from "../types/GameTypes"

export class SaveManager {
  private saves: Map<string, SaveData> = new Map()
  private autoSaveInterval = 300000 // 5 minutes
  private autoSaveTimer: NodeJS.Timeout | null = null
  private eventHandlers: Map<string, Function[]> = new Map()

  constructor() {}

  async saveGame(gameState: GameState, saveName = "autosave"): Promise<boolean> {
    try {
      const saveData: SaveData = {
        version: "1.0.0",
        timestamp: Date.now(),
        gameState: JSON.parse(JSON.stringify(gameState)), // Deep clone
        metadata: {
          playTime: gameState.gameTime,
          saveCount: this.getSaveCount(saveName) + 1,
          gameVersion: "1.0.0",
          playerName: gameState.character.name,
        },
      }

      // In a real implementation, this would save to localStorage, IndexedDB, or server
      this.saves.set(saveName, saveData)

      this.emit("gameSaved", { saveName, saveData })
      console.log(`Game saved as: ${saveName}`)

      return true
    } catch (error) {
      console.error("Failed to save game:", error)
      this.emit("saveError", { saveName, error })
      return false
    }
  }

  async loadGame(saveName: string): Promise<GameState | null> {
    try {
      const saveData = this.saves.get(saveName)
      if (!saveData) {
        console.error(`Save file not found: ${saveName}`)
        return null
      }

      // Validate save data
      if (!this.validateSaveData(saveData)) {
        console.error(`Invalid save data: ${saveName}`)
        return null
      }

      this.emit("gameLoaded", { saveName, saveData })
      console.log(`Game loaded from: ${saveName}`)

      return saveData.gameState
    } catch (error) {
      console.error("Failed to load game:", error)
      this.emit("loadError", { saveName, error })
      return null
    }
  }

  getSaveList(): Array<{ name: string; metadata: SaveMetadata; timestamp: number }> {
    return Array.from(this.saves.entries()).map(([name, saveData]) => ({
      name,
      metadata: saveData.metadata,
      timestamp: saveData.timestamp,
    }))
  }

  deleteSave(saveName: string): boolean {
    if (this.saves.has(saveName)) {
      this.saves.delete(saveName)
      this.emit("saveDeleted", { saveName })
      console.log(`Save deleted: ${saveName}`)
      return true
    }
    return false
  }

  hasSave(saveName: string): boolean {
    return this.saves.has(saveName)
  }

  private getSaveCount(saveName: string): number {
    const saveData = this.saves.get(saveName)
    return saveData ? saveData.metadata.saveCount : 0
  }

  private validateSaveData(saveData: SaveData): boolean {
    // Basic validation
    if (!saveData.gameState || !saveData.metadata || !saveData.version) {
      return false
    }

    // Check required game state properties
    const gameState = saveData.gameState
    if (!gameState.character || !gameState.world || !gameState.inventory) {
      return false
    }

    return true
  }

  // Auto-save functionality
  startAutoSave(gameStateProvider: () => GameState): void {
    this.stopAutoSave()

    this.autoSaveTimer = setInterval(async () => {
      const gameState = gameStateProvider()
      await this.saveGame(gameState, "autosave")
    }, this.autoSaveInterval)

    console.log(`Auto-save started (interval: ${this.autoSaveInterval / 1000}s)`)
  }

  stopAutoSave(): void {
    if (this.autoSaveTimer) {
      clearInterval(this.autoSaveTimer)
      this.autoSaveTimer = null
      console.log("Auto-save stopped")
    }
  }

  setAutoSaveInterval(intervalMs: number): void {
    this.autoSaveInterval = intervalMs
    console.log(`Auto-save interval set to: ${intervalMs / 1000}s`)
  }

  // Quick save/load
  async quickSave(gameState: GameState): Promise<boolean> {
    return await this.saveGame(gameState, "quicksave")
  }

  async quickLoad(): Promise<GameState | null> {
    return await this.loadGame("quicksave")
  }

  // Export/Import functionality
  exportSave(saveName: string): string | null {
    const saveData = this.saves.get(saveName)
    if (!saveData) {
      return null
    }

    try {
      return JSON.stringify(saveData, null, 2)
    } catch (error) {
      console.error("Failed to export save:", error)
      return null
    }
  }

  importSave(saveDataJson: string, saveName: string): boolean {
    try {
      const saveData: SaveData = JSON.parse(saveDataJson)

      if (!this.validateSaveData(saveData)) {
        console.error("Invalid save data for import")
        return false
      }

      this.saves.set(saveName, saveData)
      this.emit("saveImported", { saveName, saveData })
      console.log(`Save imported as: ${saveName}`)

      return true
    } catch (error) {
      console.error("Failed to import save:", error)
      return false
    }
  }

  // Save file management
  getOldestSave(): string | null {
    let oldestName: string | null = null
    let oldestTime = Number.POSITIVE_INFINITY

    for (const [name, saveData] of this.saves) {
      if (saveData.timestamp < oldestTime) {
        oldestTime = saveData.timestamp
        oldestName = name
      }
    }

    return oldestName
  }

  cleanupOldSaves(maxSaves = 10): void {
    const saveList = this.getSaveList()
      .filter((save) => save.name !== "autosave" && save.name !== "quicksave")
      .sort((a, b) => b.timestamp - a.timestamp)

    if (saveList.length > maxSaves) {
      const toDelete = saveList.slice(maxSaves)
      toDelete.forEach((save) => {
        this.deleteSave(save.name)
      })

      console.log(`Cleaned up ${toDelete.length} old saves`)
    }
  }

  // Event system
  on(event: string, handler: Function): void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, [])
    }
    this.eventHandlers.get(event)!.push(handler)
  }

  off(event: string, handler: Function): void {
    const handlers = this.eventHandlers.get(event)
    if (handlers) {
      const index = handlers.indexOf(handler)
      if (index > -1) {
        handlers.splice(index, 1)
      }
    }
  }

  private emit(event: string, data?: any): void {
    const handlers = this.eventHandlers.get(event)
    if (handlers) {
      handlers.forEach((handler) => handler(data))
    }
  }

  // Persistence to browser storage
  async persistToStorage(): Promise<void> {
    try {
      const saveData = Object.fromEntries(this.saves)
      localStorage.setItem("aberdeenLife_saves", JSON.stringify(saveData))
      console.log("Saves persisted to localStorage")
    } catch (error) {
      console.error("Failed to persist saves:", error)
    }
  }

  async loadFromStorage(): Promise<void> {
    try {
      const savedData = localStorage.getItem("aberdeenLife_saves")
      if (savedData) {
        const saveData = JSON.parse(savedData)
        this.saves = new Map(Object.entries(saveData))
        console.log(`Loaded ${this.saves.size} saves from localStorage`)
      }
    } catch (error) {
      console.error("Failed to load saves from storage:", error)
    }
  }
}
