import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"
import type { Recipe, CraftingResult, CraftingCategory, CraftingIngredient } from "./CraftingTypes"

export class CraftingManager extends EventEmitter {
  private gameEngine: GameEngine
  private recipes: Recipe[] = []
  private discoveredRecipes: Set<string> = new Set()
  private craftingCategories: CraftingCategory[] = []

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
    this.initializeRecipes()
    this.initializeCategories()
  }

  async initialize(): Promise<void> {
    console.log("🔨 Initializing Crafting Manager...")
  }

  private initializeRecipes(): void {
    this.recipes = [
      {
        id: "health_potion",
        name: "Health Potion",
        description: "Restores 50 health points when consumed.",
        category: "consumables",
        ingredients: [
          { itemId: "herb", quantity: 2 },
          { itemId: "water_flask", quantity: 1 },
        ],
        result: {
          id: "health_potion",
          name: "Health Potion",
          description: "A red potion that restores 50 health points.",
          type: "consumable",
          rarity: "common",
          value: 50,
          weight: 0.5,
          stackable: true,
          maxStack: 10,
          properties: {
            healing: 50,
          },
        },
        skillRequirements: {
          alchemy: 10,
        },
        craftingTime: 30, // seconds
        difficulty: "easy",
        discoveryConditions: {
          items: ["herb"],
        },
      },
      {
        id: "energy_drink",
        name: "Energy Drink",
        description: "Restores 30 energy points when consumed.",
        category: "consumables",
        ingredients: [
          { itemId: "caffeine", quantity: 1 },
          { itemId: "sugar", quantity: 2 },
          { itemId: "water_flask", quantity: 1 },
        ],
        result: {
          id: "energy_drink",
          name: "Energy Drink",
          description: "A fizzy drink that restores 30 energy points.",
          type: "consumable",
          rarity: "common",
          value: 40,
          weight: 0.5,
          stackable: true,
          maxStack: 10,
          properties: {
            energyRestore: 30,
          },
        },
        skillRequirements: {
          alchemy: 5,
        },
        craftingTime: 20,
        difficulty: "easy",
        discoveryConditions: {
          items: ["caffeine"],
        },
      },
      {
        id: "leather_jacket",
        name: "Leather Jacket",
        description: "A stylish jacket that provides some protection.",
        category: "clothing",
        ingredients: [
          { itemId: "leather", quantity: 5 },
          { itemId: "thread", quantity: 2 },
        ],
        result: {
          id: "leather_jacket",
          name: "Leather Jacket",
          description: "A stylish jacket that provides some protection.",
          type: "clothing",
          rarity: "uncommon",
          value: 200,
          weight: 3,
          stackable: false,
          maxStack: 1,
          properties: {
            defense: 5,
            style: 10,
          },
        },
        skillRequirements: {
          tailoring: 20,
        },
        craftingTime: 120,
        difficulty: "medium",
        discoveryConditions: {
          items: ["leather"],
          skills: { tailoring: 15 },
        },
      },
      {
        id: "guitar_pick",
        name: "Custom Guitar Pick",
        description: "A personalized guitar pick that improves performance.",
        category: "music",
        ingredients: [
          { itemId: "plastic", quantity: 1 },
          { itemId: "sandpaper", quantity: 1 },
        ],
        result: {
          id: "guitar_pick",
          name: "Custom Guitar Pick",
          description: "A personalized guitar pick that improves performance.",
          type: "accessory",
          rarity: "common",
          value: 15,
          weight: 0.1,
          stackable: true,
          maxStack: 10,
          properties: {
            music_performance: 2,
          },
        },
        skillRequirements: {
          music_performance: 5,
        },
        craftingTime: 15,
        difficulty: "easy",
        discoveryConditions: {
          skills: { music_performance: 5 },
        },
      },
      {
        id: "demo_cd",
        name: "Demo CD",
        description: "A professionally recorded demo of your music.",
        category: "music",
        ingredients: [
          { itemId: "blank_cd", quantity: 1 },
          { itemId: "cd_case", quantity: 1 },
        ],
        result: {
          id: "demo_cd",
          name: "Demo CD",
          description: "A professionally recorded demo of your music.",
          type: "quest",
          rarity: "uncommon",
          value: 100,
          weight: 0.2,
          stackable: true,
          maxStack: 10,
          properties: {
            fame: 5,
          },
        },
        skillRequirements: {
          recording: 15,
          composition: 10,
        },
        craftingTime: 180,
        difficulty: "medium",
        discoveryConditions: {
          skills: { recording: 10 },
        },
      },
      {
        id: "stage_outfit",
        name: "Custom Stage Outfit",
        description: "A flashy outfit designed for performances.",
        category: "clothing",
        ingredients: [
          { itemId: "fabric", quantity: 4 },
          { itemId: "sequins", quantity: 2 },
          { itemId: "thread", quantity: 2 },
        ],
        result: {
          id: "stage_outfit",
          name: "Custom Stage Outfit",
          description: "A flashy outfit designed for performances.",
          type: "clothing",
          rarity: "rare",
          value: 350,
          weight: 2,
          stackable: false,
          maxStack: 1,
          properties: {
            stage_presence: 10,
            charisma: 5,
          },
        },
        skillRequirements: {
          tailoring: 30,
          stage_presence: 20,
        },
        craftingTime: 240,
        difficulty: "hard",
        discoveryConditions: {
          items: ["sequins"],
          skills: { tailoring: 25 },
        },
      },
    ]
  }

  private initializeCategories(): void {
    this.craftingCategories = [
      {
        id: "consumables",
        name: "Consumables",
        description: "Items that can be consumed for various effects.",
        icon: "potion",
      },
      {
        id: "clothing",
        name: "Clothing",
        description: "Wearable items that provide protection and style.",
        icon: "shirt",
      },
      {
        id: "music",
        name: "Music Equipment",
        description: "Items related to music performance and recording.",
        icon: "music",
      },
      {
        id: "accessories",
        name: "Accessories",
        description: "Small items that provide various bonuses.",
        icon: "gem",
      },
    ]
  }

  craftItem(recipeId: string): CraftingResult {
    const recipe = this.recipes.find((r) => r.id === recipeId)
    if (!recipe) {
      return {
        success: false,
        message: "Recipe not found",
      }
    }

    // Check if recipe is discovered
    if (!this.discoveredRecipes.has(recipeId)) {
      return {
        success: false,
        message: "Recipe not discovered yet",
      }
    }

    // Check skill requirements
    const character = this.gameEngine.getCharacterManager().getCharacter()
    if (recipe.skillRequirements) {
      for (const [skill, level] of Object.entries(recipe.skillRequirements)) {
        if ((character.skills[skill] || 0) < level) {
          return {
            success: false,
            message: `Requires ${skill} level ${level}`,
          }
        }
      }
    }

    // Check ingredients
    const inventory = this.gameEngine.getInventoryManager().getInventory()
    for (const ingredient of recipe.ingredients) {
      const inventoryItem = inventory.items.find((slot) => slot.item.id === ingredient.itemId)
      if (!inventoryItem || inventoryItem.quantity < ingredient.quantity) {
        return {
          success: false,
          message: `Not enough ${ingredient.itemId}`,
        }
      }
    }

    // Remove ingredients
    for (const ingredient of recipe.ingredients) {
      this.gameEngine.getInventoryManager().removeItem(ingredient.itemId, ingredient.quantity)
    }

    // Add result to inventory
    this.gameEngine.getInventoryManager().addItem(recipe.result, 1)

    // Grant experience based on difficulty
    let experienceGain = 0
    switch (recipe.difficulty) {
      case "easy":
        experienceGain = 10
        break
      case "medium":
        experienceGain = 25
        break
      case "hard":
        experienceGain = 50
        break
      case "expert":
        experienceGain = 100
        break
    }

    // Add skill experience
    if (recipe.skillRequirements) {
      for (const skill of Object.keys(recipe.skillRequirements)) {
        this.gameEngine.getCharacterManager().addSkillExperience(skill, experienceGain)
      }
    }

    this.emit("itemCrafted", { recipe, result: recipe.result })

    return {
      success: true,
      message: `Successfully crafted ${recipe.name}`,
      item: recipe.result,
      experienceGained: experienceGain,
    }
  }

  checkForRecipeDiscovery(): void {
    const character = this.gameEngine.getCharacterManager().getCharacter()
    const inventory = this.gameEngine.getInventoryManager().getInventory()

    // Get all item IDs in inventory
    const inventoryItemIds = new Set(inventory.items.map((slot) => slot.item.id))

    // Check each undiscovered recipe
    this.recipes.forEach((recipe) => {
      if (this.discoveredRecipes.has(recipe.id)) {
        return // Skip already discovered recipes
      }

      // Check discovery conditions
      let canDiscover = true

      // Check required items
      if (recipe.discoveryConditions?.items) {
        for (const itemId of recipe.discoveryConditions.items) {
          if (!inventoryItemIds.has(itemId)) {
            canDiscover = false
            break
          }
        }
      }

      // Check required skills
      if (canDiscover && recipe.discoveryConditions?.skills) {
        for (const [skill, level] of Object.entries(recipe.discoveryConditions.skills)) {
          if ((character.skills[skill] || 0) < level) {
            canDiscover = false
            break
          }
        }
      }

      // Discover recipe if conditions met
      if (canDiscover) {
        this.discoveredRecipes.add(recipe.id)
        this.emit("recipeDiscovered", { recipe })
      }
    })
  }

  getAvailableRecipes(): Recipe[] {
    return this.recipes.filter((recipe) => this.discoveredRecipes.has(recipe.id))
  }

  getAllRecipes(): Recipe[] {
    return [...this.recipes]
  }

  getDiscoveredRecipes(): Recipe[] {
    return this.recipes.filter((recipe) => this.discoveredRecipes.has(recipe.id))
  }

  getCraftingCategories(): CraftingCategory[] {
    return [...this.craftingCategories]
  }

  getRecipeById(recipeId: string): Recipe | undefined {
    return this.recipes.find((r) => r.id === recipeId)
  }

  canCraftRecipe(recipeId: string): {
    canCraft: boolean
    missingIngredients: CraftingIngredient[]
    missingSkills: Record<string, number>
  } {
    const recipe = this.recipes.find((r) => r.id === recipeId)
    if (!recipe || !this.discoveredRecipes.has(recipeId)) {
      return {
        canCraft: false,
        missingIngredients: [],
        missingSkills: {},
      }
    }

    const character = this.gameEngine.getCharacterManager().getCharacter()
    const inventory = this.gameEngine.getInventoryManager().getInventory()

    const missingIngredients: CraftingIngredient[] = []
    const missingSkills: Record<string, number> = {}

    // Check ingredients
    for (const ingredient of recipe.ingredients) {
      const inventoryItem = inventory.items.find((slot) => slot.item.id === ingredient.itemId)
      if (!inventoryItem || inventoryItem.quantity < ingredient.quantity) {
        const missingQuantity = ingredient.quantity - (inventoryItem?.quantity || 0)
        missingIngredients.push({
          itemId: ingredient.itemId,
          quantity: missingQuantity,
        })
      }
    }

    // Check skills
    if (recipe.skillRequirements) {
      for (const [skill, level] of Object.entries(recipe.skillRequirements)) {
        if ((character.skills[skill] || 0) < level) {
          missingSkills[skill] = level - (character.skills[skill] || 0)
        }
      }
    }

    return {
      canCraft: missingIngredients.length === 0 && Object.keys(missingSkills).length === 0,
      missingIngredients,
      missingSkills,
    }
  }

  discoverRecipe(recipeId: string): boolean {
    const recipe = this.recipes.find((r) => r.id === recipeId)
    if (!recipe) {
      return false
    }

    this.discoveredRecipes.add(recipeId)
    this.emit("recipeDiscovered", { recipe })
    return true
  }
}
