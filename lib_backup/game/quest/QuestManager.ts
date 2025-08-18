import { EventEmitter } from 'events'
import type { Quest, QuestObjective, Reward, QuestRequirements } from "../types/GameTypes"

export class QuestManager extends EventEmitter {
  private quests: Quest[] = []
  private activeQuests: Quest[] = []

  constructor() {
    super()
    this.initializeStarterQuests()
  }

  /**
   * Initializes the QuestManager.
   * If a saved state is provided we restore from it, otherwise we ensure
   * the starter quests are present. The method is `async` so it can
   * accommodate future I/O (e.g. loading from a DB or file).
   */
  async initialize(savedState?: any): Promise<void> {
    if (savedState) {
      this.deserialize(savedState)
    } else if (this.quests.length === 0) {
      this.initializeStarterQuests()
    }
  }

  private initializeStarterQuests(): void {
    const welcomeQuest: Quest = {
      id: "welcome-quest",
      title: "Welcome to Aberdeen",
      description: "Get familiar with your new life in Aberdeen by exploring the city.",
      type: "main",
      status: "available",
      objectives: [
        {
          id: "explore-center",
          description: "Visit the City Center",
          type: "explore",
          target: "aberdeen-center",
          current: 0,
          completed: false,
          optional: false,
        },
        {
          id: "visit-market",
          description: "Discover the Aberdeen Market",
          type: "explore",
          target: "aberdeen-market",
          current: 0,
          completed: false,
          optional: false,
        },
        {
          id: "talk-to-mayor",
          description: "Speak with Mayor Thompson",
          type: "talk",
          target: "mayor",
          current: 0,
          completed: false,
          optional: false,
        },
      ],
      rewards: [
        { type: "experience", amount: 100, value: 100 },
        { type: "gold", amount: 50, value: 50 },
        { type: "item", amount: 1, itemId: "starter-pack", quantity: 1 },
      ],
      giver: "mayor",
    }

    this.quests.push(welcomeQuest)
  }

  getQuests(): Quest[] {
    return [...this.quests]
  }

  getActiveQuests(): Quest[] {
    return [...this.activeQuests]
  }

  getQuestById(questId: string): Quest | null {
    return this.quests.find((q) => q.id === questId) || null
  }

  getAvailableQuests(): Quest[] {
    return this.quests.filter((q) => q.status === "available")
  }

  getCompletedQuests(): Quest[] {
    return this.quests.filter((q) => q.status === "completed")
  }

  startQuest(questId: string): boolean {
    const quest = this.getQuestById(questId)
    if (!quest || quest.status !== "available") {
      return false
    }

    // Check requirements
    if (quest.requirements && !this.meetsRequirements(quest.requirements)) {
      return false
    }

    quest.status = "active"
    quest.startTime = Date.now()
    this.activeQuests.push(quest)

    this.emit("questStarted", quest)
    return true
  }

  completeQuest(questId: string): { success: boolean; rewards?: Reward[] } {
    const quest = this.getQuestById(questId)
    if (!quest || quest.status !== "active") {
      return { success: false }
    }

    // Check if all non-optional objectives are completed
    const requiredObjectives = quest.objectives.filter((obj) => !obj.optional)
    const completedRequired = requiredObjectives.filter((obj) => obj.completed)

    if (completedRequired.length !== requiredObjectives.length) {
      return { success: false }
    }

    quest.status = "completed"
    const questIndex = this.activeQuests.findIndex((q) => q.id === questId)
    if (questIndex > -1) {
      this.activeQuests.splice(questIndex, 1)
    }

    this.emit("questCompleted", quest)
    return { success: true, rewards: quest.rewards }
  }

  failQuest(questId: string): boolean {
    const quest = this.getQuestById(questId)
    if (!quest || quest.status !== "active") {
      return false
    }

    quest.status = "failed"
    const questIndex = this.activeQuests.findIndex((q) => q.id === questId)
    if (questIndex > -1) {
      this.activeQuests.splice(questIndex, 1)
    }

    this.emit("questFailed", quest)
    return true
  }

  updateObjective(questId: string, objectiveId: string, progress: number): boolean {
    const quest = this.getQuestById(questId)
    if (!quest || quest.status !== "active") {
      return false
    }

    const objective = quest.objectives.find((obj) => obj.id === objectiveId)
    if (!objective) {
      return false
    }

    const oldProgress = objective.current
    objective.current = Math.min(progress, typeof objective.target === "number" ? objective.target : 1)

    if (!objective.completed && objective.current >= (typeof objective.target === "number" ? objective.target : 1)) {
      objective.completed = true
      this.emit("objectiveCompleted", { quest, objective })

      // Check if quest can be completed
      this.checkQuestCompletion(quest)
    }

    if (oldProgress !== objective.current) {
      this.emit("objectiveUpdated", { quest, objective, oldProgress })
    }

    return true
  }

  incrementObjective(questId: string, objectiveId: string, amount = 1): boolean {
    const quest = this.getQuestById(questId)
    if (!quest || quest.status !== "active") {
      return false
    }

    const objective = quest.objectives.find((obj) => obj.id === objectiveId)
    if (!objective) {
      return false
    }

    return this.updateObjective(questId, objectiveId, objective.current + amount)
  }

  private checkQuestCompletion(quest: Quest): void {
    const requiredObjectives = quest.objectives.filter((obj) => !obj.optional)
    const completedRequired = requiredObjectives.filter((obj) => obj.completed)

    if (completedRequired.length === requiredObjectives.length) {
      this.emit("questReadyForCompletion", quest)
    }
  }

  addQuest(quest: Quest): void {
    this.quests.push(quest)
    this.emit("questAdded", quest)
  }

  createQuest(config: {
    id: string
    title: string
    description: string
    type: string
    objectives: Partial<QuestObjective>[]
    rewards: Reward[]
    requirements?: QuestRequirements
    timeLimit?: number
    giver?: string
  }): Quest {
    const quest: Quest = {
      id: config.id,
      title: config.title,
      description: config.description,
      type: config.type,
      status: "available",
      objectives: config.objectives.map((obj, index) => ({
        id: obj.id || `${config.id}-obj-${index}`,
        description: obj.description || "",
        type: obj.type || "explore",
        target: obj.target || "",
        current: 0,
        completed: false,
        optional: obj.optional || false,
      })),
      rewards: config.rewards,
      requirements: config.requirements,
      timeLimit: config.timeLimit,
      giver: config.giver,
    }

    return quest
  }

  private meetsRequirements(requirements: QuestRequirements): boolean {
    // This would need to check against actual game state
    // For now, return true as a placeholder
    return true
  }

  // Save/Load
  serialize(): any {
    return {
      quests: this.quests,
      activeQuests: this.activeQuests,
    }
  }

  deserialize(data: any): void {
    if (data.quests) {
      this.quests = data.quests
    }
    if (data.activeQuests) {
      this.activeQuests = data.activeQuests
    }
  }
}
