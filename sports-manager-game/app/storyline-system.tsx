"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  ArrowLeft,
  BookOpen,
  Users,
  Heart,
  Shield,
  Crown,
  AlertTriangle,
  TrendingDown,
  Clock,
  Star,
  Target,
  MessageSquare,
  Eye,
} from "lucide-react"

interface StorylineSystemProps {
  onBack: () => void
}

export default function StorylineSystem({ onBack }: StorylineSystemProps) {
  const [activeStoryline, setActiveStoryline] = useState("darryl")
  const [currentChapter, setCurrentChapter] = useState(1)
  const [playerChoices, setPlayerChoices] = useState({})
  const [characterRelationships, setCharacterRelationships] = useState({
    darryl_brother: 25,
    darryl_media: 40,
    darryl_fans: 60,
    darryl_sponsors: 30,
  })

  const storylines = [
    {
      id: "darryl",
      title: "The Fall & Rise of 'Diamond' Darryl",
      subtitle: "Boxing • Scandal Management • Family Drama",
      description: "Navigate a match-fixing conspiracy involving family betrayal and career redemption",
      protagonist: "Darryl 'Diamond' Johnson",
      sport: "Boxing",
      themes: ["Redemption", "Family", "Corruption", "Legacy"],
      difficulty: "Expert",
      estimatedTime: "45-60 minutes",
      status: "Active",
      progress: 35,
      icon: Shield,
      color: "bg-red-500",
    },
    {
      id: "rookie",
      title: "The Rookie Rebellion",
      subtitle: "Football • Agent Development • Loyalty",
      description: "Guide a 17-year-old prodigy through rival agent poaching and performance pressure",
      protagonist: "Marcus 'Lightning' Torres",
      sport: "Football",
      themes: ["Youth", "Loyalty", "Pressure", "Growth"],
      difficulty: "Intermediate",
      estimatedTime: "30-45 minutes",
      status: "Available",
      progress: 0,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      id: "elements",
      title: "The Court of Elements",
      subtitle: "Tennis • Environmental Ethics • Career Strategy",
      description: "Balance environmental principles with career ambitions in professional tennis",
      protagonist: "Elena 'Storm' Petrov",
      sport: "Tennis",
      themes: ["Environment", "Ethics", "Sacrifice", "Principles"],
      difficulty: "Advanced",
      estimatedTime: "40-50 minutes",
      status: "Available",
      progress: 0,
      icon: Heart,
      color: "bg-green-500",
    },
  ]

  const darrylStoryline = {
    chapters: [
      {
        id: 1,
        title: "The Whistleblower",
        description: "Your brother reveals match-fixing allegations against Darryl",
        location: "Private Gym, Manchester",
        timeframe: "Day 1 - Morning",
        keyCharacters: ["Darryl", "Brother (Marcus)", "Media"],
        currentSituation: `
          The boxing world is rocked as Marcus Johnson, Darryl's estranged brother and former coach, 
          comes forward with evidence of match-fixing in three of Darryl's recent fights. The media 
          is in a frenzy, sponsors are panicking, and Darryl's undefeated record is under scrutiny.
        `,
        choices: [
          {
            id: "confront_public",
            text: "Confront Brother Publicly",
            description: "Hold a press conference to address the allegations head-on",
            consequences: {
              media_attention: +30,
              family_relationship: -20,
              sponsor_confidence: -10,
              fan_loyalty: +5,
            },
            unlocks: ["media_war", "family_feud"],
            risks: ["Brother may leak additional secrets", "Media frenzy intensifies"],
            benefits: ["Shows transparency", "Controls narrative"],
          },
          {
            id: "secret_meeting",
            text: "Arrange Secret Meeting",
            description: "Meet privately with Marcus to understand his motivations",
            consequences: {
              media_attention: +5,
              family_relationship: +10,
              sponsor_confidence: -5,
              fan_loyalty: -5,
            },
            unlocks: ["reconciliation_path", "negotiation_options"],
            risks: ["Media discovers the meeting", "Appears guilty"],
            benefits: ["Preserves family bond", "Gathers intelligence"],
          },
          {
            id: "deny_everything",
            text: "Complete Denial",
            description: "Categorically deny all allegations and discredit Marcus",
            consequences: {
              media_attention: +20,
              family_relationship: -30,
              sponsor_confidence: +15,
              fan_loyalty: +10,
            },
            unlocks: ["legal_battle", "evidence_hunt"],
            risks: ["Truth may surface later", "Family permanently damaged"],
            benefits: ["Maintains innocence", "Sponsor support"],
          },
        ],
      },
      {
        id: 2,
        title: "The Investigation",
        description: "Decide how to handle the mounting evidence and public pressure",
        location: "Legal Office, London",
        timeframe: "Day 3 - Afternoon",
        keyCharacters: ["Darryl", "Legal Team", "Private Investigator"],
        currentSituation: `
          Evidence is mounting, but inconsistencies suggest Darryl may have been framed. 
          Your legal team presents three strategies, each with different risks and potential outcomes.
        `,
        choices: [
          {
            id: "independent_inquiry",
            text: "Launch Independent Investigation",
            description: "Hire top investigators to uncover the truth",
            consequences: {
              financial_cost: -500000,
              media_attention: +15,
              truth_discovery: +40,
              sponsor_confidence: +20,
            },
            unlocks: ["corruption_network", "vindication_path"],
            risks: ["Expensive with no guarantee", "May uncover uncomfortable truths"],
            benefits: ["Shows commitment to truth", "May clear name completely"],
          },
          {
            id: "blame_manager",
            text: "Blame Former Manager",
            description: "Shift responsibility to former manager who handled fight arrangements",
            consequences: {
              media_attention: +10,
              legal_risk: +25,
              sponsor_confidence: +10,
              reputation_damage: +15,
            },
            unlocks: ["defamation_lawsuit", "manager_revenge"],
            risks: ["Defamation lawsuit", "Manager may retaliate"],
            benefits: ["Shifts blame away", "Temporary relief"],
          },
          {
            id: "silence_strategy",
            text: "Strategic Silence",
            description: "Let legal team handle everything while staying quiet",
            consequences: {
              media_attention: -5,
              public_perception: -20,
              legal_protection: +15,
              sponsor_confidence: -15,
            },
            unlocks: ["quiet_comeback", "assumption_guilt"],
            risks: ["Public assumes guilt", "Story grows without response"],
            benefits: ["Legal protection", "Avoids saying wrong thing"],
          },
        ],
      },
      {
        id: 3,
        title: "The Redemption Path",
        description: "Choose how Darryl will rebuild his reputation and career",
        location: "Community Center, Birmingham",
        timeframe: "Week 2",
        keyCharacters: ["Darryl", "Community Leaders", "Youth Boxers"],
        currentSituation: `
          Regardless of guilt or innocence, Darryl's reputation needs rebuilding. 
          The path to redemption requires genuine commitment and strategic thinking.
        `,
        choices: [
          {
            id: "charity_work",
            text: "Extensive Charity Work",
            description: "Dedicate time to youth boxing programs and community service",
            consequences: {
              public_perception: +25,
              time_commitment: +30,
              financial_earnings: -200000,
              community_support: +40,
            },
            unlocks: ["youth_mentor", "community_champion"],
            longTermEffects: ["Builds lasting positive image", "Creates mentorship opportunities"],
          },
          {
            id: "mental_health",
            text: "Mental Health Advocacy",
            description: "Become spokesperson for athlete mental health awareness",
            consequences: {
              public_perception: +20,
              personal_growth: +30,
              sponsor_opportunities: +15,
              vulnerability_risk: +10,
            },
            unlocks: ["therapy_sessions", "advocacy_platform"],
            longTermEffects: ["Helps other athletes", "Shows personal growth"],
          },
          {
            id: "anti_corruption",
            text: "Anti-Corruption Campaign",
            description: "Lead efforts to clean up boxing and expose corruption",
            consequences: {
              public_perception: +30,
              danger_level: +25,
              industry_enemies: +20,
              reform_impact: +35,
            },
            unlocks: ["whistleblower_protection", "industry_reform"],
            longTermEffects: ["Changes sport for better", "Makes powerful enemies"],
          },
        ],
      },
    ],
    characters: [
      {
        id: "darryl",
        name: "Darryl 'Diamond' Johnson",
        role: "Protagonist",
        relationship: 100,
        traits: ["Determined", "Proud", "Loyal"],
        background: "Former undefeated heavyweight champion facing career-defining scandal",
        currentMood: "Conflicted",
        keyStats: {
          reputation: 45,
          fighting_ability: 92,
          mental_strength: 70,
          public_support: 35,
        },
      },
      {
        id: "marcus",
        name: "Marcus Johnson",
        role: "Brother/Whistleblower",
        relationship: 25,
        traits: ["Conflicted", "Protective", "Guilty"],
        background: "Former coach who discovered the match-fixing conspiracy",
        currentMood: "Regretful",
        keyStats: {
          credibility: 75,
          family_loyalty: 60,
          media_influence: 40,
          guilt_level: 85,
        },
      },
      {
        id: "media",
        name: "Sports Media",
        role: "Public Opinion",
        relationship: 40,
        traits: ["Sensationalist", "Influential", "Fickle"],
        background: "Collective representation of sports journalism and public opinion",
        currentMood: "Skeptical",
        keyStats: {
          attention_level: 90,
          bias_against: 60,
          story_hunger: 95,
          fact_checking: 30,
        },
      },
    ],
    consequences: {
      immediate: [
        "Sponsor Nike suspends contract pending investigation",
        "Upcoming title fight postponed indefinitely",
        "Boxing commission launches formal inquiry",
        "Family relationships strained to breaking point",
      ],
      shortTerm: [
        "Media coverage affects all client negotiations",
        "Other boxers distance themselves from Darryl",
        "Legal fees mounting rapidly",
        "Mental health impact on performance",
      ],
      longTerm: [
        "Legacy and Hall of Fame eligibility at stake",
        "Impact on future generations of family",
        "Potential criminal charges if evidence confirmed",
        "Opportunity to reform sport if vindicated",
      ],
    },
  }

  const selectedStoryline = storylines.find((s) => s.id === activeStoryline)
  const currentChapterData = darrylStoryline.chapters.find((c) => c.id === currentChapter)

  const makeChoice = (choiceId: string) => {
    const choice = currentChapterData?.choices.find((c) => c.id === choiceId)
    if (choice) {
      // Update relationships based on choice consequences
      const newRelationships = { ...characterRelationships }
      Object.entries(choice.consequences).forEach(([key, value]) => {
        if (key.includes("relationship")) {
          const characterKey = key.replace("_relationship", "")
          if (newRelationships[characterKey] !== undefined) {
            newRelationships[characterKey] = Math.max(0, Math.min(100, newRelationships[characterKey] + value))
          }
        }
      })
      setCharacterRelationships(newRelationships)

      // Store choice for future reference
      setPlayerChoices({
        ...playerChoices,
        [currentChapter]: choiceId,
      })

      // Advance to next chapter
      if (currentChapter < darrylStoryline.chapters.length) {
        setCurrentChapter(currentChapter + 1)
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
                <BookOpen className="h-8 w-8 text-purple-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Interactive Storylines</h1>
                  <p className="text-sm text-slate-400">Dynamic narratives with lasting consequences</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Active Stories</p>
                <p className="text-lg font-bold text-purple-400">
                  {storylines.filter((s) => s.status === "Active").length}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Choices Made</p>
                <p className="text-lg font-bold text-blue-400">{Object.keys(playerChoices).length}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Reputation Impact</p>
                <p className="text-lg font-bold text-yellow-400">-15%</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="storylines" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="storylines" className="data-[state=active]:bg-slate-700">
              Available Stories
            </TabsTrigger>
            <TabsTrigger value="active" className="data-[state=active]:bg-slate-700">
              Active Story
            </TabsTrigger>
            <TabsTrigger value="characters" className="data-[state=active]:bg-slate-700">
              Character Relations
            </TabsTrigger>
            <TabsTrigger value="consequences" className="data-[state=active]:bg-slate-700">
              Consequences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="storylines" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {storylines.map((story) => {
                const IconComponent = story.icon
                return (
                  <Card
                    key={story.id}
                    className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:bg-slate-750 ${
                      activeStoryline === story.id ? "ring-2 ring-purple-500" : ""
                    }`}
                    onClick={() => setActiveStoryline(story.id)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className={`p-2 rounded-lg ${story.color}`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <Badge
                          className={
                            story.status === "Active"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-blue-500/20 text-blue-400"
                          }
                        >
                          {story.status}
                        </Badge>
                      </div>
                      <CardTitle className="text-white">{story.title}</CardTitle>
                      <CardDescription className="text-slate-400">{story.subtitle}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-slate-300 text-sm">{story.description}</p>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Progress</span>
                          <span className="text-white">{story.progress}%</span>
                        </div>
                        <Progress value={story.progress} className="h-2" />
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {story.themes.map((theme, index) => (
                          <Badge key={index} className="bg-slate-600/50 text-slate-300 text-xs">
                            {theme}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400">Difficulty</p>
                          <p className="text-white font-medium">{story.difficulty}</p>
                        </div>
                        <div>
                          <p className="text-slate-400">Duration</p>
                          <p className="text-white font-medium">{story.estimatedTime}</p>
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        variant={story.status === "Active" ? "default" : "outline"}
                        disabled={story.status === "Completed"}
                      >
                        {story.status === "Active" ? "Continue Story" : "Start Story"}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            {selectedStoryline && currentChapterData && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chapter Content */}
                <div className="lg:col-span-2">
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-white">
                            Chapter {currentChapter}: {currentChapterData.title}
                          </CardTitle>
                          <CardDescription className="text-slate-400">
                            {currentChapterData.location} • {currentChapterData.timeframe}
                          </CardDescription>
                        </div>
                        <Badge className="bg-purple-500/20 text-purple-400">
                          {currentChapter}/{darrylStoryline.chapters.length}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="p-4 bg-slate-700 rounded-lg">
                        <h4 className="font-semibold text-white mb-2">Current Situation</h4>
                        <p className="text-slate-300 leading-relaxed">{currentChapterData.currentSituation}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-white mb-4">Your Choices</h4>
                        <div className="space-y-4">
                          {currentChapterData.choices.map((choice) => (
                            <Card
                              key={choice.id}
                              className="bg-slate-700 border-slate-600 hover:bg-slate-650 cursor-pointer transition-colors"
                              onClick={() => makeChoice(choice.id)}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <h5 className="font-semibold text-white">{choice.text}</h5>
                                  <Target className="h-4 w-4 text-blue-500" />
                                </div>
                                <p className="text-slate-300 text-sm mb-3">{choice.description}</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                                  <div>
                                    <p className="text-green-400 font-medium mb-1">Benefits:</p>
                                    <ul className="space-y-1">
                                      {choice.benefits?.map((benefit, index) => (
                                        <li key={index} className="text-slate-300">
                                          • {benefit}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <p className="text-red-400 font-medium mb-1">Risks:</p>
                                    <ul className="space-y-1">
                                      {choice.risks?.map((risk, index) => (
                                        <li key={index} className="text-slate-300">
                                          • {risk}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>

                                {choice.unlocks && (
                                  <div className="mt-3 pt-3 border-t border-slate-600">
                                    <p className="text-yellow-400 text-xs font-medium">
                                      Unlocks: {choice.unlocks.join(", ")}
                                    </p>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Chapter Info */}
                <div className="space-y-6">
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Key Characters</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentChapterData.keyCharacters.map((character, index) => (
                          <div key={index} className="flex items-center space-x-3 p-2 bg-slate-700 rounded">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="text-xs">
                                {character
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-white text-sm">{character}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Story Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {darrylStoryline.chapters.map((chapter, index) => (
                          <div key={chapter.id} className="flex items-center space-x-3">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                index + 1 < currentChapter
                                  ? "bg-green-500"
                                  : index + 1 === currentChapter
                                    ? "bg-blue-500"
                                    : "bg-slate-600"
                              }`}
                            ></div>
                            <span
                              className={`text-sm ${index + 1 <= currentChapter ? "text-white" : "text-slate-400"}`}
                            >
                              {chapter.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="characters" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {darrylStoryline.characters.map((character) => (
                <Card key={character.id} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback>
                          {character.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-white">{character.name}</CardTitle>
                        <CardDescription className="text-slate-400">{character.role}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-400">Relationship</span>
                        <span className="text-white">{character.relationship}%</span>
                      </div>
                      <Progress value={character.relationship} className="h-2" />
                    </div>

                    <div>
                      <p className="text-slate-400 text-sm mb-2">Background</p>
                      <p className="text-slate-300 text-sm">{character.background}</p>
                    </div>

                    <div>
                      <p className="text-slate-400 text-sm mb-2">Current Mood</p>
                      <Badge
                        className={
                          character.currentMood === "Conflicted"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : character.currentMood === "Regretful"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-blue-500/20 text-blue-400"
                        }
                      >
                        {character.currentMood}
                      </Badge>
                    </div>

                    <div>
                      <p className="text-slate-400 text-sm mb-2">Traits</p>
                      <div className="flex flex-wrap gap-1">
                        {character.traits.map((trait, index) => (
                          <Badge key={index} className="bg-slate-600/50 text-slate-300 text-xs">
                            {trait}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {character.keyStats && (
                      <div>
                        <p className="text-slate-400 text-sm mb-2">Key Stats</p>
                        <div className="space-y-2">
                          {Object.entries(character.keyStats).map(([stat, value]) => (
                            <div key={stat} className="flex justify-between text-xs">
                              <span className="text-slate-400 capitalize">{stat.replace("_", " ")}</span>
                              <span className="text-white">{value}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="consequences" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-red-500" />
                    Immediate Impact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {darrylStoryline.consequences.immediate.map((consequence, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{consequence}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <TrendingDown className="h-5 w-5 mr-2 text-yellow-500" />
                    Short-term Effects
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {darrylStoryline.consequences.shortTerm.map((consequence, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Eye className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{consequence}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Crown className="h-5 w-5 mr-2 text-purple-500" />
                    Long-term Legacy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {darrylStoryline.consequences.longTerm.map((consequence, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Star className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{consequence}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Choice History */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Your Choices So Far</CardTitle>
                <CardDescription className="text-slate-400">
                  Decisions made and their impact on the story
                </CardDescription>
              </CardHeader>
              <CardContent>
                {Object.keys(playerChoices).length > 0 ? (
                  <div className="space-y-4">
                    {Object.entries(playerChoices).map(([chapterNum, choiceId]) => {
                      const chapter = darrylStoryline.chapters.find((c) => c.id === Number.parseInt(chapterNum))
                      const choice = chapter?.choices.find((c) => c.id === choiceId)
                      return (
                        <div key={chapterNum} className="p-4 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-white">
                              Chapter {chapterNum}: {chapter?.title}
                            </h4>
                            <MessageSquare className="h-4 w-4 text-blue-500" />
                          </div>
                          <p className="text-slate-300 text-sm mb-2">
                            <strong>Choice:</strong> {choice?.text}
                          </p>
                          <p className="text-slate-400 text-xs">{choice?.description}</p>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">No choices made yet. Start a story to see your decisions here.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
