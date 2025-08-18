import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"

/**
 * VERY SMALL subset of a World model – just enough to keep the
 * GameEngine compiling and running.  Flesh it out at will.
 */
export interface Position {
  x: number
  y: number
  region: string
}

export interface Location {
  id: string
  name: string
  /** Region key this location belongs to */
  region: string
  /** NPC ids present in this location */
  npcs: string[]
  /** Simple example resource list */
  resources?: { id: string; quantity: number }[]
}

export interface Region {
  id: string
  name: string
  locations: Record<string, Location>
}

export interface WorldState {
  /** Region id the player is currently in */
  currentRegion: string
  /** All generated regions indexed by id */
  regions: Record<string, Region>
  /** Global list of NPCs currently spawned */
  npcs: string[]
  /** Location ids the player has already discovered */
  discoveredLocations: string[]
}

interface HarvestResult {
  success: boolean
  message: string
  /** Optional item object the InventoryManager can consume. */
  item?: any
}

export class WorldManager extends EventEmitter {
  private gameEngine: GameEngine
  private worldState: WorldState

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
    /** Create an empty shell; `generateInitialWorld` will populate it */
    this.worldState = {
      currentRegion: "Unknown",
      regions: {},
      npcs: [],
      discoveredLocations: [],
    }
  }

  /* ------------------------------------------------------------------
   * Lifecycle hooks expected by GameEngine
   * -----------------------------------------------------------------*/

  /**
   * Heavy-weight startup logic (async because you might fetch data,
   * read from a DB, etc.).  Right now we just create the starting world.
   */
  async initialize(): Promise<void> {
    this.generateInitialWorld()
  }

  /**
   * Build a very small demo world – one region with two locations.
   * In a real game this would be data-driven and far richer.
   */
  generateInitialWorld(): void {
    const startingRegion: Region = {
      id: "aberdeen",
      name: "Aberdeen",
      locations: {
        town_square: {
          id: "town_square",
          name: "Town Square",
          region: "aberdeen",
          npcs: ["mayor", "merchant-bob"],
        },
        eastern_forest: {
          id: "eastern_forest",
          name: "Eastern Forest",
          region: "aberdeen",
          npcs: [],
          resources: [{ id: "wood", quantity: 999 }],
        },
      },
    }

    this.worldState = {
      currentRegion: startingRegion.id,
      regions: { [startingRegion.id]: startingRegion },
      npcs: [],
      discoveredLocations: ["town_square"],
    }

    this.emit("regionUnlocked", startingRegion)
    /** Auto-discover the town square so quests can start immediately */
    this.emit("locationDiscovered", startingRegion.locations.town_square)
  }

  /**
   * Called each tick by the GameEngine.  Great place for weather,
   * day/night cycles, NPC movement, etc.  For now this is a no-op.
   */
  update(_deltaTime: number): void {
    /* intentionally empty – extend later */
  }

  /** Return a **copy** so external callers can’t mutate internal state */
  getWorldState(): WorldState {
    return JSON.parse(JSON.stringify(this.worldState))
  }

  /* ------------------------------------------------------------------
   * Convenience helpers used by GameEngine
   * -----------------------------------------------------------------*/

  getLocation(locationId: string): Location | undefined {
    for (const region of Object.values(this.worldState.regions)) {
      if (region.locations[locationId]) return region.locations[locationId]
    }
    return undefined
  }

  /**
   * Mark a location as discovered and emit the corresponding event only
   * the *first* time it’s visited.
   */
  discoverLocation(locationId: string): void {
    if (this.worldState.discoveredLocations.includes(locationId)) return
    const loc = this.getLocation(locationId)
    if (!loc) return

    this.worldState.discoveredLocations.push(locationId)
    this.emit("locationDiscovered", loc)
  }

  /**
   * Extremely stripped-down resource harvesting example.
   * Ideally this would delegate to a dedicated ResourceManager.
   */
  harvestResource(resourceId: string): HarvestResult {
    for (const region of Object.values(this.worldState.regions)) {
      for (const loc of Object.values(region.locations)) {
        const res = loc.resources?.find((r) => r.id === resourceId && r.quantity > 0)
        if (res) {
          res.quantity -= 1
          return {
            success: true,
            message: `Collected 1× ${resourceId} from ${loc.name}`,
            item: {
              id: resourceId,
              name: resourceId,
              description: `Raw ${resourceId}`,
              type: "material",
              rarity: "common",
              value: 1,
              quantity: 1,
              properties: {},
            },
          }
        }
      }
    }

    return {
      success: false,
      message: `No ${resourceId} available to harvest.`,
    }
  }

  /* ------------------------------------------------------------------
   * (De)serialization helpers so the SaveManager can persist state
   * -----------------------------------------------------------------*/
  deserialize(data: { world: WorldState }): void {
    this.worldState = JSON.parse(JSON.stringify(data.world))
  }
}
