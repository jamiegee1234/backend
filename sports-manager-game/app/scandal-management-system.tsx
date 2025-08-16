"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Shield,
  AlertTriangle,
  Eye,
  MessageSquare,
  TrendingDown,
  TrendingUp,
  Clock,
  Users,
  DollarSign,
  FileText,
  Phone,
  Zap,
  Target,
  Activity,
  BarChart3,
  CheckCircle,
} from "lucide-react"

interface ScandalManagementSystemProps {
  onBack: () => void
}

export default function ScandalManagementSystem({ onBack }: ScandalManagementSystemProps) {
  const [selectedCrisis, setSelectedCrisis] = useState("rashford_incident")
  const [reputationScore, setReputationScore] = useState(78)
  const [activeCrises, setActiveCrises] = useState(2)

  const crisisTypes = [
    {
      id: "doping",
      name: "Doping Allegations",
      severity: "Critical",
      frequency: "Low",
      avgDuration: "6-12 months",
      reputationImpact: -25,
      color: "bg-red-500",
      icon: AlertTriangle,
    },
    {
      id: "legal",
      name: "Legal Issues",
      severity: "High",
      frequency: "Medium",
      avgDuration: "3-8 months",
      reputationImpact: -20,
      color: "bg-orange-500",
      icon: FileText,
    },
    {
      id: "personal",
      name: "Personal Conduct",
      severity: "Medium",
      frequency: "High",
      avgDuration: "1-3 months",
      reputationImpact: -15,
      color: "bg-yellow-500",
      icon: Users,
    },
    {
      id: "financial",
      name: "Financial Misconduct",
      severity: "High",
      frequency: "Low",
      avgDuration: "4-10 months",
      reputationImpact: -22,
      color: "bg-purple-500",
      icon: DollarSign,
    },
    {
      id: "social_media",
      name: "Social Media Controversy",
      severity: "Low",
      frequency: "Very High",
      avgDuration: "1-4 weeks",
      reputationImpact: -8,
      color: "bg-blue-500",
      icon: MessageSquare,
    },
    {
      id: "match_fixing",
      name: "Match Fixing",
      severity: "Critical",
      frequency: "Very Low",
      avgDuration: "12+ months",
      reputationImpact: -35,
      color: "bg-red-600",
      icon: Target,
    },
  ]

  const activeCrisisScenarios = [
    {
      id: "rashford_incident",
      clientName: "Marcus Rashford",
      clientSport: "Football",
      crisisType: "personal",
      title: "Nightclub Incident",
      description: "Client involved in altercation at Manchester nightclub",
      severity: "Medium",
      status: "Active Management",
      daysSinceIncident: 3,
      mediaAttention: "High",
      socialMediaMentions: 15420,
      reputationImpact: -12,
      estimatedCost: 250000,
      keyStakeholders: ["Manchester United", "Nike", "England FA", "Family"],
      timeline: [
        { date: "Day 1", event: "Incident occurs", status: "completed" },
        { date: "Day 2", event: "Media reports surface", status: "completed" },
        { date: "Day 3", event: "Client statement released", status: "completed" },
        { date: "Day 4", event: "Stakeholder meetings", status: "in_progress" },
        { date: "Day 7", event: "Follow-up interview", status: "planned" },
      ],
    },
    {
      id: "joshua_legal",
      clientName: "Anthony Joshua",
      clientSport: "Boxing",
      crisisType: "legal",
      title: "Contract Dispute",
      description: "Legal dispute with former promoter over contract terms",
      severity: "High",
      status: "Legal Proceedings",
      daysSinceIncident: 45,
      mediaAttention: "Medium",
      socialMediaMentions: 8750,
      reputationImpact: -8,
      estimatedCost: 500000,
      keyStakeholders: ["Matchroom Boxing", "DAZN", "Legal Team", "Sponsors"],
      timeline: [
        { date: "Week 1", event: "Dispute emerges", status: "completed" },
        { date: "Week 3", event: "Legal action filed", status: "completed" },
        { date: "Week 6", event: "Mediation attempts", status: "completed" },
        { date: "Week 8", event: "Court proceedings", status: "in_progress" },
        { date: "Week 12", event: "Expected resolution", status: "planned" },
      ],
    },
  ]

  const preventionMeasures = [
    {
      id: "social_media_training",
      name: "Social Media Training",
      description: "Regular workshops on responsible social media use",
      cost: 15000,
      effectiveness: 85,
      frequency: "Quarterly",
      clientsCovered: 24,
      roi: 320,
      status: "Active",
    },
    {
      id: "legal_compliance",
      name: "Legal Compliance Audits",
      description: "Regular legal and financial compliance reviews",
      cost: 35000,
      effectiveness: 92,
      frequency: "Bi-annually",
      clientsCovered: 24,
      roi: 280,
      status: "Active",
    },
    {
      id: "media_training",
      name: "Media Interview Training",
      description: "Professional media handling and interview skills",
      cost: 25000,
      effectiveness: 78,
      frequency: "Bi-annually",
      clientsCovered: 18,
      roi: 195,
      status: "Active",
    },
    {
      id: "personal_security",
      name: "Personal Security Assessment",
      description: "Security and risk assessment for high-profile clients",
      cost: 45000,
      effectiveness: 88,
      frequency: "Annually",
      clientsCovered: 12,
      roi: 150,
      status: "Under Review",
    },
    {
      id: "financial_education",
      name: "Financial Literacy Program",
      description: "Education on financial management and investment risks",
      cost: 20000,
      effectiveness: 82,
      frequency: "Annually",
      clientsCovered: 24,
      roi: 240,
      status: "Planned",
    },
  ]

  const crisisResponseFramework = [
    {
      phase: "Immediate Response (0-24 hours)",
      actions: [
        "Assess situation severity and gather facts",
        "Activate crisis management team",
        "Issue holding statement if necessary",
        "Monitor media and social media coverage",
        "Contact key stakeholders",
        "Secure legal counsel if required",
      ],
      keyPersonnel: ["Crisis Manager", "PR Director", "Legal Counsel"],
      timeline: "Within 2 hours",
    },
    {
      phase: "Short-term Management (1-7 days)",
      actions: [
        "Develop comprehensive response strategy",
        "Coordinate with client on public statements",
        "Engage with media for damage control",
        "Monitor reputation metrics",
        "Implement stakeholder communication plan",
        "Begin corrective actions",
      ],
      keyPersonnel: ["Account Manager", "Media Relations", "Client"],
      timeline: "Daily reviews",
    },
    {
      phase: "Long-term Recovery (1-6 months)",
      actions: [
        "Execute reputation rehabilitation campaign",
        "Monitor long-term impact metrics",
        "Implement preventive measures",
        "Rebuild stakeholder relationships",
        "Evaluate crisis response effectiveness",
        "Update crisis management protocols",
      ],
      keyPersonnel: ["Senior Management", "Brand Manager", "Analytics Team"],
      timeline: "Monthly assessments",
    },
  ]

  const historicalCases = [
    {
      id: 1,
      client: "Tiger Woods",
      year: "2009",
      crisisType: "Personal Conduct",
      description: "Personal scandal affecting endorsements and reputation",
      initialImpact: -45,
      recoveryTime: "24 months",
      finalOutcome: "Partial recovery, career continued",
      lessonsLearned: [
        "Importance of immediate, honest communication",
        "Value of professional rehabilitation programs",
        "Long-term commitment to image rebuilding required",
      ],
      costEstimate: 12000000,
      endorsementLosses: 22000000,
    },
    {
      id: 2,
      client: "Lance Armstrong",
      year: "2012",
      crisisType: "Doping",
      description: "Systematic doping allegations and subsequent admission",
      initialImpact: -85,
      recoveryTime: "Ongoing",
      finalOutcome: "Career ended, legal consequences",
      lessonsLearned: [
        "Denial strategies can backfire severely",
        "Legal implications can be extensive",
        "Some crises are career-ending",
      ],
      costEstimate: 75000000,
      endorsementLosses: 150000000,
    },
    {
      id: 3,
      client: "Serena Williams",
      year: "2018",
      crisisType: "On-field Conduct",
      description: "US Open final controversy and umpire dispute",
      initialImpact: -15,
      recoveryTime: "6 months",
      finalOutcome: "Full recovery, increased support",
      lessonsLearned: [
        "Standing firm on principles can gain support",
        "Context and narrative matter significantly",
        "Quick, authentic response is crucial",
      ],
      costEstimate: 500000,
      endorsementLosses: 0,
    },
  ]

  const reputationMetrics = [
    {
      metric: "Media Sentiment",
      current: 65,
      target: 80,
      trend: "improving",
      change: +8,
    },
    {
      metric: "Social Media Sentiment",
      current: 72,
      target: 85,
      trend: "stable",
      change: +2,
    },
    {
      metric: "Sponsor Confidence",
      current: 78,
      target: 90,
      trend: "improving",
      change: +12,
    },
    {
      metric: "Fan Loyalty Index",
      current: 82,
      target: 88,
      trend: "improving",
      change: +5,
    },
    {
      metric: "Industry Reputation",
      current: 75,
      target: 85,
      trend: "stable",
      change: +1,
    },
  ]

  const selectedCrisisData = activeCrisisScenarios.find((crisis) => crisis.id === selectedCrisis)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setReputationScore((prev) => {
        const change = (Math.random() - 0.5) * 2
        return Math.max(0, Math.min(100, prev + change))
      })
    }, 10000)

    return () => clearInterval(interval)
  }, [])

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
                <Shield className="h-8 w-8 text-red-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Scandal Management</h1>
                  <p className="text-sm text-slate-400">Crisis prevention and reputation protection</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Reputation Score</p>
                <p className="text-lg font-bold text-yellow-400">{Math.round(reputationScore)}/100</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Active Crises</p>
                <p className="text-lg font-bold text-red-400">{activeCrises}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Prevention ROI</p>
                <p className="text-lg font-bold text-green-400">245%</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="active" className="data-[state=active]:bg-slate-700">
              Active Crises
            </TabsTrigger>
            <TabsTrigger value="prevention" className="data-[state=active]:bg-slate-700">
              Prevention
            </TabsTrigger>
            <TabsTrigger value="framework" className="data-[state=active]:bg-slate-700">
              Response Framework
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-slate-700">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="historical" className="data-[state=active]:bg-slate-700">
              Historical Cases
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Crisis Selection */}
              <div className="lg:col-span-1">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Active Crises</CardTitle>
                    <CardDescription className="text-slate-400">
                      Current crisis situations requiring management
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {activeCrisisScenarios.map((crisis) => (
                      <div
                        key={crisis.id}
                        className={`p-4 rounded-lg cursor-pointer transition-all ${
                          selectedCrisis === crisis.id
                            ? "bg-slate-600 border border-slate-500"
                            : "bg-slate-700 hover:bg-slate-600"
                        }`}
                        onClick={() => setSelectedCrisis(crisis.id)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-white">{crisis.clientName}</h3>
                          <Badge
                            className={
                              crisis.severity === "Critical"
                                ? "bg-red-500/20 text-red-400"
                                : crisis.severity === "High"
                                  ? "bg-orange-500/20 text-orange-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                            }
                          >
                            {crisis.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-400 mb-2">{crisis.title}</p>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Day {crisis.daysSinceIncident}</span>
                          <span>{crisis.status}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Crisis Details */}
              <div className="lg:col-span-2">
                {selectedCrisisData && (
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-white">{selectedCrisisData.title}</CardTitle>
                          <CardDescription className="text-slate-400">
                            {selectedCrisisData.clientName} • {selectedCrisisData.clientSport}
                          </CardDescription>
                        </div>
                        <Badge
                          className={
                            selectedCrisisData.severity === "Critical"
                              ? "bg-red-500/20 text-red-400"
                              : selectedCrisisData.severity === "High"
                                ? "bg-orange-500/20 text-orange-400"
                                : "bg-yellow-500/20 text-yellow-400"
                          }
                        >
                          {selectedCrisisData.severity} Risk
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Crisis Overview */}
                      <div>
                        <h4 className="font-semibold text-white mb-3">Crisis Overview</h4>
                        <p className="text-slate-300 mb-4">{selectedCrisisData.description}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <Clock className="h-5 w-5 text-blue-500 mx-auto mb-1" />
                            <p className="text-lg font-bold text-white">{selectedCrisisData.daysSinceIncident}</p>
                            <p className="text-xs text-slate-400">Days Active</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <Eye className="h-5 w-5 text-yellow-500 mx-auto mb-1" />
                            <p className="text-lg font-bold text-white">{selectedCrisisData.mediaAttention}</p>
                            <p className="text-xs text-slate-400">Media Attention</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <MessageSquare className="h-5 w-5 text-purple-500 mx-auto mb-1" />
                            <p className="text-lg font-bold text-white">
                              {selectedCrisisData.socialMediaMentions.toLocaleString()}
                            </p>
                            <p className="text-xs text-slate-400">Social Mentions</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <DollarSign className="h-5 w-5 text-red-500 mx-auto mb-1" />
                            <p className="text-lg font-bold text-white">
                              £{(selectedCrisisData.estimatedCost / 1000).toFixed(0)}K
                            </p>
                            <p className="text-xs text-slate-400">Est. Cost</p>
                          </div>
                        </div>
                      </div>

                      {/* Impact Assessment */}
                      <div>
                        <h4 className="font-semibold text-white mb-3">Impact Assessment</h4>
                        <div className="p-4 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-slate-300">Reputation Impact</span>
                            <div className="flex items-center space-x-2">
                              <TrendingDown className="h-4 w-4 text-red-500" />
                              <span className="text-red-400 font-semibold">{selectedCrisisData.reputationImpact}%</span>
                            </div>
                          </div>
                          <Progress
                            value={Math.abs(selectedCrisisData.reputationImpact)}
                            className="h-2 bg-slate-600"
                          />
                        </div>
                      </div>

                      {/* Key Stakeholders */}
                      <div>
                        <h4 className="font-semibold text-white mb-3">Key Stakeholders</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedCrisisData.keyStakeholders.map((stakeholder, index) => (
                            <Badge key={index} className="bg-blue-500/20 text-blue-400">
                              {stakeholder}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Timeline */}
                      <div>
                        <h4 className="font-semibold text-white mb-3">Crisis Timeline</h4>
                        <div className="space-y-3">
                          {selectedCrisisData.timeline.map((item, index) => (
                            <div key={index} className="flex items-center space-x-4">
                              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-600">
                                {item.status === "completed" && <CheckCircle className="h-4 w-4 text-green-500" />}
                                {item.status === "in_progress" && <Activity className="h-4 w-4 text-yellow-500" />}
                                {item.status === "planned" && <Clock className="h-4 w-4 text-slate-400" />}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <span className="text-white font-medium">{item.event}</span>
                                  <span className="text-slate-400 text-sm">{item.date}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Update Statement
                        </Button>
                        <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <Phone className="h-4 w-4 mr-2" />
                          Contact Stakeholders
                        </Button>
                        <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="prevention" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {preventionMeasures.map((measure) => (
                <Card key={measure.id} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">{measure.name}</CardTitle>
                      <Badge
                        className={
                          measure.status === "Active"
                            ? "bg-green-500/20 text-green-400"
                            : measure.status === "Under Review"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-blue-500/20 text-blue-400"
                        }
                      >
                        {measure.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-slate-400">{measure.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400">Annual Cost</p>
                        <p className="text-white font-semibold">£{measure.cost.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">ROI</p>
                        <p className="text-green-400 font-semibold">{measure.roi}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Frequency</p>
                        <p className="text-white font-semibold">{measure.frequency}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Clients</p>
                        <p className="text-white font-semibold">{measure.clientsCovered}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-400">Effectiveness</span>
                        <span className="text-white">{measure.effectiveness}%</span>
                      </div>
                      <Progress value={measure.effectiveness} className="h-2" />
                    </div>

                    <Button className="w-full" variant={measure.status === "Active" ? "outline" : "default"}>
                      {measure.status === "Active"
                        ? "Manage Program"
                        : measure.status === "Under Review"
                          ? "Review Details"
                          : "Implement Program"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Crisis Type Overview */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Crisis Type Analysis</CardTitle>
                <CardDescription className="text-slate-400">
                  Understanding different types of crises and their characteristics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {crisisTypes.map((type) => {
                    const IconComponent = type.icon
                    return (
                      <div key={type.id} className="p-4 bg-slate-700 rounded-lg">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className={`p-2 rounded-lg ${type.color}`}>
                            <IconComponent className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{type.name}</h3>
                            <p className="text-sm text-slate-400">{type.severity} Severity</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Frequency</span>
                            <span className="text-white">{type.frequency}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Avg Duration</span>
                            <span className="text-white">{type.avgDuration}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Rep. Impact</span>
                            <span className="text-red-400">{type.reputationImpact}%</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="framework" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Crisis Response Framework</CardTitle>
                <CardDescription className="text-slate-400">
                  Structured approach to crisis management and response
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {crisisResponseFramework.map((phase, index) => (
                    <div key={index} className="p-6 bg-slate-700 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-white">{phase.phase}</h3>
                        <Badge className="bg-blue-500/20 text-blue-400">{phase.timeline}</Badge>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-white mb-3">Key Actions</h4>
                          <div className="space-y-2">
                            {phase.actions.map((action, actionIndex) => (
                              <div key={actionIndex} className="flex items-start space-x-2">
                                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-slate-300 text-sm">{action}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-3">Key Personnel</h4>
                          <div className="flex flex-wrap gap-2">
                            {phase.keyPersonnel.map((person, personIndex) => (
                              <Badge key={personIndex} className="bg-purple-500/20 text-purple-400">
                                {person}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Reputation Metrics */}
              <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-white">Reputation Metrics</CardTitle>
                  <CardDescription className="text-slate-400">
                    Key performance indicators for reputation management
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reputationMetrics.map((metric, index) => (
                      <div key={index} className="p-4 bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-medium">{metric.metric}</span>
                          <div className="flex items-center space-x-2">
                            {metric.trend === "improving" ? (
                              <TrendingUp className="h-4 w-4 text-green-500" />
                            ) : metric.trend === "declining" ? (
                              <TrendingDown className="h-4 w-4 text-red-500" />
                            ) : (
                              <Activity className="h-4 w-4 text-yellow-500" />
                            )}
                            <span
                              className={`font-semibold ${
                                metric.change > 0
                                  ? "text-green-400"
                                  : metric.change < 0
                                    ? "text-red-400"
                                    : "text-slate-400"
                              }`}
                            >
                              {metric.change > 0 ? "+" : ""}
                              {metric.change}%
                            </span>
                          </div>
                        </div>
                        <Progress value={metric.current} className="h-3 mb-2" />
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Current: {metric.current}%</span>
                          <span className="text-slate-400">Target: {metric.target}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Crisis Statistics */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Crisis Statistics</CardTitle>
                  <CardDescription className="text-slate-400">Historical crisis management data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-slate-700 rounded-lg text-center">
                    <p className="text-2xl font-bold text-green-400">94%</p>
                    <p className="text-sm text-slate-400">Success Rate</p>
                  </div>
                  <div className="p-3 bg-slate-700 rounded-lg text-center">
                    <p className="text-2xl font-bold text-blue-400">18</p>
                    <p className="text-sm text-slate-400">Avg Days to Resolution</p>
                  </div>
                  <div className="p-3 bg-slate-700 rounded-lg text-center">
                    <p className="text-2xl font-bold text-yellow-400">£2.1M</p>
                    <p className="text-sm text-slate-400">Avg Cost Saved</p>
                  </div>
                  <div className="p-3 bg-slate-700 rounded-lg text-center">
                    <p className="text-2xl font-bold text-purple-400">67%</p>
                    <p className="text-sm text-slate-400">Reputation Recovery</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="historical" className="space-y-6">
            <div className="space-y-6">
              {historicalCases.map((case_) => (
                <Card key={case_.id} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white">{case_.client}</CardTitle>
                        <CardDescription className="text-slate-400">
                          {case_.year} • {case_.crisisType}
                        </CardDescription>
                      </div>
                      <Badge
                        className={
                          case_.finalOutcome.includes("recovery") || case_.finalOutcome.includes("continued")
                            ? "bg-green-500/20 text-green-400"
                            : case_.finalOutcome.includes("ended")
                              ? "bg-red-500/20 text-red-400"
                              : "bg-yellow-500/20 text-yellow-400"
                        }
                      >
                        {case_.recoveryTime}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-slate-300">{case_.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="p-3 bg-slate-700 rounded-lg text-center">
                        <p className="text-lg font-bold text-red-400">{case_.initialImpact}%</p>
                        <p className="text-xs text-slate-400">Initial Impact</p>
                      </div>
                      <div className="p-3 bg-slate-700 rounded-lg text-center">
                        <p className="text-lg font-bold text-blue-400">{case_.recoveryTime}</p>
                        <p className="text-xs text-slate-400">Recovery Time</p>
                      </div>
                      <div className="p-3 bg-slate-700 rounded-lg text-center">
                        <p className="text-lg font-bold text-yellow-400">
                          £{(case_.costEstimate / 1000000).toFixed(1)}M
                        </p>
                        <p className="text-xs text-slate-400">Management Cost</p>
                      </div>
                      <div className="p-3 bg-slate-700 rounded-lg text-center">
                        <p className="text-lg font-bold text-red-400">
                          £{(case_.endorsementLosses / 1000000).toFixed(0)}M
                        </p>
                        <p className="text-xs text-slate-400">Endorsement Losses</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">Final Outcome</h4>
                      <p className="text-slate-300 text-sm">{case_.finalOutcome}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">Key Lessons Learned</h4>
                      <div className="space-y-1">
                        {case_.lessonsLearned.map((lesson, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <Zap className="h-3 w-3 text-yellow-500 mt-1 flex-shrink-0" />
                            <span className="text-slate-300 text-sm">{lesson}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
