import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"

export interface Location {
  id: string
  name: string
  type: "home" | "studio" | "venue" | "store" | "social" | "business" | "health"
  description: string
  activities: Activity[]
  npcs: string[] // NPC IDs present at this location
  requirements?: {
    fame?: number
    gold?: number
    time_of_day?: string[]
    reputation?: number
  }
  mood_modifier: number
  unlocked: boolean
  visit_count: number
}

export interface Activity {
  id: string
  name: string
  description: string
  type: "work" | "social" | "health" | "shopping" | "entertainment"
  duration: number // minutes
  cost?: number
  requirements?: Record<string, number>
  effects: ActivityEffect[]
  cooldown?: number // minutes before can do again
  last_used?: number
}

export interface ActivityEffect {
  type: "stat" | "skill" | "item" | "relationship" | "mental_health"
  target: string
  value: number
  chance?: number // 0-1, probability of effect occurring
}

export class LocationManager extends EventEmitter {
  private gameEngine: GameEngine
  private locations: Map<string, Location> = new Map()
  private currentLocation = "apartment"
  private travelCost = 10

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  async initialize(): Promise<void> {
    console.log("🏙️ Initializing Location Manager...")
    this.createDefaultLocations()
    this.setupTimeBasedEvents()
  }

  private createDefaultLocations(): void {
    const defaultLocations: Location[] = [
      {
        id: "apartment",
        name: "Your Apartment",
        type: "home",
        description: "A small but cozy apartment where you can rest and practice.",
        activities: [
          {
            id: "sleep",
            name: "Sleep",
            description: "Get a good night's rest to restore energy.",
            type: "health",
            duration: 480, // 8 hours
            effects: [
              { type: "mental_health", target: "energy", value: 80 },
              { type: "mental_health", target: "stress", value: -20 },
            ],
          },
          {
            id: "practice_guitar",
            name: "Practice Guitar",
            description: "Practice your guitar skills at home.",
            type: "work",
            duration: 60,
            effects: [
              { type: "skill", target: "music_performance", value: 5 },
              { type: "mental_health", target: "stress", value: -5 },
            ],
          },
          {
            id: "write_songs",
            name: "Write Songs",
            description: "Work on new song ideas and lyrics.",
            type: "work",
            duration: 90,
            effects: [
              { type: "skill", target: "composition", value: 8 },
              { type: "mental_health", target: "mood", value: 5 },
            ],
          },
        ],
        npcs: [],
        mood_modifier: 5,
        unlocked: true,
        visit_count: 0,
      },
      {
        id: "downtown_studio",
        name: "Downtown Recording Studio",
        type: "studio",
        description: "A professional recording studio with high-end equipment.",
        activities: [
          {
            id: "record_demo",
            name: "Record Demo",
            description: "Record a professional demo track.",
            type: "work",
            duration: 180,
            cost: 300,
            effects: [
              { type: "item", target: "demo_track", value: 1 },
              { type: "skill", target: "recording", value: 10 },
              { type: "stat", target: "fame", value: 20 },
            ],
            cooldown: 1440, // Once per day
          },
          {
            id: "collaborate",
            name: "Collaborate with Other Artists",
            description: "Work with other musicians in the studio.",
            type: "social",
            duration: 120,
            cost: 150,
            effects: [
              { type: "skill", target: "collaboration", value: 8 },
              { type: "relationship", target: "random_artist", value: 10 },
              { type: "stat", target: "fame", value: 5, chance: 0.3 },
            ],
          },
        ],
        npcs: ["producer_mike", "studio_engineer_alex"],
        requirements: { fame: 50 },
        mood_modifier: 10,
        unlocked: false,
        visit_count: 0,
      },
      {
        id: "the_blue_note",
        name: "The Blue Note",
        type: "venue",
        description: "A popular local music venue where many artists got their start.",
        activities: [
          {
            id: "open_mic",
            name: "Open Mic Night",
            description: "Perform at the weekly open mic night.",
            type: "work",
            duration: 30,
            effects: [
              { type: "stat", target: "fame", value: 10 },
              { type: "skill", target: "stage_presence", value: 8 },
              { type: "stat", target: "gold", value: 50, chance: 0.7 },
            ],
            cooldown: 10080, // Once per week
          },
          {
            id: "network",
            name: "Network with Musicians",
            description: "Meet other musicians and industry people.",
            type: "social",
            duration: 60,
            cost: 25, // Drinks
            effects: [
              { type: "skill", target: "networking", value: 5 },
              { type: "relationship", target: "random_musician", value: 8 },
              { type: "mental_health", target: "mood", value: 3 },
            ],
          },
        ],
        npcs: ["venue_owner_frank", "bartender_jenny"],
        mood_modifier: 8,
        unlocked: true,
        visit_count: 0,
      },
      {
        id: "music_store",
        name: "Melody Music Store",
        type: "store",
        description: "A well-stocked music store with instruments and equipment.",
        activities: [
          {
            id: "buy_guitar",
            name: "Buy Better Guitar",
            description: "Upgrade your guitar for better sound quality.",
            type: "shopping",
            duration: 30,
            cost: 800,
            effects: [
              { type: "item", target: "professional_guitar", value: 1 },
              { type: "skill", target: "music_performance", value: 5 },
            ],
          },
          {
            id: "buy_equipment",
            name: "Buy Recording Equipment",
            description: "Purchase home recording gear.",
            type: "shopping",
            duration: 45,
            cost: 1200,
            effects: [
              { type: "item", target: "home_studio", value: 1 },
              { type: "skill", target: "recording", value: 10 },
            ],
          },
        ],
        npcs: ["store_owner_pete"],
        mood_modifier: 2,
        unlocked: true,
        visit_count: 0,
      },
      {
        id: "therapy_office",
        name: "Dr. Martinez's Office",
        type: "health",
        description: "A professional therapy practice specializing in entertainment industry stress.",
        activities: [
          {
            id: "therapy_session",
            name: "Therapy Session",
            description: "Work through stress and mental health challenges.",
            type: "health",
            duration: 60,
            cost: 200,
            effects: [
              { type: "mental_health", target: "stress", value: -25 },
              { type: "mental_health", target: "mood", value: 10 },
              { type: "mental_health", target: "burnout", value: -15 },
            ],
            cooldown: 1440, // Once per day
          },
        ],
        npcs: ["therapist_martinez"],
        requirements: { fame: 100 }, // Unlocked when you have some fame/stress
        mood_modifier: -5, // Initially uncomfortable
        unlocked: false,
        visit_count: 0,
      },
      {
        id: "trendy_cafe",
        name: "The Grind Café",
        type: "social",
        description: "A hip café where creative types gather to work and socialize.",
        activities: [
          {
            id: "people_watch",
            name: "People Watch & Get Inspired",
            description: "Observe the crowd and find inspiration for new songs.",
            type: "entertainment",
            duration: 45,
            cost: 15,
            effects: [
              { type: "skill", target: "composition", value: 3 },
              { type: "mental_health", target: "mood", value: 5 },
              { type: "mental_health", target: "stress", value: -3 },
            ],
          },
          {
            id: "acoustic_set",
            name: "Impromptu Acoustic Set",
            description: "Play a few songs for the café crowd.",
            type: "work",
            duration: 20,
            effects: [
              { type: "stat", target: "fame", value: 5 },
              { type: "skill", target: "stage_presence", value: 3 },
              { type: "stat", target: "gold", value: 30, chance: 0.5 },
            ],
            requirements: { music_performance: 20 },
          },
        ],
        npcs: ["barista_sam", "regular_customer_maya"],
        mood_modifier: 3,
        unlocked: true,
        visit_count: 0,
      },
      {
        id: "record_label_office",
        name: "Stellar Records",
        type: "business",
        description: "A major record label office where dreams are made or broken.",
        activities: [
          {
            id: "pitch_demo",
            name: "Pitch Your Demo",
            description: "Present your music to A&R representatives.",
            type: "work",
            duration: 60,
            requirements: { demo_track: 1, fame: 200 },
            effects: [
              { type: "stat", target: "fame", value: 50, chance: 0.4 },
              { type: "relationship", target: "record_exec_sarah", value: 15, chance: 0.4 },
              { type: "mental_health", target: "stress", value: 20 },
            ],
            cooldown: 4320, // Once every 3 days
          },
        ],
        npcs: ["record_exec_sarah", "ar_rep_david"],
        requirements: { fame: 150, reputation: 60 },
        mood_modifier: -10, // Intimidating
        unlocked: false,
        visit_count: 0,
      },
    ]

    defaultLocations.forEach((location) => {
      this.locations.set(location.id, location)
    })
  }

  private setupTimeBasedEvents(): void {
    const timeManager = this.gameEngine.getTimeManager()

    timeManager.on("timeOfDayChanged", (timeOfDay: string) => {
      this.updateLocationAvailability(timeOfDay)
    })
  }

  private updateLocationAvailability(timeOfDay: string): void {
    // Some locations have time restrictions
    this.locations.forEach((location) => {
      if (location.requirements?.time_of_day) {
        const wasUnlocked = location.unlocked
        location.unlocked = location.requirements.time_of_day.includes(timeOfDay)

        if (wasUnlocked !== location.unlocked) {
          this.emit("locationAvailabilityChanged", { location, available: location.unlocked })
        }
      }
    })
  }

  // Public API
  getCurrentLocation(): Location | undefined {
    return this.locations.get(this.currentLocation)
  }

  getAllLocations(): Location[] {
    return Array.from(this.locations.values())
  }

  getAvailableLocations(): Location[] {
    return Array.from(this.locations.values()).filter((loc) => this.isLocationUnlocked(loc))
  }

  private isLocationUnlocked(location: Location): boolean {
    if (!location.requirements) return location.unlocked

    const character = this.gameEngine.getCharacterManager().getCharacter()
    const careerManager = this.gameEngine.getCareerManager()

    if (location.requirements.fame && careerManager.getFame() < location.requirements.fame) {
      return false
    }

    if (location.requirements.gold && character.gold < location.requirements.gold) {
      return false
    }

    if (location.requirements.reputation && character.reputation < location.requirements.reputation) {
      return false
    }

    return location.unlocked
  }

  travelTo(locationId: string): boolean {
    const location = this.locations.get(locationId)
    if (!location || !this.isLocationUnlocked(location)) {
      return false
    }

    const character = this.gameEngine.getCharacterManager().getCharacter()
    if (character.gold < this.travelCost && locationId !== this.currentLocation) {
      this.emit("travelFailed", { reason: "insufficient_funds", cost: this.travelCost })
      return false
    }

    // Deduct travel cost
    if (locationId !== this.currentLocation) {
      this.gameEngine.getCharacterManager().addGold(-this.travelCost)
    }

    this.currentLocation = locationId
    location.visit_count++

    // Apply mood modifier
    const mentalHealthManager = this.gameEngine.getMentalHealthManager()
    if (location.mood_modifier !== 0) {
      mentalHealthManager.addMood(location.mood_modifier, `Visited ${location.name}`)
    }

    this.emit("locationChanged", { location, previousLocation: this.currentLocation })
    return true
  }

  performActivity(activityId: string): boolean {
    const currentLocation = this.getCurrentLocation()
    if (!currentLocation) return false

    const activity = currentLocation.activities.find((a) => a.id === activityId)
    if (!activity) return false

    // Check cooldown
    if (activity.cooldown && activity.last_used) {
      const timeSinceLastUse = Date.now() - activity.last_used
      if (timeSinceLastUse < activity.cooldown * 60 * 1000) {
        this.emit("activityFailed", { reason: "cooldown", activity })
        return false
      }
    }

    // Check requirements
    if (activity.requirements) {
      const character = this.gameEngine.getCharacterManager().getCharacter()
      for (const [requirement, value] of Object.entries(activity.requirements)) {
        if (requirement === "gold" && character.gold < value) {
          this.emit("activityFailed", { reason: "insufficient_funds", activity })
          return false
        }
        if (character.skills[requirement] && character.skills[requirement] < value) {
          this.emit("activityFailed", { reason: "insufficient_skill", activity, skill: requirement })
          return false
        }
      }
    }

    // Check cost
    if (activity.cost) {
      const character = this.gameEngine.getCharacterManager().getCharacter()
      if (character.gold < activity.cost) {
        this.emit("activityFailed", { reason: "insufficient_funds", activity })
        return false
      }
      this.gameEngine.getCharacterManager().addGold(-activity.cost)
    }

    // Perform activity
    this.executeActivity(activity)
    activity.last_used = Date.now()

    this.emit("activityCompleted", { activity, location: currentLocation })
    return true
  }

  private executeActivity(activity: Activity): void {
    const characterManager = this.gameEngine.getCharacterManager()
    const mentalHealthManager = this.gameEngine.getMentalHealthManager()
    const inventoryManager = this.gameEngine.getInventoryManager()

    activity.effects.forEach((effect) => {
      // Check if effect occurs (based on chance)
      if (effect.chance && Math.random() > effect.chance) {
        return
      }

      switch (effect.type) {
        case "stat":
          if (effect.target === "gold") {
            characterManager.addGold(effect.value)
          } else if (effect.target === "fame") {
            this.gameEngine.getCareerManager().addFame(effect.value)
          }
          break

        case "skill":
          characterManager.addSkillExperience(effect.target, effect.value)
          break

        case "mental_health":
          if (effect.target === "stress") {
            mentalHealthManager.addStress(effect.value, `Activity: ${activity.name}`)
          } else if (effect.target === "energy") {
            mentalHealthManager.improveEnergy(effect.value, `Activity: ${activity.name}`)
          } else if (effect.target === "mood") {
            mentalHealthManager.addMood(effect.value, `Activity: ${activity.name}`)
          }
          break

        case "item":
          // Create and add item
          const item = {
            id: effect.target,
            name: effect.target.replace("_", " "),
            description: `Obtained from ${activity.name}`,
            type: "misc" as const,
            rarity: "common" as const,
            value: 100,
            weight: 1,
            stackable: false,
            maxStack: 1,
            properties: {},
          }
          inventoryManager.addItem(item, effect.value)
          break

        case "relationship":
          // Handle NPC relationship changes
          this.emit("relationshipChange", { npcId: effect.target, change: effect.value })
          break
      }
    })
  }

  unlockLocation(locationId: string): void {
    const location = this.locations.get(locationId)
    if (location) {
      location.unlocked = true
      this.emit("locationUnlocked", location)
    }
  }

  getLocationActivities(locationId: string): Activity[] {
    const location = this.locations.get(locationId)
    return location ? location.activities : []
  }

  getCurrentLocationId(): string {
    return this.currentLocation
  }
}
