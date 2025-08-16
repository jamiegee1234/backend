import type { Item } from "../types/GameTypes"

export interface Recipe {
  id: string
  name: string
  description: string
  category: string
  ingredients: CraftingIngredient[]
  result: Item
  skillRequirements?: Record<string, number>
  craftingTime: number // seconds
  difficulty: "easy" | "medium" | "hard" | "expert"
  discoveryConditions?: {
    items?: string[]
    skills?: Record<string, number>
  }
}

export interface CraftingIngredient {
  itemId: string
  quantity: number
}

export interface CraftingResult {
  success: boolean
  message: string
  item?: Item
  experienceGained?: number
}

export interface CraftingCategory {
  id: string
  name: string
  description: string
  icon: string
}

export interface CraftingStation {
  id: string
  name: string
  description: string
  categories: string[]
  skillBonuses?: Record<string, number>
  craftingTimeReduction?: number // percentage
}
