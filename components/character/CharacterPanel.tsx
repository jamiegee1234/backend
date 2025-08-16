"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, TrendingUp, Award } from "lucide-react"
import type { Character } from "@/lib/game/types/GameTypes"
import type { GameEngine } from "@/lib/game/GameEngine"

interface CharacterPanelProps {
  gameEngine: GameEngine
  character: Character
}

export function CharacterPanel({ gameEngine, character }: CharacterPanelProps) {
  const experiencePercentage = (character.experience / character.experienceToNext) * 100
  const healthPercentage = (character.health / character.maxHealth) * 100
  const manaPercentage = (character.mana / character.maxMana) * 100

  const handleStatIncrease = (stat: string) => {
    // This would integrate with the character manager
    console.log(`Increasing ${stat}`)
  }

  const handleSkillTrain = (skill: string) => {
    // This would integrate with the character manager
    console.log(`Training ${skill}`)
  }

  return (
    <div className="space-y-4">
      {/* Character Overview */}
      <Card className="bg-black/20 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <User className="w-5 h-5" />
            {character.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-slate-400 text-sm">Class</p>
              <Badge variant="outline" className="text-white border-white">
                {character.class}
              </Badge>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Level</p>
              <p className="text-2xl font-bold text-white">{character.level}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Character Stats */}
      <Tabs defaultValue="stats" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-black/20 border-slate-700">
          <TabsTrigger value="stats">Stats</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="progression">Progression</TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-4">
          {/* Vital Stats */}
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-lg">Vital Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Health</span>
                  <span className="text-white">
                    {character.health}/{character.maxHealth}
                  </span>
                </div>
                <Progress value={healthPercentage} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Mana</span>
                  <span className="text-white">
                    {character.mana}/{character.maxMana}
                  </span>
                </div>
                <Progress value={manaPercentage} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Experience</span>
                  <span className="text-white">
                    {character.experience}/{character.experienceToNext}
                  </span>
                </div>
                <Progress value={experiencePercentage} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Attributes */}
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-lg">Attributes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(character.stats).map(([stat, value]) => (
                  <div key={stat} className="flex items-center justify-between p-3 rounded bg-slate-800">
                    <div>
                      <p className="text-white font-medium capitalize">{stat}</p>
                      <p className="text-slate-400 text-sm">Base attribute</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-white">{value}</span>
                      <Button size="sm" variant="outline" onClick={() => handleStatIncrease(stat)}>
                        +
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              {Object.keys(character.skills).length > 0 ? (
                <div className="space-y-3">
                  {Object.entries(character.skills).map(([skill, level]) => (
                    <div key={skill} className="flex items-center justify-between p-3 rounded bg-slate-800">
                      <div>
                        <p className="text-white font-medium capitalize">{skill}</p>
                        <p className="text-slate-400 text-sm">Level {level}</p>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => handleSkillTrain(skill)}>
                        Train
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-slate-400">No skills learned yet</p>
                  <p className="text-slate-500 text-sm mt-2">Complete quests and activities to learn new skills</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progression" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <Award className="w-5 h-5" />
                Character Progression
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded bg-slate-800">
                  <h4 className="text-white font-medium mb-2">Next Level</h4>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Progress to Level {character.level + 1}</span>
                    <span className="text-white">{Math.round(experiencePercentage)}%</span>
                  </div>
                  <Progress value={experiencePercentage} className="h-3" />
                  <p className="text-slate-400 text-xs mt-2">
                    {character.experienceToNext - character.experience} XP remaining
                  </p>
                </div>

                <div className="p-4 rounded bg-slate-800">
                  <h4 className="text-white font-medium mb-2">Character Goals</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Reach Level 10</span>
                      <Badge variant="outline">In Progress</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Learn 5 Skills</span>
                      <Badge variant="outline">Not Started</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Explore All Regions</span>
                      <Badge variant="outline">Not Started</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded bg-slate-800">
                  <h4 className="text-white font-medium mb-2">Statistics</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Total Playtime</p>
                      <p className="text-white">0h 0m</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Quests Completed</p>
                      <p className="text-white">0</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Locations Discovered</p>
                      <p className="text-white">1</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Gold Earned</p>
                      <p className="text-white">{character.gold}</p>
                    </div>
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
