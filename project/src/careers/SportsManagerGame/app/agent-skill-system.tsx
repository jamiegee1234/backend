"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Star,
  Trophy,
  Users,
  Brain,
  Shield,
  TrendingUp,
  Zap,
  Crown,
  Briefcase,
  MessageSquare,
  Search,
  DollarSign,
} from "lucide-react"

interface AgentSkillSystemProps {
  onBack: () => void;
  character: any;
  onCharacterUpdate: (updatedCharacter: any) => void;
  showToast?: (msg: string) => void;
}

export default function AgentSkillSystem({ onBack, character, onCharacterUpdate, showToast }: AgentSkillSystemProps) {
  const [selectedSkill, setSelectedSkill] = useState("negotiation")
  const [availablePoints, setAvailablePoints] = useState(12)
  const [agentLevel, setAgentLevel] = useState(8)
  const [totalExperience, setTotalExperience] = useState(15750)

  const skillCategories = [
    {
      id: "negotiation",
      name: "Negotiation",
      icon: MessageSquare,
      color: "bg-blue-500",
      level: 7,
      experience: 2850,
      maxExperience: 4000,
      description: "Master the art of deal-making and contract negotiations",
      bonuses: ["Contract values increased by 15%", "Negotiation time reduced by 25%", "Success rate improved by 20%"],
      subSkills: [
        { name: "Contract Structuring", level: 8, maxLevel: 10 },
        { name: "Salary Negotiations", level: 6, maxLevel: 10 },
        { name: "Bonus Clauses", level: 7, maxLevel: 10 },
        { name: "Release Clauses", level: 5, maxLevel: 10 },
      ],
    },
    {
      id: "relationships",
      name: "Relationship Management",
      icon: Users,
      color: "bg-green-500",
      level: 6,
      experience: 1950,
      maxExperience: 3500,
      description: "Build and maintain strong professional relationships",
      bonuses: ["Client loyalty increased by 30%", "Network expansion rate +40%", "Referral rate improved by 25%"],
      subSkills: [
        { name: "Client Communication", level: 7, maxLevel: 10 },
        { name: "Industry Networking", level: 5, maxLevel: 10 },
        { name: "Conflict Resolution", level: 6, maxLevel: 10 },
        { name: "Trust Building", level: 8, maxLevel: 10 },
      ],
    },
    {
      id: "scouting",
      name: "Talent Scouting",
      icon: Search,
      color: "bg-purple-500",
      level: 5,
      experience: 1200,
      maxExperience: 2800,
      description: "Identify and evaluate emerging talent across sports",
      bonuses: [
        "Scouting accuracy increased by 35%",
        "Hidden gems discovery rate +50%",
        "Talent evaluation speed +30%",
      ],
      subSkills: [
        { name: "Performance Analysis", level: 6, maxLevel: 10 },
        { name: "Potential Assessment", level: 4, maxLevel: 10 },
        { name: "Market Timing", level: 5, maxLevel: 10 },
        { name: "Youth Development", level: 3, maxLevel: 10 },
      ],
    },
    {
      id: "business",
      name: "Business Acumen",
      icon: Briefcase,
      color: "bg-yellow-500",
      level: 8,
      experience: 3200,
      maxExperience: 4500,
      description: "Navigate complex business deals and financial structures",
      bonuses: ["Deal complexity handling +40%", "Financial optimization +25%", "Risk assessment accuracy +30%"],
      subSkills: [
        { name: "Financial Planning", level: 9, maxLevel: 10 },
        { name: "Investment Strategy", level: 7, maxLevel: 10 },
        { name: "Tax Optimization", level: 8, maxLevel: 10 },
        { name: "Brand Management", level: 6, maxLevel: 10 },
      ],
    },
    {
      id: "crisis",
      name: "Crisis Management",
      icon: Shield,
      color: "bg-red-500",
      level: 4,
      experience: 800,
      maxExperience: 2200,
      description: "Handle scandals, injuries, and career-threatening situations",
      bonuses: ["Crisis response time -50%", "Reputation recovery rate +60%", "Media damage control +45%"],
      subSkills: [
        { name: "Media Relations", level: 5, maxLevel: 10 },
        { name: "Legal Navigation", level: 3, maxLevel: 10 },
        { name: "Damage Control", level: 4, maxLevel: 10 },
        { name: "Reputation Repair", level: 2, maxLevel: 10 },
      ],
    },
  ]

  const specializations = [
    {
      id: "dealmaker",
      name: "The Dealmaker",
      description: "Master negotiator specializing in record-breaking contracts",
      requirements: ["Negotiation Level 8+", "Business Acumen Level 6+"],
      bonuses: [
        "Contract values increased by additional 10%",
        "Access to exclusive high-value deals",
        "Reduced negotiation complexity penalties",
      ],
      unlocked: true,
    },
    {
      id: "talent_whisperer",
      name: "Talent Whisperer",
      description: "Expert in discovering and developing raw talent",
      requirements: ["Scouting Level 7+", "Relationships Level 6+"],
      bonuses: [
        "Youth talent development speed +75%",
        "Hidden potential discovery rate doubled",
        "Early career guidance effectiveness +50%",
      ],
      unlocked: false,
    },
    {
      id: "crisis_commander",
      name: "Crisis Commander",
      description: "Specialist in managing high-stakes crisis situations",
      requirements: ["Crisis Management Level 8+", "Media Relations Level 7+"],
      bonuses: [
        "Crisis resolution success rate +80%",
        "Reputation damage reduced by 60%",
        "Media spin effectiveness +100%",
      ],
      unlocked: false,
    },
    {
      id: "global_networker",
      name: "Global Networker",
      description: "International relationship building expert",
      requirements: ["Relationships Level 8+", "Business Acumen Level 7+"],
      bonuses: [
        "International deal access +200%",
        "Cross-cultural negotiation bonus +50%",
        "Global market insights unlocked",
      ],
      unlocked: false,
    },
  ]

  const achievements = [
    {
      id: "first_million",
      name: "First Million",
      description: "Negotiate your first $1M+ contract",
      icon: DollarSign,
      unlocked: true,
      reward: "Negotiation XP +500",
    },
    {
      id: "talent_scout",
      name: "Talent Scout",
      description: "Discover 5 future stars before they're famous",
      icon: Star,
      unlocked: true,
      reward: "Scouting XP +750",
    },
    {
      id: "crisis_manager",
      name: "Crisis Manager",
      description: "Successfully handle 3 major scandals",
      icon: Shield,
      unlocked: false,
      reward: "Crisis Management XP +1000",
    },
    {
      id: "deal_master",
      name: "Deal Master",
      description: "Complete 50 successful negotiations",
      icon: Trophy,
      unlocked: true,
      reward: "All skills XP +300",
    },
    {
      id: "network_king",
      name: "Network King",
      description: "Build relationships with 100+ industry contacts",
      icon: Users,
      unlocked: false,
      reward: "Relationship XP +800",
    },
    {
      id: "business_mogul",
      name: "Business Mogul",
      description: "Generate $10M+ in total client earnings",
      icon: Crown,
      unlocked: false,
      reward: "Business Acumen XP +1200",
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "skill_gain",
      skill: "Negotiation",
      amount: 150,
      description: "Completed advanced contract structuring course",
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      type: "achievement",
      name: "Deal Master",
      description: "Unlocked after completing 50th negotiation",
      timestamp: "1 day ago",
    },
    {
      id: 3,
      type: "skill_gain",
      skill: "Business Acumen",
      amount: 200,
      description: "Successfully structured complex endorsement deal",
      timestamp: "2 days ago",
    },
    {
      id: 4,
      type: "level_up",
      skill: "Relationships",
      newLevel: 6,
      description: "Reached new relationship management milestone",
      timestamp: "3 days ago",
    },
  ]

  const selectedSkillData = skillCategories.find((skill) => skill.id === selectedSkill)

  const upgradeSkill = (skillId: string) => {
    if (availablePoints > 0) {
      setAvailablePoints(availablePoints - 1);
      // Stat sync: update character skills
      if (onCharacterUpdate) {
        const updatedCharacter = { ...character };
        if (!updatedCharacter.skills.find((s: any) => s.name === skillId)) {
          updatedCharacter.skills.push({ name: skillId, level: 1, category: 'Career', experience: 0, certifications: [] });
        } else {
          updatedCharacter.skills = updatedCharacter.skills.map((s: any) => s.name === skillId ? { ...s, level: s.level + 1 } : s);
        }
        onCharacterUpdate(updatedCharacter);
        if (showToast) showToast(`Skill Upgraded: ${skillId}`);
      }
    }
  }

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
                <Brain className="h-8 w-8 text-purple-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Agent Skill System</h1>
                  <p className="text-sm text-slate-400">Develop your professional expertise</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Agent Level</p>
                <p className="text-lg font-bold text-purple-400">{agentLevel}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Available Points</p>
                <p className="text-lg font-bold text-yellow-400">{availablePoints}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Total XP</p>
                <p className="text-lg font-bold text-green-400">{totalExperience.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="skills" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="skills" className="data-[state=active]:bg-slate-700">
              Skill Development
            </TabsTrigger>
            <TabsTrigger value="specializations" className="data-[state=active]:bg-slate-700">
              Specializations
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-slate-700">
              Achievements
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-slate-700">
              Progress Tracking
            </TabsTrigger>
          </TabsList>

          <TabsContent value="skills" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Skill Categories */}
              <div className="lg:col-span-1">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Skill Categories</CardTitle>
                    <CardDescription className="text-slate-400">Choose a skill to develop and upgrade</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {skillCategories.map((skill) => {
                      const IconComponent = skill.icon
                      return (
                        <div
                          key={skill.id}
                          className={`p-4 rounded-lg cursor-pointer transition-all ${
                            selectedSkill === skill.id
                              ? "bg-slate-600 border border-slate-500"
                              : "bg-slate-700 hover:bg-slate-600"
                          }`}
                          onClick={() => setSelectedSkill(skill.id)}
                        >
                          <div className="flex items-center space-x-3 mb-2">
                            <div className={`p-2 rounded-lg ${skill.color}`}>
                              <IconComponent className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-white">{skill.name}</h3>
                              <p className="text-sm text-slate-400">Level {skill.level}</p>
                            </div>
                          </div>
                          <Progress value={(skill.experience / skill.maxExperience) * 100} className="h-2" />
                          <div className="flex justify-between text-xs text-slate-400 mt-1">
                            <span>{skill.experience} XP</span>
                            <span>{skill.maxExperience} XP</span>
                          </div>
                        </div>
                      )
                    })}
                  </CardContent>
                </Card>
              </div>

              {/* Selected Skill Details */}
              <div className="lg:col-span-2">
                {selectedSkillData && (
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`p-3 rounded-lg ${selectedSkillData.color}`}>
                            <selectedSkillData.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-white">{selectedSkillData.name}</CardTitle>
                            <CardDescription className="text-slate-400">
                              {selectedSkillData.description}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge className="bg-purple-500/20 text-purple-400">Level {selectedSkillData.level}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Current Bonuses */}
                      <div>
                        <h4 className="font-semibold text-white mb-3">Current Bonuses</h4>
                        <div className="space-y-2">
                          {selectedSkillData.bonuses.map((bonus, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Zap className="h-4 w-4 text-yellow-500" />
                              <span className="text-slate-300">{bonus}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sub-Skills */}
                      <div>
                        <h4 className="font-semibold text-white mb-3">Sub-Skills</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedSkillData.subSkills.map((subSkill, index) => (
                            <div key={index} className="p-3 bg-slate-700 rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-white font-medium">{subSkill.name}</span>
                                <span className="text-slate-400 text-sm">
                                  {subSkill.level}/{subSkill.maxLevel}
                                </span>
                              </div>
                              <Progress value={(subSkill.level / subSkill.maxLevel) * 100} className="h-2" />
                              <div className="flex justify-between mt-2">
                                <Button
                                  size="sm"
                                  disabled={availablePoints === 0 || subSkill.level >= subSkill.maxLevel}
                                  onClick={() => upgradeSkill(subSkill.name)}
                                  className="bg-blue-600 hover:bg-blue-700"
                                >
                                  Upgrade (1 pt)
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Experience Progress */}
                      <div>
                        <h4 className="font-semibold text-white mb-3">Experience Progress</h4>
                        <div className="p-4 bg-slate-700 rounded-lg">
                          <div className="flex justify-between mb-2">
                            <span className="text-slate-300">Progress to Level {selectedSkillData.level + 1}</span>
                            <span className="text-white">
                              {selectedSkillData.experience}/{selectedSkillData.maxExperience} XP
                            </span>
                          </div>
                          <Progress
                            value={(selectedSkillData.experience / selectedSkillData.maxExperience) * 100}
                            className="h-3"
                          />
                          <p className="text-sm text-slate-400 mt-2">
                            {selectedSkillData.maxExperience - selectedSkillData.experience} XP needed for next level
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="specializations" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {specializations.map((spec) => (
                <Card key={spec.id} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white">{spec.name}</CardTitle>
                        <CardDescription className="text-slate-400">{spec.description}</CardDescription>
                      </div>
                      <Badge
                        className={spec.unlocked ? "bg-green-500/20 text-green-400" : "bg-slate-500/20 text-slate-400"}
                      >
                        {spec.unlocked ? "Unlocked" : "Locked"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Requirements</h4>
                      <div className="space-y-1">
                        {spec.requirements.map((req, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div
                              className={`w-2 h-2 rounded-full ${spec.unlocked ? "bg-green-500" : "bg-red-500"}`}
                            ></div>
                            <span className="text-slate-300 text-sm">{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">Specialization Bonuses</h4>
                      <div className="space-y-1">
                        {spec.bonuses.map((bonus, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <Star className="h-3 w-3 text-yellow-500" />
                            <span className="text-slate-300 text-sm">{bonus}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button
                      className="w-full"
                      disabled={!spec.unlocked}
                      variant={spec.unlocked ? "default" : "secondary"}
                    >
                      {spec.unlocked ? "Activate Specialization" : "Requirements Not Met"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => {
                const IconComponent = achievement.icon
                return (
                  <Card key={achievement.id} className="bg-slate-800 border-slate-700">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className={`p-3 rounded-lg ${achievement.unlocked ? "bg-yellow-500" : "bg-slate-600"}`}>
                          <IconComponent
                            className={`h-6 w-6 ${achievement.unlocked ? "text-white" : "text-slate-400"}`}
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className={`font-semibold ${achievement.unlocked ? "text-white" : "text-slate-400"}`}>
                            {achievement.name}
                          </h3>
                          <p className="text-sm text-slate-400">{achievement.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Badge
                          className={
                            achievement.unlocked ? "bg-green-500/20 text-green-400" : "bg-slate-500/20 text-slate-400"
                          }
                        >
                          {achievement.unlocked ? "Completed" : "In Progress"}
                        </Badge>
                        <span className="text-sm text-slate-400">{achievement.reward}</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Recent Activities</CardTitle>
                  <CardDescription className="text-slate-400">Your latest skill development progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center space-x-4 p-3 bg-slate-700 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            {activity.type === "skill_gain" && <TrendingUp className="h-4 w-4 text-green-500" />}
                            {activity.type === "achievement" && <Trophy className="h-4 w-4 text-yellow-500" />}
                            {activity.type === "level_up" && <Star className="h-4 w-4 text-purple-500" />}
                            <span className="text-white font-medium">
                              {activity.type === "skill_gain" && `+${activity.amount} ${activity.skill} XP`}
                              {activity.type === "achievement" && `Achievement: ${activity.name}`}
                              {activity.type === "level_up" && `${activity.skill} Level ${activity.newLevel}`}
                            </span>
                          </div>
                          <p className="text-sm text-slate-400">{activity.description}</p>
                        </div>
                        <span className="text-xs text-slate-500">{activity.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Skill Overview Chart */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Skill Overview</CardTitle>
                  <CardDescription className="text-slate-400">
                    Your current skill distribution and progress
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {skillCategories.map((skill) => {
                      const IconComponent = skill.icon
                      return (
                        <div key={skill.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <IconComponent className="h-4 w-4 text-slate-400" />
                              <span className="text-white font-medium">{skill.name}</span>
                            </div>
                            <span className="text-slate-400">Level {skill.level}</span>
                          </div>
                          <Progress value={(skill.level / 10) * 100} className="h-2" />
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-6 p-4 bg-slate-700 rounded-lg">
                    <h4 className="font-semibold text-white mb-2">Overall Progress</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-400">Average Level</p>
                        <p className="text-white font-semibold">
                          {(
                            skillCategories.reduce((sum, skill) => sum + skill.level, 0) / skillCategories.length
                          ).toFixed(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400">Total XP</p>
                        <p className="text-white font-semibold">{totalExperience.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
