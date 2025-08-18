import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"
import type { CombatState, CombatResult, Enemy, CombatRewards, CombatSkill, CombatEffect } from "./CombatTypes"

export class CombatManager extends EventEmitter {
  private gameEngine: GameEngine
  private inCombat = false
  private combatState: CombatState | null = null
  private availableSkills: CombatSkill[] = []
  private combatLog: string[] = []
  private turnCount = 0
  private enemyDatabase: Enemy[] = []

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
    this.initializeEnemyDatabase()
    this.initializeSkills()
  }

  async initialize(): Promise<void> {
    console.log("⚔️ Initializing Combat Manager...")
  }

  private initializeEnemyDatabase(): void {
    this.enemyDatabase = [
      {
        id: "street_thug",
        name: "Street Thug",
        description: "A local troublemaker looking for an easy target.",
        level: 1,
        health: 50,
        maxHealth: 50,
        damage: 5,
        defense: 2,
        speed: 3,
        critChance: 0.05,
        skills: ["punch", "intimidate"],
        loot: {
          gold: { min: 10, max: 30 },
          experience: 50,
          items: [
            { id: "brass_knuckles", chance: 0.2 },
            { id: "leather_jacket", chance: 0.3 },
          ],
        },
        image: "street_thug.png",
      },
      {
        id: "rival_musician",
        name: "Rival Musician",
        description: "A jealous artist who sees you as competition.",
        level: 2,
        health: 60,
        maxHealth: 60,
        damage: 6,
        defense: 3,
        speed: 5,
        critChance: 0.1,
        skills: ["sound_blast", "ego_attack"],
        loot: {
          gold: { min: 20, max: 50 },
          experience: 75,
          items: [
            { id: "guitar_pick", chance: 0.5 },
            { id: "stage_outfit", chance: 0.2 },
          ],
        },
        image: "rival_musician.png",
      },
      {
        id: "paparazzi",
        name: "Aggressive Paparazzi",
        description: "A relentless photographer who won't take no for an answer.",
        level: 3,
        health: 40,
        maxHealth: 40,
        damage: 4,
        defense: 1,
        speed: 8,
        critChance: 0.15,
        skills: ["flash_blind", "scandal_threat"],
        loot: {
          gold: { min: 30, max: 60 },
          experience: 60,
          items: [
            { id: "camera", chance: 0.4 },
            { id: "celebrity_photo", chance: 0.6 },
          ],
        },
        image: "paparazzi.png",
      },
      {
        id: "bouncer",
        name: "Club Bouncer",
        description: "A massive security guard who doesn't recognize you.",
        level: 4,
        health: 100,
        maxHealth: 100,
        damage: 10,
        defense: 5,
        speed: 2,
        critChance: 0.05,
        skills: ["throw_out", "headlock"],
        loot: {
          gold: { min: 40, max: 70 },
          experience: 100,
          items: [
            { id: "vip_pass", chance: 0.3 },
            { id: "security_jacket", chance: 0.2 },
          ],
        },
        image: "bouncer.png",
      },
      {
        id: "crazed_fan",
        name: "Crazed Fan",
        description: "An obsessive fan who wants a piece of you... literally.",
        level: 3,
        health: 70,
        maxHealth: 70,
        damage: 7,
        defense: 2,
        speed: 6,
        critChance: 0.2,
        skills: ["tackle", "memorabilia_steal"],
        loot: {
          gold: { min: 5, max: 20 },
          experience: 80,
          items: [
            { id: "fan_letter", chance: 0.8 },
            { id: "your_stolen_item", chance: 0.4 },
          ],
        },
        image: "crazed_fan.png",
      },
    ]
  }

  private initializeSkills(): void {
    this.availableSkills = [
      {
        id: "punch",
        name: "Punch",
        description: "A basic attack with your fist.",
        damage: 5,
        energyCost: 0,
        cooldown: 0,
        type: "physical",
        targetType: "single",
        effects: [],
      },
      {
        id: "kick",
        name: "Kick",
        description: "A powerful kick that deals more damage.",
        damage: 8,
        energyCost: 5,
        cooldown: 1,
        type: "physical",
        targetType: "single",
        effects: [],
      },
      {
        id: "taunt",
        name: "Taunt",
        description: "Provoke your enemy, lowering their defense.",
        damage: 0,
        energyCost: 10,
        cooldown: 2,
        type: "mental",
        targetType: "single",
        effects: [
          {
            type: "stat_mod",
            stat: "defense",
            value: -2,
            duration: 2,
            chance: 0.8,
          },
        ],
      },
      {
        id: "dodge",
        name: "Dodge",
        description: "Increase your evasion for the next turn.",
        damage: 0,
        energyCost: 15,
        cooldown: 3,
        type: "defensive",
        targetType: "self",
        effects: [
          {
            type: "stat_mod",
            stat: "evasion",
            value: 50,
            duration: 1,
            chance: 1.0,
          },
        ],
      },
      {
        id: "sound_blast",
        name: "Sound Blast",
        description: "Use your vocal power to stun the enemy.",
        damage: 12,
        energyCost: 20,
        cooldown: 3,
        type: "special",
        targetType: "single",
        effects: [
          {
            type: "status",
            status: "stunned",
            duration: 1,
            chance: 0.5,
          },
        ],
      },
    ]
  }

  startCombat(enemyId: string): boolean {
    if (this.inCombat) {
      return false
    }

    const enemy = this.enemyDatabase.find((e) => e.id === enemyId)
    if (!enemy) {
      return false
    }

    const character = this.gameEngine.getCharacterManager().getCharacter()

    this.combatState = {
      player: {
        name: character.name,
        health: character.health,
        maxHealth: character.maxHealth,
        energy: 100,
        maxEnergy: 100,
        damage: 10, // Base damage, will be modified by equipped items
        defense: 5, // Base defense, will be modified by equipped items
        speed: 5,
        evasion: 10,
        critChance: 0.1,
        statusEffects: [],
        cooldowns: {},
      },
      enemy: { ...enemy, statusEffects: [], cooldowns: {} },
      turn: "player", // Player goes first
      round: 1,
      finished: false,
      winner: null,
    }

    // Apply equipment bonuses
    const equippedItems = this.gameEngine.getInventoryManager().getEquippedItems()
    Object.values(equippedItems).forEach((item) => {
      if (item.properties.damage) {
        this.combatState!.player.damage += item.properties.damage
      }
      if (item.properties.defense) {
        this.combatState!.player.defense += item.properties.defense
      }
      if (item.properties.speed) {
        this.combatState!.player.speed += item.properties.speed
      }
      if (item.properties.critChance) {
        this.combatState!.player.critChance += item.properties.critChance
      }
    })

    this.inCombat = true
    this.turnCount = 0
    this.combatLog = [`Combat started against ${enemy.name}!`]

    this.emit("combatStarted", { enemy, combatState: this.combatState })
    return true
  }

  performAction(actionId: string): CombatResult | null {
    if (!this.inCombat || !this.combatState || this.combatState.finished) {
      return { success: false, message: "No active combat" }
    }

    if (this.combatState.turn !== "player") {
      return { success: false, message: "Not your turn" }
    }

    // Find the skill
    const skill = this.availableSkills.find((s) => s.id === actionId)
    if (!skill) {
      return { success: false, message: "Invalid skill" }
    }

    // Check if skill is on cooldown
    if (this.combatState.player.cooldowns[actionId] > 0) {
      this.combatLog.push(
        `${skill.name} is still on cooldown for ${this.combatState.player.cooldowns[actionId]} turns.`,
      )
      return { success: false, message: "Skill on cooldown" }
    }

    // Check if player has enough energy
    if (this.combatState.player.energy < skill.energyCost) {
      this.combatLog.push(`Not enough energy to use ${skill.name}.`)
      return { success: false, message: "Not enough energy" }
    }

    // Execute the skill
    this.executeSkill(skill, "player", "enemy")

    // Set cooldown
    if (skill.cooldown > 0) {
      this.combatState.player.cooldowns[actionId] = skill.cooldown
    }

    // Reduce energy
    this.combatState.player.energy -= skill.energyCost

    // Check if enemy is defeated
    if (this.combatState.enemy.health <= 0) {
      return this.endCombat("player")
    }

    // Enemy's turn
    this.processEnemyTurn()

    // Check if player is defeated
    if (this.combatState.player.health <= 0) {
      return this.endCombat("enemy")
    }

    // Next round
    this.combatState.round++
    this.combatState.turn = "player"

    // Process cooldowns
    Object.keys(this.combatState.player.cooldowns).forEach((skillId) => {
      if (this.combatState!.player.cooldowns[skillId] > 0) {
        this.combatState!.player.cooldowns[skillId]--
      }
    })

    // Process status effects
    this.processStatusEffects("player")
    this.processStatusEffects("enemy")

    this.emit("combatUpdated", { combatState: this.combatState, log: this.combatLog })

    return {
      success: true,
      message: "Action performed",
      combatState: this.combatState,
      log: this.combatLog,
    }
  }

  private executeSkill(skill: CombatSkill, source: "player" | "enemy", target: "player" | "enemy"): void {
    const attacker = this.combatState![source]
    const defender = this.combatState![target]

    // Calculate damage
    let damage = 0
    if (skill.damage > 0) {
      // Check for evasion
      const evasionChance = defender.evasion / 100
      if (Math.random() < evasionChance) {
        this.combatLog.push(`${defender.name} evaded the ${skill.name}!`)
        return
      }

      // Calculate base damage
      damage = skill.damage + attacker.damage

      // Check for critical hit
      const isCritical = Math.random() < attacker.critChance
      if (isCritical) {
        damage = Math.floor(damage * 1.5)
        this.combatLog.push(`Critical hit!`)
      }

      // Apply defense reduction
      damage = Math.max(1, damage - defender.defense)

      // Apply damage
      defender.health = Math.max(0, defender.health - damage)

      this.combatLog.push(`${attacker.name} used ${skill.name} and dealt ${damage} damage to ${defender.name}.`)
    } else {
      this.combatLog.push(`${attacker.name} used ${skill.name}.`)
    }

    // Apply effects
    if (skill.effects && skill.effects.length > 0) {
      skill.effects.forEach((effect) => {
        if (Math.random() < (effect.chance || 1.0)) {
          this.applyEffect(effect, source, target)
        }
      })
    }
  }

  private applyEffect(effect: CombatEffect, source: "player" | "enemy", target: "player" | "enemy"): void {
    const effectTarget = effect.targetType === "self" ? source : target

    if (effect.type === "stat_mod") {
      const targetEntity = this.combatState![effectTarget]

      // Apply stat modification
      if (effect.stat in targetEntity) {
        const oldValue = targetEntity[effect.stat as keyof typeof targetEntity] as number
        const newValue = oldValue + effect.value

        // @ts-ignore - We know this is a valid stat
        targetEntity[effect.stat] = newValue

        // Add to status effects to track duration
        targetEntity.statusEffects.push({
          type: "stat_mod",
          stat: effect.stat,
          value: -effect.value, // Store negative to revert later
          duration: effect.duration,
        })

        this.combatLog.push(
          `${targetEntity.name}'s ${effect.stat} ${effect.value > 0 ? "increased" : "decreased"} by ${Math.abs(effect.value)}.`,
        )
      }
    } else if (effect.type === "status") {
      const targetEntity = this.combatState![effectTarget]

      // Apply status effect
      targetEntity.statusEffects.push({
        type: "status",
        status: effect.status,
        duration: effect.duration,
      })

      this.combatLog.push(`${targetEntity.name} is now ${effect.status}!`)
    }
  }

  private processStatusEffects(entity: "player" | "enemy"): void {
    const target = this.combatState![entity]

    // Process each status effect
    target.statusEffects = target.statusEffects.filter((effect) => {
      effect.duration--

      // If duration is over, remove the effect
      if (effect.duration <= 0) {
        if (effect.type === "stat_mod") {
          // Revert stat modification
          const stat = effect.stat as keyof typeof target
          if (typeof target[stat] === "number") {
            // @ts-ignore - We know this is a valid stat
            target[stat] = (target[stat] as number) - effect.value
            this.combatLog.push(`${target.name}'s ${effect.stat} returned to normal.`)
          }
        } else if (effect.type === "status") {
          this.combatLog.push(`${target.name} is no longer ${effect.status}.`)
        }
        return false
      }
      return true
    })
  }

  private processEnemyTurn(): void {
    if (!this.combatState || this.combatState.finished) {
      return
    }

    const enemy = this.combatState.enemy

    // Check if enemy is stunned
    const isStunned = enemy.statusEffects.some((effect) => effect.type === "status" && effect.status === "stunned")

    if (isStunned) {
      this.combatLog.push(`${enemy.name} is stunned and cannot act!`)
      this.combatState.turn = "player"
      return
    }

    // Choose a skill
    const availableSkills = enemy.skills
      .map((skillId) => this.availableSkills.find((s) => s.id === skillId))
      .filter((skill) => skill && (!enemy.cooldowns[skill.id] || enemy.cooldowns[skill.id] <= 0)) as CombatSkill[]

    if (availableSkills.length === 0) {
      // Use basic attack if no skills available
      const basicAttack = this.availableSkills.find((s) => s.id === "punch")!
      this.executeSkill(basicAttack, "enemy", "player")
    } else {
      // Choose a random skill
      const randomSkill = availableSkills[Math.floor(Math.random() * availableSkills.length)]
      this.executeSkill(randomSkill, "enemy", "player")

      // Set cooldown
      if (randomSkill.cooldown > 0) {
        enemy.cooldowns[randomSkill.id] = randomSkill.cooldown
      }
    }

    this.combatState.turn = "player"
  }

  private endCombat(winner: "player" | "enemy"): CombatResult {
    if (!this.combatState) {
      return { success: false, message: "No active combat" }
    }

    this.combatState.finished = true
    this.combatState.winner = winner

    let rewards: CombatRewards | null = null

    if (winner === "player") {
      this.combatLog.push(`You defeated ${this.combatState.enemy.name}!`)

      // Calculate rewards
      const enemy = this.combatState.enemy
      rewards = {
        gold: Math.floor(Math.random() * (enemy.loot.gold.max - enemy.loot.gold.min + 1)) + enemy.loot.gold.min,
        experience: enemy.loot.experience,
        items: [],
      }

      // Determine dropped items
      enemy.loot.items.forEach((itemDrop) => {
        if (Math.random() < itemDrop.chance) {
          rewards!.items.push(itemDrop.id)
        }
      })

      // Apply rewards
      this.gameEngine.getCharacterManager().addGold(rewards.gold)
      this.gameEngine.getCharacterManager().addExperience(rewards.experience)

      // Add items to inventory
      rewards.items.forEach((itemId) => {
        const item = {
          id: itemId,
          name: itemId
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" "),
          description: `Looted from ${enemy.name}`,
          type: "misc" as const,
          rarity: "common" as const,
          value: 50,
          weight: 1,
          stackable: false,
          maxStack: 1,
          properties: {},
        }
        this.gameEngine.getInventoryManager().addItem(item, 1)
      })

      this.combatLog.push(
        `Rewards: ${rewards.gold} gold, ${rewards.experience} XP${rewards.items.length > 0 ? `, ${rewards.items.length} items` : ""}`,
      )
    } else {
      this.combatLog.push(`You were defeated by ${this.combatState.enemy.name}!`)

      // Apply defeat consequences
      const goldLoss = Math.floor(this.gameEngine.getCharacterManager().getCharacter().gold * 0.1) // Lose 10% of gold
      this.gameEngine.getCharacterManager().addGold(-goldLoss)

      this.combatLog.push(`You lost ${goldLoss} gold.`)
    }

    this.inCombat = false

    this.emit("combatEnded", {
      winner,
      enemy: this.combatState.enemy,
      rewards,
      log: this.combatLog,
    })

    return {
      success: true,
      message: `Combat ended. ${winner === "player" ? "Victory!" : "Defeat!"}`,
      combatState: this.combatState,
      log: this.combatLog,
      rewards,
    }
  }

  fleeCombat(): CombatResult {
    if (!this.inCombat || !this.combatState) {
      return { success: false, message: "No active combat" }
    }

    // Calculate flee chance based on speed difference
    const speedDifference = this.combatState.player.speed - this.combatState.enemy.speed
    const fleeChance = 0.3 + speedDifference * 0.05 // Base 30% + 5% per speed point difference

    if (Math.random() < Math.min(0.8, Math.max(0.1, fleeChance))) {
      // Successful flee
      this.combatLog.push("You successfully fled from combat!")
      this.inCombat = false
      this.combatState.finished = true

      this.emit("combatFled", { enemy: this.combatState.enemy })

      return {
        success: true,
        message: "Successfully fled from combat",
        combatState: this.combatState,
        log: this.combatLog,
      }
    } else {
      // Failed flee attempt
      this.combatLog.push("You failed to flee!")

      // Enemy gets a free attack
      this.processEnemyTurn()

      // Check if player is defeated
      if (this.combatState.player.health <= 0) {
        return this.endCombat("enemy")
      }

      return {
        success: false,
        message: "Failed to flee",
        combatState: this.combatState,
        log: this.combatLog,
      }
    }
  }

  useItem(itemId: string): CombatResult {
    if (!this.inCombat || !this.combatState || this.combatState.finished) {
      return { success: false, message: "No active combat" }
    }

    if (this.combatState.turn !== "player") {
      return { success: false, message: "Not your turn" }
    }

    // Find the item in inventory
    const inventory = this.gameEngine.getInventoryManager().getInventory()
    const itemSlot = inventory.items.find((slot) => slot.item.id === itemId)

    if (!itemSlot) {
      return { success: false, message: "Item not found" }
    }

    const item = itemSlot.item

    // Check if item is usable in combat
    if (item.type !== "consumable") {
      return { success: false, message: "Item cannot be used in combat" }
    }

    // Apply item effects
    if (item.properties.healing) {
      const healAmount = item.properties.healing
      this.combatState.player.health = Math.min(
        this.combatState.player.maxHealth,
        this.combatState.player.health + healAmount,
      )
      this.combatLog.push(`You used ${item.name} and recovered ${healAmount} health.`)
    }

    if (item.properties.energyRestore) {
      const energyAmount = item.properties.energyRestore
      this.combatState.player.energy = Math.min(
        this.combatState.player.maxEnergy,
        this.combatState.player.energy + energyAmount,
      )
      this.combatLog.push(`You used ${item.name} and recovered ${energyAmount} energy.`)
    }

    // Remove item from inventory
    this.gameEngine.getInventoryManager().removeItem(itemId, 1)

    // Enemy's turn
    this.processEnemyTurn()

    // Check if player is defeated
    if (this.combatState.player.health <= 0) {
      return this.endCombat("enemy")
    }

    // Next round
    this.combatState.round++
    this.combatState.turn = "player"

    // Process cooldowns and status effects
    Object.keys(this.combatState.player.cooldowns).forEach((skillId) => {
      if (this.combatState!.player.cooldowns[skillId] > 0) {
        this.combatState!.player.cooldowns[skillId]--
      }
    })

    this.processStatusEffects("player")
    this.processStatusEffects("enemy")

    this.emit("combatUpdated", { combatState: this.combatState, log: this.combatLog })

    return {
      success: true,
      message: "Item used",
      combatState: this.combatState,
      log: this.combatLog,
    }
  }

  // Public API
  isInCombat(): boolean {
    return this.inCombat
  }

  getCombatState(): CombatState | null {
    return this.combatState
  }

  getCombatLog(): string[] {
    return [...this.combatLog]
  }

  getAvailableSkills(): CombatSkill[] {
    return [...this.availableSkills]
  }

  getEnemyDatabase(): Enemy[] {
    return [...this.enemyDatabase]
  }
}
