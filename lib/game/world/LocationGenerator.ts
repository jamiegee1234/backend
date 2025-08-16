import { type Location, LocationType, type Position, type Region, BiomeType } from "../types/GameTypes"

export class LocationGenerator {
  private locationTemplates: Map<LocationType, any> = new Map()
  private biomeLocationTypes: Map<BiomeType, LocationType[]> = new Map()

  async initialize(): Promise<void> {
    console.log("🏢 Initializing Location Generator...")

    this.initializeLocationTemplates()
    this.initializeBiomeLocationTypes()

    console.log("✅ Location Generator initialized")
  }

  async generateLocationsForRegion(region: Region): Promise<Location[]> {
    const locations: Location[] = []
    const template = this.getRegionTemplate(region.biome)
    const locationCount = Math.floor((region.size.width * region.size.height * template.locationDensity) / 2000)

    // Always add at least one major location per region
    const majorLocation = this.generateMajorLocation(region)
    locations.push(majorLocation)

    // Generate additional locations
    for (let i = 0; i < locationCount; i++) {
      const location = this.generateRandomLocation(region)
      locations.push(location)
    }

    console.log(`🏗️ Generated ${locations.length} locations for ${region.name}`)
    return locations
  }

  private generateMajorLocation(region: Region): Location {
    const majorTypes = this.getMajorLocationTypes(region.biome)
    const locationType = majorTypes[Math.floor(Math.random() * majorTypes.length)]

    return this.createLocation(
      `${region.id}_major_${locationType}`,
      this.generateLocationName(locationType, region.biome),
      locationType,
      {
        x: region.size.width / 2 + (Math.random() - 0.5) * 50,
        y: region.size.height / 2 + (Math.random() - 0.5) * 50,
        region: region.id,
      },
      true, // Major locations are always important
    )
  }

  private generateRandomLocation(region: Region): Location {
    const availableTypes = this.biomeLocationTypes.get(region.biome) || [LocationType.LANDMARK]
    const locationType = availableTypes[Math.floor(Math.random() * availableTypes.length)]

    return this.createLocation(
      `${region.id}_${locationType}_${Date.now()}_${Math.random()}`,
      this.generateLocationName(locationType, region.biome),
      locationType,
      {
        x: Math.random() * region.size.width,
        y: Math.random() * region.size.height,
        region: region.id,
      },
    )
  }

  private createLocation(
    id: string,
    name: string,
    type: LocationType,
    position: Position,
    isImportant = false,
  ): Location {
    const template = this.locationTemplates.get(type)!

    return {
      id,
      name,
      description: this.generateLocationDescription(name, type),
      type,
      position,
      discovered: isImportant, // Major locations start discovered
      interactable: template.interactable,
      npcs: [],
      items: [],
      quests: [],
    }
  }

  private initializeLocationTemplates(): void {
    this.locationTemplates.set(LocationType.TOWN, {
      interactable: true,
      hasNPCs: true,
      hasShops: true,
      hasQuests: true,
      importance: "high",
    })

    this.locationTemplates.set(LocationType.SHOP, {
      interactable: true,
      hasNPCs: true,
      hasShops: true,
      hasQuests: false,
      importance: "medium",
    })

    this.locationTemplates.set(LocationType.INN, {
      interactable: true,
      hasNPCs: true,
      hasShops: false,
      hasQuests: true,
      importance: "medium",
    })

    this.locationTemplates.set(LocationType.DUNGEON, {
      interactable: true,
      hasNPCs: false,
      hasShops: false,
      hasQuests: true,
      importance: "high",
    })

    this.locationTemplates.set(LocationType.LANDMARK, {
      interactable: true,
      hasNPCs: false,
      hasShops: false,
      hasQuests: false,
      importance: "low",
    })

    this.locationTemplates.set(LocationType.TEMPLE, {
      interactable: true,
      hasNPCs: true,
      hasShops: false,
      hasQuests: true,
      importance: "medium",
    })

    this.locationTemplates.set(LocationType.RUINS, {
      interactable: true,
      hasNPCs: false,
      hasShops: false,
      hasQuests: true,
      importance: "medium",
    })

    this.locationTemplates.set(LocationType.CAVE, {
      interactable: true,
      hasNPCs: false,
      hasShops: false,
      hasQuests: false,
      importance: "low",
    })
  }

  private initializeBiomeLocationTypes(): void {
    this.biomeLocationTypes.set(BiomeType.URBAN, [
      LocationType.TOWN,
      LocationType.SHOP,
      LocationType.INN,
      LocationType.TEMPLE,
    ])

    this.biomeLocationTypes.set(BiomeType.FOREST, [
      LocationType.LANDMARK,
      LocationType.RUINS,
      LocationType.CAVE,
      LocationType.TEMPLE,
    ])

    this.biomeLocationTypes.set(BiomeType.MOUNTAIN, [
      LocationType.CAVE,
      LocationType.RUINS,
      LocationType.LANDMARK,
      LocationType.DUNGEON,
    ])

    this.biomeLocationTypes.set(BiomeType.GRASSLAND, [LocationType.LANDMARK, LocationType.RUINS, LocationType.INN])

    this.biomeLocationTypes.set(BiomeType.DESERT, [LocationType.RUINS, LocationType.LANDMARK, LocationType.CAVE])

    this.biomeLocationTypes.set(BiomeType.COASTAL, [
      LocationType.TOWN,
      LocationType.SHOP,
      LocationType.INN,
      LocationType.LANDMARK,
    ])
  }

  private getMajorLocationTypes(biome: BiomeType): LocationType[] {
    const majorTypes = {
      [BiomeType.URBAN]: [LocationType.TOWN],
      [BiomeType.FOREST]: [LocationType.TEMPLE, LocationType.RUINS],
      [BiomeType.MOUNTAIN]: [LocationType.DUNGEON, LocationType.RUINS],
      [BiomeType.GRASSLAND]: [LocationType.INN, LocationType.LANDMARK],
      [BiomeType.DESERT]: [LocationType.RUINS, LocationType.LANDMARK],
      [BiomeType.COASTAL]: [LocationType.TOWN, LocationType.INN],
    }

    return majorTypes[biome] || [LocationType.LANDMARK]
  }

  private generateLocationName(type: LocationType, biome: BiomeType): string {
    const nameTemplates = {
      [LocationType.TOWN]: ["Aberdeen", "Millbrook", "Riverside", "Fairhaven", "Goldenvale"],
      [LocationType.SHOP]: ["The Trading Post", "Merchant's Corner", "Goods & Wares", "The Market"],
      [LocationType.INN]: ["The Prancing Pony", "Traveler's Rest", "The Golden Hearth", "Wayside Inn"],
      [LocationType.DUNGEON]: ["Dark Caverns", "Forgotten Depths", "Shadow Halls", "Ancient Tomb"],
      [LocationType.LANDMARK]: ["Standing Stones", "Old Oak Tree", "Windmill Hill", "Crystal Lake"],
      [LocationType.TEMPLE]: ["Temple of Light", "Sacred Grove", "Holy Shrine", "Ancient Altar"],
      [LocationType.RUINS]: ["Forgotten Ruins", "Ancient Stones", "Lost City", "Crumbling Tower"],
      [LocationType.CAVE]: ["Whispering Cave", "Crystal Cavern", "Deep Hollow", "Echo Chamber"],
    }

    const names = nameTemplates[type] || ["Unknown Location"]
    return names[Math.floor(Math.random() * names.length)]
  }

  private generateLocationDescription(name: string, type: LocationType): string {
    const descriptions = {
      [LocationType.TOWN]: `The ${type} of ${name} bustles with activity as merchants hawk their wares and citizens go about their daily business.`,
      [LocationType.SHOP]: `${name} offers a variety of goods for the discerning traveler, with shelves lined with useful items and curiosities.`,
      [LocationType.INN]: `${name} provides warm beds and hot meals for weary travelers, with a cozy common room where stories are shared.`,
      [LocationType.DUNGEON]: `${name} looms ominously, its dark passages hiding both treasure and danger for those brave enough to explore.`,
      [LocationType.LANDMARK]: `${name} stands as a notable feature of the landscape, marking this place in the memory of all who pass by.`,
      [LocationType.TEMPLE]: `${name} is a place of worship and contemplation, where the faithful come to seek guidance and peace.`,
      [LocationType.RUINS]: `${name} are the remnants of a bygone era, their crumbling stones holding secrets of the past.`,
      [LocationType.CAVE]: `${name} opens into the earth like a mouth, its depths unknown and potentially treacherous.`,
    }

    return descriptions[type] || `${name} is a place of interest that awaits exploration.`
  }

  private getRegionTemplate(biome: BiomeType): any {
    // This should match the templates from RegionGenerator
    const templates = {
      [BiomeType.URBAN]: { locationDensity: 0.8 },
      [BiomeType.FOREST]: { locationDensity: 0.4 },
      [BiomeType.MOUNTAIN]: { locationDensity: 0.3 },
      [BiomeType.GRASSLAND]: { locationDensity: 0.5 },
      [BiomeType.DESERT]: { locationDensity: 0.2 },
      [BiomeType.COASTAL]: { locationDensity: 0.6 },
    }

    return templates[biome] || { locationDensity: 0.4 }
  }

  // Plugin support methods
  registerLocationTemplate(type: LocationType, template: any): void {
    this.locationTemplates.set(type, template)
    console.log(`📝 Registered custom location template for ${type}`)
  }

  addLocationTypeToBiome(biome: BiomeType, locationType: LocationType): void {
    const existing = this.biomeLocationTypes.get(biome) || []
    if (!existing.includes(locationType)) {
      existing.push(locationType)
      this.biomeLocationTypes.set(biome, existing)
      console.log(`➕ Added ${locationType} to ${biome} biome`)
    }
  }

  // Generate custom location for plugins
  async generateCustomLocation(
    regionId: string,
    type: LocationType,
    position: Position,
    customProperties: any = {},
  ): Promise<Location> {
    const location = this.createLocation(
      `custom_${regionId}_${type}_${Date.now()}`,
      customProperties.name || this.generateLocationName(type, BiomeType.GRASSLAND),
      type,
      position,
    )

    // Apply custom properties
    Object.assign(location, customProperties)

    return location
  }
}
