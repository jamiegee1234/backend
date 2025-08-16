"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Trophy,
  Star,
  Zap,
  Cloud,
  Mic,
  Shield,
  Flag,
  Megaphone,
  Camera,
  Music,
  VenetianMaskIcon as Mask,
  Crown,
  Heart,
  Target,
  Lock,
  CheckCircle,
} from "lucide-react"

interface AchievementSystemProps {
  onBack: () => void;
  character: any;
  onCharacterUpdate: (updatedCharacter: any) => void;
  showToast?: (msg: string) => void;
}

export default function AchievementSystem({ onBack, character, onCharacterUpdate, showToast }: AchievementSystemProps) {
  const [playerAchievements, setPlayerAchievements] = useState(new Set())
  const [achievementProgress, setAchievementProgress] = useState({})
  const [selectedCategory, setSelectedCategory] = useState("all")

  const achievementCategories = [
    { id: "all", name: "All Achievements", icon: Trophy },
    { id: "legacy", name: "Legacy Tier", icon: Crown },
    { id: "community", name: "Community Tier", icon: Heart },
    { id: "gameplay", name: "Gameplay Skill", icon: Target },
    { id: "story", name: "Story Milestones", icon: Star },
    { id: "secret", name: "Secret Endings", icon: Mask },
  ]

  const achievements = [
    {
      id: "lightning_loyalty",
      name: "⚡ Lightning Loyalty",
      description: "Finish match with high ethics rating (80+) and fame (75+)",
      category: "legacy",
      tier: "Legacy Tier",
      points: 100,
      rarity: "Epic",
      unlockCondition: "Complete Storm in Aberdeen with Ethics 80+ and Fame 75+",
      reward: "Unlocks 'Principled Star' character trait",
      progress: { current: 0, max: 1 },
      unlocked: false,
      icon: Zap,
      color: "text-yellow-500",
    },
    {
      id: "storm_statement",
      name: "☁️ Storm Statement",
      description: "Release joint climate message with Elena Petrov",
      category: "community",
      tier: "Community Tier",
      points: 75,
      rarity: "Rare",
      unlockCondition: "Choose 'Joint Climate Statement' during weather warning phase",
      reward: "Unlocks #AthletesForEarth movement storyline",
      progress: { current: 0, max: 1 },
      unlocked: false,
      icon: Cloud,
      color: "text-blue-500",
    },
    {
      id: "press_whisperer",
      name: "🎤 Press Whisperer",
      description: "Achieve perfect score in Press Frenzy mini-game",
      category: "gameplay",
      tier: "Gameplay Skill",
      points: 50,
      rarity: "Uncommon",
      unlockCondition: "Score 100% accuracy in Press Frenzy Flip mini-game",
      reward: "Unlocks advanced media manipulation tools",
      progress: { current: 0, max: 1 },
      unlocked: false,
      icon: Mic,
      color: "text-purple-500",
    },
    {
      id: "sponsor_slayer",
      name: "🧢 Sponsor Slayer",
      description: "Expose ZeroZone Energy with leaked corporate dossier",
      category: "story",
      tier: "Story Milestone",
      points: 90,
      rarity: "Epic",
      unlockCondition: "Successfully expose ZeroZone using all three leaked documents",
      reward: "Unlocks Corporate Espionage storyline branch",
      progress: { current: 0, max: 3 },
      unlocked: false,
      icon: Shield,
      color: "text-red-500",
    },
    {
      id: "walkout_warrior",
      name: "🏳️ Walkout Warrior",
      description: "Choose Silent Protest ending path",
      category: "secret",
      tier: "Alternate Path",
      points: 80,
      rarity: "Rare",
      unlockCondition: "Exit the match mid-way in solidarity during The Reckoning",
      reward: "Unlocks 'Ghost of the Game' legacy trait",
      progress: { current: 0, max: 1 },
      unlocked: false,
      icon: Flag,
      color: "text-gray-500",
    },
    {
      id: "banner_baron",
      name: "📣 Banner Baron",
      description: "Hit peak stadium energy during Banner Blitz",
      category: "gameplay",
      tier: "Crowd Control",
      points: 60,
      rarity: "Uncommon",
      unlockCondition: "Achieve 100% crowd energy in Banner Blitz mini-game",
      reward: "Unlocks crowd influence mechanics in future events",
      progress: { current: 0, max: 5 },
      unlocked: false,
      icon: Megaphone,
      color: "text-orange-500",
    },
    {
      id: "kaiyas_ally",
      name: "🎥 Kaiya's Ally",
      description: "Feed Kaiya Tanaka complete exposé evidence",
      category: "story",
      tier: "Side Story",
      points: 70,
      rarity: "Rare",
      unlockCondition: "Share all ZeroZone files with Kaiya for her investigation",
      reward: "Unlocks Kaiya as permanent investigative contact",
      progress: { current: 0, max: 3 },
      unlocked: false,
      icon: Camera,
      color: "text-cyan-500",
    },
    {
      id: "weatherproof_hero",
      name: "🌀 Weatherproof Hero",
      description: "Win match during Amber Alert storm conditions",
      category: "gameplay",
      tier: "Risk Challenge",
      points: 85,
      rarity: "Epic",
      unlockCondition: "Complete event successfully while weather risk is 85%+",
      reward: "Unlocks extreme weather resistance trait",
      progress: { current: 0, max: 1 },
      unlocked: false,
      icon: Cloud,
      color: "text-cyan-400",
    },
    {
      id: "fanstorm_anthem",
      name: "🎵 Fanstorm Anthem",
      description: "Create crowd chant that trends worldwide",
      category: "community",
      tier: "Culture Boost",
      points: 95,
      rarity: "Legendary",
      unlockCondition: "Design banner message that reaches #1 trending globally",
      reward: "Unlocks custom soundtrack creation tools",
      progress: { current: 0, max: 1 },
      unlocked: false,
      icon: Music,
      color: "text-pink-500",
    },
    {
      id: "masked_legacy",
      name: "🎭 Masked Legacy",
      description: "Finish story with Marcus hiding the truth",
      category: "secret",
      tier: "Secret Ending",
      points: 120,
      rarity: "Legendary",
      unlockCondition: "Complete all story branches while keeping ZeroZone scandal hidden",
      reward: "Unlocks shadow agent storyline in future chapters",
      progress: { current: 0, max: 1 },
      unlocked: false,
      icon: Mask,
      color: "text-indigo-500",
    },
    {
      id: "unity_architect",
      name: "🤝 Unity Architect",
      description: "Achieve maximum relationship scores with all characters",
      category: "legacy",
      tier: "Legacy Tier",
      points: 110,
      rarity: "Legendary",
      unlockCondition: "Reach 90+ loyalty with Marcus, Elena, and Kaiya simultaneously",
      reward: "Unlocks multi-character storylines in future events",
      progress: { current: 0, max: 3 },
      unlocked: false,
      icon: Heart,
      color: "text-rose-500",
    },
    {
      id: "storm_survivor",
      name: "⛈️ Storm Survivor",
      description: "Complete all five event phases without losing any characters",
      category: "gameplay",
      tier: "Endurance Challenge",
      points: 75,
      rarity: "Rare",
      unlockCondition: "Maintain all character relationships above 50% throughout event",
      reward: "Unlocks crisis management expertise",
      progress: { current: 0, max: 5 },
      unlocked: false,
      icon: Shield,
      color: "text-green-500",
    },
  ]

  const rarityColors = {
    Common: "bg-gray-500/20 text-gray-400",
    Uncommon: "bg-green-500/20 text-green-400",
    Rare: "bg-blue-500/20 text-blue-400",
    Epic: "bg-purple-500/20 text-purple-400",
    Legendary: "bg-yellow-500/20 text-yellow-400",
  }

  const filteredAchievements =
    selectedCategory === "all"
      ? achievements
      : achievements.filter((achievement) => achievement.category === selectedCategory)

  const totalPoints = achievements.reduce((sum, achievement) => sum + achievement.points, 0)
  const earnedPoints = achievements
    .filter((achievement) => playerAchievements.has(achievement.id))
    .reduce((sum, achievement) => sum + achievement.points, 0)

  const completionPercentage = Math.round((playerAchievements.size / achievements.length) * 100)

  const unlockAchievement = (achievementId) => {
    setPlayerAchievements((prev) => new Set([...prev, achievementId]));
    if (onCharacterUpdate) {
      const updatedCharacter = { ...character };
      if (!updatedCharacter.achievements.find((a: any) => a.id === achievementId)) {
        const achievement = achievements.find((a) => a.id === achievementId);
        if (achievement) {
          updatedCharacter.achievements.push({ ...achievement, unlocked: true });
          onCharacterUpdate(updatedCharacter);
          if (showToast) showToast(`Achievement Unlocked: ${achievement.name}`);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack} className="text-slate-300 hover:bg-slate-700">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center space-x-2">
                <Trophy className="h-8 w-8 text-yellow-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Achievement System</h1>
                  <p className="text-sm text-slate-400">Storm in Aberdeen • Legacy Strikes Edition</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Completion</p>
                <p className="text-lg font-bold text-yellow-400">{completionPercentage}%</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Points Earned</p>
                <p className="text-lg font-bold text-green-400">
                  {earnedPoints}/{totalPoints}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Unlocked</p>
                <p className="text-lg font-bold text-blue-400">
                  {playerAchievements.size}/{achievements.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Progress Overview */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Achievement Progress</CardTitle>
            <CardDescription className="text-slate-400">Your journey through Storm in Aberdeen</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Overall Completion</span>
                  <span className="text-white">{completionPercentage}%</span>
                </div>
                <Progress value={completionPercentage} className="h-3" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {achievementCategories.slice(1).map((category) => {
                  const categoryAchievements = achievements.filter((a) => a.category === category.id)
                  const unlockedInCategory = categoryAchievements.filter((a) => playerAchievements.has(a.id)).length
                  const IconComponent = category.icon

                  return (
                    <div key={category.id} className="text-center p-3 bg-slate-700 rounded-lg">
                      <IconComponent className="h-6 w-6 mx-auto mb-2 text-slate-400" />
                      <p className="text-sm text-slate-300">{category.name}</p>
                      <p className="text-lg font-bold text-white">
                        {unlockedInCategory}/{categoryAchievements.length}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievement Categories */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            {achievementCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <TabsTrigger key={category.id} value={category.id} className="data-[state=active]:bg-slate-700">
                  <IconComponent className="h-4 w-4 mr-2" />
                  {category.name}
                </TabsTrigger>
              )
            })}
          </TabsList>

          <TabsContent value={selectedCategory} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredAchievements.map((achievement) => {
                const IconComponent = achievement.icon
                const isUnlocked = playerAchievements.has(achievement.id)
                const progressPercentage =
                  achievement.progress.max > 1
                    ? (achievement.progress.current / achievement.progress.max) * 100
                    : isUnlocked
                      ? 100
                      : 0

                return (
                  <Card
                    key={achievement.id}
                    className={`bg-slate-800 border-slate-700 ${isUnlocked ? "ring-2 ring-yellow-500/50" : ""}`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${isUnlocked ? "bg-yellow-500" : "bg-slate-700"}`}>
                            <IconComponent className={`h-5 w-5 ${isUnlocked ? "text-white" : achievement.color}`} />
                          </div>
                          <div>
                            <CardTitle className={`${isUnlocked ? "text-white" : "text-slate-400"}`}>
                              {achievement.name}
                            </CardTitle>
                            <CardDescription className="text-slate-500">
                              {achievement.tier} • {achievement.points} points
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {isUnlocked && <CheckCircle className="h-5 w-5 text-green-500" />}
                          {!isUnlocked && <Lock className="h-5 w-5 text-slate-500" />}
                          <Badge className={rarityColors[achievement.rarity]}>{achievement.rarity}</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className={`text-sm ${isUnlocked ? "text-slate-300" : "text-slate-500"}`}>
                        {achievement.description}
                      </p>

                      {achievement.progress.max > 1 && (
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-slate-400 text-sm">Progress</span>
                            <span className="text-slate-300 text-sm">
                              {achievement.progress.current}/{achievement.progress.max}
                            </span>
                          </div>
                          <Progress value={progressPercentage} className="h-2" />
                        </div>
                      )}

                      <div className="p-3 bg-slate-700 rounded-lg">
                        <p className="text-xs text-slate-400 mb-1">Unlock Condition:</p>
                        <p className="text-sm text-slate-300">{achievement.unlockCondition}</p>
                      </div>

                      {isUnlocked && (
                        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                          <p className="text-xs text-green-400 mb-1">Reward Unlocked:</p>
                          <p className="text-sm text-green-300">{achievement.reward}</p>
                        </div>
                      )}

                      {!isUnlocked && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-slate-600 text-slate-400 bg-transparent"
                          onClick={() => unlockAchievement(achievement.id)}
                        >
                          Unlock Achievement (Debug)
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Leaderboard Preview */}
        <Card className="bg-slate-800 border-slate-700 mt-6">
          <CardHeader>
            <CardTitle className="text-white">Global Leaderboard</CardTitle>
            <CardDescription className="text-slate-400">Top players in Storm in Aberdeen</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { rank: 1, name: "StormChaser_Elite", points: 1250, completion: 100 },
                { rank: 2, name: "LightningMaster", points: 1180, completion: 95 },
                { rank: 3, name: "EthicsFirst_Player", points: 1050, completion: 87 },
                { rank: 4, name: "You", points: earnedPoints, completion: completionPercentage },
                { rank: 5, name: "ClimateWarrior23", points: 890, completion: 78 },
              ].map((player, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    player.name === "You" ? "bg-blue-500/20 border border-blue-500/30" : "bg-slate-700"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        player.rank === 1
                          ? "bg-yellow-500 text-white"
                          : player.rank === 2
                            ? "bg-gray-400 text-white"
                            : player.rank === 3
                              ? "bg-orange-600 text-white"
                              : "bg-slate-600 text-slate-300"
                      }`}
                    >
                      {player.rank}
                    </div>
                    <div>
                      <p className={`font-medium ${player.name === "You" ? "text-blue-400" : "text-white"}`}>
                        {player.name}
                      </p>
                      <p className="text-sm text-slate-400">{player.completion}% complete</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-yellow-400">{player.points}</p>
                    <p className="text-xs text-slate-400">points</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
