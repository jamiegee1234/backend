"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Trophy,
  Users,
  DollarSign,
  TrendingUp,
  Star,
  Crown,
  Brain,
  Cloud,
  Shield,
  Swords,
  BookOpen,
  Zap,
  Music,
  Award,
  FileText,
  BarChart3,
} from "lucide-react"

// Import all system components
import CompetitionSystem from "./competition-system"
import MarketEconomics from "./market-economics"
import RivalAgencySystem from "./rival-agency-system"
import AgentSkillSystem from "./agent-skill-system"
import WeatherEnvironmentSystem from "./weather-environment-system"
import TournamentSystem from "./tournament-system"
import ScandalManagementSystem from "./scandal-management-system"
import StorylineSystem from "./storyline-system"
import CrossoverEventSystem from "./crossover-event-system"
import AchievementSystem from "./achievement-system"
import SoundtrackSystem from "./soundtrack-system"
import ContractSimulationSystem from "./contract-simulation-system"
import ReputationEngineSystem from "./reputation-engine-system"

export default function SportsManagerGame() {
  const [currentView, setCurrentView] = useState("dashboard")
  const [agencyStats, setAgencyStats] = useState({
    totalClients: 24,
    totalRevenue: 15750000,
    reputationScore: 87,
    marketShare: 12.5,
    activeContracts: 156,
    avgContractValue: 2850000,
  })

  const [recentActivities] = useState([
    {
      id: 1,
      type: "reputation",
      description: "📊 Reputation increased by +5 points following successful crisis management",
      timestamp: "10 min ago",
      value: 0,
    },
    {
      id: 2,
      type: "contract",
      description: "📋 Marcus Torres contract renewal completed with performance bonuses",
      timestamp: "15 min ago",
      value: 0,
    },
    {
      id: 3,
      type: "achievement",
      description: "🏆 New Achievement Unlocked: 'Storm Statement' - Joint climate message released!",
      timestamp: "25 min ago",
      value: 0,
    },
    {
      id: 4,
      type: "crossover",
      description: "⚡ Storm in Aberdeen crossover event now live - Marcus & Elena unite!",
      timestamp: "45 min ago",
      value: 0,
    },
  ])

  const topClients = [
    {
      name: "Marcus 'Lightning' Torres",
      sport: "Football",
      value: 45000000,
      contracts: 8,
      performance: 92,
      image: "/placeholder.svg?height=40&width=40",
      specialStatus: "Crossover Star",
      contractStatus: "Recently Renewed",
    },
    {
      name: "Elena 'Storm' Petrov",
      sport: "Tennis",
      value: 38000000,
      contracts: 7,
      performance: 89,
      image: "/placeholder.svg?height=40&width=40",
      specialStatus: "Climate Activist",
      contractStatus: "Negotiating",
    },
    {
      name: "Emma Raducanu",
      sport: "Tennis",
      value: 28000000,
      contracts: 6,
      performance: 88,
      image: "/placeholder.svg?height=40&width=40",
      specialStatus: "Rising Star",
      contractStatus: "Stable",
    },
    {
      name: "Anthony Joshua",
      sport: "Boxing",
      value: 52000000,
      contracts: 12,
      performance: 85,
      image: "/placeholder.svg?height=40&width=40",
      specialStatus: "Veteran Champion",
      contractStatus: "Under Review",
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: "Storm in Aberdeen - LIVE EVENT",
      client: "Marcus Torres & Elena Petrov",
      date: "2025-01-21",
      time: "19:00",
      type: "crossover",
      priority: "critical",
    },
    {
      id: 2,
      title: "Contract Negotiation Session",
      client: "Elena Petrov - Environmental Clauses",
      date: "2025-01-22",
      time: "14:00",
      type: "contract",
      priority: "high",
    },
    {
      id: 3,
      title: "Reputation Review Meeting",
      client: "Industry Relations Committee",
      date: "2025-01-22",
      time: "16:00",
      type: "reputation",
      priority: "medium",
    },
    {
      id: 4,
      title: "Achievement Ceremony",
      client: "Legacy Strikes Edition",
      date: "2025-01-22",
      time: "18:00",
      type: "achievement",
      priority: "high",
    },
  ]

  const systemModules = [
    {
      id: "crossover",
      name: "Crossover Events",
      description: "Multi-sport narrative events with cinematic storytelling",
      icon: Zap,
      color: "bg-gradient-to-r from-yellow-500 to-purple-500",
      status: "LIVE EVENT",
      clients: 3,
      revenue: 2500000,
      special: true,
    },
    {
      id: "contracts",
      name: "Contract Simulation",
      description: "Advanced contract management with live negotiation system",
      icon: FileText,
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      status: "Active",
      clients: 24,
      revenue: 4200000,
      special: true,
    },
    {
      id: "reputation",
      name: "Reputation Engine",
      description: "Dynamic reputation tracking with regional analysis",
      icon: BarChart3,
      color: "bg-gradient-to-r from-purple-500 to-indigo-500",
      status: "Active",
      clients: 0,
      revenue: 0,
      special: true,
    },
    {
      id: "achievements",
      name: "Achievement System",
      description: "Legacy Strikes Edition - Unlock rewards and track progress",
      icon: Award,
      color: "bg-gradient-to-r from-yellow-500 to-orange-500",
      status: "Active",
      clients: 0,
      revenue: 0,
      special: true,
    },
    {
      id: "soundtrack",
      name: "Soundtrack System",
      description: "Echoes in the Rain Edition - Immersive audio experience",
      icon: Music,
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
      status: "Active",
      clients: 0,
      revenue: 0,
      special: true,
    },
    {
      id: "storylines",
      name: "Interactive Storylines",
      description: "Dynamic narratives with branching consequences",
      icon: BookOpen,
      color: "bg-purple-600",
      status: "Active",
      clients: 8,
      revenue: 1800000,
    },
    {
      id: "competition",
      name: "Competition System",
      description: "Manage tournaments, leagues, and competitive events",
      icon: Trophy,
      color: "bg-yellow-500",
      status: "Active",
      clients: 24,
      revenue: 5200000,
    },
    {
      id: "market",
      name: "Market Economics",
      description: "Advanced market analysis and economic modeling",
      icon: TrendingUp,
      color: "bg-green-500",
      status: "Active",
      clients: 24,
      revenue: 3800000,
    },
    {
      id: "rivals",
      name: "Rival Agencies",
      description: "Competitive intelligence and agency warfare",
      icon: Swords,
      color: "bg-red-500",
      status: "Active",
      clients: 18,
      revenue: 2100000,
    },
    {
      id: "skills",
      name: "Agent Skills",
      description: "Professional development and skill enhancement",
      icon: Brain,
      color: "bg-purple-500",
      status: "Active",
      clients: 24,
      revenue: 1500000,
    },
    {
      id: "weather",
      name: "Weather & Environment",
      description: "Environmental factors and performance impact",
      icon: Cloud,
      color: "bg-blue-500",
      status: "Active",
      clients: 16,
      revenue: 800000,
    },
    {
      id: "tournaments",
      name: "Tournament System",
      description: "Multi-sport tournament management and tracking",
      icon: Crown,
      color: "bg-yellow-600",
      status: "Active",
      clients: 20,
      revenue: 2900000,
    },
    {
      id: "scandals",
      name: "Scandal Management",
      description: "Crisis prevention and reputation protection",
      icon: Shield,
      color: "bg-red-600",
      status: "Active",
      clients: 12,
      revenue: 1200000,
    },
  ]

  const renderCurrentView = () => {
    switch (currentView) {
      case "crossover":
        return <CrossoverEventSystem onBack={() => setCurrentView("dashboard")} />
      case "contracts":
        return <ContractSimulationSystem onBack={() => setCurrentView("dashboard")} />
      case "reputation":
        return <ReputationEngineSystem onBack={() => setCurrentView("dashboard")} />
      case "achievements":
        return <AchievementSystem onBack={() => setCurrentView("dashboard")} />
      case "soundtrack":
        return <SoundtrackSystem onBack={() => setCurrentView("dashboard")} />
      case "storylines":
        return <StorylineSystem onBack={() => setCurrentView("dashboard")} />
      case "competition":
        return <CompetitionSystem onBack={() => setCurrentView("dashboard")} />
      case "market":
        return <MarketEconomics onBack={() => setCurrentView("dashboard")} />
      case "rivals":
        return <RivalAgencySystem onBack={() => setCurrentView("dashboard")} />
      case "skills":
        return <AgentSkillSystem onBack={() => setCurrentView("dashboard")} />
      case "weather":
        return <WeatherEnvironmentSystem onBack={() => setCurrentView("dashboard")} />
      case "tournaments":
        return <TournamentSystem onBack={() => setCurrentView("dashboard")} />
      case "scandals":
        return <ScandalManagementSystem onBack={() => setCurrentView("dashboard")} />
      default:
        return renderDashboard()
    }
  }

  const renderDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Trophy className="h-8 w-8 text-yellow-500" />
              <div>
                <h1 className="text-2xl font-bold text-white">Elite Sports Management</h1>
                <p className="text-sm text-slate-400">Storm in Aberdeen • Legacy Strikes Edition • AAA Realism</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Total Revenue</p>
                <p className="text-lg font-bold text-green-400">£{(agencyStats.totalRevenue / 1000000).toFixed(1)}M</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Reputation</p>
                <p className="text-lg font-bold text-yellow-400">{agencyStats.reputationScore}/100</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Market Share</p>
                <p className="text-lg font-bold text-blue-400">{agencyStats.marketShare}%</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Live Event Banner */}
        <Card className="bg-gradient-to-r from-yellow-500/20 to-purple-500/20 border-yellow-500/50 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Zap className="h-6 w-6 text-yellow-500" />
                  <Cloud className="h-6 w-6 text-blue-500" />
                  <FileText className="h-6 w-6 text-cyan-500" />
                  <BarChart3 className="h-6 w-6 text-purple-500" />
                  <Award className="h-6 w-6 text-orange-500" />
                  <Music className="h-6 w-6 text-pink-500" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">🔴 LIVE: Complete Sports Management Experience</h2>
                  <p className="text-slate-300">
                    AAA-level realism with advanced contract simulation, reputation engine & more
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge className="bg-red-500/20 text-red-400 animate-pulse">LIVE NOW</Badge>
                <button
                  onClick={() => setCurrentView("crossover")}
                  className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-purple-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Join Event
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Access to Advanced Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <Card
            className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-500/30 cursor-pointer hover:border-blue-500/50 transition-colors"
            onClick={() => setCurrentView("contracts")}
          >
            <CardContent className="p-4 text-center">
              <FileText className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <h3 className="font-semibold text-white">Contract Simulation</h3>
              <p className="text-sm text-slate-400">Live negotiations</p>
            </CardContent>
          </Card>

          <Card
            className="bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border-purple-500/30 cursor-pointer hover:border-purple-500/50 transition-colors"
            onClick={() => setCurrentView("reputation")}
          >
            <CardContent className="p-4 text-center">
              <BarChart3 className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <h3 className="font-semibold text-white">Reputation Engine</h3>
              <p className="text-sm text-slate-400">Dynamic tracking</p>
            </CardContent>
          </Card>

          <Card
            className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30 cursor-pointer hover:border-yellow-500/50 transition-colors"
            onClick={() => setCurrentView("achievements")}
          >
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <h3 className="font-semibold text-white">Achievements</h3>
              <p className="text-sm text-slate-400">Legacy progress</p>
            </CardContent>
          </Card>

          <Card
            className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/30 cursor-pointer hover:border-purple-500/50 transition-colors"
            onClick={() => setCurrentView("soundtrack")}
          >
            <CardContent className="p-4 text-center">
              <Music className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <h3 className="font-semibold text-white">Soundtrack</h3>
              <p className="text-sm text-slate-400">Audio experience</p>
            </CardContent>
          </Card>

          <Card
            className="bg-gradient-to-r from-yellow-500/10 to-purple-500/10 border-yellow-500/30 cursor-pointer hover:border-yellow-500/50 transition-colors"
            onClick={() => setCurrentView("crossover")}
          >
            <CardContent className="p-4 text-center">
              <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <h3 className="font-semibold text-white">Live Event</h3>
              <p className="text-sm text-slate-400">Storm in Aberdeen</p>
            </CardContent>
          </Card>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Clients</p>
                  <p className="text-2xl font-bold text-white">{agencyStats.totalClients}</p>
                </div>
                <Users className="h-8 w-8 text-blue-500" />
              </div>
              <div className="mt-4">
                <Progress value={75} className="h-2" />
                <p className="text-xs text-slate-400 mt-1">+12% from last month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Active Contracts</p>
                  <p className="text-2xl font-bold text-white">{agencyStats.activeContracts}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
              <div className="mt-4">
                <Progress value={85} className="h-2" />
                <p className="text-xs text-slate-400 mt-1">+8% from last month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Avg Contract Value</p>
                  <p className="text-2xl font-bold text-white">
                    £{(agencyStats.avgContractValue / 1000000).toFixed(1)}M
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="mt-4">
                <Progress value={92} className="h-2" />
                <p className="text-xs text-slate-400 mt-1">+15% from last month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Reputation Score</p>
                  <p className="text-2xl font-bold text-white">{agencyStats.reputationScore}</p>
                </div>
                <Star className="h-8 w-8 text-purple-500" />
              </div>
              <div className="mt-4">
                <Progress value={agencyStats.reputationScore} className="h-2" />
                <p className="text-xs text-slate-400 mt-1">+3% from last month</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Modules */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">System Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {systemModules.map((module) => {
              const IconComponent = module.icon
              return (
                <Card
                  key={module.id}
                  className={`bg-slate-800 border-slate-700 hover:bg-slate-750 transition-colors cursor-pointer ${
                    module.special ? "ring-2 ring-yellow-500/50" : ""
                  }`}
                  onClick={() => setCurrentView(module.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`p-2 rounded-lg ${module.color}`}>
                        <IconComponent className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{module.name}</h3>
                        <Badge
                          className={
                            module.status === "LIVE EVENT"
                              ? "bg-red-500/20 text-red-400 animate-pulse"
                              : "bg-green-500/20 text-green-400 text-xs"
                          }
                        >
                          {module.status}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 mb-3">{module.description}</p>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>{module.clients > 0 ? `${module.clients} clients` : "System Module"}</span>
                      <span>{module.revenue > 0 ? `£${(module.revenue / 1000000).toFixed(1)}M` : "Core Feature"}</span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Clients */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Top Clients</h3>
              <div className="space-y-4">
                {topClients.map((client, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-slate-700 rounded-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {client.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-white">{client.name}</h4>
                        <span className="text-green-400 font-semibold">£{(client.value / 1000000).toFixed(1)}M</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">{client.sport}</span>
                        <Badge className="bg-blue-500/20 text-blue-400 text-xs">{client.contractStatus}</Badge>
                      </div>
                      <div className="mt-2">
                        <Progress value={client.performance} className="h-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activities</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 bg-slate-700 rounded-lg">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === "crossover"
                          ? "bg-yellow-500"
                          : activity.type === "contract"
                            ? "bg-blue-500"
                            : activity.type === "reputation"
                              ? "bg-purple-500"
                              : activity.type === "achievement"
                                ? "bg-orange-500"
                                : "bg-green-500"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <p className="text-white text-sm">{activity.description}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-slate-400 text-xs">{activity.timestamp}</span>
                        {activity.value > 0 && (
                          <span className="text-green-400 text-xs font-semibold">
                            +£{(activity.value / 1000000).toFixed(1)}M
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="p-3 bg-slate-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-white text-sm">{event.title}</h4>
                      <Badge
                        className={
                          event.priority === "critical"
                            ? "bg-red-500/20 text-red-400 animate-pulse"
                            : event.priority === "high"
                              ? "bg-red-500/20 text-red-400"
                              : event.priority === "medium"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-green-500/20 text-green-400"
                        }
                      >
                        {event.priority}
                      </Badge>
                    </div>
                    <p className="text-slate-400 text-sm mb-2">{event.client}</p>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{event.date}</span>
                      <span>{event.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  return renderCurrentView()
}
