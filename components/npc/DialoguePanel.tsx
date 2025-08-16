"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquare, User, ArrowRight } from "lucide-react"
import type { DialogueNode } from "@/lib/game/types/GameTypes"

interface DialoguePanelProps {
  npcId: string
  npcName: string
  npcAvatar?: string
  currentNode: DialogueNode
  onSelectOption: (optionIndex: number) => void
  onEndDialogue: () => void
}

export function DialoguePanel({
  npcId,
  npcName,
  npcAvatar,
  currentNode,
  onSelectOption,
  onEndDialogue,
}: DialoguePanelProps) {
  const [dialogueHistory, setDialogueHistory] = useState<Array<{ speaker: "npc" | "player"; text: string }>>([])
  const [animatingText, setAnimatingText] = useState("")
  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  // Add NPC's current dialogue to history when node changes
  useEffect(() => {
    if (currentNode) {
      setDialogueHistory((prev) => [...prev, { speaker: "npc", text: currentNode.text }])
      animateText(currentNode.text)
    }
  }, [currentNode])

  // Text animation effect
  const animateText = (text: string) => {
    setIsAnimating(true)
    setAnimatingText("")

    let index = 0
    const interval = setInterval(() => {
      setAnimatingText((prev) => prev + text[index])
      index++

      if (index >= text.length) {
        clearInterval(interval)
        setIsAnimating(false)
      }
    }, 20) // Speed of text animation
  }

  const handleSelectOption = (optionIndex: number) => {
    // Add player's response to history
    setDialogueHistory((prev) => [...prev, { speaker: "player", text: currentNode.options[optionIndex].text }])

    setSelectedOption(optionIndex)

    // Short delay before processing the selection
    setTimeout(() => {
      onSelectOption(optionIndex)
      setSelectedOption(null)
    }, 500)
  }

  return (
    <Card className="bg-black/20 border-slate-700">
      <CardHeader className="flex flex-row items-center space-x-4 pb-2">
        <Avatar className="h-12 w-12">
          {npcAvatar ? (
            <AvatarImage src={npcAvatar || "/placeholder.svg"} alt={npcName} />
          ) : (
            <AvatarFallback className="bg-slate-700 text-white">{npcName[0]}</AvatarFallback>
          )}
        </Avatar>
        <div>
          <CardTitle className="text-white">{npcName}</CardTitle>
          <p className="text-xs text-slate-400">Talking to you</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-64 pr-4">
          <div className="space-y-4">
            {dialogueHistory.map((entry, index) => (
              <div
                key={index}
                className={`flex ${entry.speaker === "npc" ? "justify-start" : "justify-end"} items-start gap-2`}
              >
                {entry.speaker === "npc" && (
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    entry.speaker === "npc" ? "bg-slate-800 text-white" : "bg-blue-600 text-white"
                  }`}
                >
                  <p className="text-sm">
                    {index === dialogueHistory.length - 1 && entry.speaker === "npc" && isAnimating
                      ? animatingText
                      : entry.text}
                  </p>
                </div>
                {entry.speaker === "player" && (
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="space-y-2">
          {!isAnimating &&
            currentNode.options.map((option, index) => (
              <Button
                key={index}
                variant={selectedOption === index ? "default" : "outline"}
                className="w-full justify-start text-left"
                onClick={() => handleSelectOption(index)}
                disabled={selectedOption !== null}
              >
                <ArrowRight className="w-4 h-4 mr-2 flex-shrink-0" />
                <span>{option.text}</span>
              </Button>
            ))}

          <Button variant="ghost" className="w-full mt-2" onClick={onEndDialogue}>
            End Conversation
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
