import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"

export interface MentalHealthState {
  stress: number // 0-100
  energy: number // 0-100
  mood: number // -50 to +50
  burnout: number // 0-100
  addiction: {
    alcohol: number // 0-100
    drugs: number // 0-100
    social_media: number // 0-100
  }
  therapy_sessions: number
  last_breakdown: number
  mental_health_events: MentalHealthEvent[]
}

export interface MentalHealthEvent {
  id: string
  type: "breakdown" | "therapy" | "recovery" | "relapse" | "burnout"
  description: string
  timestamp: number
  severity: number // 1-10
  effects: Record<string, number>
}

export class MentalHealthManager extends EventEmitter {
  private gameEngine: GameEngine
  private state: MentalHealthState
  private lastUpdate = 0

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
    this.state = {
      stress: 20,
      energy: 80,
      mood: 0,
      burnout: 0,
      addiction: {
        alcohol: 0,
        drugs: 0,
        social_media: 15,
      },
      therapy_sessions: 0,
      last_breakdown: 0,
      mental_health_events: [],
    }
  }

  async initialize(): Promise<void> {
    console.log("🧠 Initializing Mental Health Manager...")
    this.setupEventListeners()
  }

  private setupEventListeners(): void {
    // Listen for career events that affect mental health
    const careerManager = this.gameEngine.getCareerManager()
    careerManager.on("fameChanged", (data: any) => {
      if (data.fame > 500) {
        this.addStress(5, "Fame pressure")
      }
    })

    careerManager.on("opportunityCompleted", (opportunity: any) => {
      if (opportunity.difficulty === "hard" || opportunity.difficulty === "expert") {
        this.addStress(10, "High-pressure performance")
      } else {
        this.improveEnergy(15, "Successful performance")
      }
    })

    // Listen for time events
    const timeManager = this.gameEngine.getTimeManager()
    timeManager.on("newDay", () => {
      this.dailyMentalHealthUpdate()
    })
  }

  update(deltaTime: number): void {
    const now = Date.now()
    if (now - this.lastUpdate > 60000) {
      // Update every minute
      this.processGradualChanges()
      this.checkForBreakdowns()
      this.lastUpdate = now
    }
  }

  private processGradualChanges(): void {
    // Stress naturally decreases slowly
    if (this.state.stress > 0) {
      this.state.stress = Math.max(0, this.state.stress - 0.5)
    }

    // Energy decreases during active hours
    const timeManager = this.gameEngine.getTimeManager()
    const currentTime = timeManager.getCurrentTime()
    if (currentTime.hour >= 6 && currentTime.hour <= 22) {
      this.state.energy = Math.max(0, this.state.energy - 0.3)
    }

    // Addiction cravings increase over time
    Object.keys(this.state.addiction).forEach((addiction) => {
      const level = this.state.addiction[addiction as keyof typeof this.state.addiction]
      if (level > 20) {
        this.addStress(level * 0.1, `${addiction} cravings`)
      }
    })

    // Burnout accumulates with high stress
    if (this.state.stress > 70) {
      this.state.burnout = Math.min(100, this.state.burnout + 0.5)
    } else if (this.state.burnout > 0) {
      this.state.burnout = Math.max(0, this.state.burnout - 0.2)
    }
  }

  private dailyMentalHealthUpdate(): void {
    // Daily energy restoration (sleep)
    this.state.energy = Math.min(100, this.state.energy + 40)

    // Mood fluctuations
    this.state.mood += (Math.random() - 0.5) * 10

    // Check for random mental health events
    if (Math.random() < 0.05) {
      // 5% chance daily
      this.generateRandomMentalHealthEvent()
    }
  }

  private checkForBreakdowns(): void {
    const breakdownRisk = this.calculateBreakdownRisk()

    if (breakdownRisk > 80 && Math.random() < 0.1) {
      this.triggerBreakdown()
    }
  }

  private calculateBreakdownRisk(): number {
    let risk = 0
    risk += this.state.stress * 0.4
    risk += this.state.burnout * 0.3
    risk += Math.abs(this.state.mood) * 0.2
    risk += (100 - this.state.energy) * 0.1

    // Addiction increases risk
    Object.values(this.state.addiction).forEach((level) => {
      risk += level * 0.1
    })

    return Math.min(100, risk)
  }

  private triggerBreakdown(): void {
    const breakdownTypes = [
      {
        type: "panic_attack",
        description: "You had a panic attack during a performance. The show had to be cancelled.",
        effects: { stress: -30, energy: -40, reputation: -20, fame: -50 },
      },
      {
        type: "public_meltdown",
        description: "You broke down in public. Videos are going viral on social media.",
        effects: { stress: -20, mood: -20, reputation: -30, fame: 100 },
      },
      {
        type: "studio_breakdown",
        description: "You couldn't handle the pressure in the studio and walked out mid-session.",
        effects: { stress: -25, energy: -20, gold: -500 },
      },
    ]

    const breakdown = breakdownTypes[Math.floor(Math.random() * breakdownTypes.length)]

    this.addMentalHealthEvent({
      id: `breakdown_${Date.now()}`,
      type: "breakdown",
      description: breakdown.description,
      timestamp: Date.now(),
      severity: 8,
      effects: breakdown.effects,
    })

    // Apply effects
    Object.entries(breakdown.effects).forEach(([stat, value]) => {
      if (stat === "stress" || stat === "energy" || stat === "mood") {
        this.state[stat as keyof MentalHealthState] = Math.max(
          0,
          Math.min(100, (this.state[stat as keyof MentalHealthState] as number) + value),
        )
      }
    })

    this.state.last_breakdown = Date.now()
    this.emit("breakdown", breakdown)
  }

  private generateRandomMentalHealthEvent(): void {
    const events = [
      {
        type: "inspiration",
        description: "You woke up feeling incredibly creative and motivated!",
        effects: { mood: 15, energy: 10 },
        severity: 3,
      },
      {
        type: "anxiety",
        description: "You're feeling anxious about upcoming performances.",
        effects: { stress: 10, mood: -5 },
        severity: 4,
      },
      {
        type: "social_media_spiral",
        description: "You spent hours reading negative comments online.",
        effects: { stress: 15, mood: -10 },
        severity: 5,
      },
      {
        type: "imposter_syndrome",
        description: "You're doubting whether you deserve your success.",
        effects: { stress: 12, mood: -8 },
        severity: 6,
      },
    ]

    const event = events[Math.floor(Math.random() * events.length)]
    this.addMentalHealthEvent({
      id: `event_${Date.now()}`,
      type: event.type as any,
      description: event.description,
      timestamp: Date.now(),
      severity: event.severity,
      effects: event.effects,
    })

    // Apply effects
    Object.entries(event.effects).forEach(([stat, value]) => {
      if (stat in this.state) {
        this.state[stat as keyof MentalHealthState] = Math.max(
          0,
          Math.min(100, (this.state[stat as keyof MentalHealthState] as number) + value),
        )
      }
    })
  }

  // Public methods
  addStress(amount: number, reason: string): void {
    this.state.stress = Math.min(100, this.state.stress + amount)
    this.emit("stressChanged", { stress: this.state.stress, reason })

    if (this.state.stress > 90) {
      this.emit("highStress", { stress: this.state.stress })
    }
  }

  improveEnergy(amount: number, reason: string): void {
    this.state.energy = Math.min(100, this.state.energy + amount)
    this.emit("energyChanged", { energy: this.state.energy, reason })
  }

  attendTherapy(): boolean {
    const character = this.gameEngine.getCharacterManager().getCharacter()
    const cost = 200

    if (character.gold < cost) {
      return false
    }

    this.gameEngine.getCharacterManager().addGold(-cost)
    this.state.therapy_sessions++
    this.state.stress = Math.max(0, this.state.stress - 20)
    this.state.mood = Math.min(50, this.state.mood + 10)
    this.state.burnout = Math.max(0, this.state.burnout - 15)

    this.addMentalHealthEvent({
      id: `therapy_${Date.now()}`,
      type: "therapy",
      description: "You attended a therapy session and feel much better.",
      timestamp: Date.now(),
      severity: 2,
      effects: { stress: -20, mood: 10, burnout: -15 },
    })

    this.emit("therapyCompleted", { sessions: this.state.therapy_sessions })
    return true
  }

  useSubstance(type: "alcohol" | "drugs", amount: number): void {
    this.state.addiction[type] = Math.min(100, this.state.addiction[type] + amount)

    // Temporary effects
    this.state.stress = Math.max(0, this.state.stress - amount * 2)
    this.state.mood += amount

    // Long-term consequences
    if (this.state.addiction[type] > 50) {
      this.addStress(5, `${type} dependency`)
    }

    this.emit("substanceUse", { type, level: this.state.addiction[type] })

    // Risk of scandal
    if (this.state.addiction[type] > 70 && Math.random() < 0.1) {
      this.triggerAddictionScandal(type)
    }
  }

  private triggerAddictionScandal(type: "alcohol" | "drugs"): void {
    const scandal = {
      type: "addiction_scandal",
      description: `Photos of you using ${type} have leaked to the media. Your reputation is taking a hit.`,
      effects: { reputation: -40, fame: -20, stress: 30 },
    }

    this.addMentalHealthEvent({
      id: `scandal_${Date.now()}`,
      type: "relapse",
      description: scandal.description,
      timestamp: Date.now(),
      severity: 9,
      effects: scandal.effects,
    })

    this.emit("addictionScandal", { type, scandal })
  }

  goToRehab(): boolean {
    const character = this.gameEngine.getCharacterManager().getCharacter()
    const cost = 5000

    if (character.gold < cost) {
      return false
    }

    this.gameEngine.getCharacterManager().addGold(-cost)

    // Reset addictions
    this.state.addiction.alcohol = Math.max(0, this.state.addiction.alcohol - 60)
    this.state.addiction.drugs = Math.max(0, this.state.addiction.drugs - 60)

    // Improve mental health
    this.state.stress = Math.max(0, this.state.stress - 40)
    this.state.burnout = Math.max(0, this.state.burnout - 50)
    this.state.mood = Math.min(50, this.state.mood + 20)

    this.addMentalHealthEvent({
      id: `rehab_${Date.now()}`,
      type: "recovery",
      description: "You completed a rehabilitation program and feel like a new person.",
      timestamp: Date.now(),
      severity: 1,
      effects: { stress: -40, burnout: -50, mood: 20 },
    })

    this.emit("rehabCompleted")
    return true
  }

  private addMentalHealthEvent(event: MentalHealthEvent): void {
    this.state.mental_health_events.unshift(event)

    // Keep only last 20 events
    if (this.state.mental_health_events.length > 20) {
      this.state.mental_health_events = this.state.mental_health_events.slice(0, 20)
    }

    this.emit("mentalHealthEvent", event)
  }

  // Getters
  getMentalHealthState(): MentalHealthState {
    return { ...this.state }
  }

  getStressLevel(): number {
    return this.state.stress
  }

  getEnergyLevel(): number {
    return this.state.energy
  }

  getMood(): number {
    return this.state.mood
  }

  getBurnoutLevel(): number {
    return this.state.burnout
  }

  getBreakdownRisk(): number {
    return this.calculateBreakdownRisk()
  }

  isAddicted(type: "alcohol" | "drugs" | "social_media"): boolean {
    return this.state.addiction[type] > 50
  }
}
