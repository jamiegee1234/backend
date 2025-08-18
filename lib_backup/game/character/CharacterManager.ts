import { EventEmitter } from 'events'
import type { Character, Goal, Equipment, Item, ItemType } from "../types/GameTypes"
import type { GameEngine } from "../GameEngine"

export class CharacterManager extends EventEmitter {
  private character: Character

  constructor(private readonly engine?: GameEngine) {
    super()
    // Initialize with default character
    this.character = this.createDefaultCharacter()
  }

  /**
   * One-time async setup hook called by GameEngine.initialize().
   * Use this for loading persisted data, resources, etc.
   * For now we only resolve the promise so the engine continues.
   */
  async initialize(): Promise<void> {
    // Placeholder for future async loading (e.g., from storage or API)
    return
  }

  /**
   * Called every game tick from GameEngine.update().
   * You could regenerate energy over time or apply status effects here.
   */
  update(deltaTime: number): void {
    // Simple passive energy regeneration example (1 energy / second)
    const regenRate = 1
    this.restoreEnergy(regenRate * (deltaTime / 1000))
  }

  /**
   * Factory for a new player/NPC character. Merges provided data with defaults.
   * The GameEngine uses this when starting a new game.
   */
  async createCharacter(data: Partial<Character>): Promise<Character> {
    const id = data.id || "player"
    this.character = {
      ...this.createDefaultCharacter(),
      ...data,
      id,
    }
    this.emit("characterCreated", this.character)
    return this.getCharacter()
  }

  /**
   * Lightweight snapshot for GameEngine state-diffing.
   */
  getCharacterState(): Character {
    return this.getCharacter()
  }

  private createDefaultCharacter(): Character {
    return {
      id: "player",
      name: "Player",
      level: 1,
      experience: 0,
      experienceToNext: 100,
      stats: {
        health: 100,
        maxHealth: 100,
        energy: 100,
        maxEnergy: 100,
        strength: 10,
        intelligence: 10,
        charisma: 10,
        luck: 10,
        gold: 100,
        totalGoldEarned: 0,
      },
      skills: {
        combat: 1,
        crafting: 1,
        exploration: 1,
        social: 1,
        magic: 1,
      },
      currentLocation: "aberdeen-center",
      equipment: {},
      goals: [],
    }
  }

  getCharacter(): Character {
    return { ...this.character }
  }

  updateCharacter(updates: Partial<Character>): void {
    this.character = { ...this.character, ...updates }
    this.emit("characterUpdated", this.character)
  }

  addExperience(amount: number): void {
    this.character.experience += amount

    // Check for level up
    while (this.character.experience >= this.character.experienceToNext) {
      this.levelUp()
    }

    this.emit("experienceGained", amount)
  }

  private levelUp(): void {
    this.character.experience -= this.character.experienceToNext
    this.character.level += 1
    this.character.experienceToNext = Math.floor(this.character.experienceToNext * 1.2)

    // Increase stats on level up
    this.character.stats.maxHealth += 10
    this.character.stats.maxEnergy += 5
    this.character.stats.health = this.character.stats.maxHealth
    this.character.stats.energy = this.character.stats.maxEnergy

    this.emit("levelUp", this.character.level)
  }

  addGold(amount: number): void {
    this.character.stats.gold += amount
    this.character.stats.totalGoldEarned = (this.character.stats.totalGoldEarned || 0) + amount
    this.emit("goldChanged", this.character.stats.gold)
  }

  spendGold(amount: number): boolean {
    if (this.character.stats.gold >= amount) {
      this.character.stats.gold -= amount
      this.emit("goldChanged", this.character.stats.gold)
      return true
    }
    return false
  }

  addSkillExperience(skill: string, amount: number): void {
    if (!this.character.skills[skill]) {
      this.character.skills[skill] = 1
    }

    // Simple skill progression - every 100 XP = 1 level
    const currentLevel = this.character.skills[skill]
    const newXP = currentLevel * 100 + amount
    const newLevel = Math.floor(newXP / 100)

    if (newLevel > currentLevel) {
      this.character.skills[skill] = newLevel
      this.emit("skillLevelUp", { skill, level: newLevel })
    }
  }

  equipItem(item: Item, slot: string): boolean {
    if (this.character.stats.energy < (item.requirements?.energy || 0)) {
      return false
    }

    // Check if slot is available
    if (this.character.equipment[slot]) {
      this.unequipItem(slot)
    }

    // Convert Item to Equipment
    const equipment: Equipment = {
      id: item.id,
      name: item.name,
      type: item.type,
      stats: item.requirements || {},
      durability: 100,
      maxDurability: 100
    }

    this.character.equipment[slot] = equipment
    this.emit("itemEquipped", { item, slot })
    return true
  }

  unequipItem(slot: string): boolean {
    const equipment = this.character.equipment[slot]
    if (!equipment) {
      return false
    }

    // Convert Equipment back to Item for inventory
    const item: Item = {
      id: equipment.id,
      name: equipment.name,
      description: `${equipment.name} (${equipment.durability}/${equipment.maxDurability})`,
      type: equipment.type as ItemType,
      rarity: 'common',
      stackable: false,
      maxStack: 1,
      value: 50,
      weight: 1
    }

    delete this.character.equipment[slot]
    this.emit("itemUnequipped", { item, slot })
    return true
  }

  private meetsRequirement(requirement: any): boolean {
    switch (requirement.type) {
      case "level":
        return this.character.level >= requirement.minimum
      case "skill":
        return (this.character.skills[requirement.value] || 0) >= requirement.minimum
      case "stat":
        return (this.character.stats as any)[requirement.value] >= requirement.minimum
      default:
        return true
    }
  }

  private applyItemEffects(item: Item, equip: boolean): void {
    const multiplier = equip ? 1 : -1

    if (item.properties.damage) {
      // Apply damage bonus (would affect combat calculations)
    }

    if (item.properties.defense) {
      // Apply defense bonus
    }

    // Apply stat modifiers
    if (item.properties.effects) {
      for (const effect of item.properties.effects) {
        for (const modifier of effect.effects) {
          if (modifier.type === "add") {
            ;(this.character.stats as any)[modifier.stat] += modifier.value * multiplier
          }
        }
      }
    }
  }

  addGoal(goal: Goal): void {
    this.character.goals.push(goal)
    this.emit("goalAdded", goal)
  }

  updateGoalProgress(goalId: string, progress: number): void {
    const goal = this.character.goals.find((g) => g.id === goalId)
    if (goal) {
      goal.progress = Math.min(progress, goal.target)
      if (goal.progress >= goal.target && !goal.completed) {
        goal.completed = true
        this.emit("goalCompleted", goal)

        // Apply reward if any
        if (goal.reward) {
          this.applyReward(goal.reward)
        }
      }
    }
  }

  private applyReward(reward: any): void {
    switch (reward.type) {
      case "experience":
        this.addExperience(reward.quantity || reward.value)
        break
      case "gold":
        this.addGold(reward.quantity || reward.value)
        break
      case "skill_points":
        this.addSkillExperience(reward.value, reward.quantity || 100)
        break
    }
  }

  moveToLocation(locationId: string): void {
    this.character.currentLocation = locationId
    this.emit("locationChanged", locationId)
  }

  takeDamage(amount: number): void {
    this.character.stats.health = Math.max(0, this.character.stats.health - amount)
    this.emit("healthChanged", this.character.stats.health)

    if (this.character.stats.health === 0) {
      this.emit("characterDied")
    }
  }

  heal(amount: number): void {
    this.character.stats.health = Math.min(this.character.stats.maxHealth, this.character.stats.health + amount)
    this.emit("healthChanged", this.character.stats.health)
  }

  useEnergy(amount: number): boolean {
    if (this.character.stats.energy >= amount) {
      this.character.stats.energy -= amount
      this.emit("energyChanged", this.character.stats.energy)
      return true
    }
    return false
  }

  restoreEnergy(amount: number): void {
    this.character.stats.energy = Math.min(this.character.stats.maxEnergy, this.character.stats.energy + amount)
    this.emit("energyChanged", this.character.stats.energy)
  }

  // Save/Load
  serialize(): any {
    return {
      character: this.character,
    }
  }

  deserialize(data: any): void {
    if (data.character) {
      this.character = data.character
    }
  }
}
