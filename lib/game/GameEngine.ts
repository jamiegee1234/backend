import { EventEmitter } from 'events'
import { CharacterManager } from './character/CharacterManager'
import { InventoryManager } from './inventory/InventoryManager'
import { QuestManager } from './quest/QuestManager'
import { WorldManager } from './world/WorldManager'
import { TimeManager } from './time/TimeManager'
import { SaveManager } from './save/SaveManager'
import { CareerManager } from './career/CareerManager'
import { CombatManager } from './combat/CombatManager'
import { CraftingManager } from './crafting/CraftingManager'
import { MentalHealthManager } from './health/MentalHealthManager'
import { MediaManager } from './media/MediaManager'
import { DialogueManager } from './npc/DialogueManager'
import { PluginManager } from './plugins/PluginManager'
import type { GameState } from './types/GameTypes'

export class GameEngine extends EventEmitter {
  private characterManager: CharacterManager
  private inventoryManager: InventoryManager
  private questManager: QuestManager
  private worldManager: WorldManager
  private timeManager: TimeManager
  private saveManager: SaveManager
  private careerManager: CareerManager
  private combatManager: CombatManager
  private craftingManager: CraftingManager
  private mentalHealthManager: MentalHealthManager
  private mediaManager: MediaManager
  private dialogueManager: DialogueManager
  private pluginManager: PluginManager
  private isRunning: boolean = false
  private gameState: GameState | null = null
  private lastUpdateTime: number = 0

  constructor() {
    super()
    
    // Initialize all game systems
    this.timeManager = new TimeManager()
    this.characterManager = new CharacterManager(this)
    this.inventoryManager = new InventoryManager()
    this.questManager = new QuestManager()
    this.worldManager = new WorldManager(this)
    this.saveManager = new SaveManager()
    this.careerManager = new CareerManager()
    this.combatManager = new CombatManager()
    this.craftingManager = new CraftingManager()
    this.mentalHealthManager = new MentalHealthManager()
    this.mediaManager = new MediaManager(this)
    this.dialogueManager = new DialogueManager(this)
    this.pluginManager = new PluginManager()

    // Set up event listeners for game systems
    this.setupEventListeners()
  }

  // Getter methods for accessing game systems
  getCharacterManager(): CharacterManager {
    return this.characterManager
  }

  getInventoryManager(): InventoryManager {
    return this.inventoryManager
  }

  getQuestManager(): QuestManager {
    return this.questManager
  }

  getWorldManager(): WorldManager {
    return this.worldManager
  }

  getTimeManager(): TimeManager {
    return this.timeManager
  }

  getSaveManager(): SaveManager {
    return this.saveManager
  }

  getCareerManager(): CareerManager {
    return this.careerManager
  }

  getCombatManager(): CombatManager {
    return this.combatManager
  }

  getCraftingManager(): CraftingManager {
    return this.craftingManager
  }

  getMentalHealthManager(): MentalHealthManager {
    return this.mentalHealthManager
  }

  getMediaManager(): MediaManager {
    return this.mediaManager
  }

  getDialogueManager(): DialogueManager {
    return this.dialogueManager
  }

  getPluginManager(): PluginManager {
    return this.pluginManager
  }

  // Game loop control methods
  start(): void {
    if (!this.isRunning) {
      this.isRunning = true
      this.lastUpdateTime = Date.now()
      this.gameLoop()
      this.emit('gameStarted')
    }
  }

  pause(): void {
    if (this.isRunning) {
      this.isRunning = false
      this.emit('gamePaused')
    }
  }

  stop(): void {
    this.isRunning = false
    this.emit('gameStopped')
  }

  isGameRunning(): boolean {
    return this.isRunning
  }

  // Main game loop
  private gameLoop(): void {
    if (!this.isRunning) return

    const currentTime = Date.now()
    const deltaTime = currentTime - this.lastUpdateTime
    this.lastUpdateTime = currentTime

    // Update all game systems
    this.timeManager.update(deltaTime)
    this.characterManager.update(deltaTime)
    this.questManager.update(deltaTime)
    this.worldManager.update(deltaTime)
    this.careerManager.update(deltaTime)
    this.combatManager.update(deltaTime)
    this.craftingManager.update(deltaTime)
    this.mentalHealthManager.update(deltaTime)
    this.mediaManager.update(deltaTime)
    this.dialogueManager.update(deltaTime)

    // Update game state
    this.updateGameState()

    // Continue the game loop
    requestAnimationFrame(() => this.gameLoop())
  }

  // Initialize the game
  async initialize(): Promise<void> {
    try {
      // Initialize all systems in the correct order
      await this.timeManager.initialize()
      await this.worldManager.initialize()
      await this.characterManager.initialize()
      await this.inventoryManager.initialize()
      await this.questManager.initialize()
      await this.careerManager.initialize()
      await this.combatManager.initialize()
      await this.craftingManager.initialize()
      await this.mentalHealthManager.initialize()
      await this.mediaManager.initialize()
      await this.dialogueManager.initialize()
      await this.pluginManager.initialize()

      // Create initial game state
      this.updateGameState()
      
      this.emit('gameInitialized')
    } catch (error) {
      console.error('Failed to initialize game:', error)
      this.emit('initializationError', error)
      throw error
    }
  }

  // Get current game state
  getGameState(): GameState {
    if (!this.gameState) {
      this.updateGameState()
    }
    return this.gameState!
  }

  // Update game state from all managers
  private updateGameState(): void {
    this.gameState = {
      character: this.characterManager.getCharacterState(),
      world: this.worldManager.getWorldState(),
      inventory: this.inventoryManager.getInventoryState(),
      quests: this.questManager.getActiveQuests(),
      gameTime: this.timeManager.getGameTime(),
      isRunning: this.isRunning,
      activityLog: this.getActivityLog()
    }

    this.emit('stateUpdate', this.gameState)
  }

  // Get activity log from all systems
  private getActivityLog(): any[] {
    const activities: any[] = []
    
    // Collect activities from various managers
    // This is a simplified version - in a real implementation,
    // each manager would maintain its own activity log
    
    return activities
  }

  // Move character to location
  moveCharacterTo(locationId: string): void {
    this.characterManager.moveToLocation(locationId)
    this.worldManager.discoverLocation(locationId)
    this.emit('characterMoved', locationId)
  }

  // Save game
  async save(): Promise<boolean> {
    try {
      const gameState = this.getGameState()
      const success = await this.saveManager.saveGame(gameState)
      
      if (success) {
        this.emit('gameSaved')
      } else {
        this.emit('saveError')
      }
      
      return success
    } catch (error) {
      console.error('Save error:', error)
      this.emit('saveError', error)
      return false
    }
  }

  // Load game
  async load(saveName: string): Promise<boolean> {
    try {
      const gameState = await this.saveManager.loadGame(saveName)
      
      if (gameState) {
        // Restore game state to all managers
        this.characterManager.deserialize({ character: gameState.character })
        this.worldManager.deserialize({ world: gameState.world })
        this.inventoryManager.deserialize({ inventory: gameState.inventory })
        
        // Update current game state
        this.updateGameState()
        
        this.emit('gameLoaded', saveName)
        return true
      } else {
        this.emit('loadError', 'Save not found')
        return false
      }
    } catch (error) {
      console.error('Load error:', error)
      this.emit('loadError', error)
      return false
    }
  }

  // Set up event listeners for game systems
  private setupEventListeners(): void {
    // Character events
    this.characterManager.on('characterUpdated', () => {
      this.emit('characterUpdated')
    })

    this.characterManager.on('levelUp', (level: number) => {
      this.emit('levelUp', level)
    })

    this.characterManager.on('experienceGained', (amount: number) => {
      this.emit('experienceGained', amount)
    })

    // World events
    this.worldManager.on('locationDiscovered', (location: any) => {
      this.emit('locationDiscovered', location)
    })

    this.worldManager.on('regionUnlocked', (region: any) => {
      this.emit('regionUnlocked', region)
    })

    // Quest events
    this.questManager.on('questCompleted', (quest: any) => {
      this.emit('questCompleted', quest)
    })

    this.questManager.on('questFailed', (quest: any) => {
      this.emit('questFailed', quest)
    })
  }

  // Cleanup resources
  destroy(): void {
    this.stop()
    
    // Cleanup all systems
    this.pluginManager.destroy()
    this.dialogueManager.destroy()
    this.mediaManager.destroy()
    this.mentalHealthManager.destroy()
    this.craftingManager.destroy()
    this.combatManager.destroy()
    this.careerManager.destroy()
    this.questManager.destroy()
    this.inventoryManager.destroy()
    this.characterManager.destroy()
    this.worldManager.destroy()
    this.timeManager.destroy()

    this.emit('gameDestroyed')
  }
}

// ──────────────────────────────────────────────────────────────
// Explicit re-exports – ensures both
//   import { GameEngine } from "lib/game/GameEngine"
// and
//   import GameEngine from "lib/game/GameEngine"
// work reliably in every part of the app.
// ──────────────────────────────────────────────────────────────
export default GameEngine