"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Users,
  Shield,
  Star,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Globe,
  Newspaper,
  MessageSquare,
} from "lucide-react"

interface ReputationEngineSystemProps {
  onBack: () => void
}

export default function ReputationEngineSystem({ onBack }: ReputationEngineSystemProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState("current")
  const [reputationData, setReputationData] = useState({
    publicPerception: 78,
    mediaBias: -15,
    industryRespect: 85,
    clientLoyalty: 92,
    ethicsRating: 67,
    fameModifier: 12,
    overallReputation: 82,
  })

  const [reputationHistory, setReputationHistory] = useState([
    { date: "2024-01", overall: 75, public: 70, industry: 80, ethics: 85 },
    { date: "2024-02", overall: 78, public: 75, industry: 82, ethics: 80 },
    { date: "2024-03", overall: 82, public: 78, industry: 85, ethics: 67 },
  ])

  const scandalHistory = [
    {
      id: "sponsor_leak_2023",
      event: "ZeroZone Sponsor Leak",
      year: 2023,
      month: "August",
      impactScore: -25,
      resolved: true,
      resolutionMethod: "Public Apology + Transparency Report",
      currentImpact: -5,
      category: "Corporate Ethics",
      mediaAttention: "High",
      publicReaction: "Mixed",
      industryResponse: "Concerned",
      recoveryTime: 6, // months
    },
    {
      id: "contract_dispute_2024",
      event: "Marcus Torres Contract Dispute",
      year: 2024,
      month: "January",
      impactScore: -15,
      resolved: true,
      resolutionMethod: "Private Mediation",
      currentImpact: -2,
      category: "Client Relations",
      mediaAttention: "Medium",
      publicReaction: "Supportive",
      industryResponse: "Understanding",
      recoveryTime: 3,
    },
    {
      id: "environmental_stance_2024",
      event: "Elena Petrov Environmental Campaign",
      year: 2024,
      month: "March",
      impactScore: +20,
      resolved: true,
      resolutionMethod: "Successful Campaign Launch",
      currentImpact: +8,
      category: "Social Responsibility",
      mediaAttention: "Very High",
      publicReaction: "Very Positive",
      industryResponse: "Impressed",
      recoveryTime: 0,
    },
  ]

  const reputationTags = [
    { tag: "Transparent", strength: 85, trend: "stable", category: "ethics" },
    { tag: "Strategic", strength: 92, trend: "rising", category: "business" },
    { tag: "Unorthodox", strength: 67, trend: "rising", category: "approach" },
    { tag: "Client-Focused", strength: 89, trend: "stable", category: "service" },
    { tag: "Media-Savvy", strength: 45, trend: "declining", category: "communication" },
    { tag: "Innovative", strength: 78, trend: "rising", category: "methods" },
  ]

  const regionalReputation = [
    {
      region: "United Kingdom",
      reputation: 85,
      publicPerception: 82,
      mediaRelations: 70,
      industryStanding: 88,
      culturalFit: 90,
      keyFactors: ["Local success stories", "Media transparency", "Community involvement"],
      challenges: ["Tabloid scrutiny", "Brexit impact on transfers"],
    },
    {
      region: "United States",
      reputation: 72,
      publicPerception: 75,
      mediaRelations: 68,
      industryStanding: 74,
      culturalFit: 65,
      keyFactors: ["Growing market presence", "Celebrity client appeal"],
      challenges: ["Cultural adaptation", "Different sports priorities"],
    },
    {
      region: "Brazil",
      reputation: 68,
      publicPerception: 70,
      mediaRelations: 60,
      industryStanding: 72,
      culturalFit: 55,
      keyFactors: ["Football expertise", "Youth development focus"],
      challenges: ["Language barriers", "Local competition", "Corruption concerns"],
    },
    {
      region: "Germany",
      reputation: 88,
      publicPerception: 85,
      mediaRelations: 90,
      industryStanding: 92,
      culturalFit: 85,
      keyFactors: ["Professional approach", "Ethical standards", "Technical expertise"],
      challenges: ["Conservative market", "Regulatory compliance"],
    },
  ]

  const influenceMetrics = [
    {
      category: "Sponsor Negotiations",
      currentLevel: 85,
      impact: "High",
      description: "Ability to secure premium sponsorship deals",
      recentChange: +5,
      factors: ["Industry respect", "Client success rate", "Media presence"],
    },
    {
      category: "Club Relations",
      currentLevel: 78,
      impact: "High",
      description: "Relationship quality with football clubs and organizations",
      recentChange: -3,
      factors: ["Contract dispute resolution", "Transfer success rate", "Professional conduct"],
    },
    {
      category: "Media Access",
      currentLevel: 62,
      impact: "Medium",
      description: "Access to exclusive interviews and media opportunities",
      recentChange: -8,
      factors: ["Media bias", "Scandal history", "Public relations strategy"],
    },
    {
      category: "Talent Attraction",
      currentLevel: 91,
      impact: "Very High",
      description: "Ability to attract top-tier athletic talent",
      recentChange: +7,
      factors: ["Client loyalty", "Success stories", "Industry reputation"],
    },
    {
      category: "Crisis Management",
      currentLevel: 73,
      impact: "High",
      description: "Effectiveness in handling scandals and controversies",
      recentChange: +12,
      factors: ["Past resolution success", "Transparency approach", "Recovery time"],
    },
  ]

  const calculateOverallReputation = () => {
    const weights = {
      publicPerception: 0.4,
      industryRespect: 0.3,
      clientLoyalty: 0.3,
    }

    const base =
      reputationData.publicPerception * weights.publicPerception +
      reputationData.industryRespect * weights.industryRespect +
      reputationData.clientLoyalty * weights.clientLoyalty

    const modifiers = reputationData.ethicsRating * 0.1 - Math.abs(reputationData.mediaBias) * 0.5

    return Math.max(0, Math.min(100, Math.round(base + modifiers)))
  }

  const getReputationLevel = (score) => {
    if (score >= 90) return { label: "Legendary", color: "text-yellow-400", bg: "bg-yellow-500/20" }
    if (score >= 80) return { label: "Excellent", color: "text-green-400", bg: "bg-green-500/20" }
    if (score >= 70) return { label: "Good", color: "text-blue-400", bg: "bg-blue-500/20" }
    if (score >= 60) return { label: "Average", color: "text-yellow-400", bg: "bg-yellow-500/20" }
    if (score >= 40) return { label: "Poor", color: "text-orange-400", bg: "bg-orange-500/20" }
    return { label: "Terrible", color: "text-red-400", bg: "bg-red-500/20" }
  }

  const overallScore = calculateOverallReputation()
  const reputationLevel = getReputationLevel(overallScore)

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
                <BarChart3 className="h-8 w-8 text-purple-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Reputation Engine</h1>
                  <p className="text-sm text-slate-400">Dynamic reputation tracking and influence metrics</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Overall Reputation</p>
                <p className={`text-lg font-bold ${reputationLevel.color}`}>{overallScore}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Reputation Level</p>
                <Badge className={`${reputationLevel.bg} ${reputationLevel.color}`}>{reputationLevel.label}</Badge>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Industry Rank</p>
                <p className="text-lg font-bold text-yellow-400">#12</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">
              Reputation Overview
            </TabsTrigger>
            <TabsTrigger value="scandals" className="data-[state=active]:bg-slate-700">
              Scandal History
            </TabsTrigger>
            <TabsTrigger value="regional" className="data-[state=active]:bg-slate-700">
              Regional Analysis
            </TabsTrigger>
            <TabsTrigger value="influence" className="data-[state=active]:bg-slate-700">
              Influence Metrics
            </TabsTrigger>
            <TabsTrigger value="trends" className="data-[state=active]:bg-slate-700">
              Trends & Predictions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Core Reputation Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Public Perception</p>
                      <p className="text-2xl font-bold text-white">{reputationData.publicPerception}</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="mt-4">
                    <Progress value={reputationData.publicPerception} className="h-2" />
                    <p className="text-xs text-slate-400 mt-1">General public opinion</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Industry Respect</p>
                      <p className="text-2xl font-bold text-white">{reputationData.industryRespect}</p>
                    </div>
                    <Star className="h-8 w-8 text-yellow-500" />
                  </div>
                  <div className="mt-4">
                    <Progress value={reputationData.industryRespect} className="h-2" />
                    <p className="text-xs text-slate-400 mt-1">Professional peer rating</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Client Loyalty</p>
                      <p className="text-2xl font-bold text-white">{reputationData.clientLoyalty}</p>
                    </div>
                    <Shield className="h-8 w-8 text-green-500" />
                  </div>
                  <div className="mt-4">
                    <Progress value={reputationData.clientLoyalty} className="h-2" />
                    <p className="text-xs text-slate-400 mt-1">Client satisfaction score</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Ethics Rating</p>
                      <p className="text-2xl font-bold text-white">{reputationData.ethicsRating}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-purple-500" />
                  </div>
                  <div className="mt-4">
                    <Progress value={reputationData.ethicsRating} className="h-2" />
                    <p className="text-xs text-slate-400 mt-1">Ethical conduct assessment</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reputation Tags */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Reputation Profile</CardTitle>
                <CardDescription className="text-slate-400">
                  How you're perceived across different dimensions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reputationTags.map((tag, index) => (
                    <div key={index} className="p-4 bg-slate-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">{tag.tag}</span>
                        <div className="flex items-center space-x-1">
                          {tag.trend === "rising" && <TrendingUp className="h-4 w-4 text-green-400" />}
                          {tag.trend === "declining" && <TrendingDown className="h-4 w-4 text-red-400" />}
                          {tag.trend === "stable" && <div className="w-4 h-4 bg-slate-500 rounded-full"></div>}
                        </div>
                      </div>
                      <Progress value={tag.strength} className="h-2 mb-2" />
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400 capitalize">{tag.category}</span>
                        <span className="text-slate-300">{tag.strength}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Media Bias Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Newspaper className="h-5 w-5 mr-2" />
                    Media Bias Analysis
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    How different media outlets perceive your agency
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { outlet: "Sports Weekly", bias: +15, reach: "High", credibility: "Excellent" },
                      { outlet: "The Athletic Tribune", bias: -8, reach: "Medium", credibility: "Good" },
                      { outlet: "Goal Network", bias: +22, reach: "Very High", credibility: "Average" },
                      { outlet: "BBC Sport", bias: -3, reach: "Very High", credibility: "Excellent" },
                      { outlet: "Sky Sports", bias: -12, reach: "High", credibility: "Good" },
                    ].map((outlet, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                        <div>
                          <h4 className="text-white font-medium">{outlet.outlet}</h4>
                          <p className="text-sm text-slate-400">
                            {outlet.reach} reach • {outlet.credibility} credibility
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={
                              outlet.bias > 10
                                ? "bg-green-500/20 text-green-400"
                                : outlet.bias > 0
                                  ? "bg-blue-500/20 text-blue-400"
                                  : outlet.bias > -10
                                    ? "bg-yellow-500/20 text-yellow-400"
                                    : "bg-red-500/20 text-red-400"
                            }
                          >
                            {outlet.bias > 0 ? "+" : ""}
                            {outlet.bias}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Social Media Sentiment
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Real-time social media perception tracking
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-700 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-white font-medium">Overall Sentiment</span>
                        <Badge className="bg-blue-500/20 text-blue-400">Positive</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-green-400">67%</p>
                          <p className="text-xs text-slate-400">Positive</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-400">21%</p>
                          <p className="text-xs text-slate-400">Neutral</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-red-400">12%</p>
                          <p className="text-xs text-slate-400">Negative</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-white font-medium">Trending Topics</h4>
                      {[
                        { topic: "#StormInAberdeen", sentiment: "positive", mentions: 15420 },
                        { topic: "#EthicsInSports", sentiment: "positive", mentions: 8930 },
                        { topic: "#ContractDispute", sentiment: "negative", mentions: 3210 },
                        { topic: "#YoungTalent", sentiment: "positive", mentions: 12100 },
                      ].map((trend, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-slate-700 rounded">
                          <span className="text-slate-300">{trend.topic}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-slate-400">{trend.mentions.toLocaleString()}</span>
                            <div
                              className={`w-2 h-2 rounded-full ${
                                trend.sentiment === "positive" ? "bg-green-400" : "bg-red-400"
                              }`}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="scandals" className="space-y-6">
            {/* Scandal History */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Scandal History & Impact Analysis</CardTitle>
                <CardDescription className="text-slate-400">
                  Track how past controversies affect current reputation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scandalHistory.map((scandal) => (
                    <Card key={scandal.id} className="bg-slate-700 border-slate-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="text-white font-medium">{scandal.event}</h4>
                            <p className="text-sm text-slate-400">
                              {scandal.month} {scandal.year}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge
                              className={
                                scandal.resolved ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                              }
                            >
                              {scandal.resolved ? "Resolved" : "Ongoing"}
                            </Badge>
                            <Badge className="bg-slate-600 text-slate-300">{scandal.category}</Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="p-3 bg-slate-800 rounded-lg">
                            <p className="text-xs text-slate-400 mb-1">Initial Impact</p>
                            <p
                              className={`text-lg font-bold ${scandal.impactScore < 0 ? "text-red-400" : "text-green-400"}`}
                            >
                              {scandal.impactScore > 0 ? "+" : ""}
                              {scandal.impactScore}
                            </p>
                          </div>
                          <div className="p-3 bg-slate-800 rounded-lg">
                            <p className="text-xs text-slate-400 mb-1">Current Impact</p>
                            <p
                              className={`text-lg font-bold ${scandal.currentImpact < 0 ? "text-red-400" : "text-green-400"}`}
                            >
                              {scandal.currentImpact > 0 ? "+" : ""}
                              {scandal.currentImpact}
                            </p>
                          </div>
                          <div className="p-3 bg-slate-800 rounded-lg">
                            <p className="text-xs text-slate-400 mb-1">Recovery Time</p>
                            <p className="text-lg font-bold text-white">{scandal.recoveryTime} months</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-slate-400 mb-1">Media Attention</p>
                            <Badge
                              className={
                                scandal.mediaAttention === "Very High"
                                  ? "bg-red-500/20 text-red-400"
                                  : scandal.mediaAttention === "High"
                                    ? "bg-orange-500/20 text-orange-400"
                                    : "bg-yellow-500/20 text-yellow-400"
                              }
                            >
                              {scandal.mediaAttention}
                            </Badge>
                          </div>
                          <div>
                            <p className="text-slate-400 mb-1">Public Reaction</p>
                            <Badge
                              className={
                                scandal.publicReaction === "Very Positive"
                                  ? "bg-green-500/20 text-green-400"
                                  : scandal.publicReaction === "Supportive"
                                    ? "bg-blue-500/20 text-blue-400"
                                    : scandal.publicReaction === "Mixed"
                                      ? "bg-yellow-500/20 text-yellow-400"
                                      : "bg-red-500/20 text-red-400"
                              }
                            >
                              {scandal.publicReaction}
                            </Badge>
                          </div>
                          <div>
                            <p className="text-slate-400 mb-1">Industry Response</p>
                            <Badge
                              className={
                                scandal.industryResponse === "Impressed"
                                  ? "bg-green-500/20 text-green-400"
                                  : scandal.industryResponse === "Understanding"
                                    ? "bg-blue-500/20 text-blue-400"
                                    : scandal.industryResponse === "Concerned"
                                      ? "bg-orange-500/20 text-orange-400"
                                      : "bg-red-500/20 text-red-400"
                              }
                            >
                              {scandal.industryResponse}
                            </Badge>
                          </div>
                        </div>

                        {scandal.resolved && (
                          <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                            <p className="text-sm text-green-400 font-medium mb-1">Resolution Method:</p>
                            <p className="text-sm text-slate-300">{scandal.resolutionMethod}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="regional" className="space-y-6">
            {/* Regional Reputation Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {regionalReputation.map((region, index) => (
                <Card key={index} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Globe className="h-5 w-5 text-blue-500" />
                        <CardTitle className="text-white">{region.region}</CardTitle>
                      </div>
                      <Badge
                        className={`${getReputationLevel(region.reputation).bg} ${getReputationLevel(region.reputation).color}`}
                      >
                        {region.reputation}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400 mb-1">Public Perception</p>
                        <Progress value={region.publicPerception} className="h-2" />
                        <p className="text-xs text-slate-300 mt-1">{region.publicPerception}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-1">Media Relations</p>
                        <Progress value={region.mediaRelations} className="h-2" />
                        <p className="text-xs text-slate-300 mt-1">{region.mediaRelations}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-1">Industry Standing</p>
                        <Progress value={region.industryStanding} className="h-2" />
                        <p className="text-xs text-slate-300 mt-1">{region.industryStanding}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-1">Cultural Fit</p>
                        <Progress value={region.culturalFit} className="h-2" />
                        <p className="text-xs text-slate-300 mt-1">{region.culturalFit}%</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-white font-medium mb-2">Key Success Factors</h4>
                      <div className="space-y-1">
                        {region.keyFactors.map((factor, factorIndex) => (
                          <div key={factorIndex} className="flex items-center space-x-2">
                            <CheckCircle className="h-3 w-3 text-green-400" />
                            <span className="text-sm text-slate-300">{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-white font-medium mb-2">Current Challenges</h4>
                      <div className="space-y-1">
                        {region.challenges.map((challenge, challengeIndex) => (
                          <div key={challengeIndex} className="flex items-center space-x-2">
                            <AlertTriangle className="h-3 w-3 text-orange-400" />
                            <span className="text-sm text-slate-300">{challenge}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="influence" className="space-y-6">
            {/* Influence Metrics */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Influence & Impact Metrics</CardTitle>
                <CardDescription className="text-slate-400">
                  How your reputation translates into real-world influence
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {influenceMetrics.map((metric, index) => (
                    <div key={index} className="p-4 bg-slate-700 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="text-white font-medium">{metric.category}</h4>
                          <p className="text-sm text-slate-400">{metric.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <Badge
                              className={
                                metric.impact === "Very High"
                                  ? "bg-purple-500/20 text-purple-400"
                                  : metric.impact === "High"
                                    ? "bg-blue-500/20 text-blue-400"
                                    : metric.impact === "Medium"
                                      ? "bg-yellow-500/20 text-yellow-400"
                                      : "bg-slate-500/20 text-slate-400"
                              }
                            >
                              {metric.impact}
                            </Badge>
                            <span className="text-lg font-bold text-white">{metric.currentLevel}</span>
                          </div>
                          <div className="flex items-center space-x-1 mt-1">
                            {metric.recentChange > 0 ? (
                              <TrendingUp className="h-3 w-3 text-green-400" />
                            ) : (
                              <TrendingDown className="h-3 w-3 text-red-400" />
                            )}
                            <span className={`text-xs ${metric.recentChange > 0 ? "text-green-400" : "text-red-400"}`}>
                              {metric.recentChange > 0 ? "+" : ""}
                              {metric.recentChange}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Progress value={metric.currentLevel} className="h-3 mb-3" />

                      <div>
                        <p className="text-xs text-slate-400 mb-2">Key Influencing Factors:</p>
                        <div className="flex flex-wrap gap-2">
                          {metric.factors.map((factor, factorIndex) => (
                            <Badge key={factorIndex} className="bg-slate-600 text-slate-300 text-xs">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            {/* Reputation Trends */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Reputation Trajectory</CardTitle>
                  <CardDescription className="text-slate-400">
                    Historical reputation trends and projections
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reputationHistory.map((period, index) => (
                      <div key={index} className="p-3 bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-medium">{period.date}</span>
                          <span className="text-lg font-bold text-white">{period.overall}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>
                            <p className="text-slate-400">Public</p>
                            <p className="text-blue-400">{period.public}</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Industry</p>
                            <p className="text-yellow-400">{period.industry}</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Ethics</p>
                            <p className="text-green-400">{period.ethics}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Predictive Analysis</CardTitle>
                  <CardDescription className="text-slate-400">AI-powered reputation forecasting</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-medium mb-2">3-Month Projection</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Expected Range</span>
                        <span className="text-green-400 font-bold">78-86</span>
                      </div>
                      <Progress value={82} className="h-2 mt-2" />
                      <p className="text-xs text-slate-400 mt-2">Based on current trends and upcoming events</p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-white font-medium">Risk Factors</h4>
                      {[
                        { risk: "Contract renewal season", probability: 65, impact: "Medium" },
                        { risk: "Media scrutiny increase", probability: 40, impact: "High" },
                        { risk: "Competitor aggressive moves", probability: 55, impact: "Medium" },
                      ].map((risk, index) => (
                        <div key={index} className="p-3 bg-slate-800 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-slate-300 text-sm">{risk.risk}</span>
                            <Badge
                              className={
                                risk.impact === "High"
                                  ? "bg-red-500/20 text-red-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                              }
                            >
                              {risk.impact}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <Progress value={risk.probability} className="h-1 flex-1 mr-2" />
                            <span className="text-xs text-slate-400">{risk.probability}%</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-white font-medium">Opportunity Factors</h4>
                      {[
                        { opportunity: "Storm in Aberdeen success", probability: 80, impact: "High" },
                        { opportunity: "New market expansion", probability: 70, impact: "Medium" },
                        { opportunity: "Industry award nomination", probability: 45, impact: "High" },
                      ].map((opp, index) => (
                        <div key={index} className="p-3 bg-slate-800 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-slate-300 text-sm">{opp.opportunity}</span>
                            <Badge
                              className={
                                opp.impact === "High"
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-blue-500/20 text-blue-400"
                              }
                            >
                              {opp.impact}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <Progress value={opp.probability} className="h-1 flex-1 mr-2" />
                            <span className="text-xs text-slate-400">{opp.probability}%</span>
                          </div>
                        </div>
                      ))}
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
