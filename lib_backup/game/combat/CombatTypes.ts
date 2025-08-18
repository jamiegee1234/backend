export interface Enemy {
  id: string
  name: string
  level: number
  maxHealth: number
  currentHealth?: number
  attack: number
  defense: number
  speed: number
  expReward: number
  goldReward: number
  lootTable?: LootTable
  abilities?: Ability[]
  type: EnemyType
  description: string
  weaknesses?: string[]
  resistances?: string[]
  effects?: StatusEffect[]
  skills: string[]
  loot: {
    gold: { min: number; max: number }
    experience: number
    items: { id: string; chance: number }[]
  }
  image: string
}

export type EnemyType = "beast" | "humanoid" | "undead" | "elemental" | "construct" | "aberration"

export interface LootTable {
  guaranteed: LootItem[]
  common: LootItem[]
  uncommon: LootItem[]
  rare: LootItem[]
}

export interface LootItem {
  itemId: string
  chance: number
  quantity: { min: number; max: number }
}

export interface Ability {
  id: string
  name: string
  description: string
  damage?: number
  healing?: number
  effects?: StatusEffect[]
  cooldown: number
  currentCooldown?: number
  targetType: "single" | "all" | "self"
  element?: string
}

export interface StatusEffect {
  type: "stat_mod" | "status"
  stat?: string
  status?: string
  value?: number
  duration: number
}

export interface CombatState {
  player: CombatEntity
  enemy: Enemy
  turn: "player" | "enemy"
  round: number
  finished: boolean
  winner: "player" | "enemy" | null
}

export interface CombatEntity {
  name: string
  health: number
  maxHealth: number
  energy: number
  maxEnergy: number
  damage: number
  defense: number
  speed: number
  evasion: number
  critChance: number
  statusEffects: StatusEffect[]
  cooldowns: Record<string, number>
}

export interface CombatSkill {
  id: string
  name: string
  description: string
  damage: number
  energyCost: number
  cooldown: number
  type: "physical" | "mental" | "defensive" | "special"
  targetType: "single" | "self" | "all"
  effects: CombatEffect[]
}

export interface CombatEffect {
  type: "stat_mod" | "status" | "heal" | "energy"
  stat?: string
  status?: string
  value: number
  duration: number
  chance?: number
  targetType?: "self" | "enemy"
}

export interface CombatAction {
  type: "skill" | "item" | "flee"
  id?: string
}

export interface CombatResult {
  success: boolean
  message: string
  combatState?: CombatState
  log?: string[]
  rewards?: CombatRewards
}

export interface CombatRewards {
  gold: number
  experience: number
  items: string[]
}
