"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  ArrowLeft,
  Zap,
  Cloud,
  Shield,
  AlertTriangle,
  Eye,
  MessageSquare,
  Play,
  Volume2,
  Camera,
  Megaphone,
  Target,
  Heart,
  Wind,
} from "lucide-react"

interface CrossoverEventSystemProps {
  onBack: () => void;
  character: any;
  onCharacterUpdate: (updatedCharacter: any) => void;
  showToast?: (msg: string) => void;
}

export default function CrossoverEventSystem({ onBack, character, onCharacterUpdate, showToast }: CrossoverEventSystemProps) {
  const [currentPhase, setCurrentPhase] = useState("pre_event")
  const [playerChoices, setPlayerChoices] = useState({})
  const [liveStats, setLiveStats] = useState({
    fanLoyalty: 75,
    mediaAttention: 90,
    ethicsRating: 60,
    sponsorTrust: 45,
    weatherRisk: 85,
  })
  const [activeMiniGame, setActiveMiniGame] = useState(null)
  const [bannerMessages, setBannerMessages] = useState([])
  const [socialFeed, setSocialFeed] = useState([])

  const eventPhases = [
    {
      id: "pre_event",
      title: "The Setup",
      description: "Aberdeen Stadium preparations and sponsor negotiations",
      duration: "2 hours before event",
      status: "completed",
    },
    {
      id: "weather_warning",
      title: "Storm Warning",
      description: "Meteorological alerts and safety concerns arise",
      duration: "1 hour before event",
      status: "active",
    },
    {
      id: "sponsor_revelation",
      title: "ZeroZone Exposed",
      description: "Leaked documents reveal corporate manipulation",
      duration: "30 minutes into event",
      status: "upcoming",
    },
    {
      id: "fan_uprising",
      title: "Banner Blitz",
      description: "Crowd organizes protest during live broadcast",
      duration: "Mid-event",
      status: "upcoming",
    },
    {
      id: "the_reckoning",
      title: "Final Choice",
      description: "Storm, Strike, or Silence - the legacy decision",
      duration: "Event climax",
      status: "upcoming",
    },
  ]

  const characters = [
    {
      id: "marcus",
      name: "Marcus 'Lightning' Torres",
      role: "Football Prodigy",
      sport: "Football",
      age: 17,
      traits: ["Determined", "Conflicted", "Rising Star"],
      currentMood: "Anxious",
      loyaltyToYou: 85,
      publicSupport: 78,
      storyArc: "The Rookie Rebellion",
      keyStats: {
        performance: 92,
        media_savvy: 65,
        family_loyalty: 90,
        pressure_resistance: 70,
      },
    },
    {
      id: "elena",
      name: "Elena 'Storm' Petrov",
      role: "Tennis Environmental Activist",
      sport: "Tennis",
      age: 22,
      traits: ["Principled", "Fierce", "Eco-Warrior"],
      currentMood: "Determined",
      loyaltyToYou: 45,
      publicSupport: 82,
      storyArc: "The Court of Elements",
      keyStats: {
        performance: 88,
        environmental_commitment: 95,
        sponsor_resistance: 85,
        public_speaking: 80,
      },
    },
    {
      id: "kaiya",
      name: "Kaiya Tanaka",
      role: "Investigative Vlogger",
      sport: "Media",
      age: 26,
      traits: ["Truth-Seeker", "Influential", "Fearless"],
      currentMood: "Excited",
      loyaltyToYou: 60,
      publicSupport: 75,
      storyArc: "The Digital Whistleblower",
      keyStats: {
        investigation_skill: 90,
        social_influence: 85,
        credibility: 80,
        risk_tolerance: 95,
      },
    },
  ]

  const zeroZoneFiles = [
    {
      id: "weather_manipulation",
      title: "Operation Resilience - Weather Data",
      classification: "CONFIDENTIAL",
      content:
        "Atmospheric sensors recalibrated 4 hours before Aberdeen event. Target: Force amber alert conditions to test product effectiveness.",
      impact: "High",
      evidence_strength: 95,
    },
    {
      id: "bribery_trail",
      title: "Sponsor Influence Payments",
      classification: "INTERNAL ONLY",
      content: "£2.3M allocated for 'venue compliance' and 'athlete cooperation incentives' across Q3 events.",
      impact: "Critical",
      evidence_strength: 88,
    },
    {
      id: "exec_emails",
      title: "Executive Communications",
      classification: "RESTRICTED",
      content:
        "CEO to Marketing: 'Let them play in the storm. Our gear works, theirs doesn't. Perfect PR opportunity.'",
      impact: "Damaging",
      evidence_strength: 92,
    },
  ]

  const weatherConditions = {
    current: {
      temperature: 8,
      windSpeed: 45,
      precipitation: 80,
      visibility: 3.2,
      condition: "severe_storm",
      riskLevel: "amber",
    },
    forecast: [
      { time: "19:00", condition: "heavy_rain", risk: "medium" },
      { time: "19:30", condition: "hail_storm", risk: "high" },
      { time: "20:00", condition: "wind_shear", risk: "critical" },
      { time: "20:30", condition: "clearing", risk: "low" },
    ],
  }

  const currentPhaseData = eventPhases.find((phase) => phase.id === currentPhase)

  // Simulate live social media feed
  useEffect(() => {
    const socialUpdates = [
      {
        id: 1,
        user: "@FootballFanatic",
        content: "Marcus looks nervous out there. Weather's getting wild! #StormInAberdeen",
        timestamp: "2 min ago",
        reactions: { likes: 234, retweets: 45, replies: 12 },
        sentiment: "concerned",
      },
      {
        id: 2,
        user: "@EcoWarriorElena",
        content: "Elena standing strong despite the conditions. That's what integrity looks like! 🌱⚡",
        timestamp: "5 min ago",
        reactions: { likes: 567, retweets: 123, replies: 34 },
        sentiment: "supportive",
      },
      {
        id: 3,
        user: "@KaiyaTruths",
        content: "Something's not right about these weather readings. Investigating... 🕵️‍♀️",
        timestamp: "8 min ago",
        reactions: { likes: 892, retweets: 234, replies: 67 },
        sentiment: "suspicious",
      },
    ]
    setSocialFeed(socialUpdates)
  }, [currentPhase])

  const makeChoice = (choiceId, impact) => {
    setPlayerChoices({
      ...playerChoices,
      [currentPhase]: choiceId,
    })

    // Update live stats based on choice impact
    const newStats = { ...liveStats }
    Object.entries(impact).forEach(([stat, change]) => {
      if (newStats[stat] !== undefined) {
        newStats[stat] = Math.max(0, Math.min(100, newStats[stat] + change))
      }
    })
    setLiveStats(newStats)
    // Stat sync: update character
    if (onCharacterUpdate) {
      const updatedCharacter = { ...character };
      // Example: performance and reputation
      if (impact.fanLoyalty) updatedCharacter.career.performance = Math.max(0, Math.min(100, (character.career.performance || 50) + impact.fanLoyalty));
      if (impact.ethicsRating) updatedCharacter.stats.charisma = Math.max(0, Math.min(100, (character.stats.charisma || 50) + impact.ethicsRating));
      if (impact.sponsorTrust) updatedCharacter.finances.bankBalance = (character.finances.bankBalance || 0) + impact.sponsorTrust * 1000;
      if (impact.mediaAttention) updatedCharacter.stats.intelligence = Math.max(0, Math.min(100, (character.stats.intelligence || 50) + impact.mediaAttention));
      if (impact.weatherRisk) updatedCharacter.health.physicalHealth = Math.max(0, Math.min(100, (character.health.physicalHealth || 80) - impact.weatherRisk));
      // Achievements (example)
      if (impact.fanLoyalty > 80 && updatedCharacter.achievements) {
        updatedCharacter.achievements.push({ id: 'fan_favorite', name: 'Fan Favorite', description: 'Achieved 80+ fan loyalty in a live event', category: 'Career', unlocked: true, points: 20 });
        if (showToast) showToast('Achievement Unlocked: Fan Favorite!');
      }
      onCharacterUpdate(updatedCharacter);
      if (showToast) showToast('Event choice made! Stats updated.');
    }
  }

  const startMiniGame = (gameType) => {
    setActiveMiniGame(gameType)
  }

  const WeatherWarningPhase = () => (
    <div className="space-y-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white flex items-center">
                <Cloud className="h-6 w-6 mr-2 text-blue-500" />
                Storm Warning Issued
              </CardTitle>
              <CardDescription className="text-slate-400">
                Aberdeen Stadium - Amber Weather Alert Active
              </CardDescription>
            </div>
            <Badge className="bg-orange-500/20 text-orange-400">AMBER ALERT</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-slate-700 rounded-lg">
            <h4 className="font-semibold text-white mb-3">Current Conditions</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <Wind className="h-6 w-6 text-cyan-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-white">{weatherConditions.current.windSpeed} km/h</p>
                <p className="text-xs text-slate-400">Wind Speed</p>
              </div>
              <div className="text-center">
                <Cloud className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-white">{weatherConditions.current.precipitation}%</p>
                <p className="text-xs text-slate-400">Precipitation</p>
              </div>
              <div className="text-center">
                <Eye className="h-6 w-6 text-green-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-white">{weatherConditions.current.visibility} km</p>
                <p className="text-xs text-slate-400">Visibility</p>
              </div>
              <div className="text-center">
                <AlertTriangle className="h-6 w-6 text-red-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-white">{weatherConditions.current.riskLevel.toUpperCase()}</p>
                <p className="text-xs text-slate-400">Risk Level</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Critical Decision: Event Safety</h4>
            <div className="space-y-4">
              <Card
                className="bg-slate-700 border-slate-600 hover:bg-slate-650 cursor-pointer transition-colors"
                onClick={() =>
                  makeChoice("call_off_event", {
                    fanLoyalty: -15,
                    ethicsRating: +20,
                    sponsorTrust: -25,
                    mediaAttention: +10,
                  })
                }
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold text-white">Call Off the Event</h5>
                    <Shield className="h-4 w-4 text-green-500" />
                  </div>
                  <p className="text-slate-300 text-sm mb-3">
                    Prioritize athlete safety and cancel the showcase due to dangerous conditions
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-green-400 font-medium mb-1">Benefits:</p>
                      <ul className="space-y-1 text-slate-300">
                        <li>• Protects athlete wellbeing</li>
                        <li>• Shows ethical leadership</li>
                        <li>• Avoids injury liability</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-red-400 font-medium mb-1">Risks:</p>
                      <ul className="space-y-1 text-slate-300">
                        <li>• Fan disappointment</li>
                        <li>• Sponsor contract penalties</li>
                        <li>• Media labels as "overcautious"</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="bg-slate-700 border-slate-600 hover:bg-slate-650 cursor-pointer transition-colors"
                onClick={() =>
                  makeChoice("joint_statement", {
                    fanLoyalty: +25,
                    ethicsRating: +15,
                    sponsorTrust: -10,
                    mediaAttention: +20,
                  })
                }
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold text-white">Joint Climate Statement</h5>
                    <Heart className="h-4 w-4 text-purple-500" />
                  </div>
                  <p className="text-slate-300 text-sm mb-3">
                    Unite Marcus and Elena in a powerful statement about climate and athlete safety
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-green-400 font-medium mb-1">Benefits:</p>
                      <ul className="space-y-1 text-slate-300">
                        <li>• Creates powerful unity message</li>
                        <li>• Launches #AthletesForEarth movement</li>
                        <li>• Transforms crisis into opportunity</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-red-400 font-medium mb-1">Risks:</p>
                      <ul className="space-y-1 text-slate-300">
                        <li>• Sponsor backlash</li>
                        <li>• Political controversy</li>
                        <li>• Divides fan base</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className="bg-slate-700 border-slate-600 hover:bg-slate-650 cursor-pointer transition-colors"
                onClick={() =>
                  makeChoice("continue_alone", {
                    fanLoyalty: +10,
                    ethicsRating: -10,
                    sponsorTrust: +15,
                    mediaAttention: +25,
                  })
                }
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold text-white">Marcus Continues Alone</h5>
                    <Zap className="h-4 w-4 text-yellow-500" />
                  </div>
                  <p className="text-slate-300 text-sm mb-3">
                    Send Marcus back onto the field solo while Elena withdraws in protest
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-green-400 font-medium mb-1">Benefits:</p>
                      <ul className="space-y-1 text-slate-300">
                        <li>• Shows Marcus's determination</li>
                        <li>• Satisfies sponsors and fans</li>
                        <li>• Creates heroic narrative</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-red-400 font-medium mb-1">Risks:</p>
                      <ul className="space-y-1 text-slate-300">
                        <li>• Physical danger to Marcus</li>
                        <li>• Elena becomes rival</li>
                        <li>• Ethical reputation damage</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const BannerBlitzMiniGame = () => (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <Megaphone className="h-6 w-6 mr-2 text-orange-500" />
          Banner Blitz - Crowd Control
        </CardTitle>
        <CardDescription className="text-slate-400">
          Design protest banners to influence public sentiment during the live broadcast
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-700 rounded-lg">
            <h4 className="font-semibold text-white mb-3">Banner Options</h4>
            <div className="space-y-2">
              {[
                "Lightning Walks with Honor",
                "ZeroZone = Zero Ethics",
                "Storm & Marcus - Climate Duo",
                "Athletes First, Profits Last",
                "Truth Over Sponsorship",
              ].map((message, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full text-left justify-start border-slate-600 text-slate-300 bg-transparent"
                  onClick={() => setBannerMessages([...bannerMessages, message])}
                >
                  {message}
                </Button>
              ))}
            </div>
          </div>

          <div className="p-4 bg-slate-700 rounded-lg">
            <h4 className="font-semibold text-white mb-3">Active Banners</h4>
            <div className="space-y-2">
              {bannerMessages.map((message, index) => (
                <div key={index} className="p-2 bg-slate-600 rounded text-sm text-white">
                  {message}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-slate-700 rounded-lg">
            <h4 className="font-semibold text-white mb-3">Impact Meter</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-400">Crowd Energy</span>
                  <span className="text-white">{bannerMessages.length * 15}%</span>
                </div>
                <Progress value={bannerMessages.length * 15} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-400">Media Attention</span>
                  <span className="text-white">{Math.min(100, bannerMessages.length * 20)}%</span>
                </div>
                <Progress value={Math.min(100, bannerMessages.length * 20)} className="h-2" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-700 rounded-lg">
          <h4 className="font-semibold text-white mb-3">Live Crowd Chant</h4>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-400 mb-2">
              {bannerMessages.length > 0 ? bannerMessages[bannerMessages.length - 1] : "Choose your message!"}
            </p>
            <p className="text-slate-400">Stadium echoing with {bannerMessages.length * 1000} voices</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const SocialMediaFeed = () => (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <MessageSquare className="h-6 w-6 mr-2 text-blue-500" />
          Live Social Feed
        </CardTitle>
        <CardDescription className="text-slate-400">#StormInAberdeen trending worldwide</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {socialFeed.map((post) => (
            <div key={post.id} className="p-3 bg-slate-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-400 font-medium">{post.user}</span>
                <span className="text-slate-500 text-xs">{post.timestamp}</span>
              </div>
              <p className="text-slate-300 text-sm mb-2">{post.content}</p>
              <div className="flex items-center space-x-4 text-xs text-slate-400">
                <span>❤️ {post.reactions.likes}</span>
                <span>🔄 {post.reactions.retweets}</span>
                <span>💬 {post.reactions.replies}</span>
                <Badge
                  className={
                    post.sentiment === "supportive"
                      ? "bg-green-500/20 text-green-400"
                      : post.sentiment === "concerned"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                  }
                >
                  {post.sentiment}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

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
                <Zap className="h-8 w-8 text-yellow-500" />
                <Cloud className="h-8 w-8 text-blue-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Storm in Aberdeen</h1>
                  <p className="text-sm text-slate-400">Crossover Event • Climate Showcase Match</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Fan Loyalty</p>
                <p className="text-lg font-bold text-green-400">{liveStats.fanLoyalty}%</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Ethics Rating</p>
                <p className="text-lg font-bold text-purple-400">{liveStats.ethicsRating}%</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Weather Risk</p>
                <p className="text-lg font-bold text-red-400">{liveStats.weatherRisk}%</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Event Timeline */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Event Timeline</CardTitle>
            <CardDescription className="text-slate-400">Aberdeen Stadium Climate Showcase</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 overflow-x-auto pb-2">
              {eventPhases.map((phase, index) => (
                <div key={phase.id} className="flex items-center space-x-2 whitespace-nowrap">
                  <div
                    className={`w-4 h-4 rounded-full ${
                      phase.status === "completed"
                        ? "bg-green-500"
                        : phase.status === "active"
                          ? "bg-blue-500"
                          : "bg-slate-600"
                    }`}
                  ></div>
                  <div>
                    <p className={`font-medium ${phase.status === "active" ? "text-white" : "text-slate-400"}`}>
                      {phase.title}
                    </p>
                    <p className="text-xs text-slate-500">{phase.duration}</p>
                  </div>
                  {index < eventPhases.length - 1 && <div className="w-8 h-px bg-slate-600"></div>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="main_event" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="main_event" className="data-[state=active]:bg-slate-700">
              Main Event
            </TabsTrigger>
            <TabsTrigger value="characters" className="data-[state=active]:bg-slate-700">
              Characters
            </TabsTrigger>
            <TabsTrigger value="evidence" className="data-[state=active]:bg-slate-700">
              ZeroZone Files
            </TabsTrigger>
            <TabsTrigger value="mini_games" className="data-[state=active]:bg-slate-700">
              Mini Games
            </TabsTrigger>
            <TabsTrigger value="social_feed" className="data-[state=active]:bg-slate-700">
              Social Media
            </TabsTrigger>
          </TabsList>

          <TabsContent value="main_event" className="space-y-6">
            {currentPhase === "weather_warning" && <WeatherWarningPhase />}

            {/* Live Stats Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {Object.entries(liveStats).map(([stat, value]) => (
                <Card key={stat} className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4 text-center">
                    <p className="text-sm text-slate-400 capitalize">{stat.replace("_", " ")}</p>
                    <p className="text-2xl font-bold text-white">{value}%</p>
                    <Progress value={value} className="h-2 mt-2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="characters" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {characters.map((character) => (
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
                        <span className="text-slate-400">Loyalty to You</span>
                        <span className="text-white">{character.loyaltyToYou}%</span>
                      </div>
                      <Progress value={character.loyaltyToYou} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-400">Public Support</span>
                        <span className="text-white">{character.publicSupport}%</span>
                      </div>
                      <Progress value={character.publicSupport} className="h-2" />
                    </div>

                    <div>
                      <p className="text-slate-400 text-sm mb-2">Current Mood</p>
                      <Badge
                        className={
                          character.currentMood === "Anxious"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : character.currentMood === "Determined"
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-green-500/20 text-green-400"
                        }
                      >
                        {character.currentMood}
                      </Badge>
                    </div>

                    <div>
                      <p className="text-slate-400 text-sm mb-2">Key Stats</p>
                      <div className="space-y-1">
                        {Object.entries(character.keyStats).map(([stat, value]) => (
                          <div key={stat} className="flex justify-between text-xs">
                            <span className="text-slate-400 capitalize">{stat.replace("_", " ")}</span>
                            <span className="text-white">{value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="evidence" className="space-y-6">
            <div className="space-y-4">
              {zeroZoneFiles.map((file) => (
                <Card key={file.id} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white">{file.title}</CardTitle>
                        <CardDescription className="text-slate-400">{file.classification}</CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          className={
                            file.impact === "Critical"
                              ? "bg-red-500/20 text-red-400"
                              : file.impact === "High"
                                ? "bg-orange-500/20 text-orange-400"
                                : "bg-yellow-500/20 text-yellow-400"
                          }
                        >
                          {file.impact}
                        </Badge>
                        <Badge className="bg-purple-500/20 text-purple-400">{file.evidence_strength}% Credible</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 bg-slate-700 rounded-lg">
                      <p className="text-slate-300 text-sm font-mono">{file.content}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mini_games" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Wind className="h-6 w-6 mr-2 text-cyan-500" />
                    Windbreaker Duel
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Navigate Marcus and Elena through storm conditions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-700 rounded-lg text-center">
                      <p className="text-white mb-2">Control athletes through wind gusts</p>
                      <p className="text-slate-400 text-sm">Tap directional prompts to maintain balance</p>
                    </div>
                    <Button
                      className="w-full"
                      onClick={() => startMiniGame("windbreaker")}
                      disabled={activeMiniGame === "windbreaker"}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {activeMiniGame === "windbreaker" ? "Playing..." : "Start Game"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <MessageSquare className="h-6 w-6 mr-2 text-orange-500" />
                    Press Frenzy Flip
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Manage headlines and social media reactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-700 rounded-lg text-center">
                      <p className="text-white mb-2">Drag headlines to Spin, Silence, or Expose</p>
                      <p className="text-slate-400 text-sm">Shape public opinion in real-time</p>
                    </div>
                    <Button
                      className="w-full"
                      onClick={() => startMiniGame("press_frenzy")}
                      disabled={activeMiniGame === "press_frenzy"}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      {activeMiniGame === "press_frenzy" ? "Playing..." : "Start Game"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {activeMiniGame === "banner_blitz" && <BannerBlitzMiniGame />}

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Available Mini-Games</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    variant="outline"
                    className="border-slate-600 text-slate-300 bg-transparent"
                    onClick={() => setActiveMiniGame("banner_blitz")}
                  >
                    <Megaphone className="h-4 w-4 mr-2" />
                    Banner Blitz
                  </Button>
                  <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent" disabled>
                    <Volume2 className="h-4 w-4 mr-2" />
                    Crowd Chant (Coming Soon)
                  </Button>
                  <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent" disabled>
                    <Target className="h-4 w-4 mr-2" />
                    Sponsor Showdown (Coming Soon)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social_feed" className="space-y-6">
            <SocialMediaFeed />

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Trending Hashtags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "#StormInAberdeen",
                    "#AthletesForEarth",
                    "#LightningStrike",
                    "#ZeroZoneExposed",
                    "#ClimateShowcase",
                    "#TruthOverProfit",
                  ].map((hashtag, index) => (
                    <Badge key={index} className="bg-blue-500/20 text-blue-400">
                      {hashtag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
