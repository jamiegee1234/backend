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
  FileText,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Gavel,
  Target,
  Users,
  Zap,
} from "lucide-react"

interface ContractSimulationSystemProps {
  onBack: () => void;
  character: any;
  onCharacterUpdate: (updatedCharacter: any) => void;
  showToast?: (msg: string) => void;
}

export default function ContractSimulationSystem({ onBack, character, onCharacterUpdate, showToast }: ContractSimulationSystemProps) {
  const [selectedPlayer, setSelectedPlayer] = useState("marcus_torres")
  const [negotiationPhase, setNegotiationPhase] = useState("overview")
  const [negotiationTimer, setNegotiationTimer] = useState(300) // 5 minutes
  const [playerMood, setPlayerMood] = useState(65)
  const [agentLeverage, setAgentLeverage] = useState(75)
  const [clubPressure, setClubPressure] = useState(40)

  const players = [
    {
      id: "marcus_torres",
      name: "Marcus 'Lightning' Torres",
      sport: "Football",
      age: 17,
      currentClub: "Horizon FC",
      currentSalary: 1500000,
      contractEnd: "2027-06-30",
      marketValue: 25000000,
      performance: 92,
      loyalty: 85,
      ambition: 78,
      personality: ["Determined", "Family-Oriented", "Media-Shy"],
      contractClauses: [
        {
          id: "loyalty_bonus",
          type: "Loyalty Bonus",
          details: "+10% salary if staying ≥2 seasons",
          value: 150000,
          status: "active",
          playerSatisfaction: 8,
          clubCost: "medium",
        },
        {
          id: "injury_clause",
          type: "Injury Protection",
          details: "60% salary during rehabilitation",
          value: 900000,
          status: "negotiable",
          playerSatisfaction: 9,
          clubCost: "high",
        },
        {
          id: "release_fee",
          type: "Release Clause",
          details: "£18M minimum transfer fee",
          value: 18000000,
          status: "confirmed",
          playerSatisfaction: 6,
          clubCost: "low",
        },
        {
          id: "performance_bonus",
          type: "Performance Incentive",
          details: "+£50K per goal above 15",
          value: 50000,
          status: "achieved",
          playerSatisfaction: 9,
          clubCost: "variable",
        },
        {
          id: "image_rights",
          type: "Image Rights",
          details: "Player retains 70% of commercial deals",
          value: 2000000,
          status: "disputed",
          playerSatisfaction: 10,
          clubCost: "very_high",
        },
      ],
      recentPerformance: [
        { metric: "Goals", value: 18, target: 15, bonus: 150000 },
        { metric: "Assists", value: 12, target: 10, bonus: 60000 },
        { metric: "Clean Sheets", value: 8, target: 12, bonus: 0 },
        { metric: "Media Rating", value: 8.2, target: 7.5, bonus: 25000 },
      ],
      negotiationHistory: [
        {
          date: "2024-01-15",
          type: "Salary Review",
          outcome: "Successful",
          details: "15% increase agreed",
          impact: "+loyalty",
        },
        {
          date: "2023-08-20",
          type: "Clause Amendment",
          outcome: "Partial",
          details: "Release fee reduced from £25M",
          impact: "neutral",
        },
      ],
    },
    {
      id: "elena_petrov",
      name: "Elena 'Storm' Petrov",
      sport: "Tennis",
      age: 22,
      currentClub: "Independent",
      currentSalary: 2200000,
      contractEnd: "2025-12-31",
      marketValue: 18000000,
      performance: 89,
      loyalty: 72,
      ambition: 95,
      personality: ["Principled", "Ambitious", "Environmental Activist"],
      contractClauses: [
        {
          id: "eco_clause",
          type: "Environmental Standards",
          details: "Sponsors must meet sustainability criteria",
          value: 500000,
          status: "active",
          playerSatisfaction: 10,
          clubCost: "medium",
        },
        {
          id: "tournament_bonus",
          type: "Tournament Performance",
          details: "£100K per Grand Slam quarter-final",
          value: 100000,
          status: "active",
          playerSatisfaction: 8,
          clubCost: "variable",
        },
      ],
      recentPerformance: [
        { metric: "Tournaments Won", value: 3, target: 2, bonus: 300000 },
        { metric: "Ranking Points", value: 4250, target: 4000, bonus: 125000 },
        { metric: "Eco Partnerships", value: 5, target: 3, bonus: 250000 },
      ],
      negotiationHistory: [
        {
          date: "2024-03-10",
          type: "Eco-Clause Addition",
          outcome: "Successful",
          details: "Environmental standards implemented",
          impact: "+loyalty +ethics",
        },
      ],
    },
  ]

  const selectedPlayerData = players.find((p) => p.id === selectedPlayer)

  const negotiationScenarios = [
    {
      id: "salary_increase",
      title: "Salary Renegotiation",
      description: "Player requesting 25% salary increase",
      difficulty: "Medium",
      timeLimit: 180,
      playerDemand: 25,
      clubBudget: 15,
      marketPressure: 60,
      consequences: {
        success: "Player loyalty +15, Club budget -8%",
        failure: "Player loyalty -20, Transfer request likely",
      },
    },
    {
      id: "release_clause",
      title: "Release Clause Negotiation",
      description: "Club wants to increase release clause to £30M",
      difficulty: "Hard",
      timeLimit: 240,
      playerDemand: -40,
      clubBudget: 5,
      marketPressure: 80,
      consequences: {
        success: "Contract security +20, Player ambition -10",
        failure: "Player considers transfer, Media speculation",
      },
    },
    {
      id: "image_rights",
      title: "Commercial Rights Dispute",
      description: "Disagreement over image rights percentage",
      difficulty: "Very Hard",
      timeLimit: 300,
      playerDemand: 70,
      clubBudget: 45,
      marketPressure: 90,
      consequences: {
        success: "Massive revenue boost, Player satisfaction +25",
        failure: "Legal action threatened, Relationship breakdown",
      },
    },
  ]

  const [activeScenario, setActiveScenario] = useState(negotiationScenarios[0])
  const [negotiationProgress, setNegotiationProgress] = useState({
    playerSatisfaction: 50,
    clubAcceptance: 50,
    dealPoints: 0,
    timeRemaining: 300,
  })

  // Negotiation mini-game mechanics
  const makeNegotiationMove = (moveType, intensity) => {
    const newProgress = { ...negotiationProgress }

    switch (moveType) {
      case "pressure":
        newProgress.clubAcceptance += intensity * 2
        newProgress.playerSatisfaction -= intensity * 1.5
        newProgress.timeRemaining -= 15
        break
      case "compromise":
        newProgress.playerSatisfaction += intensity * 1.2
        newProgress.clubAcceptance += intensity * 0.8
        newProgress.timeRemaining -= 10
        break
      case "leverage":
        newProgress.playerSatisfaction += intensity * 2.5
        newProgress.clubAcceptance -= intensity * 1.8
        newProgress.timeRemaining -= 20
        break
      case "patience":
        newProgress.timeRemaining -= 5
        // Gradual improvements over time
        break
    }

    // Calculate deal points based on balance
    const balance = Math.abs(newProgress.playerSatisfaction - newProgress.clubAcceptance)
    if (balance < 20 && newProgress.playerSatisfaction > 60 && newProgress.clubAcceptance > 60) {
      newProgress.dealPoints += 10
    }

    setNegotiationProgress(newProgress)
  }

  const contractSentimentMeter = () => {
    const totalSatisfaction =
      selectedPlayerData?.contractClauses.reduce((sum, clause) => sum + clause.playerSatisfaction, 0) || 0
    const avgSatisfaction = totalSatisfaction / (selectedPlayerData?.contractClauses.length || 1)

    return {
      value: avgSatisfaction * 10,
      label:
        avgSatisfaction >= 8 ? "Excellent" : avgSatisfaction >= 6 ? "Good" : avgSatisfaction >= 4 ? "Neutral" : "Poor",
      color:
        avgSatisfaction >= 8
          ? "text-green-400"
          : avgSatisfaction >= 6
            ? "text-blue-400"
            : avgSatisfaction >= 4
              ? "text-yellow-400"
              : "text-red-400",
    }
  }

  const sentiment = contractSentimentMeter()

  const handleContractSuccess = (income: number, bonus: number) => {
    if (onCharacterUpdate) {
      const updatedCharacter = { ...character };
      updatedCharacter.finances.weeklyIncome = (character.finances.weeklyIncome || 0) + income;
      updatedCharacter.finances.bankBalance = (character.finances.bankBalance || 0) + bonus;
      updatedCharacter.career.promotions = (character.career.promotions || 0) + 1;
      onCharacterUpdate(updatedCharacter);
      if (showToast) showToast('Contract Negotiated! Income and Promotions Updated.');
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
                <FileText className="h-8 w-8 text-blue-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Contract Simulation System</h1>
                  <p className="text-sm text-slate-400">Advanced contract management and negotiation</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Active Contracts</p>
                <p className="text-lg font-bold text-green-400">24</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Total Value</p>
                <p className="text-lg font-bold text-yellow-400">£45.2M</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Avg Satisfaction</p>
                <p className={`text-lg font-bold ${sentiment.color}`}>{sentiment.label}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-slate-700">
              Contract Dashboard
            </TabsTrigger>
            <TabsTrigger value="negotiation" className="data-[state=active]:bg-slate-700">
              Live Negotiation
            </TabsTrigger>
            <TabsTrigger value="clauses" className="data-[state=active]:bg-slate-700">
              Clause Library
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-slate-700">
              Performance Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Player Selection */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Select Player</CardTitle>
                  <CardDescription className="text-slate-400">Choose player for contract review</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {players.map((player) => (
                    <div
                      key={player.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedPlayer === player.id
                          ? "bg-blue-500/20 border border-blue-500/30"
                          : "bg-slate-700 hover:bg-slate-650"
                      }`}
                      onClick={() => setSelectedPlayer(player.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>
                            {player.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium text-white">{player.name}</h4>
                          <p className="text-sm text-slate-400">{player.sport}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Player Contract Overview */}
              <div className="lg:col-span-3">
                {selectedPlayerData && (
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Avatar className="w-16 h-16">
                            <AvatarFallback className="text-lg">
                              {selectedPlayerData.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-white">{selectedPlayerData.name}</CardTitle>
                            <CardDescription className="text-slate-400">
                              {selectedPlayerData.sport} • {selectedPlayerData.currentClub}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-400">Market Value</p>
                          <p className="text-2xl font-bold text-green-400">
                            £{(selectedPlayerData.marketValue / 1000000).toFixed(1)}M
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Current Deal Summary */}
                      <div className="p-4 bg-slate-700 rounded-lg">
                        <h4 className="font-semibold text-white mb-3">Current Deal Summary</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-slate-400">Annual Salary</p>
                            <p className="text-lg font-bold text-white">
                              £{(selectedPlayerData.currentSalary / 1000000).toFixed(1)}M
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-400">Contract End</p>
                            <p className="text-lg font-bold text-white">
                              {new Date(selectedPlayerData.contractEnd).getFullYear()}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-400">Performance</p>
                            <p className="text-lg font-bold text-yellow-400">{selectedPlayerData.performance}%</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-400">Loyalty</p>
                            <p className="text-lg font-bold text-blue-400">{selectedPlayerData.loyalty}%</p>
                          </div>
                        </div>
                      </div>

                      {/* Contract Sentiment Meter */}
                      <div className="p-4 bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-white">Contract Sentiment</h4>
                          <Badge
                            className={`${sentiment.color.replace("text-", "bg-").replace("400", "500/20")} ${sentiment.color}`}
                          >
                            {sentiment.label}
                          </Badge>
                        </div>
                        <Progress value={sentiment.value} className="h-3 mb-2" />
                        <p className="text-sm text-slate-400">
                          Overall satisfaction based on clause fulfillment and performance bonuses
                        </p>
                      </div>

                      {/* Contract Clauses Table */}
                      <div>
                        <h4 className="font-semibold text-white mb-4">Contract Clauses</h4>
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-slate-600">
                                <th className="text-left text-slate-400 pb-2">Clause Type</th>
                                <th className="text-left text-slate-400 pb-2">Details</th>
                                <th className="text-left text-slate-400 pb-2">Value</th>
                                <th className="text-left text-slate-400 pb-2">Status</th>
                                <th className="text-left text-slate-400 pb-2">Satisfaction</th>
                              </tr>
                            </thead>
                            <tbody>
                              {selectedPlayerData.contractClauses.map((clause) => (
                                <tr key={clause.id} className="border-b border-slate-700">
                                  <td className="py-3 text-white font-medium">{clause.type}</td>
                                  <td className="py-3 text-slate-300">{clause.details}</td>
                                  <td className="py-3 text-green-400">£{(clause.value / 1000).toFixed(0)}K</td>
                                  <td className="py-3">
                                    <Badge
                                      className={
                                        clause.status === "active"
                                          ? "bg-green-500/20 text-green-400"
                                          : clause.status === "confirmed"
                                            ? "bg-blue-500/20 text-blue-400"
                                            : clause.status === "achieved"
                                              ? "bg-yellow-500/20 text-yellow-400"
                                              : clause.status === "disputed"
                                                ? "bg-red-500/20 text-red-400"
                                                : "bg-slate-500/20 text-slate-400"
                                      }
                                    >
                                      {clause.status}
                                    </Badge>
                                  </td>
                                  <td className="py-3">
                                    <div className="flex items-center space-x-2">
                                      <div className="w-16">
                                        <Progress value={clause.playerSatisfaction * 10} className="h-2" />
                                      </div>
                                      <span className="text-slate-400 text-sm">{clause.playerSatisfaction}/10</span>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-4">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          <FileText className="h-4 w-4 mr-2" />
                          Renew Contract
                        </Button>
                        <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <Gavel className="h-4 w-4 mr-2" />
                          Legal Review
                        </Button>
                        <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Market Analysis
                        </Button>
                        <Button variant="destructive">
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Trigger Transfer
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="negotiation" className="space-y-6">
            {/* Live Negotiation Interface */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">Live Negotiation Session</CardTitle>
                    <CardDescription className="text-slate-400">{activeScenario.title}</CardDescription>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-orange-500/20 text-orange-400">
                      <Clock className="h-3 w-3 mr-1" />
                      {Math.floor(negotiationProgress.timeRemaining / 60)}:
                      {(negotiationProgress.timeRemaining % 60).toString().padStart(2, "0")}
                    </Badge>
                    <Badge
                      className={`${
                        activeScenario.difficulty === "Easy"
                          ? "bg-green-500/20 text-green-400"
                          : activeScenario.difficulty === "Medium"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : activeScenario.difficulty === "Hard"
                              ? "bg-orange-500/20 text-orange-400"
                              : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {activeScenario.difficulty}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-slate-300">{activeScenario.description}</p>

                {/* Negotiation Meters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400">Player Satisfaction</span>
                      <span className="text-white">{negotiationProgress.playerSatisfaction}%</span>
                    </div>
                    <Progress value={negotiationProgress.playerSatisfaction} className="h-3" />
                  </div>

                  <div className="p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400">Club Acceptance</span>
                      <span className="text-white">{negotiationProgress.clubAcceptance}%</span>
                    </div>
                    <Progress value={negotiationProgress.clubAcceptance} className="h-3" />
                  </div>

                  <div className="p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400">Deal Points</span>
                      <span className="text-white">{negotiationProgress.dealPoints}</span>
                    </div>
                    <Progress value={Math.min(negotiationProgress.dealPoints, 100)} className="h-3" />
                  </div>
                </div>

                {/* Negotiation Actions */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    variant="outline"
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10 bg-transparent"
                    onClick={() => makeNegotiationMove("pressure", 3)}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Apply Pressure
                  </Button>

                  <Button
                    variant="outline"
                    className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10 bg-transparent"
                    onClick={() => makeNegotiationMove("compromise", 2)}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Compromise
                  </Button>

                  <Button
                    variant="outline"
                    className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 bg-transparent"
                    onClick={() => makeNegotiationMove("leverage", 4)}
                  >
                    <Target className="h-4 w-4 mr-2" />
                    Use Leverage
                  </Button>

                  <Button
                    variant="outline"
                    className="border-green-500/50 text-green-400 hover:bg-green-500/10 bg-transparent"
                    onClick={() => makeNegotiationMove("patience", 1)}
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Be Patient
                  </Button>
                </div>

                {/* Scenario Outcomes */}
                <div className="p-4 bg-slate-700 rounded-lg">
                  <h4 className="font-semibold text-white mb-3">Potential Outcomes</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <div className="flex items-center mb-2">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        <span className="text-green-400 font-medium">Success</span>
                      </div>
                      <p className="text-sm text-slate-300">{activeScenario.consequences.success}</p>
                    </div>

                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <div className="flex items-center mb-2">
                        <XCircle className="h-4 w-4 text-red-400 mr-2" />
                        <span className="text-red-400 font-medium">Failure</span>
                      </div>
                      <p className="text-sm text-slate-300">{activeScenario.consequences.failure}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clauses" className="space-y-6">
            {/* Clause Library */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Contract Clause Library</CardTitle>
                <CardDescription className="text-slate-400">
                  Available contract clauses and their impact on negotiations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      name: "Performance Bonus",
                      description: "Additional payment based on achievements",
                      playerImpact: "+8 Satisfaction",
                      clubImpact: "Variable Cost",
                      complexity: "Low",
                      category: "Financial",
                    },
                    {
                      name: "Loyalty Clause",
                      description: "Bonus for staying with club long-term",
                      playerImpact: "+6 Satisfaction",
                      clubImpact: "Medium Cost",
                      complexity: "Medium",
                      category: "Retention",
                    },
                    {
                      name: "Release Clause",
                      description: "Minimum fee for player transfer",
                      playerImpact: "+4 Satisfaction",
                      clubImpact: "Low Cost",
                      complexity: "Low",
                      category: "Transfer",
                    },
                    {
                      name: "Image Rights",
                      description: "Commercial revenue sharing agreement",
                      playerImpact: "+10 Satisfaction",
                      clubImpact: "High Cost",
                      complexity: "Very High",
                      category: "Commercial",
                    },
                    {
                      name: "Injury Protection",
                      description: "Salary guarantee during injury",
                      playerImpact: "+9 Satisfaction",
                      clubImpact: "High Cost",
                      complexity: "High",
                      category: "Insurance",
                    },
                    {
                      name: "Environmental Standards",
                      description: "Sponsor sustainability requirements",
                      playerImpact: "+7 Satisfaction",
                      clubImpact: "Medium Cost",
                      complexity: "Medium",
                      category: "Ethics",
                    },
                  ].map((clause, index) => (
                    <Card key={index} className="bg-slate-700 border-slate-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-white">{clause.name}</h4>
                          <Badge className="bg-slate-600 text-slate-300 text-xs">{clause.category}</Badge>
                        </div>
                        <p className="text-sm text-slate-400 mb-3">{clause.description}</p>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Player Impact:</span>
                            <span className="text-green-400">{clause.playerImpact}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Club Impact:</span>
                            <span className="text-orange-400">{clause.clubImpact}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Complexity:</span>
                            <span className="text-blue-400">{clause.complexity}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Performance Analytics */}
            {selectedPlayerData && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Performance Bonuses Achieved</CardTitle>
                    <CardDescription className="text-slate-400">
                      Current season bonus tracking for {selectedPlayerData.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedPlayerData.recentPerformance.map((metric, index) => (
                        <div key={index} className="p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white font-medium">{metric.metric}</span>
                            <span className="text-green-400 font-bold">
                              {metric.bonus > 0 ? `+£${(metric.bonus / 1000).toFixed(0)}K` : "No bonus"}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-400">
                              {metric.value} / {metric.target} target
                            </span>
                            <Badge
                              className={
                                metric.value >= metric.target
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-slate-500/20 text-slate-400"
                              }
                            >
                              {metric.value >= metric.target ? "Achieved" : "In Progress"}
                            </Badge>
                          </div>
                          <Progress value={Math.min((metric.value / metric.target) * 100, 100)} className="h-2 mt-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Negotiation History</CardTitle>
                    <CardDescription className="text-slate-400">
                      Past contract negotiations and outcomes
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedPlayerData.negotiationHistory.map((negotiation, index) => (
                        <div key={index} className="p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white font-medium">{negotiation.type}</span>
                            <Badge
                              className={
                                negotiation.outcome === "Successful"
                                  ? "bg-green-500/20 text-green-400"
                                  : negotiation.outcome === "Partial"
                                    ? "bg-yellow-500/20 text-yellow-400"
                                    : "bg-red-500/20 text-red-400"
                              }
                            >
                              {negotiation.outcome}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-400 mb-1">{negotiation.details}</p>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500">{negotiation.date}</span>
                            <span className="text-blue-400">{negotiation.impact}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
