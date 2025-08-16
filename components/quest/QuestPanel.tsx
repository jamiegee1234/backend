"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Scroll, CheckCircle, Clock, Star } from "lucide-react"
import { type Quest, type QuestState, QuestType, QuestStatus, ObjectiveType } from "@/lib/game/types/GameTypes"
import type { GameEngine } from "@/lib/game/GameEngine"

interface QuestPanelProps {
  gameEngine: GameEngine
  quests: QuestState
}

export function QuestPanel({ gameEngine, quests }: QuestPanelProps) {
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null)

  const getQuestTypeColor = (type: QuestType) => {
    switch (type) {
      case QuestType.MAIN:
        return "text-yellow-400 border-yellow-400"
      case QuestType.SIDE:
        return "text-blue-400 border-blue-400"
      case QuestType.DAILY:
        return "text-green-400 border-green-400"
      case QuestType.REPEATABLE:
        return "text-purple-400 border-purple-400"
      default:
        return "text-gray-400 border-gray-400"
    }
  }

  const getObjectiveIcon = (type: ObjectiveType) => {
    switch (type) {
      case ObjectiveType.KILL:
        return "⚔️"
      case ObjectiveType.COLLECT:
        return "📦"
      case ObjectiveType.TALK_TO:
        return "💬"
      case ObjectiveType.REACH_LOCATION:
        return "📍"
      case ObjectiveType.USE_ITEM:
        return "🔧"
      case ObjectiveType.CRAFT:
        return "🔨"
      default:
        return "❓"
    }
  }

  const handleAcceptQuest = (quest: Quest) => {
    console.log(`Accepting quest: ${quest.title}`)
    // This would integrate with the quest manager
  }

  const handleAbandonQuest = (quest: Quest) => {
    console.log(`Abandoning quest: ${quest.title}`)
    // This would integrate with the quest manager
  }

  const calculateQuestProgress = (quest: Quest) => {
    const completedObjectives = quest.objectives.filter((obj) => obj.completed).length
    return (completedObjectives / quest.objectives.length) * 100
  }

  return (
    <div className="space-y-4">
      {/* Quest Overview */}
      <Card className="bg-black/20 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Scroll className="w-5 h-5" />
            Quest Journal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-slate-400 text-sm">Active Quests</p>
              <p className="text-xl font-bold text-white">{quests.active.length}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Completed</p>
              <p className="text-xl font-bold text-green-400">{quests.completed.length}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Available</p>
              <p className="text-xl font-bold text-blue-400">{quests.available.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quest Tabs */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-black/20 border-slate-700">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Quest List */}
          <div className="lg:col-span-2 space-y-4">
            <TabsContent value="active">
              <QuestList
                quests={quests.active}
                onQuestSelect={setSelectedQuest}
                selectedQuest={selectedQuest}
                showProgress={true}
              />
            </TabsContent>

            <TabsContent value="available">
              <QuestList
                quests={quests.available}
                onQuestSelect={setSelectedQuest}
                selectedQuest={selectedQuest}
                showAccept={true}
                onAcceptQuest={handleAcceptQuest}
              />
            </TabsContent>

            <TabsContent value="completed">
              <QuestList
                quests={quests.completed}
                onQuestSelect={setSelectedQuest}
                selectedQuest={selectedQuest}
                showCompleted={true}
              />
            </TabsContent>
          </div>

          {/* Quest Details */}
          <div>
            <Card className="bg-black/20 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-lg">Quest Details</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedQuest ? (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-white font-medium mb-2">{selectedQuest.title}</h3>
                      <Badge variant="outline" className={getQuestTypeColor(selectedQuest.type)}>
                        {selectedQuest.type}
                      </Badge>
                    </div>

                    <p className="text-slate-300 text-sm">{selectedQuest.description}</p>

                    {/* Quest Progress */}
                    {selectedQuest.status === QuestStatus.ACTIVE && (
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-400">Progress</span>
                          <span className="text-white">
                            {selectedQuest.objectives.filter((obj) => obj.completed).length}/
                            {selectedQuest.objectives.length}
                          </span>
                        </div>
                        <Progress value={calculateQuestProgress(selectedQuest)} className="h-2" />
                      </div>
                    )}

                    {/* Objectives */}
                    <div>
                      <h4 className="text-white font-medium mb-2">Objectives</h4>
                      <div className="space-y-2">
                        {selectedQuest.objectives.map((objective, index) => (
                          <div
                            key={objective.id}
                            className={`flex items-center gap-2 p-2 rounded text-sm ${
                              objective.completed ? "bg-green-900/20" : "bg-slate-800"
                            }`}
                          >
                            <span className="text-lg">
                              {objective.completed ? "✅" : getObjectiveIcon(objective.type)}
                            </span>
                            <div className="flex-1">
                              <p className={objective.completed ? "text-green-400 line-through" : "text-white"}>
                                {objective.description}
                              </p>
                              {!objective.completed && objective.required > 1 && (
                                <p className="text-slate-400 text-xs">
                                  {objective.current}/{objective.required}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Rewards */}
                    {selectedQuest.rewards.length > 0 && (
                      <div>
                        <h4 className="text-white font-medium mb-2">Rewards</h4>
                        <div className="space-y-1">
                          {selectedQuest.rewards.map((reward, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span className="text-slate-400 capitalize">{reward.type}</span>
                              <span className="text-white">
                                {reward.type === "gold" ? `${reward.value} gold` : reward.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Time Limit */}
                    {selectedQuest.timeLimit && (
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-yellow-400" />
                        <span className="text-slate-400">Time Limit:</span>
                        <span className="text-yellow-400">
                          {Math.floor(selectedQuest.timeLimit / 3600)}h{" "}
                          {Math.floor((selectedQuest.timeLimit % 3600) / 60)}m
                        </span>
                      </div>
                    )}

                    {/* Quest Actions */}
                    <div className="space-y-2">
                      {selectedQuest.status === QuestStatus.AVAILABLE && (
                        <Button onClick={() => handleAcceptQuest(selectedQuest)} className="w-full">
                          Accept Quest
                        </Button>
                      )}
                      {selectedQuest.status === QuestStatus.ACTIVE && (
                        <Button variant="outline" onClick={() => handleAbandonQuest(selectedQuest)} className="w-full">
                          Abandon Quest
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Scroll className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">Select a quest to view details</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>
    </div>
  )
}

interface QuestListProps {
  quests: Quest[]
  onQuestSelect: (quest: Quest) => void
  selectedQuest: Quest | null
  showProgress?: boolean
  showAccept?: boolean
  showCompleted?: boolean
  onAcceptQuest?: (quest: Quest) => void
}

function QuestList({
  quests,
  onQuestSelect,
  selectedQuest,
  showProgress,
  showAccept,
  showCompleted,
  onAcceptQuest,
}: QuestListProps) {
  const getQuestTypeColor = (type: QuestType) => {
    switch (type) {
      case QuestType.MAIN:
        return "text-yellow-400 border-yellow-400"
      case QuestType.SIDE:
        return "text-blue-400 border-blue-400"
      case QuestType.DAILY:
        return "text-green-400 border-green-400"
      case QuestType.REPEATABLE:
        return "text-purple-400 border-purple-400"
      default:
        return "text-gray-400 border-gray-400"
    }
  }

  const calculateQuestProgress = (quest: Quest) => {
    const completedObjectives = quest.objectives.filter((obj) => obj.completed).length
    return (completedObjectives / quest.objectives.length) * 100
  }

  return (
    <Card className="bg-black/20 border-slate-700">
      <CardContent className="p-4">
        {quests.length > 0 ? (
          <div className="space-y-3">
            {quests.map((quest) => (
              <div
                key={quest.id}
                className={`
                  p-4 rounded-lg cursor-pointer transition-colors
                  bg-slate-800 hover:bg-slate-700
                  ${selectedQuest?.id === quest.id ? "ring-2 ring-blue-400" : ""}
                `}
                onClick={() => onQuestSelect(quest)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="text-white font-medium mb-1">{quest.title}</h4>
                    <p className="text-slate-400 text-sm line-clamp-2">{quest.description}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <Badge variant="outline" className={`text-xs ${getQuestTypeColor(quest.type)}`}>
                      {quest.type}
                    </Badge>
                    {quest.type === QuestType.MAIN && <Star className="w-4 h-4 text-yellow-400" />}
                    {showCompleted && <CheckCircle className="w-4 h-4 text-green-400" />}
                  </div>
                </div>

                {showProgress && (
                  <div className="mb-2">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-white">
                        {quest.objectives.filter((obj) => obj.completed).length}/{quest.objectives.length}
                      </span>
                    </div>
                    <Progress value={calculateQuestProgress(quest)} className="h-1" />
                  </div>
                )}

                {quest.timeLimit && (
                  <div className="flex items-center gap-1 text-xs text-yellow-400 mb-2">
                    <Clock className="w-3 h-3" />
                    <span>
                      {Math.floor(quest.timeLimit / 3600)}h {Math.floor((quest.timeLimit % 3600) / 60)}m remaining
                    </span>
                  </div>
                )}

                {showAccept && onAcceptQuest && (
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      onAcceptQuest(quest)
                    }}
                    className="mt-2"
                  >
                    Accept Quest
                  </Button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Scroll className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No quests available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
