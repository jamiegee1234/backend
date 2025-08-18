import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"
import type { CareerEvent, CareerOpportunity, FameLevel, SocialMediaPost } from "./CareerTypes"

export class CareerManager extends EventEmitter {
  private gameEngine: GameEngine
  private currentFame = 0
  private fameLevel: FameLevel = "unknown"
  private socialMediaFollowers = 100
  private activeOpportunities: CareerOpportunity[] = []
  private careerEvents: CareerEvent[] = []
  private socialMediaPosts: SocialMediaPost[] = []
  private lastEventCheck = 0

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
  }

  async initialize(): Promise<void> {
    console.log("🎵 Initializing Career Manager...")
    this.generateInitialOpportunities()
    this.scheduleRandomEvents()
  }

  update(deltaTime: number): void {
    const now = Date.now()

    // Check for new career events every 30 seconds
    if (now - this.lastEventCheck > 30000) {
      this.checkForRandomEvents()
      this.updateOpportunities()
      this.lastEventCheck = now
    }

    // Update fame decay
    this.updateFameDecay(deltaTime)
  }

  private generateInitialOpportunities(): void {
    const opportunities: CareerOpportunity[] = [
      {
        id: "open_mic_night",
        title: "Open Mic Night at The Blue Note",
        description: "Perform at a local venue's open mic night. Low pay but good exposure.",
        type: "performance",
        requirements: {
          minFame: 0,
          skills: { music_performance: 10 },
        },
        rewards: {
          fame: 5,
          gold: 25,
          experience: 50,
        },
        deadline: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
        difficulty: "easy",
        available: true,
      },
      {
        id: "street_performance",
        title: "Busking Downtown",
        description: "Set up on a busy street corner and play for tips.",
        type: "performance",
        requirements: {
          minFame: 0,
          skills: { music_performance: 5 },
        },
        rewards: {
          fame: 2,
          gold: 15,
          experience: 25,
        },
        deadline: Date.now() + 24 * 60 * 60 * 1000, // 1 day
        difficulty: "easy",
        available: true,
      },
      {
        id: "demo_recording",
        title: "Record a Demo",
        description: "Book studio time to record a professional demo.",
        type: "recording",
        requirements: {
          minFame: 10,
          skills: { composition: 20 },
          gold: 200,
        },
        rewards: {
          fame: 15,
          experience: 100,
          items: ["demo_cd"],
        },
        deadline: Date.now() + 14 * 24 * 60 * 60 * 1000, // 14 days
        difficulty: "medium",
        available: false,
      },
    ]

    this.activeOpportunities = opportunities
  }

  private checkForRandomEvents(): void {
    const character = this.gameEngine.getCharacterManager().getCharacter()
    const random = Math.random()

    // Fame-based event chances
    const eventChance = 0.1 + (this.currentFame / 1000) * 0.3

    if (random < eventChance) {
      this.generateRandomEvent()
    }

    // Social media events
    if (random < 0.2) {
      this.generateSocialMediaEvent()
    }
  }

  private generateRandomEvent(): void {
    const events = [
      {
        type: "scandal",
        title: "Paparazzi Photo",
        description: "A photographer caught you in an embarrassing moment. Your reputation takes a hit.",
        effects: { fame: -10, reputation: -5 },
      },
      {
        type: "opportunity",
        title: "Industry Contact",
        description: "Someone important heard your music and wants to meet.",
        effects: { fame: 5, networking: 10 },
      },
      {
        type: "inspiration",
        title: "Creative Breakthrough",
        description: "You had a moment of pure inspiration and wrote an amazing song.",
        effects: { composition: 15, experience: 50 },
      },
      {
        type: "equipment",
        title: "Gear Malfunction",
        description: "Your equipment broke down during a performance. Time to upgrade.",
        effects: { gold: -100, reputation: -3 },
      },
    ]

    const event = events[Math.floor(Math.random() * events.length)]
    this.addCareerEvent(event as CareerEvent)
  }

  private generateSocialMediaEvent(): void {
    const posts = [
      {
        type: "music_snippet",
        content: "Just dropped a 30-second preview of my new track! What do you think? 🎵",
        engagement: Math.floor(Math.random() * 100) + 50,
        sentiment: 0.7,
      },
      {
        type: "behind_scenes",
        content: "Late night studio session vibes ✨ The grind never stops!",
        engagement: Math.floor(Math.random() * 80) + 30,
        sentiment: 0.8,
      },
      {
        type: "personal",
        content: "Coffee and creativity go hand in hand ☕ What fuels your passion?",
        engagement: Math.floor(Math.random() * 60) + 20,
        sentiment: 0.6,
      },
    ]

    const post = posts[Math.floor(Math.random() * posts.length)]
    this.addSocialMediaPost({
      id: `post_${Date.now()}`,
      timestamp: Date.now(),
      ...post,
    } as SocialMediaPost)
  }

  acceptOpportunity(opportunityId: string): boolean {
    const opportunity = this.activeOpportunities.find((op) => op.id === opportunityId)
    if (!opportunity || !opportunity.available) {
      return false
    }

    // Check requirements
    const character = this.gameEngine.getCharacterManager().getCharacter()

    if (opportunity.requirements.minFame && this.currentFame < opportunity.requirements.minFame) {
      this.emit("opportunityFailed", { reason: "Not famous enough", opportunity })
      return false
    }

    if (opportunity.requirements.gold && character.stats.gold < opportunity.requirements.gold) {
      this.emit("opportunityFailed", { reason: "Not enough money", opportunity })
      return false
    }

    if (opportunity.requirements.skills) {
      for (const [skill, level] of Object.entries(opportunity.requirements.skills)) {
        if ((character.skills[skill] || 0) < level) {
          this.emit("opportunityFailed", { reason: `${skill} skill too low`, opportunity })
          return false
        }
      }
    }

    // Execute opportunity
    this.executeOpportunity(opportunity)
    opportunity.available = false

    return true
  }

  private executeOpportunity(opportunity: CareerOpportunity): void {
    const character = this.gameEngine.getCharacterManager()

    // Apply rewards
    if (opportunity.rewards.fame) {
      this.addFame(opportunity.rewards.fame)
    }

    if (opportunity.rewards.gold) {
      character.addGold(opportunity.rewards.gold)
    }

    if (opportunity.rewards.experience) {
      character.addExperience(opportunity.rewards.experience)
    }

    if (opportunity.rewards.items) {
      const inventory = this.gameEngine.getInventoryManager()
      opportunity.rewards.items.forEach((itemId) => {
        // Create and add item (simplified)
        const item = {
          id: itemId,
          name: itemId.replace("_", " "),
          description: `Reward from ${opportunity.title}`,
          type: "misc" as const,
          rarity: "common" as const,
          value: 50,
          weight: 1,
          stackable: false,
          maxStack: 1,
          properties: {},
        }
        inventory.addItem(item, 1)
      })
    }

    // Add career event
    this.addCareerEvent({
      id: `completed_${opportunity.id}`,
      type: "success",
      title: `Completed: ${opportunity.title}`,
      description: `Successfully completed ${opportunity.title}`,
      timestamp: Date.now(),
      effects: opportunity.rewards,
    })

    this.emit("opportunityCompleted", opportunity)
  }

  private addFame(amount: number): void {
    this.currentFame = Math.max(0, this.currentFame + amount)
    this.updateFameLevel()

    if (amount > 0) {
      this.socialMediaFollowers += Math.floor(amount * 10 * (1 + Math.random()))
    }

    this.emit("fameChanged", { fame: this.currentFame, level: this.fameLevel })
  }

  private updateFameLevel(): void {
    const oldLevel = this.fameLevel

    if (this.currentFame < 50) {
      this.fameLevel = "unknown"
    } else if (this.currentFame < 200) {
      this.fameLevel = "local"
    } else if (this.currentFame < 500) {
      this.fameLevel = "regional"
    } else if (this.currentFame < 1000) {
      this.fameLevel = "national"
    } else {
      this.fameLevel = "international"
    }

    if (oldLevel !== this.fameLevel) {
      this.emit("fameLevelUp", { oldLevel, newLevel: this.fameLevel })
      this.unlockNewOpportunities()
    }
  }

  private unlockNewOpportunities(): void {
    // Unlock opportunities based on fame level
    this.activeOpportunities.forEach((opportunity) => {
      if (!opportunity.available && this.currentFame >= (opportunity.requirements.minFame || 0)) {
        opportunity.available = true
        this.emit("opportunityUnlocked", opportunity)
      }
    })
  }

  private updateFameDecay(deltaTime: number): void {
    // Fame slowly decays over time if not maintained
    const decayRate = 0.1 / (24 * 60 * 60 * 1000) // 0.1 fame per day
    const decay = decayRate * deltaTime

    if (this.currentFame > 0) {
      this.currentFame = Math.max(0, this.currentFame - decay)
      this.updateFameLevel()
    }
  }

  private updateOpportunities(): void {
    const now = Date.now()

    // Remove expired opportunities
    this.activeOpportunities = this.activeOpportunities.filter((op) => {
      if (op.deadline && now > op.deadline) {
        this.emit("opportunityExpired", op)
        return false
      }
      return true
    })

    // Add new opportunities based on current state
    if (this.activeOpportunities.length < 5) {
      this.generateNewOpportunities()
    }
  }

  private generateNewOpportunities(): void {
    const newOpportunities = [
      {
        id: `gig_${Date.now()}`,
        title: "Local Venue Gig",
        description: "Play a set at a local music venue.",
        type: "performance" as const,
        requirements: {
          minFame: Math.max(20, this.currentFame - 50),
          skills: { music_performance: 25 },
        },
        rewards: {
          fame: 8 + Math.floor(Math.random() * 5),
          gold: 75 + Math.floor(Math.random() * 50),
          experience: 80,
        },
        deadline: Date.now() + (3 + Math.floor(Math.random() * 4)) * 24 * 60 * 60 * 1000,
        difficulty: "medium" as const,
        available: true,
      },
    ]

    this.activeOpportunities.push(...newOpportunities)
  }

  private addCareerEvent(event: CareerEvent): void {
    this.careerEvents.unshift(event)

    // Keep only last 50 events
    if (this.careerEvents.length > 50) {
      this.careerEvents = this.careerEvents.slice(0, 50)
    }

    this.emit("careerEvent", event)
  }

  private addSocialMediaPost(post: SocialMediaPost): void {
    this.socialMediaPosts.unshift(post)

    // Keep only last 20 posts
    if (this.socialMediaPosts.length > 20) {
      this.socialMediaPosts = this.socialMediaPosts.slice(0, 20)
    }

    // Update followers based on engagement
    const followerGain = Math.floor(post.engagement * post.sentiment * 0.1)
    this.socialMediaFollowers += followerGain

    this.emit("socialMediaPost", post)
  }

  // Public API
  getFame(): number {
    return this.currentFame
  }

  getFameLevel(): FameLevel {
    return this.fameLevel
  }

  getFollowers(): number {
    return this.socialMediaFollowers
  }

  getActiveOpportunities(): CareerOpportunity[] {
    return [...this.activeOpportunities]
  }

  getCareerEvents(): CareerEvent[] {
    return [...this.careerEvents]
  }

  getSocialMediaPosts(): SocialMediaPost[] {
    return [...this.socialMediaPosts]
  }

  createSocialMediaPost(content: string, type: string): void {
    const engagement = Math.floor(Math.random() * this.socialMediaFollowers * 0.1) + 10
    const sentiment = 0.5 + Math.random() * 0.4 // 0.5 to 0.9

    this.addSocialMediaPost({
      id: `post_${Date.now()}`,
      type,
      content,
      timestamp: Date.now(),
      engagement,
      sentiment,
    })
  }

  private scheduleRandomEvents(): void {
    // Schedule periodic random events
    setInterval(() => {
      if (Math.random() < 0.3) {
        this.checkForRandomEvents()
      }
    }, 60000) // Check every minute
  }
}
