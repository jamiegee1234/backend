import type { GameEngine } from "../GameEngine"
import type { GamePlugin } from "../types/GameTypes"

export class PluginManager {
  private engine: GameEngine
  private plugins: Map<string, GamePlugin> = new Map()
  private loadedPlugins: Set<string> = new Set()
  private eventHandlers: Map<string, Function[]> = new Map()

  constructor(engine: GameEngine) {
    this.engine = engine
  }

  async initialize(): Promise<void> {
    // Scan plugin directory, etc.
  }

  update(_dt: number): void {
    // Forward tick to plugins if needed
  }

  async loadPlugin(pluginId: string): Promise<boolean> {
    if (this.loadedPlugins.has(pluginId)) {
      console.warn(`Plugin ${pluginId} is already loaded`)
      return true
    }

    try {
      // In a real implementation, this would load from a file or URL
      const plugin = await this.createMockPlugin(pluginId)

      if (!plugin) {
        console.error(`Failed to load plugin: ${pluginId}`)
        return false
      }

      // Check dependencies
      for (const dependency of plugin.dependencies) {
        if (!this.loadedPlugins.has(dependency)) {
          console.error(`Plugin ${pluginId} requires dependency: ${dependency}`)
          return false
        }
      }

      // Initialize plugin
      await plugin.initialize(this)

      this.plugins.set(pluginId, plugin)
      this.loadedPlugins.add(pluginId)

      this.emit("pluginLoaded", { pluginId, plugin })
      console.log(`Plugin ${pluginId} loaded successfully`)

      return true
    } catch (error) {
      console.error(`Error loading plugin ${pluginId}:`, error)
      return false
    }
  }

  async unloadPlugin(pluginId: string): Promise<boolean> {
    const plugin = this.plugins.get(pluginId)
    if (!plugin) {
      console.warn(`Plugin ${pluginId} is not loaded`)
      return false
    }

    try {
      // Check if other plugins depend on this one
      for (const [id, loadedPlugin] of this.plugins) {
        if (id !== pluginId && loadedPlugin.dependencies.includes(pluginId)) {
          console.error(`Cannot unload ${pluginId}: ${id} depends on it`)
          return false
        }
      }

      await plugin.cleanup()

      this.plugins.delete(pluginId)
      this.loadedPlugins.delete(pluginId)

      this.emit("pluginUnloaded", { pluginId })
      console.log(`Plugin ${pluginId} unloaded successfully`)

      return true
    } catch (error) {
      console.error(`Error unloading plugin ${pluginId}:`, error)
      return false
    }
  }

  getLoadedPlugins(): string[] {
    return Array.from(this.loadedPlugins)
  }

  getPlugin(pluginId: string): GamePlugin | null {
    return this.plugins.get(pluginId) || null
  }

  isPluginLoaded(pluginId: string): boolean {
    return this.loadedPlugins.has(pluginId)
  }

  // Mock plugin creation for demonstration
  private async createMockPlugin(pluginId: string): Promise<GamePlugin | null> {
    const mockPlugins: { [key: string]: GamePlugin } = {
      "combat-system": {
        id: "combat-system",
        name: "Combat System",
        version: "1.0.0",
        description: "Adds turn-based combat mechanics",
        dependencies: [],
        initialize: async (gameEngine: any) => {
          console.log("Combat system initialized")
          // Add combat-related event handlers
        },
        cleanup: async () => {
          console.log("Combat system cleaned up")
        },
        onGameStateUpdate: (state: any) => {
          // Handle game state updates for combat
        },
      },
      "crafting-system": {
        id: "crafting-system",
        name: "Crafting System",
        version: "1.0.0",
        description: "Adds item crafting mechanics",
        dependencies: [],
        initialize: async (gameEngine: any) => {
          console.log("Crafting system initialized")
        },
        cleanup: async () => {
          console.log("Crafting system cleaned up")
        },
      },
      "trading-system": {
        id: "trading-system",
        name: "Trading System",
        version: "1.0.0",
        description: "Adds NPC trading and shops",
        dependencies: [],
        initialize: async (gameEngine: any) => {
          console.log("Trading system initialized")
        },
        cleanup: async () => {
          console.log("Trading system cleaned up")
        },
      },
    }

    return mockPlugins[pluginId] || null
  }

  // Plugin communication system
  sendMessageToPlugin(pluginId: string, message: string, data?: any): boolean {
    const plugin = this.plugins.get(pluginId)
    if (!plugin) {
      return false
    }

    // In a real implementation, plugins would have message handlers
    console.log(`Message sent to ${pluginId}: ${message}`, data)
    return true
  }

  broadcastMessage(message: string, data?: any): void {
    for (const [pluginId, plugin] of this.plugins) {
      this.sendMessageToPlugin(pluginId, message, data)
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

  // Save/Load
  serialize(): any {
    return {
      loadedPlugins: Array.from(this.loadedPlugins),
    }
  }

  deserialize(data: any): void {
    if (data.loadedPlugins) {
      // Reload plugins on deserialize
      data.loadedPlugins.forEach((pluginId: string) => {
        this.loadPlugin(pluginId)
      })
    }
  }

  async shutdown(): Promise<void> {
    this.loadedPlugins.clear()
    this.plugins.clear()
    this.eventHandlers.clear()
  }
}
