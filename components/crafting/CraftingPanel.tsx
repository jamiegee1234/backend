"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import {
  Hammer,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Shirt,
  PillBottleIcon as Potion,
  Music,
  Gem,
  Search,
  AlertCircle,
} from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { Recipe, CraftingCategory } from "@/lib/game/crafting/CraftingTypes"

interface CraftingPanelProps {
  gameEngine: GameEngine
}

export function CraftingPanel({ gameEngine }: CraftingPanelProps) {
  const [craftingManager] = useState(() => gameEngine.getCraftingManager())
  const [availableRecipes, setAvailableRecipes] = useState<Recipe[]>([])
  const [categories, setCategories] = useState<CraftingCategory[]>([])
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [craftingStatus, setCraftingStatus] = useState<{ message: string; success: boolean } | null>(null)
  const [craftingProgress, setCraftingProgress] = useState<number>(0)
  const [isCrafting, setIsCrafting] = useState<boolean>(false)
  const [craftingTimer, setCraftingTimer] = useState<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Initialize crafting data
    setAvailableRecipes(craftingManager.getAvailableRecipes())
    setCategories(craftingManager.getCraftingCategories())

    // Check for recipe discoveries
    craftingManager.checkForRecipeDiscovery()

    // Listen for crafting events
    const handleRecipeDiscovered = (data: any) => {
      setAvailableRecipes(craftingManager.getAvailableRecipes())
    }

    const handleItemCrafted = (data: any) => {
      setAvailableRecipes(craftingManager.getAvailableRecipes())
    }

    craftingManager.on("recipeDiscovered", handleRecipeDiscovered)
    craftingManager.on("itemCrafted", handleItemCrafted)

    return () => {
      craftingManager.off("recipeDiscovered", handleRecipeDiscovered)
      craftingManager.off("itemCrafted", handleItemCrafted)

      // Clear any ongoing crafting timer
      if (craftingTimer) {
        clearInterval(craftingTimer)
      }
    }
  }, [craftingManager, craftingTimer])

  const handleCraftItem = (recipe: Recipe) => {
    if (isCrafting) return

    // Check if can craft
    const craftCheck = craftingManager.canCraftRecipe(recipe.id)
    if (!craftCheck.canCraft) {
      let message = "Cannot craft: "
      if (craftCheck.missingIngredients.length > 0) {
        message += `Missing ingredients (${craftCheck.missingIngredients.map((i) => i.itemId).join(", ")}).`
      }
      if (Object.keys(craftCheck.missingSkills).length > 0) {
        message += ` Missing skills (${Object.entries(craftCheck.missingSkills)
          .map(([skill, level]) => `${skill} +${level}`)
          .join(", ")}).`
      }

      setCraftingStatus({
        message,
        success: false,
      })
      return
    }

    // Start crafting animation
    setIsCrafting(true)
    setCraftingProgress(0)

    const duration = recipe.craftingTime * 10 // Convert to milliseconds and speed up for demo
    const startTime = Date.now()
    const endTime = startTime + duration

    const timer = setInterval(() => {
      const now = Date.now()
      const elapsed = now - startTime
      const progress = Math.min(100, (elapsed / duration) * 100)

      setCraftingProgress(progress)

      if (now >= endTime) {
        clearInterval(timer)
        setIsCrafting(false)
        setCraftingTimer(null)

        // Complete crafting
        const result = craftingManager.craftItem(recipe.id)
        setCraftingStatus({
          message: result.message,
          success: result.success,
        })

        if (result.success) {
          // Update available recipes in case ingredients changed
          setAvailableRecipes(craftingManager.getAvailableRecipes())
        }
      }
    }, 50)

    setCraftingTimer(timer)
  }

  const getCategoryIcon = (categoryId: string) => {
    switch (categoryId) {
      case "consumables":
        return <Potion className="w-5 h-5" />
      case "clothing":
        return <Shirt className="w-5 h-5" />
      case "music":
        return <Music className="w-5 h-5" />
      case "accessories":
        return <Gem className="w-5 h-5" />
      default:
        return <Package className="w-5 h-5" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-500"
      case "medium":
        return "bg-yellow-500"
      case "hard":
        return "bg-orange-500"
      case "expert":
        return "bg-red-500"
      default:
        return "bg-slate-500"
    }
  }

  const filteredRecipes =
    selectedCategory === "all"
      ? availableRecipes
      : availableRecipes.filter((recipe) => recipe.category === selectedCategory)

  return (
    <div className="space-y-6">
      {/* Crafting Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Hammer className="w-6 h-6 text-white" />
          <h2 className="text-xl font-bold text-white">Crafting</h2>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-slate-700">{availableRecipes.length} Recipes</Badge>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("all")}
        >
          <Package className="w-4 h-4 mr-1" />
          All
        </Button>

        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
          >
            {getCategoryIcon(category.id)}
            <span className="ml-1">{category.name}</span>
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Recipe List */}
        <div className="md:col-span-2">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white">Available Recipes</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="grid grid-cols-1 gap-4">
                  {filteredRecipes.length === 0 ? (
                    <div className="text-center py-8">
                      <Search className="w-12 h-12 text-slate-500 mx-auto mb-2" />
                      <p className="text-slate-400">No recipes found</p>
                      <p className="text-slate-500 text-sm">
                        Discover new recipes by finding ingredients and improving skills
                      </p>
                    </div>
                  ) : (
                    filteredRecipes.map((recipe) => {
                      const craftCheck = craftingManager.canCraftRecipe(recipe.id)

                      return (
                        <Card
                          key={recipe.id}
                          className={`bg-slate-800 border-slate-600 cursor-pointer ${selectedRecipe?.id === recipe.id ? "border-blue-500" : ""}`}
                          onClick={() => setSelectedRecipe(recipe)}
                        >
                          <CardContent className="p-4 flex items-start gap-3">
                            <div className="bg-slate-700 p-2 rounded-md">{getCategoryIcon(recipe.category)}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="text-white font-medium">{recipe.name}</h3>
                                <Badge className={getDifficultyColor(recipe.difficulty)}>{recipe.difficulty}</Badge>
                              </div>
                              <p className="text-slate-300 text-sm mt-1">{recipe.description}</p>

                              <div className="flex items-center gap-2 mt-2">
                                <Clock className="w-4 h-4 text-slate-400" />
                                <span className="text-xs text-slate-400">{recipe.craftingTime}s</span>

                                {craftCheck.canCraft ? (
                                  <Badge className="bg-green-600 ml-auto">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Ready
                                  </Badge>
                                ) : (
                                  <Badge className="bg-red-600 ml-auto">
                                    <XCircle className="w-3 h-3 mr-1" />
                                    Missing Requirements
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Recipe Details */}
        <div>
          <Card className="bg-black/20 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-white">Recipe Details</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedRecipe ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-white text-lg font-semibold">{selectedRecipe.name}</h3>
                    <p className="text-slate-300 text-sm">{selectedRecipe.description}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-white font-medium">Ingredients</h4>
                    {selectedRecipe.ingredients.map((ingredient, index) => {
                      const inventory = gameEngine.getInventoryManager().getInventory()
                      const inventoryItem = inventory.items.find((slot) => slot.item.id === ingredient.itemId)
                      const hasEnough = inventoryItem && inventoryItem.quantity >= ingredient.quantity

                      return (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-slate-300">
                            {ingredient.itemId
                              .split("_")
                              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                              .join(" ")}
                          </span>
                          <span className={hasEnough ? "text-green-400" : "text-red-400"}>
                            {inventoryItem?.quantity || 0}/{ingredient.quantity}
                          </span>
                        </div>
                      )
                    })}
                  </div>

                  {selectedRecipe.skillRequirements && Object.keys(selectedRecipe.skillRequirements).length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-white font-medium">Required Skills</h4>
                      {Object.entries(selectedRecipe.skillRequirements).map(([skill, level]) => {
                        const character = gameEngine.getCharacterManager().getCharacter()
                        const currentLevel = character.skills[skill] || 0
                        const hasEnough = currentLevel >= level

                        return (
                          <div key={skill} className="flex items-center justify-between">
                            <span className="text-slate-300">
                              {skill
                                .split("_")
                                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                                .join(" ")}
                            </span>
                            <span className={hasEnough ? "text-green-400" : "text-red-400"}>
                              {currentLevel}/{level}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className="space-y-2">
                    <h4 className="text-white font-medium">Result</h4>
                    <div className="bg-slate-800 p-3 rounded-md">
                      <div className="flex items-center justify-between">
                        <span className="text-white">{selectedRecipe.result.name}</span>
                        <Badge className="bg-slate-600">{selectedRecipe.result.type}</Badge>
                      </div>
                      <p className="text-slate-300 text-sm mt-1">{selectedRecipe.result.description}</p>

                      {/* Item properties */}
                      {selectedRecipe.result.properties && Object.keys(selectedRecipe.result.properties).length > 0 && (
                        <div className="mt-2 space-y-1">
                          {Object.entries(selectedRecipe.result.properties).map(([key, value]) => (
                            <div key={key} className="flex items-center gap-2 text-xs">
                              <span className="text-slate-400">{key}:</span>
                              <span className="text-white">{value}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {isCrafting ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">Crafting...</span>
                        <span className="text-white">{Math.round(craftingProgress)}%</span>
                      </div>
                      <Progress value={craftingProgress} className="h-2" />
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={() => handleCraftItem(selectedRecipe)}
                      disabled={!craftingManager.canCraftRecipe(selectedRecipe.id).canCraft}
                    >
                      <Hammer className="w-4 h-4 mr-2" />
                      Craft Item
                    </Button>
                  )}

                  {craftingStatus && (
                    <div
                      className={`p-2 rounded-md ${craftingStatus.success ? "bg-green-900/50 border border-green-500" : "bg-red-900/50 border border-red-500"}`}
                    >
                      <div className="flex items-center gap-2">
                        {craftingStatus.success ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-400" />
                        )}
                        <span className={craftingStatus.success ? "text-green-300" : "text-red-300"}>
                          {craftingStatus.message}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-slate-500 mx-auto mb-2" />
                  <p className="text-slate-400">Select a recipe to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
