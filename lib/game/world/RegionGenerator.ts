import { type Region, BiomeType, ConnectionType, type Position } from "../types/GameTypes"

export class RegionGenerator {
  private regionTemplates: Map<BiomeType, any> = new Map()
  private nameGenerators: Map<BiomeType, string[]> = new Map()

  async initialize(): Promise<void> {
    console.log("🏗️ Initializing Region Generator...")

    // Initialize region templates for different biomes
    this.initializeRegionTemplates()
    this.initializeNameGenerators()

    console.log("✅ Region Generator initialized")
  }

  async generateRegion(regionId: string, options: any = {}): Promise<Region> {
    const biome = options.biome || BiomeType.GRASSLAND
    const size = options.size || { width: 100, height: 100 }
    const isStartingRegion = options.isStartingRegion || false

    const template = this.regionTemplates.get(biome) || this.regionTemplates.get(BiomeType.GRASSLAND)!
    const name = options.name || this.generateRegionName(biome)

    const region: Region = {
      id: regionId,
      name: name,
      description: this.generateRegionDescription(biome, name),
      size: size,
      biome: biome,
      locations: [], // Will be populated by LocationGenerator
      npcs: [],
      resources: this.generateResources(biome, size),
      connections: [],
    }

    // Add connections to other regions if specified
    if (options.connectedTo) {
      region.connections.push({
        targetRegion: options.connectedTo,
        position: this.generateConnectionPosition(size),
        type: this.getConnectionType(biome),
        requirements: [],
      })
    }

    console.log(`🌍 Generated region: ${name} (${biome})`)
    return region
  }

  private initializeRegionTemplates(): void {
    // Urban template
    this.regionTemplates.set(BiomeType.URBAN, {
      locationDensity: 0.8,
      resourceDensity: 0.2,
      npcDensity: 0.9,
      dangerLevel: 0.1,
    })

    // Forest template
    this.regionTemplates.set(BiomeType.FOREST, {
      locationDensity: 0.4,
      resourceDensity: 0.8,
      npcDensity: 0.3,
      dangerLevel: 0.4,
    })

    // Mountain template
    this.regionTemplates.set(BiomeType.MOUNTAIN, {
      locationDensity: 0.3,
      resourceDensity: 0.9,
      npcDensity: 0.2,
      dangerLevel: 0.6,
    })

    // Grassland template
    this.regionTemplates.set(BiomeType.GRASSLAND, {
      locationDensity: 0.5,
      resourceDensity: 0.6,
      npcDensity: 0.4,
      dangerLevel: 0.3,
    })

    // Desert template
    this.regionTemplates.set(BiomeType.DESERT, {
      locationDensity: 0.2,
      resourceDensity: 0.3,
      npcDensity: 0.1,
      dangerLevel: 0.7,
    })

    // Coastal template
    this.regionTemplates.set(BiomeType.COASTAL, {
      locationDensity: 0.6,
      resourceDensity: 0.7,
      npcDensity: 0.5,
      dangerLevel: 0.3,
    })
  }

  private initializeNameGenerators(): void {
    this.nameGenerators.set(BiomeType.URBAN, [
      "Aberdeen",
      "New Haven",
      "Riverside",
      "Millbrook",
      "Fairview",
      "Oakwood",
      "Stonehaven",
    ])

    this.nameGenerators.set(BiomeType.FOREST, [
      "Greenwood",
      "Shadowmere",
      "Eldergrove",
      "Whisperwind",
      "Thornvale",
      "Moonleaf",
      "Silveroak",
    ])

    this.nameGenerators.set(BiomeType.MOUNTAIN, [
      "Ironpeak",
      "Stormcrest",
      "Dragonspine",
      "Frosthold",
      "Cloudreach",
      "Stonewall",
      "Skyrim",
    ])

    this.nameGenerators.set(BiomeType.GRASSLAND, [
      "Greenfields",
      "Windmere",
      "Goldenvale",
      "Sunmeadow",
      "Brightlands",
      "Peaceful Plains",
    ])

    this.nameGenerators.set(BiomeType.DESERT, [
      "Sandspire",
      "Mirage Oasis",
      "Sunscorch",
      "Dusthaven",
      "Crimson Dunes",
      "Blazing Sands",
    ])

    this.nameGenerators.set(BiomeType.COASTAL, [
      "Saltwind Bay",
      "Coral Harbor",
      "Tidecrest",
      "Seabreeze",
      "Lighthouse Point",
      "Wavecrest",
    ])
  }

  private generateRegionName(biome: BiomeType): string {
    const names = this.nameGenerators.get(biome) || ["Unknown Region"]
    return names[Math.floor(Math.random() * names.length)]
  }

  private generateRegionDescription(biome: BiomeType, name: string): string {
    const descriptions = {
      [BiomeType.URBAN]: `The bustling city of ${name} is a hub of commerce and civilization, where cobblestone streets wind between towering buildings and market squares buzz with activity.`,
      [BiomeType.FOREST]: `${name} is a vast woodland where ancient trees stretch toward the sky, their canopy filtering sunlight into dancing patterns on the forest floor.`,
      [BiomeType.MOUNTAIN]: `The rugged peaks of ${name} pierce the clouds, their snow-capped summits hiding ancient secrets and treacherous paths.`,
      [BiomeType.GRASSLAND]: `${name} stretches endlessly under open skies, its rolling hills covered in golden grass that waves in the gentle breeze.`,
      [BiomeType.DESERT]: `The harsh sands of ${name} shimmer under the scorching sun, where only the hardiest creatures dare to venture.`,
      [BiomeType.COASTAL]: `${name} where land meets sea, with rocky cliffs and sandy beaches where the eternal rhythm of waves shapes the shore.`,
    }

    return descriptions[biome] || `The mysterious region of ${name} awaits exploration.`
  }

  private generateResources(biome: BiomeType, size: { width: number; height: number }): any[] {
    const resources: any[] = []
    const template = this.regionTemplates.get(biome)!
    const resourceCount = Math.floor((size.width * size.height * template.resourceDensity) / 1000)

    for (let i = 0; i < resourceCount; i++) {
      resources.push({
        id: `resource_${i}_${Date.now()}`,
        name: this.getResourceName(biome),
        type: this.getResourceType(biome),
        position: {
          x: Math.random() * size.width,
          y: Math.random() * size.height,
          region: "",
        },
        quantity: Math.floor(Math.random() * 100) + 50,
        respawnTime: 300000, // 5 minutes
        harvestable: true,
      })
    }

    return resources
  }

  private getResourceName(biome: BiomeType): string {
    const resourceNames = {
      [BiomeType.URBAN]: ["Scrap Metal", "Old Books", "Coins"],
      [BiomeType.FOREST]: ["Oak Wood", "Wild Berries", "Medicinal Herbs"],
      [BiomeType.MOUNTAIN]: ["Iron Ore", "Precious Gems", "Mountain Herbs"],
      [BiomeType.GRASSLAND]: ["Wild Flowers", "Grain", "Clay"],
      [BiomeType.DESERT]: ["Cactus Fruit", "Sand Glass", "Rare Minerals"],
      [BiomeType.COASTAL]: ["Seaweed", "Pearls", "Driftwood"],
    }

    const names = resourceNames[biome] || ["Unknown Resource"]
    return names[Math.floor(Math.random() * names.length)]
  }

  private getResourceType(biome: BiomeType): string {
    const resourceTypes = {
      [BiomeType.URBAN]: ["material", "misc", "gold"],
      [BiomeType.FOREST]: ["wood", "food", "herb"],
      [BiomeType.MOUNTAIN]: ["ore", "gem", "herb"],
      [BiomeType.GRASSLAND]: ["herb", "food", "material"],
      [BiomeType.DESERT]: ["food", "material", "ore"],
      [BiomeType.COASTAL]: ["food", "material", "misc"],
    }

    const types = resourceTypes[biome] || ["misc"]
    return types[Math.floor(Math.random() * types.length)]
  }

  private generateConnectionPosition(size: { width: number; height: number }): Position {
    // Generate connection points at region edges
    const edge = Math.floor(Math.random() * 4) // 0: north, 1: east, 2: south, 3: west

    switch (edge) {
      case 0: // North
        return { x: Math.random() * size.width, y: 0, region: "" }
      case 1: // East
        return { x: size.width, y: Math.random() * size.height, region: "" }
      case 2: // South
        return { x: Math.random() * size.width, y: size.height, region: "" }
      case 3: // West
        return { x: 0, y: Math.random() * size.height, region: "" }
      default:
        return { x: size.width / 2, y: size.height / 2, region: "" }
    }
  }

  private getConnectionType(biome: BiomeType): ConnectionType {
    const connectionTypes = {
      [BiomeType.URBAN]: ConnectionType.ROAD,
      [BiomeType.FOREST]: ConnectionType.ROAD,
      [BiomeType.MOUNTAIN]: ConnectionType.TUNNEL,
      [BiomeType.GRASSLAND]: ConnectionType.ROAD,
      [BiomeType.DESERT]: ConnectionType.ROAD,
      [BiomeType.COASTAL]: ConnectionType.BRIDGE,
    }

    return connectionTypes[biome] || ConnectionType.ROAD
  }

  // Plugin support - allow custom region generation
  registerRegionTemplate(biome: BiomeType, template: any): void {
    this.regionTemplates.set(biome, template)
    console.log(`📝 Registered custom region template for ${biome}`)
  }

  addNameGenerator(biome: BiomeType, names: string[]): void {
    const existing = this.nameGenerators.get(biome) || []
    this.nameGenerators.set(biome, [...existing, ...names])
    console.log(`📝 Added ${names.length} names for ${biome} regions`)
  }
}
