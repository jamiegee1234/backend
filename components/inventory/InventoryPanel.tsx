"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, ShoppingBag, Trash2, PlusCircle, Sword, Shield, Shirt, Pill, Coffee, Gift } from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { Item, InventorySlot } from "@/lib/game/types/GameTypes"

interface InventoryPanelProps {
  gameEngine: GameEngine
}

export function InventoryPanel({ gameEngine }: InventoryPanelProps) {
  const [inventoryManager] = useState(() => gameEngine.getInventoryManager())
  const [inventory, setInventory] = useState<{ items: InventorySlot[]; maxSlots: number }>({ items: [], maxSlots: 20 })
  const [selectedItem, setSelectedItem] = useState<InventorySlot | null>(null)
  const [equippedItems, setEquippedItems] = useState<Record<string, Item>>({})
  const [gold, setGold] = useState(0)

  const handleUseItem = (item: Item) => {
    inventoryManager.useItem(item.id)
  }

  const handleEquipItem = (item: Item) => {
    const slot = getItemSlot(item)
    if (slot) {
      inventoryManager.equipItem(item.id, slot)
    }
  }

  const handleUnequipItem = (slot: string) => {
    inventoryManager.unequipItem(slot)
  }

  const handleDropItem = (itemId: string) => {
    inventoryManager.removeItem(itemId, 1)
  }

  const getItemIcon = (item: Item) => {
    switch (item.type) {
      case "weapon":
        return <Sword className="w-5 h-5" />
      case "armor":
        return <Shield className="w-5 h-5" />
      case "clothing":
        return <Shirt className="w-5 h-5" />
      case "consumable":
        return item.properties.healing ? <Pill className="w-5 h-5" /> : <Coffee className="w-5 h-5" />
      case "quest":
        return <Gift className="w-5 h-5" />
      default:
        return <Package className="w-5 h-5" />
    }
  }

  const getItemSlot = (item: Item): string | null => {
    switch (item.type) {
      case "weapon":
        return "weapon"
      case "armor":
        return "armor"
      case "clothing":
        return "clothing"
      case "accessory":
        return "accessory"
      default:
        return null
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-slate-500"
      case "uncommon":
        return "bg-green-500"
      case "rare":
        return "bg-blue-500"
      case "epic":
        return "bg-purple-500"
      case "legendary":
        return "bg-orange-500"
      default:
        return "bg-slate-500"
    }
  }

  const getItemTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1)
  }

  useEffect(() => {
    // Initialize inventory
    const initialInventory = inventoryManager.getInventory()
    setInventory(initialInventory)
    setEquippedItems(inventoryManager.getEquippedItems())
    setGold(gameEngine.getCharacterManager().getCharacter().gold)

    // Listen for inventory events
    const handleInventoryChanged = () => {
      setInventory(inventoryManager.getInventory())
      setEquippedItems(inventoryManager.getEquippedItems())
      setGold(gameEngine.getCharacterManager().getCharacter().gold)
    }

    const handleGoldChanged = (data: any) => {
      setGold(data.gold)
    }

    inventoryManager.on("itemAdded", handleInventoryChanged)
    inventoryManager.on("itemRemoved", handleInventoryChanged)
    inventoryManager.on("itemEquipped", handleInventoryChanged)
    inventoryManager.on("itemUnequipped", handleInventoryChanged)
    gameEngine.getCharacterManager().on("goldChanged", handleGoldChanged)

    return () => {
      inventoryManager.off("itemAdded", handleInventoryChanged)
      inventoryManager.off("itemRemoved", handleInventoryChanged)
      inventoryManager.off("itemEquipped", handleInventoryChanged)
      inventoryManager.off("itemUnequipped", handleInventoryChanged)
      gameEngine.getCharacterManager().off("goldChanged", handleGoldChanged)
    }
  }, [inventoryManager, gameEngine])

  return (
    <div className="space-y-6">
      {/* Inventory Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-white" />
          <h2 className="text-xl font-bold text-white">Inventory</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-yellow-400 font-bold">${gold}</span>
          <Badge className="bg-slate-700">
            {inventory.items.length}/{inventory.maxSlots}
          </Badge>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="items" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800">
          <TabsTrigger value="items" className="text-white">
            Items
          </TabsTrigger>
          <TabsTrigger value="equipped" className="text-white">
            Equipped
          </TabsTrigger>
          <TabsTrigger value="stats" className="text-white">
            Stats
          </TabsTrigger>
        </TabsList>

        <TabsContent value="items" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardContent className="p-4">
              <ScrollArea className="h-96">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {inventory.items.length === 0 ? (
                    <div className="col-span-2 text-center py-8">
                      <p className="text-slate-400">Your inventory is empty</p>
                    </div>
                  ) : (
                    inventory.items.map((slot) => (
                      <Card
                        key={slot.item.id}
                        className={`bg-slate-800 border-slate-600 cursor-pointer ${selectedItem?.item.id === slot.item.id ? "border-blue-500" : ""}`}
                        onClick={() => setSelectedItem(slot)}
                      >
                        <CardContent className="p-4 flex items-start gap-3">
                          <div className="bg-slate-700 p-2 rounded-md">{getItemIcon(slot.item)}</div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-white font-medium">{slot.item.name}</h3>
                              {slot.quantity > 1 && <Badge className="bg-slate-600">x{slot.quantity}</Badge>}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge className={getRarityColor(slot.item.rarity)}>{slot.item.rarity}</Badge>
                              <span className="text-xs text-slate-400">{getItemTypeLabel(slot.item.type)}</span>
                            </div>
                            <p className="text-slate-300 text-sm mt-1">{slot.item.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-slate-400">Value: ${slot.item.value}</span>
                              {slot.item.weight && (
                                <span className="text-xs text-slate-400">Weight: {slot.item.weight}</span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {selectedItem && (
            <Card className="bg-black/20 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Item Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-2">
                {selectedItem.item.type === "consumable" && (
                  <Button onClick={() => handleUseItem(selectedItem.item)}>Use</Button>
                )}
                {(selectedItem.item.type === "weapon" ||
                  selectedItem.item.type === "armor" ||
                  selectedItem.item.type === "clothing" ||
                  selectedItem.item.type === "accessory") && (
                  <Button onClick={() => handleEquipItem(selectedItem.item)}>Equip</Button>
                )}
                <Button variant="outline" onClick={() => handleDropItem(selectedItem.item.id)}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Drop
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="equipped" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Equipped Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(equippedItems).length === 0 ? (
                  <div className="col-span-2 text-center py-8">
                    <p className="text-slate-400">No items equipped</p>
                  </div>
                ) : (
                  Object.entries(equippedItems).map(([slot, item]) => (
                    <Card key={slot} className="bg-slate-800 border-slate-600">
                      <CardContent className="p-4 flex items-start gap-3">
                        <div className="bg-slate-700 p-2 rounded-md">{getItemIcon(item)}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-white font-medium">{item.name}</h3>
                            <Badge className="bg-blue-600">{slot}</Badge>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className={getRarityColor(item.rarity)}>{item.rarity}</Badge>
                          </div>
                          <p className="text-slate-300 text-sm mt-1">{item.description}</p>

                          {/* Item stats */}
                          {item.properties && Object.entries(item.properties).length > 0 && (
                            <div className="mt-2 space-y-1">
                              {Object.entries(item.properties).map(([key, value]) => (
                                <div key={key} className="flex items-center gap-2">
                                  <span className="text-xs text-slate-400">{key}:</span>
                                  <span className="text-xs text-white">{value}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          <Button
                            variant="outline"
                            size="sm"
                            className="mt-2 bg-transparent"
                            onClick={() => handleUnequipItem(slot)}
                          >
                            Unequip
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Inventory Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Capacity</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white">
                      {inventory.items.length}/{inventory.maxSlots}
                    </span>
                    <Button variant="outline" size="sm" disabled={inventory.maxSlots >= 50}>
                      <PlusCircle className="w-4 h-4 mr-1" />
                      Upgrade ($500)
                    </Button>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Total Value</span>
                  <span className="text-white">
                    ${inventory.items.reduce((total, slot) => total + slot.item.value * slot.quantity, 0)}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Items by Rarity</span>
                  <div className="flex gap-2">
                    {["common", "uncommon", "rare", "epic", "legendary"].map((rarity) => {
                      const count = inventory.items.filter((slot) => slot.item.rarity === rarity).length
                      if (count === 0) return null
                      return (
                        <Badge key={rarity} className={getRarityColor(rarity)}>
                          {count}
                        </Badge>
                      )
                    })}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Items by Type</span>
                  <div className="flex flex-wrap gap-2 justify-end">
                    {["weapon", "armor", "clothing", "consumable", "quest", "misc"].map((type) => {
                      const count = inventory.items.filter((slot) => slot.item.type === type).length
                      if (count === 0) return null
                      return (
                        <Badge key={type} className="bg-slate-600">
                          {type}: {count}
                        </Badge>
                      )
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
