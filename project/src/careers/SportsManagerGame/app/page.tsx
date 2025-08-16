"use client"

import React, { useState } from "react"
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

export default function SportsManagerGame({ character, onCharacterUpdate }: { character: any, onCharacterUpdate: (updatedCharacter: any) => void }) {
  const [currentView, setCurrentView] = useState("dashboard")
  const [toast, setToast] = useState<string | null>(null)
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

  // Manager Profile (Football Manager style)
  const managerProfile = {
    avatar: character.avatar || "/placeholder-user.jpg",
    name: character.name || "Your Name",
    club: "Aberdeen FC",
    contract: "£35,000/year (2025-2028)",
    jobSecurity: 82, // percent
    reputation: character.stats?.charisma || 70,
    fanConfidence: 75,
    boardExpectations: "Top 4 Finish, Develop Youth, Financial Stability",
    nextFixture: {
      opponent: "Celtic FC",
      date: "2025-08-12",
      competition: "Scottish Premiership",
      venue: "Home",
    },
    inbox: [
      { id: 1, subject: "Board Review: Satisfied with Progress", date: "2025-07-30" },
      { id: 2, subject: "Youth Player Promoted to First Team", date: "2025-07-28" },
      { id: 3, subject: "Press Conference Scheduled", date: "2025-07-27" },
    ],
    careerTimeline: [
      { year: 2023, event: "Started as Assistant Manager" },
      { year: 2024, event: "Promoted to Head Coach" },
      { year: 2025, event: "Won Scottish Cup" },
      { year: 2025, event: "Signed 3-year contract with Aberdeen FC" },
    ],
  };

  // Toast/Notification
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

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
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
      {/* Manager Profile Card */}
      <div className="md:col-span-1">
        <div className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl shadow-xl p-6 mb-6 border border-blue-700 text-white flex flex-col items-center">
          <img src={managerProfile.avatar} alt="Manager Avatar" className="w-24 h-24 rounded-full border-4 border-blue-400 mb-4 shadow-lg" />
          <h2 className="text-2xl font-bold mb-1">{managerProfile.name}</h2>
          <div className="text-blue-300 mb-2">{managerProfile.club}</div>
          <div className="text-sm text-blue-200 mb-2">{managerProfile.contract}</div>
          <div className="w-full flex justify-between items-center mb-2">
            <span className="text-xs">Job Security</span>
            <span className="font-semibold">{managerProfile.jobSecurity}%</span>
          </div>
          <div className="w-full bg-blue-800 rounded-full h-2 mb-2">
            <div className="bg-green-400 h-2 rounded-full transition-all duration-700" style={{ width: `${managerProfile.jobSecurity}%` }}></div>
          </div>
          <div className="w-full flex justify-between items-center mb-2">
            <span className="text-xs">Reputation</span>
            <span className="font-semibold">{managerProfile.reputation}</span>
          </div>
          <div className="w-full bg-blue-800 rounded-full h-2 mb-2">
            <div className="bg-yellow-400 h-2 rounded-full transition-all duration-700" style={{ width: `${managerProfile.reputation}%` }}></div>
          </div>
          <div className="w-full flex justify-between items-center mb-2">
            <span className="text-xs">Fan Confidence</span>
            <span className="font-semibold">{managerProfile.fanConfidence}%</span>
          </div>
          <div className="w-full bg-blue-800 rounded-full h-2 mb-2">
            <div className="bg-pink-400 h-2 rounded-full transition-all duration-700" style={{ width: `${managerProfile.fanConfidence}%` }}></div>
          </div>
          <div className="w-full text-xs text-blue-200 mt-2">Board Expectations: <span className="font-semibold text-white">{managerProfile.boardExpectations}</span></div>
        </div>
        {/* Career Timeline */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100 mb-6">
          <h3 className="text-lg font-bold text-blue-900 mb-4">Career Timeline</h3>
          <ul className="space-y-2">
            {managerProfile.careerTimeline.map((item, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span className="text-sm text-blue-800">{item.year}:</span>
                <span className="text-sm text-gray-700">{item.event}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Next Fixture & Inbox */}
      <div className="md:col-span-2 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Next Fixture */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100 flex flex-col justify-between">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Next Fixture</h3>
            <div className="flex items-center mb-2">
              <span className="font-semibold text-blue-700 mr-2">{managerProfile.nextFixture.opponent}</span>
              <span className="text-xs bg-blue-200 text-blue-800 rounded px-2 py-1 ml-2">{managerProfile.nextFixture.competition}</span>
            </div>
            <div className="text-sm text-gray-600 mb-1">Date: {managerProfile.nextFixture.date}</div>
            <div className="text-sm text-gray-600 mb-1">Venue: {managerProfile.nextFixture.venue}</div>
          </div>
          {/* Inbox */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Inbox</h3>
            <ul className="divide-y divide-blue-100">
              {managerProfile.inbox.map((msg) => (
                <li key={msg.id} className="py-2 flex flex-col">
                  <span className="text-sm text-blue-800 font-semibold">{msg.subject}</span>
                  <span className="text-xs text-gray-400">{msg.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Board Expectations & Reputation/Fan Confidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Board Expectations</h3>
            <div className="text-sm text-gray-700">{managerProfile.boardExpectations}</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Reputation & Fan Confidence</h3>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-blue-700">Reputation</span>
                <span className="font-semibold text-blue-900">{managerProfile.reputation}</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2 mb-2">
                <div className="bg-yellow-400 h-2 rounded-full transition-all duration-700" style={{ width: `${managerProfile.reputation}%` }}></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-pink-700">Fan Confidence</span>
                <span className="font-semibold text-pink-900">{managerProfile.fanConfidence}%</span>
              </div>
              <div className="w-full bg-pink-200 rounded-full h-2">
                <div className="bg-pink-400 h-2 rounded-full transition-all duration-700" style={{ width: `${managerProfile.fanConfidence}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-blue-900 text-white px-6 py-3 rounded-xl shadow-lg animate-fade-in z-50">
          {toast}
        </div>
      )}
    </div>
  );

  return (
    <div>
      {currentView === "dashboard" ? renderDashboard() : renderCurrentView()}
    </div>
  );
}
