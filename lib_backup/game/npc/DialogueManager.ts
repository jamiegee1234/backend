import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"

export interface DialogueNode {
  id: string
  text: string
  speakerName?: string
  speakerId?: string
  emotion?: string
  options?: DialogueOption[]
  actions?: DialogueAction[]
  conditions?: DialogueCondition[]
  next?: string
}

export interface DialogueOption {
  text: string
  nextId: string
  conditions?: DialogueCondition[]
  actions?: DialogueAction[]
  skillCheck?: {
    skill: string
    difficulty: number
    successId: string
    failureId: string
  }
}

export interface DialogueAction {
  type:
    | "give_item"
    | "take_item"
    | "give_gold"
    | "take_gold"
    | "change_relationship"
    | "give_experience"
    | "start_quest"
    | "complete_objective"
    | "unlock_location"
    | "custom"
  value: any
  params?: Record<string, any>
}

export interface DialogueCondition {
  type:
    | "has_item"
    | "has_gold"
    | "has_skill"
    | "relationship_level"
    | "quest_active"
    | "quest_completed"
    | "location_discovered"
    | "custom"
  value: any
  params?: Record<string, any>
  operator?: "==" | "!=" | ">" | ">=" | "<" | "<="
}

export interface DialogueTree {
  id: string
  npcId: string
  initialNodeId: string
  nodes: Record<string, DialogueNode>
  metadata?: {
    title?: string
    description?: string
    tags?: string[]
    version?: string
  }
}

export class DialogueManager extends EventEmitter {
  private gameEngine: GameEngine
  private dialogueTrees: Map<string, DialogueTree> = new Map()
  private activeDialogue: {
    treeId: string
    currentNodeId: string
    npcId: string
    history: string[]
  } | null = null

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
    this.initializeDialogues()
  }

  async initialize(): Promise<void> {
    console.log("💬 Initializing Dialogue Manager...")
  }

  private initializeDialogues(): void {
    // Example dialogue trees
    const producerDialogue: DialogueTree = {
      id: "producer_mike_intro",
      npcId: "producer_mike",
      initialNodeId: "greeting",
      nodes: {
        greeting: {
          id: "greeting",
          text: "Hey there! I'm Mike, the producer here. Always looking for fresh talent. What can I do for you?",
          speakerName: "Mike Rodriguez",
          emotion: "friendly",
          options: [
            {
              text: "I'm interested in recording a demo.",
              nextId: "recording_demo",
            },
            {
              text: "What does a producer actually do?",
              nextId: "producer_role",
            },
            {
              text: "I've heard you're one of the best producers in town.",
              nextId: "flattery",
            },
            {
              text: "Nothing right now, just looking around.",
              nextId: "goodbye",
            },
          ],
        },
        recording_demo: {
          id: "recording_demo",
          text: "Recording a demo, huh? That's a great first step. My rates are $300 for a basic session. Got some material ready?",
          speakerName: "Mike Rodriguez",
          options: [
            {
              text: "Yes, I've been working on some songs.",
              nextId: "has_songs",
              actions: [
                {
                  type: "change_relationship",
                  value: 5,
                  params: { npcId: "producer_mike" },
                },
              ],
            },
            {
              text: "Not yet, I'm still writing.",
              nextId: "no_songs",
            },
            {
              text: "That's a bit expensive for me right now.",
              nextId: "expensive",
            },
          ],
        },
        has_songs: {
          id: "has_songs",
          text: "Great! I'd love to hear what you've got. When you're ready to book a session, come back with the cash and we'll make some magic happen.",
          speakerName: "Mike Rodriguez",
          emotion: "excited",
          actions: [
            {
              type: "unlock_location",
              value: "downtown_studio",
            },
          ],
          next: "goodbye",
        },
        no_songs: {
          id: "no_songs",
          text: "No problem. Writing is the foundation of everything. Take your time, make sure you've got material you believe in. Come back when you're ready.",
          speakerName: "Mike Rodriguez",
          next: "goodbye",
        },
        expensive: {
          id: "expensive",
          text: "Yeah, quality production isn't cheap. But think of it as an investment in your career. Maybe do some gigs to save up? The Blue Note has open mic nights.",
          speakerName: "Mike Rodriguez",
          actions: [
            {
              type: "unlock_location",
              value: "the_blue_note",
            },
          ],
          next: "goodbye",
        },
        producer_role: {
          id: "producer_role",
          text: "Good question! I'm basically the bridge between your creative vision and the technical aspects of recording. I help arrange songs, choose the right sounds, and make sure everything comes together cohesively.",
          speakerName: "Mike Rodriguez",
          emotion: "thoughtful",
          next: "producer_role_2",
        },
        producer_role_2: {
          id: "producer_role_2",
          text: "A good producer should enhance your sound without taking over. It's about serving the song, not my ego. Every artist needs something different from their producer.",
          speakerName: "Mike Rodriguez",
          options: [
            {
              text: "That sounds really valuable.",
              nextId: "value_producer",
              actions: [
                {
                  type: "change_relationship",
                  value: 10,
                  params: { npcId: "producer_mike" },
                },
              ],
            },
            {
              text: "I prefer to have complete creative control.",
              nextId: "creative_control",
              actions: [
                {
                  type: "change_relationship",
                  value: -5,
                  params: { npcId: "producer_mike" },
                },
              ],
            },
          ],
        },
        value_producer: {
          id: "value_producer",
          text: "It is! The right producer-artist relationship can take your music to places you never imagined. I'd be happy to work with you when you're ready.",
          speakerName: "Mike Rodriguez",
          emotion: "happy",
          next: "goodbye",
        },
        creative_control: {
          id: "creative_control",
          text: "I get that. Some artists work that way. Just remember that even the greatest musicians benefit from another perspective sometimes. Anyway, door's open if you change your mind.",
          speakerName: "Mike Rodriguez",
          emotion: "neutral",
          next: "goodbye",
        },
        flattery: {
          id: "flattery",
          text: "Haha, word gets around, huh? I've had some success, worked with some great artists. But I'm always looking for the next big thing. Maybe that's you?",
          speakerName: "Mike Rodriguez",
          emotion: "amused",
          options: [
            {
              text: "Absolutely it's me. I'm going to be huge.",
              nextId: "confident",
              skillCheck: {
                skill: "charisma",
                difficulty: 30,
                successId: "confident_success",
                failureId: "confident_failure",
              },
            },
            {
              text: "I'm just focused on making good music right now.",
              nextId: "humble",
              actions: [
                {
                  type: "change_relationship",
                  value: 5,
                  params: { npcId: "producer_mike" },
                },
              ],
            },
          ],
        },
        confident_success: {
          id: "confident_success",
          text: "I like your confidence! And you've got that star quality about you. Tell you what - when you're ready to record, I'll give you a 10% discount. Just remind me of this conversation.",
          speakerName: "Mike Rodriguez",
          emotion: "impressed",
          actions: [
            {
              type: "custom",
              value: "producer_discount",
              params: { discount: 0.1 },
            },
          ],
          next: "goodbye",
        },
        confident_failure: {
          id: "confident_failure",
          text: "Confidence is good, but in this industry, it needs to be backed up with talent and hard work. I've seen too many one-hit wonders come and go. Prove yourself first.",
          speakerName: "Mike Rodriguez",
          emotion: "skeptical",
          next: "goodbye",
        },
        humble: {
          id: "humble",
          text: "That's a good attitude. Focus on the craft first, the fame comes later if the music deserves it. I respect that approach.",
          speakerName: "Mike Rodriguez",
          emotion: "approving",
          next: "goodbye",
        },
        goodbye: {
          id: "goodbye",
          text: "Well, it was good chatting with you. Stop by anytime if you need production work or just want to talk music. This industry is all about connections.",
          speakerName: "Mike Rodriguez",
          emotion: "friendly",
        },
      },
    }

    // Add dialogues to the manager
    this.dialogueTrees.set(producerDialogue.id, producerDialogue)
  }

  startDialogue(npcId: string): boolean {
    // Find a dialogue tree for this NPC
    let dialogueTree: DialogueTree | undefined

    for (const tree of this.dialogueTrees.values()) {
      if (tree.npcId === npcId) {
        dialogueTree = tree
        break
      }
    }

    if (!dialogueTree) {
      return false
    }

    // Start the dialogue
    this.activeDialogue = {
      treeId: dialogueTree.id,
      currentNodeId: dialogueTree.initialNodeId,
      npcId,
      history: [],
    }

    const currentNode = this.getCurrentNode()
    if (currentNode) {
      this.activeDialogue.history.push(currentNode.text)
      this.emit("dialogueStarted", { npcId, node: currentNode })
    }

    return true
  }

  selectOption(optionIndex: number): DialogueNode | null {
    if (!this.activeDialogue) {
      return null
    }

    const currentNode = this.getCurrentNode()
    if (!currentNode || !currentNode.options || optionIndex >= currentNode.options.length) {
      return null
    }

    const selectedOption = currentNode.options[optionIndex]

    // Check conditions
    if (selectedOption.conditions && !this.checkConditions(selectedOption.conditions)) {
      return null
    }

    // Handle skill check
    if (selectedOption.skillCheck) {
      const check = selectedOption.skillCheck
      const character = this.gameEngine.getCharacterManager().getCharacter()
      const skillLevel = character.skills[check.skill] || 0

      // Skill check success or failure
      if (skillLevel >= check.difficulty) {
        // Success
        this.activeDialogue.currentNodeId = check.successId
      } else {
        // Failure
        this.activeDialogue.currentNodeId = check.failureId
      }
    } else {
      // Normal option
      this.activeDialogue.currentNodeId = selectedOption.nextId
    }

    // Execute actions
    if (selectedOption.actions) {
      this.executeActions(selectedOption.actions)
    }

    // Get the new node
    const newNode = this.getCurrentNode()
    if (newNode) {
      this.activeDialogue.history.push(newNode.text)

      // Execute node actions
      if (newNode.actions) {
        this.executeActions(newNode.actions)
      }

      // Auto-advance if there's a next node
      if (newNode.next && !newNode.options) {
        this.activeDialogue.currentNodeId = newNode.next
        const nextNode = this.getCurrentNode()
        if (nextNode) {
          this.activeDialogue.history.push(nextNode.text)

          // Execute next node actions
          if (nextNode.actions) {
            this.executeActions(nextNode.actions)
          }
        }
      }

      this.emit("dialogueAdvanced", { npcId: this.activeDialogue.npcId, node: newNode })
    }

    return newNode
  }

  endDialogue(): void {
    if (!this.activeDialogue) {
      return
    }

    const npcId = this.activeDialogue.npcId
    this.emit("dialogueEnded", { npcId, history: this.activeDialogue.history })
    this.activeDialogue = null
  }

  private getCurrentNode(): DialogueNode | null {
    if (!this.activeDialogue) {
      return null
    }

    const dialogueTree = this.dialogueTrees.get(this.activeDialogue.treeId)
    if (!dialogueTree) {
      return null
    }

    return dialogueTree.nodes[this.activeDialogue.currentNodeId] || null
  }

  private checkConditions(conditions: DialogueCondition[]): boolean {
    for (const condition of conditions) {
      switch (condition.type) {
        case "has_item":
          const inventory = this.gameEngine.getInventoryManager().getInventory()
          const hasItem = inventory.items.some((slot) => slot.item.id === condition.value)
          if (!hasItem) return false
          break

        case "has_gold":
          const character = this.gameEngine.getCharacterManager().getCharacter()
          const operator = condition.operator || ">="
          switch (operator) {
            case ">=":
              if (!(character.gold >= condition.value)) return false
              break
            case "==":
              if (!(character.gold === condition.value)) return false
              break
            case "<=":
              if (!(character.gold <= condition.value)) return false
              break
            case ">":
              if (!(character.gold > condition.value)) return false
              break
            case "<":
              if (!(character.gold < condition.value)) return false
              break
            case "!=":
              if (!(character.gold !== condition.value)) return false
              break
          }
          break

        case "has_skill":
          const char = this.gameEngine.getCharacterManager().getCharacter()
          const skillLevel = char.skills[condition.params?.skill] || 0
          const skillOperator = condition.operator || ">="
          switch (skillOperator) {
            case ">=":
              if (!(skillLevel >= condition.value)) return false
              break
            case "==":
              if (!(skillLevel === condition.value)) return false
              break
            case "<=":
              if (!(skillLevel <= condition.value)) return false
              break
            case ">":
              if (!(skillLevel > condition.value)) return false
              break
            case "<":
              if (!(skillLevel < condition.value)) return false
              break
            case "!=":
              if (!(skillLevel !== condition.value)) return false
              break
          }
          break
      }
    }

    return true
  }

  private executeActions(actions: DialogueAction[]): void {
    for (const action of actions) {
      switch (action.type) {
        case "take_item":
          this.gameEngine.getInventoryManager().removeItem(action.value, action.params?.quantity || 1)
          break

        case "give_gold":
          this.gameEngine.getCharacterManager().addGold(action.value)
          break

        case "take_gold":
          this.gameEngine.getCharacterManager().addGold(-action.value)
          break

        case "give_experience":
          this.gameEngine.getCharacterManager().addExperience(action.value)
          break

        case "custom":
          this.emit("customAction", { action, params: action.params })
          break
      }
    }
  }

  // Public API
  isDialogueActive(): boolean {
    return this.activeDialogue !== null
  }

  getCurrentDialogueNode(): DialogueNode | null {
    return this.getCurrentNode()
  }

  getDialogueHistory(): string[] {
    return this.activeDialogue?.history || []
  }

  getAvailableDialogues(npcId: string): DialogueTree[] {
    const dialogues: DialogueTree[] = []

    for (const tree of this.dialogueTrees.values()) {
      if (tree.npcId === npcId) {
        dialogues.push(tree)
      }
    }

    return dialogues
  }

  addDialogueTree(tree: DialogueTree): void {
    this.dialogueTrees.set(tree.id, tree)
  }

  removeDialogueTree(treeId: string): boolean {
    return this.dialogueTrees.delete(treeId)
  }
}
