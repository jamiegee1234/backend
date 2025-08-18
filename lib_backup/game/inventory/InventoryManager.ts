import { EventEmitter } from 'events'
import type { GameEngine } from "../GameEngine"
import type { Inventory, InventoryItem, Item, ItemType, ItemRarity } from "../types/GameTypes"

export class InventoryManager extends EventEmitter {
  private engine: GameEngine
  private inventory: Inventory

  constructor(engine: GameEngine) {
    super()
    this.engine = engine
    this.inventory = this.createDefaultInventory()
  }

  private createDefaultInventory(): Inventory {
    return {
      items: [],
      maxSlots: 20,
      gold: 100,
    }
  }

  getInventory(): Inventory {
    return { ...this.inventory, items: [...this.inventory.items] }
  }

  getInventoryState(): Inventory {
    return this.getInventory()
  }

  addItem(item: Item, quantity = 1): boolean {
    // Check if item is stackable and already exists
    if (item.stackable) {
      const existingItem = this.inventory.items.find((invItem) => invItem.item.id === item.id)
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity
        if (newQuantity <= item.maxStack) {
          existingItem.quantity = newQuantity
          this.emit("itemAdded", { item, quantity, totalQuantity: existingItem.quantity })
          return true
        } else {
          // Add as much as possible to existing stack
          const addToExisting = item.maxStack - existingItem.quantity
          existingItem.quantity = item.maxStack
          quantity -= addToExisting

          // Continue to add remaining quantity in new slots
        }
      }
    }

    // Add to new slots
    while (quantity > 0) {
      if (this.inventory.items.length >= this.inventory.maxSlots) {
        this.emit("inventoryFull")
        return false
      }

      const nextSlot = this.getNextAvailableSlot()
      const quantityToAdd = item.stackable ? Math.min(quantity, item.maxStack) : 1

      const inventoryItem: InventoryItem = {
        item: { ...item },
        quantity: quantityToAdd,
        slot: nextSlot,
      }

      this.inventory.items.push(inventoryItem)
      quantity -= quantityToAdd

      this.emit("itemAdded", { item, quantity: quantityToAdd, slot: nextSlot })
    }

    return true
  }

  removeItem(itemId: string, quantity = 1): boolean {
    const inventoryItems = this.inventory.items.filter((invItem) => invItem.item.id === itemId)

    if (inventoryItems.length === 0) {
      return false
    }

    let remainingToRemove = quantity
    const itemsToRemove: number[] = []

    // Remove from stacks, starting with the smallest quantities
    inventoryItems.sort((a, b) => a.quantity - b.quantity)

    for (let i = 0; i < inventoryItems.length && remainingToRemove > 0; i++) {
      const invItem = inventoryItems[i]
      const removeFromThis = Math.min(remainingToRemove, invItem.quantity)

      invItem.quantity -= removeFromThis
      remainingToRemove -= removeFromThis

      if (invItem.quantity === 0) {
        const index = this.inventory.items.indexOf(invItem)
        itemsToRemove.push(index)
      }
    }

    // Remove empty stacks
    itemsToRemove.sort((a, b) => b - a) // Remove from end to start
    itemsToRemove.forEach((index) => {
      this.inventory.items.splice(index, 1)
    })

    this.emit("itemRemoved", { itemId, quantity: quantity - remainingToRemove })
    return remainingToRemove === 0
  }

  hasItem(itemId: string, quantity = 1): boolean {
    const totalQuantity = this.inventory.items
      .filter((invItem) => invItem.item.id === itemId)
      .reduce((sum, invItem) => sum + invItem.quantity, 0)

    return totalQuantity >= quantity
  }

  getItemQuantity(itemId: string): number {
    return this.inventory.items
      .filter((invItem) => invItem.item.id === itemId)
      .reduce((sum, invItem) => sum + invItem.quantity, 0)
  }

  getItemsByType(type: ItemType): InventoryItem[] {
    return this.inventory.items.filter((invItem) => invItem.item.type === type)
  }

  getItemsByRarity(rarity: ItemRarity): InventoryItem[] {
    return this.inventory.items.filter((invItem) => invItem.item.rarity === rarity)
  }

  moveItem(fromSlot: number, toSlot: number): boolean {
    const fromItem = this.inventory.items.find((item) => item.slot === fromSlot)
    const toItem = this.inventory.items.find((item) => item.slot === toSlot)

    if (!fromItem) return false

    if (toItem) {
      // Swap items
      toItem.slot = fromSlot
      fromItem.slot = toSlot
    } else {
      // Move to empty slot
      fromItem.slot = toSlot
    }

    this.emit("itemMoved", { fromSlot, toSlot })
    return true
  }

  sortInventory(): void {
    // Sort by type, then rarity, then name
    this.inventory.items.sort((a, b) => {
      if (a.item.type !== b.item.type) {
        return a.item.type.localeCompare(b.item.type)
      }

      const rarityOrder = ["common", "uncommon", "rare", "epic", "legendary", "artifact"]
      const aRarityIndex = rarityOrder.indexOf(a.item.rarity)
      const bRarityIndex = rarityOrder.indexOf(b.item.rarity)

      if (aRarityIndex !== bRarityIndex) {
        return bRarityIndex - aRarityIndex // Higher rarity first
      }

      return a.item.name.localeCompare(b.item.name)
    })

    // Reassign slots
    this.inventory.items.forEach((item, index) => {
      item.slot = index
    })

    this.emit("inventorySorted")
  }

  expandInventory(additionalSlots: number): void {
    this.inventory.maxSlots += additionalSlots
    this.emit("inventoryExpanded", { newMaxSlots: this.inventory.maxSlots })
  }

  getInventoryValue(): number {
    return this.inventory.items.reduce((total, invItem) => {
      return total + invItem.item.value * invItem.quantity
    }, 0)
  }

  getInventoryWeight(): number {
    return this.inventory.items.reduce((total, invItem) => {
      return total + invItem.item.weight * invItem.quantity
    }, 0)
  }

  private getNextAvailableSlot(): number {
    const usedSlots = new Set(this.inventory.items.map((item) => item.slot))
    for (let i = 0; i < this.inventory.maxSlots; i++) {
      if (!usedSlots.has(i)) {
        return i
      }
    }
    return this.inventory.items.length
  }

  // Utility methods for creating items
  createItem(config: {
    id: string
    name: string
    description: string
    type: ItemType
    rarity: ItemRarity
    value: number
    weight?: number
    stackable?: boolean
    maxStack?: number
    properties?: any
  }): Item {
    return {
      id: config.id,
      name: config.name,
      description: config.description,
      type: config.type,
      rarity: config.rarity,
      value: config.value,
      weight: config.weight || 1,
      stackable: config.stackable || false,
      maxStack: config.maxStack || 1,
      properties: config.properties || {},
    }
  }

  // Predefined starter items
  addStarterItems(): void {
    const starterItems = [
      this.createItem({
        id: "health-potion",
        name: "Health Potion",
        description: "Restores 50 health points.",
        type: "consumable",
        rarity: "common",
        value: 25,
        weight: 0.5,
        stackable: true,
        maxStack: 10,
        properties: { healing: 50 },
      }),
      this.createItem({
        id: "energy-drink",
        name: "Energy Drink",
        description: "Restores 30 energy points.",
        type: "consumable",
        rarity: "common",
        value: 15,
        weight: 0.3,
        stackable: true,
        maxStack: 10,
        properties: { energyRestore: 30 },
      }),
      this.createItem({
        id: "basic-sword",
        name: "Basic Sword",
        description: "A simple iron sword.",
        type: "weapon",
        rarity: "common",
        value: 100,
        weight: 3,
        stackable: false,
        maxStack: 1,
        properties: { damage: 15 },
      }),
    ]

    starterItems.forEach((item) => {
      this.addItem(item, item.stackable ? 3 : 1)
    })
  }

  // Save/Load
  serialize(): any {
    return {
      inventory: this.inventory,
    }
  }

  deserialize(data: any): void {
    if (data.inventory) {
      this.inventory = data.inventory
    }
  }

  async initialize(): Promise<void> {
    return
  }

  update(_dt: number): void {
    // Item cooldowns, auto-sort, etc.
  }

  async giveStartingItems(characterId: string): Promise<void> {
    const character = this.engine.getCharacterManager().getCharacterState()
    if (character.id !== characterId) return

    this.addStarterItems()
  }
}
