"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sword, Shield, Heart, Zap, SkipForward, X, AlertTriangle, Award } from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { CombatState, CombatSkill, CombatResult } from "@/lib/game/combat/CombatTypes"

interface CombatPanelProps {
  gameEngine: GameEngine
  onClose?: () => void
}

export function CombatPanel({ gameEngine, onClose }: CombatPanelProps) {
  const [combatManager] = useState(() => gameEngine.getCombatManager())
  const [combatState, setCombatState] = useState<CombatState | null>(null)
  const [combatLog, setCombatLog] = useState<string[]>([])
  const [availableSkills, setAvailableSkills] = useState<CombatSkill[]>([])
  const [selectedSkill, setSelectedSkill] = useState<CombatSkill | null>(null)
  const [combatResult, setCombatResult] = useState<CombatResult | null>(null)
  const [usableItems, setUsableItems] = useState<any[]>([])

  const handleUseSkill = (skill: CombatSkill) => {
    if (!combatState || combatState.finished) return

    const result = combatManager.performAction(skill.id)
    if (result) {
      setCombatState(result.combatState || null)
      setCombatLog(result.log || [])
      if (result.rewards) {
        setCombatResult(result)
      }
    }
  }

  const handleUseItem = (itemId: string) => {
    if (!combatState || combatState.finished) return

    const inventoryManager = gameEngine.getInventoryManager()
    const result = inventoryManager.useItem(itemId)
    if (result) {
      setCombatState(result.combatState || null)
      setCombatLog(result.log || [])
      if (result.rewards) {
        setCombatResult(result)
      }
    }
  }

  const handleFlee = () => {
    if (!combatState || combatState.finished) return

    const result = combatManager.fleeCombat()
    if (result.success) {
      setCombatState(result.combatState || null)
      setCombatLog(result.log || [])

      // Auto close after successful flee
      setTimeout(() => {
        if (onClose) onClose()
      }, 2000)
    } else {
      setCombatState(result.combatState || null)
      setCombatLog(result.log || [])
    }
  }

  const getHealthColor = (current: number, max: number) => {
    const percentage = (current / max) * 100
    if (percentage > 60) return "bg-green-500"
    if (percentage > 30) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getEnergyColor = (current: number, max: number) => {
    const percentage = (current / max) * 100
    if (percentage > 60) return "bg-blue-500"
    if (percentage > 30) return "bg-purple-500"
    return "bg-slate-500"
  }

  const getSkillTypeColor = (type: string) => {
    switch (type) {
      case "physical":
        return "bg-red-500"
      case "mental":
        return "bg-purple-500"
      case "defensive":
        return "bg-blue-500"
      case "special":
        return "bg-yellow-500"
      default:
        return "bg-slate-500"
    }
  }

  const isSkillUsable = (skill: CombatSkill) => {
    if (!combatState) return false

    // Check if on cooldown
    if (combatState.player.cooldowns[skill.id] > 0) return false

    // Check if enough energy
    if (combatState.player.energy < skill.energyCost) return false

    return true
  }

  useEffect(() => {
    // Initialize combat data
    setCombatState(combatManager.getCombatState())
    setCombatLog(combatManager.getCombatLog())
    setAvailableSkills(combatManager.getAvailableSkills())

    // Get usable items
    const inventory = gameEngine.getInventoryManager().getInventory()
    const consumables = inventory.items.filter(
      (slot) => slot.item.type === "consumable" && (slot.item.properties.healing || slot.item.properties.energyRestore),
    )
    setUsableItems(consumables)

    // Listen for combat events
    const handleCombatUpdated = (data: any) => {
      setCombatState(data.combatState)
      setCombatLog(data.log)
    }

    const handleCombatEnded = (data: any) => {
      setCombatResult(data)
    }

    combatManager.on("combatUpdated", handleCombatUpdated)
    combatManager.on("combatEnded", handleCombatEnded)

    return () => {
      combatManager.off("combatUpdated", handleCombatUpdated)
      combatManager.off("combatEnded", handleCombatEnded)
    }
  }, [combatManager, gameEngine])

  if (!combatState) {
    return <div className="text-white">No active combat</div>
  }

  if (combatResult) {
    return (
      <Card className="bg-black/20 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-center text-2xl">
            {combatResult.rewards ? "Victory!" : "Defeat!"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            {combatResult.rewards ? (
              <Award className="w-16 h-16 text-yellow-400" />
            ) : (
              <AlertTriangle className="w-16 h-16 text-red-400" />
            )}
          </div>

          <div className="text-center text-slate-300">
            {combatResult.rewards ? (
              <p>You defeated {combatState.enemy.name}!</p>
            ) : (
              <p>You were defeated by {combatState.enemy.name}!</p>
            )}
          </div>

          {combatResult.rewards && (
            <div className="space-y-3 bg-slate-800/50 p-4 rounded-lg">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Award className="w-5 h-5" />
                Rewards
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">Gold:</span>
                  <span className="text-white">{combatResult.rewards.gold}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-400">XP:</span>
                  <span className="text-white">{combatResult.rewards.experience}</span>
                </div>
              </div>

              {combatResult.rewards.items.length > 0 && (
                <div className="space-y-2">
                  <div className="text-slate-300">Items:</div>
                  <div className="flex flex-wrap gap-2">
                    {combatResult.rewards.items.map((item, index) => (
                      <Badge key={index} className="bg-slate-700">
                        {item
                          .split("_")
                          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                          .join(" ")}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <Button className="w-full" onClick={onClose}>
            Continue
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Combat Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sword className="w-6 h-6 text-red-400" />
          <h2 className="text-xl font-bold text-white">Combat</h2>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-slate-700">Round {combatState.round}</Badge>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Combatants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Player */}
        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center justify-between">
              <span>{combatState.player.name}</span>
              {combatState.turn === "player" && <Badge className="bg-green-500">Your Turn</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-400" />
                  <span className="text-slate-300">Health</span>
                </div>
                <span className="text-white">
                  {Math.round(combatState.player.health)}/{combatState.player.maxHealth}
                </span>
              </div>
              <Progress
                value={(combatState.player.health / combatState.player.maxHealth) * 100}
                className={`h-2 ${getHealthColor(combatState.player.health, combatState.player.maxHealth)}`}
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-300">Energy</span>
                </div>
                <span className="text-white">
                  {Math.round(combatState.player.energy)}/{combatState.player.maxEnergy}
                </span>
              </div>
              <Progress
                value={(combatState.player.energy / combatState.player.maxEnergy) * 100}
                className={`h-2 ${getEnergyColor(combatState.player.energy, combatState.player.maxEnergy)}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1">
                <Sword className="w-3 h-3 text-red-400" />
                <span className="text-slate-400">Damage:</span>
                <span className="text-white">{combatState.player.damage}</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-blue-400" />
                <span className="text-slate-400">Defense:</span>
                <span className="text-white">{combatState.player.defense}</span>
              </div>
            </div>

            {combatState.player.statusEffects.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {combatState.player.statusEffects.map((effect, index) => (
                  <Badge key={index} className="bg-purple-600">
                    {effect.type === "status"
                      ? effect.status
                      : `${effect.stat} ${effect.value > 0 ? "+" : ""}${effect.value}`}
                    ({effect.duration})
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enemy */}
        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center justify-between">
              <span>{combatState.enemy.name}</span>
              {combatState.turn === "enemy" && <Badge className="bg-red-500">Enemy Turn</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-400" />
                  <span className="text-slate-300">Health</span>
                </div>
                <span className="text-white">
                  {Math.round(combatState.enemy.health)}/{combatState.enemy.maxHealth}
                </span>
              </div>
              <Progress
                value={(combatState.enemy.health / combatState.enemy.maxHealth) * 100}
                className={`h-2 ${getHealthColor(combatState.enemy.health, combatState.enemy.maxHealth)}`}
              />
            </div>

            <div className="text-sm text-slate-300">{combatState.enemy.description}</div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1">
                <Sword className="w-3 h-3 text-red-400" />
                <span className="text-slate-400">Damage:</span>
                <span className="text-white">{combatState.enemy.damage}</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-blue-400" />
                <span className="text-slate-400">Defense:</span>
                <span className="text-white">{combatState.enemy.defense}</span>
              </div>
            </div>

            {combatState.enemy.statusEffects.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {combatState.enemy.statusEffects.map((effect, index) => (
                  <Badge key={index} className="bg-purple-600">
                    {effect.type === "status"
                      ? effect.status
                      : `${effect.stat} ${effect.value > 0 ? "+" : ""}${effect.value}`}
                    ({effect.duration})
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Combat Log */}
      <Card className="bg-black/20 border-slate-700">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-sm">Combat Log</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-24">
            <div className="space-y-1">
              {combatLog.map((log, index) => (
                <div key={index} className="text-sm text-slate-300">
                  {log}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Actions */}
      <Tabs defaultValue="skills" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800">
          <TabsTrigger value="skills" className="text-white">
            Skills
          </TabsTrigger>
          <TabsTrigger value="items" className="text-white">
            Items
          </TabsTrigger>
          <TabsTrigger value="flee" className="text-white">
            Flee
          </TabsTrigger>
        </TabsList>

        <TabsContent value="skills" className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {availableSkills.slice(0, 6).map((skill) => {
              const isUsable = isSkillUsable(skill)
              const cooldown = combatState.player.cooldowns[skill.id] || 0

              return (
                <Card
                  key={skill.id}
                  className={`bg-slate-800 border-slate-600 cursor-pointer ${selectedSkill?.id === skill.id ? "border-blue-500" : ""} ${!isUsable ? "opacity-50" : ""}`}
                  onClick={() => isUsable && setSelectedSkill(skill)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-medium">{skill.name}</h3>
                      <Badge className={getSkillTypeColor(skill.type)}>{skill.type}</Badge>
                    </div>

                    <p className="text-slate-300 text-xs mb-2">{skill.description}</p>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-blue-400" />
                        <span className="text-slate-300">{skill.energyCost}</span>
                      </div>

                      {skill.damage > 0 && (
                        <div className="flex items-center gap-1">
                          <Sword className="w-3 h-3 text-red-400" />
                          <span className="text-slate-300">{skill.damage}</span>
                        </div>
                      )}

                      {skill.cooldown > 0 && (
                        <div className="flex items-center gap-1">
                          <SkipForward className="w-3 h-3 text-yellow-400" />
                          <span className="text-slate-300">{cooldown > 0 ? `${cooldown}` : skill.cooldown}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {selectedSkill && (
            <div className="flex justify-center">
              <Button
                onClick={() => handleUseSkill(selectedSkill)}
                disabled={!isSkillUsable(selectedSkill) || combatState.turn !== "player" || combatState.finished}
              >
                Use {selectedSkill.name}
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="items" className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {usableItems.length === 0 ? (
              <div className="col-span-2 text-center py-8">
                <p className="text-slate-400">No usable items</p>
              </div>
            ) : (
              usableItems.map((slot) => (
                <Card key={slot.item.id} className="bg-slate-800 border-slate-600">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-medium">{slot.item.name}</h3>
                      {slot.quantity > 1 && <Badge className="bg-slate-600">x{slot.quantity}</Badge>}
                    </div>

                    <p className="text-slate-300 text-xs mb-2">{slot.item.description}</p>

                    <div className="flex flex-wrap gap-2 text-xs">
                      {slot.item.properties.healing && (
                        <div className="flex items-center gap-1">
                          <Heart className="w-3 h-3 text-red-400" />
                          <span className="text-slate-300">+{slot.item.properties.healing}</span>
                        </div>
                      )}

                      {slot.item.properties.energyRestore && (
                        <div className="flex items-center gap-1">
                          <Zap className="w-3 h-3 text-blue-400" />
                          <span className="text-slate-300">+{slot.item.properties.energyRestore}</span>
                        </div>
                      )}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 w-full bg-transparent"
                      onClick={() => handleUseItem(slot.item.id)}
                      disabled={combatState.turn !== "player" || combatState.finished}
                    >
                      Use
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="flee" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardContent className="p-4 text-center">
              <AlertTriangle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <p className="text-slate-300 mb-4">
                Attempting to flee has a chance of failure based on your speed compared to the enemy. If you fail, the
                enemy gets a free attack.
              </p>
              <Button
                variant="destructive"
                onClick={handleFlee}
                disabled={combatState.turn !== "player" || combatState.finished}
              >
                Attempt to Flee
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
