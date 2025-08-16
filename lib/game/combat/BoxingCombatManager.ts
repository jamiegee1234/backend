import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"
import type { CombatState, CombatResult, Enemy, CombatRewards, CombatSkill, CombatEffect } from "./CombatTypes"

export interface Boxer {
  id: string
  name: string
  nickname?: string
  weightClass: WeightClass
  record: {
    wins: number
    losses: number
    draws: number
    knockouts: number
  }
  attributes: {
    power: number // 1-100
    speed: number // 1-100
    stamina: number // 1-100
    defense: number // 1-100
    technique: number // 1-100
    chin: number // 1-100
    determination: number // 1-100
    aggression: number // 1-100
    composure: number // 1-100
    ringIQ: number // 1-100
  }
  fightingStyle: FightingStyle
  signatureMoves: string[]
  currentCondition: {
    health: number
    energy: number
    cuts: number
    swelling: number
    stamina: number
  }
}

export type WeightClass = 
  | "Heavyweight" | "Light Heavyweight" | "Super Middleweight" | "Middleweight"
  | "Super Welterweight" | "Welterweight" | "Super Lightweight" | "Lightweight"
  | "Super Featherweight" | "Featherweight" | "Super Bantamweight" | "Bantamweight"
  | "Super Flyweight" | "Flyweight" | "Light Flyweight" | "Minimumweight"

export type FightingStyle = 
  | "Boxer-Puncher" | "Swarm" | "Out-Boxer" | "Brawler" | "Counter-Puncher" | "Southpaw"

export interface BoxingMatch {
  id: string
  boxerA: Boxer
  boxerB: Boxer
  rounds: number
  currentRound: number
  roundTime: number // seconds
  status: "pre-fight" | "in-progress" | "between-rounds" | "finished"
  winner?: string
  result?: "KO" | "TKO" | "UD" | "MD" | "SD" | "DQ" | "NC" | "Draw"
  roundResults: RoundResult[]
  statistics: MatchStatistics
}

export interface RoundResult {
  round: number
  boxerAScore: number
  boxerBScore: number
  knockdowns: Knockdown[]
  highlights: string[]
}

export interface Knockdown {
  boxerId: string
  round: number
  time: number
  severity: "flash" | "light" | "heavy"
  recoveryTime: number
}

export interface MatchStatistics {
  punchesThrown: { [boxerId: string]: number }
  punchesLanded: { [boxerId: string]: number }
  accuracy: { [boxerId: string]: number }
  powerShots: { [boxerId: string]: number }
  jabs: { [boxerId: string]: number }
  hooks: { [boxerId: string]: number }
  uppercuts: { [boxerId: string]: number }
  bodyShots: { [boxerId: string]: number }
}

export class BoxingCombatManager extends EventEmitter {
  private gameEngine: GameEngine
  private currentMatch: BoxingMatch | null = null
  private boxerDatabase: Boxer[] = []
  private boxingSkills: BoxingSkill[] = []
  private weightClassRules: Map<WeightClass, { minWeight: number; maxWeight: number }>

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
    this.initializeWeightClasses()
    this.initializeBoxerDatabase()
    this.initializeBoxingSkills()
  }

  async initialize(): Promise<void> {
    console.log("🥊 Initializing Boxing Combat Manager...")
  }

  private initializeWeightClasses(): void {
    this.weightClassRules = new Map([
      ["Heavyweight", { minWeight: 200, maxWeight: Infinity }],
      ["Light Heavyweight", { minWeight: 175, maxWeight: 200 }],
      ["Super Middleweight", { minWeight: 168, maxWeight: 175 }],
      ["Middleweight", { minWeight: 160, maxWeight: 168 }],
      ["Super Welterweight", { minWeight: 154, maxWeight: 160 }],
      ["Welterweight", { minWeight: 147, maxWeight: 154 }],
      ["Super Lightweight", { minWeight: 140, maxWeight: 147 }],
      ["Lightweight", { minWeight: 135, maxWeight: 140 }],
      ["Super Featherweight", { minWeight: 130, maxWeight: 135 }],
      ["Featherweight", { minWeight: 126, maxWeight: 130 }],
      ["Super Bantamweight", { minWeight: 122, maxWeight: 126 }],
      ["Bantamweight", { minWeight: 118, maxWeight: 122 }],
      ["Super Flyweight", { minWeight: 115, maxWeight: 118 }],
      ["Flyweight", { minWeight: 112, maxWeight: 115 }],
      ["Light Flyweight", { minWeight: 108, maxWeight: 112 }],
      ["Minimumweight", { minWeight: 105, maxWeight: 108 }]
    ])
  }

  private initializeBoxerDatabase(): void {
    this.boxerDatabase = [
      {
        id: "mike_tyson",
        name: "Mike Tyson",
        nickname: "Iron Mike",
        weightClass: "Heavyweight",
        record: { wins: 50, losses: 6, draws: 0, knockouts: 44 },
        attributes: {
          power: 95,
          speed: 85,
          stamina: 70,
          defense: 60,
          technique: 75,
          chin: 80,
          determination: 90,
          aggression: 95,
          composure: 65,
          ringIQ: 70
        },
        fightingStyle: "Swarm",
        signatureMoves: ["Left Hook", "Right Uppercut", "Body Shot"],
        currentCondition: {
          health: 100,
          energy: 100,
          cuts: 0,
          swelling: 0,
          stamina: 100
        }
      },
      {
        id: "floyd_mayweather",
        name: "Floyd Mayweather",
        nickname: "Money",
        weightClass: "Welterweight",
        record: { wins: 50, losses: 0, draws: 0, knockouts: 27 },
        attributes: {
          power: 70,
          speed: 95,
          stamina: 90,
          defense: 95,
          technique: 95,
          chin: 85,
          determination: 90,
          aggression: 60,
          composure: 95,
          ringIQ: 95
        },
        fightingStyle: "Out-Boxer",
        signatureMoves: ["Check Hook", "Pull Counter", "Shoulder Roll"],
        currentCondition: {
          health: 100,
          energy: 100,
          cuts: 0,
          swelling: 0,
          stamina: 100
        }
      },
      {
        id: "muhammad_ali",
        name: "Muhammad Ali",
        nickname: "The Greatest",
        weightClass: "Heavyweight",
        record: { wins: 56, losses: 5, draws: 0, knockouts: 37 },
        attributes: {
          power: 85,
          speed: 90,
          stamina: 85,
          defense: 80,
          technique: 90,
          chin: 90,
          determination: 95,
          aggression: 75,
          composure: 90,
          ringIQ: 95
        },
        fightingStyle: "Boxer-Puncher",
        signatureMoves: ["Jab", "Right Cross", "Ali Shuffle"],
        currentCondition: {
          health: 100,
          energy: 100,
          cuts: 0,
          swelling: 0,
          stamina: 100
        }
      }
    ]
  }

  private initializeBoxingSkills(): void {
    this.boxingSkills = [
      {
        id: "jab",
        name: "Jab",
        description: "Quick, straight punch with the lead hand",
        damage: 15,
        energyCost: 5,
        cooldown: 0,
        type: "technical",
        targetType: "single",
        effects: [
          {
            type: "stat_mod",
            stat: "accuracy",
            value: 10,
            duration: 2,
            chance: 0.8
          }
        ],
        boxingSpecific: {
          range: "long",
          speed: "fast",
          power: "light",
          comboStarter: true
        }
      },
      {
        id: "right_cross",
        name: "Right Cross",
        description: "Powerful straight punch with the rear hand",
        damage: 25,
        energyCost: 15,
        cooldown: 1,
        type: "power",
        targetType: "single",
        effects: [
          {
            type: "stat_mod",
            stat: "power",
            value: 15,
            duration: 1,
            chance: 0.7
          }
        ],
        boxingSpecific: {
          range: "long",
          speed: "medium",
          power: "heavy",
          comboFinisher: true
        }
      },
      {
        id: "left_hook",
        name: "Left Hook",
        description: "Curved punch that can target head or body",
        damage: 30,
        energyCost: 20,
        cooldown: 2,
        type: "power",
        targetType: "single",
        effects: [
          {
            type: "status",
            status: "dazed",
            duration: 1,
            chance: 0.4
          }
        ],
        boxingSpecific: {
          range: "medium",
          speed: "medium",
          power: "heavy",
          bodyShot: true
        }
      },
      {
        id: "uppercut",
        name: "Uppercut",
        description: "Upward punch that can catch opponents off guard",
        damage: 35,
        energyCost: 25,
        cooldown: 3,
        type: "power",
        targetType: "single",
        effects: [
          {
            type: "status",
            status: "stunned",
            duration: 2,
            chance: 0.3
          }
        ],
        boxingSpecific: {
          range: "close",
          speed: "slow",
          power: "devastating",
          counterPunch: true
        }
      },
      {
        id: "body_shot",
        name: "Body Shot",
        description: "Target the opponent's midsection to drain stamina",
        damage: 20,
        energyCost: 10,
        cooldown: 1,
        type: "technical",
        targetType: "single",
        effects: [
          {
            type: "stat_mod",
            stat: "stamina",
            value: -15,
            duration: 3,
            chance: 0.9
          }
        ],
        boxingSpecific: {
          range: "close",
          speed: "fast",
          power: "medium",
          staminaDrain: true
        }
      }
    ]
  }

  startBoxingMatch(boxerAId: string, boxerBId: string, rounds: number = 12): boolean {
    const boxerA = this.boxerDatabase.find(b => b.id === boxerAId)
    const boxerB = this.boxerDatabase.find(b => b.id === boxerBId)

    if (!boxerA || !boxerB) {
      return false
    }

    // Check weight class compatibility
    if (boxerA.weightClass !== boxerB.weightClass) {
      return false
    }

    this.currentMatch = {
      id: `match_${Date.now()}`,
      boxerA: { ...boxerA },
      boxerB: { ...boxerB },
      rounds,
      currentRound: 1,
      roundTime: 180, // 3 minutes per round
      status: "pre-fight",
      roundResults: [],
      statistics: {
        punchesThrown: { [boxerA.id]: 0, [boxerB.id]: 0 },
        punchesLanded: { [boxerA.id]: 0, [boxerB.id]: 0 },
        accuracy: { [boxerA.id]: 0, [boxerB.id]: 0 },
        powerShots: { [boxerA.id]: 0, [boxerB.id]: 0 },
        jabs: { [boxerA.id]: 0, [boxerB.id]: 0 },
        hooks: { [boxerA.id]: 0, [boxerB.id]: 0 },
        uppercuts: { [boxerA.id]: 0, [boxerB.id]: 0 },
        bodyShots: { [boxerA.id]: 0, [boxerB.id]: 0 }
      }
    }

    this.emit("boxingMatchStarted", this.currentMatch)
    return true
  }

  executeBoxingAction(boxerId: string, actionId: string, targetId: string): boolean {
    if (!this.currentMatch || this.currentMatch.status !== "in-progress") {
      return false
    }

    const boxer = boxerId === this.currentMatch.boxerA.id ? this.currentMatch.boxerA : this.currentMatch.boxerB
    const target = targetId === this.currentMatch.boxerA.id ? this.currentMatch.boxerA : this.currentMatch.boxerB

    const skill = this.boxingSkills.find(s => s.id === actionId)
    if (!skill) {
      return false
    }

    // Check energy and cooldowns
    if (boxer.currentCondition.energy < skill.energyCost) {
      return false
    }

    // Execute the boxing action
    this.executeBoxingSkill(boxer, target, skill)

    // Update statistics
    this.updateMatchStatistics(boxerId, skill, true)

    // Check for knockdowns or KO
    if (target.currentCondition.health <= 0) {
      this.endMatch(boxerId, "KO")
      return true
    }

    // Check for cuts or swelling
    this.checkForInjuries(target)

    return true
  }

  private executeBoxingSkill(attacker: Boxer, defender: Boxer, skill: BoxingSkill): void {
    // Calculate hit chance based on speed, technique, and defender's defense
    const hitChance = (attacker.attributes.speed + attacker.attributes.technique) / 200
    const dodgeChance = defender.attributes.defense / 100

    if (Math.random() < dodgeChance) {
      this.emit("punchMissed", { attacker: attacker.name, skill: skill.name })
      return
    }

    if (Math.random() < hitChance) {
      // Calculate damage based on power, technique, and skill damage
      const baseDamage = skill.damage
      const powerBonus = attacker.attributes.power / 100
      const techniqueBonus = attacker.attributes.technique / 100
      
      let finalDamage = Math.floor(baseDamage * (1 + powerBonus + techniqueBonus))

      // Apply defender's defense reduction
      const defenseReduction = defender.attributes.defense / 100
      finalDamage = Math.max(1, Math.floor(finalDamage * (1 - defenseReduction)))

      // Apply damage
      defender.currentCondition.health = Math.max(0, defender.currentCondition.health - finalDamage)

      // Update statistics
      this.updateMatchStatistics(attacker.id, skill, true)

      // Apply skill effects
      if (skill.effects) {
        skill.effects.forEach(effect => {
          if (Math.random() < (effect.chance || 1.0)) {
            this.applyBoxingEffect(defender, effect)
          }
        })
      }

      this.emit("punchLanded", {
        attacker: attacker.name,
        defender: defender.name,
        skill: skill.name,
        damage: finalDamage
      })
    } else {
      this.emit("punchMissed", { attacker: attacker.name, skill: skill.name })
    }

    // Consume energy
    attacker.currentCondition.energy = Math.max(0, attacker.currentCondition.energy - skill.energyCost)
  }

  private applyBoxingEffect(boxer: Boxer, effect: CombatEffect): void {
    if (effect.type === "stat_mod") {
      // Apply stat modifications
      if (effect.stat === "stamina") {
        boxer.currentCondition.stamina = Math.max(0, boxer.currentCondition.stamina + effect.value)
      }
    } else if (effect.type === "status") {
      // Apply status effects
      if (effect.status === "dazed") {
        boxer.attributes.composure = Math.max(0, boxer.attributes.composure - 20)
      } else if (effect.status === "stunned") {
        boxer.attributes.composure = Math.max(0, boxer.attributes.composure - 40)
      }
    }
  }

  private checkForInjuries(boxer: Boxer): void {
    // Check for cuts based on damage taken
    if (boxer.currentCondition.health < 50 && Math.random() < 0.1) {
      boxer.currentCondition.cuts++
      this.emit("cutOpened", { boxer: boxer.name, severity: boxer.currentCondition.cuts })
    }

    // Check for swelling
    if (boxer.currentCondition.health < 70 && Math.random() < 0.15) {
      boxer.currentCondition.swelling++
      this.emit("swellingDeveloped", { boxer: boxer.name, severity: boxer.currentCondition.swelling })
    }
  }

  private updateMatchStatistics(boxerId: string, skill: BoxingSkill, landed: boolean): void {
    if (!this.currentMatch) return

    const stats = this.currentMatch.statistics
    
    if (landed) {
      stats.punchesLanded[boxerId]++
      
      // Update specific punch type statistics
      if (skill.id === "jab") stats.jabs[boxerId]++
      else if (skill.id === "left_hook") stats.hooks[boxerId]++
      else if (skill.id === "uppercut") stats.uppercuts[boxerId]++
      else if (skill.id === "body_shot") stats.bodyShots[boxerId]++
      
      if (skill.boxingSpecific?.power === "heavy" || skill.boxingSpecific?.power === "devastating") {
        stats.powerShots[boxerId]++
      }
    }
    
    stats.punchesThrown[boxerId]++
    
    // Calculate accuracy
    if (stats.punchesThrown[boxerId] > 0) {
      stats.accuracy[boxerId] = Math.round((stats.punchesLanded[boxerId] / stats.punchesThrown[boxerId]) * 100)
    }
  }

  private endMatch(winnerId: string, result: string): void {
    if (!this.currentMatch) return

    this.currentMatch.status = "finished"
    this.currentMatch.winner = winnerId
    this.currentMatch.result = result as any

    this.emit("boxingMatchEnded", {
      winner: winnerId,
      result,
      match: this.currentMatch
    })

    // Reset for next match
    this.currentMatch = null
  }

  // Public API
  getCurrentMatch(): BoxingMatch | null {
    return this.currentMatch
  }

  getBoxerDatabase(): Boxer[] {
    return [...this.boxerDatabase]
  }

  getBoxingSkills(): BoxingSkill[] {
    return [...this.boxingSkills]
  }

  getWeightClassRules(): Map<WeightClass, { minWeight: number; maxWeight: number }> {
    return new Map(this.weightClassRules)
  }
}

// Extend CombatSkill with boxing-specific properties
export interface BoxingSkill extends CombatSkill {
  boxingSpecific?: {
    range: "close" | "medium" | "long"
    speed: "slow" | "medium" | "fast"
    power: "light" | "medium" | "heavy" | "devastating"
    comboStarter?: boolean
    comboFinisher?: boolean
    bodyShot?: boolean
    counterPunch?: boolean
    staminaDrain?: boolean
  }
}
