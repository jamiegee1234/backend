"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Brain, Heart, Zap, TrendingDown, AlertTriangle, Pill, Coffee, Phone, Calendar } from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { MentalHealthState } from "@/lib/game/health/MentalHealthManager"

interface MentalHealthPanelProps {
  gameEngine: GameEngine
}

export function MentalHealthPanel({ gameEngine }: MentalHealthPanelProps) {
  const [mentalHealthManager] = useState(() => gameEngine.getMentalHealthManager())
  const [healthState, setHealthState] = useState<MentalHealthState | null>(null)
  const [breakdownRisk, setBreakdownRisk] = useState(0)

  useEffect(() => {
    // Initialize state
    setHealthState(mentalHealthManager.getMentalHealthState())
    setBreakdownRisk(mentalHealthManager.getBreakdownRisk())

    // Listen for mental health events
    const handleStateChange = () => {
      setHealthState(mentalHealthManager.getMentalHealthState())
      setBreakdownRisk(mentalHealthManager.getBreakdownRisk())
    }

    const handleBreakdown = (breakdown: any) => {
      // Handle breakdown notification
      console.log("Breakdown occurred:", breakdown)
    }

    mentalHealthManager.on("stressChanged", handleStateChange)
    mentalHealthManager.on("energyChanged", handleStateChange)
    mentalHealthManager.on("breakdown", handleBreakdown)
    mentalHealthManager.on("mentalHealthEvent", handleStateChange)

    return () => {
      mentalHealthManager.off("stressChanged", handleStateChange)
      mentalHealthManager.off("energyChanged", handleStateChange)
      mentalHealthManager.off("breakdown", handleBreakdown)
      mentalHealthManager.off("mentalHealthEvent", handleStateChange)
    }
  }, [mentalHealthManager])

  const handleTherapy = () => {
    const success = mentalHealthManager.attendTherapy()
    if (!success) {
      // Show error message
      console.log("Cannot afford therapy")
    }
  }

  const handleRehab = () => {
    const success = mentalHealthManager.goToRehab()
    if (!success) {
      console.log("Cannot afford rehab")
    }
  }

  const handleSubstanceUse = (type: "alcohol" | "drugs") => {
    mentalHealthManager.useSubstance(type, 10)
  }

  const getStressColor = (stress: number) => {
    if (stress < 30) return "bg-green-500"
    if (stress < 60) return "bg-yellow-500"
    if (stress < 80) return "bg-orange-500"
    return "bg-red-500"
  }

  const getEnergyColor = (energy: number) => {
    if (energy > 70) return "bg-green-500"
    if (energy > 40) return "bg-yellow-500"
    if (energy > 20) return "bg-orange-500"
    return "bg-red-500"
  }

  const getMoodDescription = (mood: number) => {
    if (mood > 20) return "Euphoric"
    if (mood > 10) return "Happy"
    if (mood > 0) return "Content"
    if (mood > -10) return "Neutral"
    if (mood > -20) return "Sad"
    if (mood > -30) return "Depressed"
    return "Miserable"
  }

  const getAddictionLevel = (level: number) => {
    if (level < 20) return { text: "None", color: "bg-green-100 text-green-800" }
    if (level < 40) return { text: "Mild", color: "bg-yellow-100 text-yellow-800" }
    if (level < 60) return { text: "Moderate", color: "bg-orange-100 text-orange-800" }
    if (level < 80) return { text: "Severe", color: "bg-red-100 text-red-800" }
    return { text: "Critical", color: "bg-red-200 text-red-900" }
  }

  if (!healthState) {
    return <div className="text-white">Loading mental health data...</div>
  }

  return (
    <div className="space-y-6">
      {/* Mental Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="w-5 h-5" />
              Stress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold">{Math.round(healthState.stress)}</span>
                <span className="text-slate-400 text-sm">/100</span>
              </div>
              <Progress value={healthState.stress} className={`h-2 ${getStressColor(healthState.stress)}`} />
              {healthState.stress > 80 && (
                <Alert className="bg-red-900/20 border-red-500">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-red-300">Critical stress levels!</AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Energy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold">{Math.round(healthState.energy)}</span>
                <span className="text-slate-400 text-sm">/100</span>
              </div>
              <Progress value={healthState.energy} className={`h-2 ${getEnergyColor(healthState.energy)}`} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Mood
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold">{Math.round(healthState.mood)}</span>
                <span className="text-slate-400 text-sm">{getMoodDescription(healthState.mood)}</span>
              </div>
              <Progress value={50 + healthState.mood} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingDown className="w-5 h-5" />
              Burnout Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold">{Math.round(breakdownRisk)}%</span>
                <Badge
                  className={
                    breakdownRisk < 30
                      ? "bg-green-500"
                      : breakdownRisk < 60
                        ? "bg-yellow-500"
                        : breakdownRisk < 80
                          ? "bg-orange-500"
                          : "bg-red-500"
                  }
                >
                  {breakdownRisk < 30
                    ? "Low"
                    : breakdownRisk < 60
                      ? "Medium"
                      : breakdownRisk < 80
                        ? "High"
                        : "Critical"}
                </Badge>
              </div>
              <Progress value={breakdownRisk} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-800">
          <TabsTrigger value="overview" className="text-white">
            Overview
          </TabsTrigger>
          <TabsTrigger value="addictions" className="text-white">
            Substances
          </TabsTrigger>
          <TabsTrigger value="treatment" className="text-white">
            Treatment
          </TabsTrigger>
          <TabsTrigger value="history" className="text-white">
            History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-black/20 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Current Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Burnout Level</span>
                    <span className="text-white">{Math.round(healthState.burnout)}/100</span>
                  </div>
                  <Progress value={healthState.burnout} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Therapy Sessions</span>
                    <span className="text-white">{healthState.therapy_sessions}</span>
                  </div>
                </div>

                {healthState.last_breakdown > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Last Breakdown</span>
                      <span className="text-white text-sm">
                        {new Date(healthState.last_breakdown).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-black/20 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button onClick={handleTherapy} className="w-full bg-transparent" variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Attend Therapy ($200)
                </Button>

                <Button
                  onClick={() => {
                    // Sleep/rest action
                    const manager = gameEngine.getMentalHealthManager()
                    manager.improveEnergy(20, "Rest")
                  }}
                  className="w-full"
                  variant="outline"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Take a Break
                </Button>

                {(healthState.addiction.alcohol > 50 || healthState.addiction.drugs > 50) && (
                  <Button onClick={handleRehab} className="w-full bg-blue-600 hover:bg-blue-700">
                    <Heart className="w-4 h-4 mr-2" />
                    Enter Rehab ($5000)
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="addictions" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(healthState.addiction).map(([type, level]) => {
              const addictionInfo = getAddictionLevel(level)
              return (
                <Card key={type} className="bg-black/20 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white capitalize flex items-center gap-2">
                      {type === "alcohol" && <Coffee className="w-5 h-5" />}
                      {type === "drugs" && <Pill className="w-5 h-5" />}
                      {type === "social_media" && <Phone className="w-5 h-5" />}
                      {type.replace("_", " ")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Level</span>
                      <Badge className={addictionInfo.color}>{addictionInfo.text}</Badge>
                    </div>
                    <Progress value={level} className="h-2" />
                    <div className="text-sm text-slate-400">{Math.round(level)}/100</div>

                    {(type === "alcohol" || type === "drugs") && level < 80 && (
                      <Button
                        onClick={() => handleSubstanceUse(type as "alcohol" | "drugs")}
                        className="w-full"
                        variant="destructive"
                        size="sm"
                      >
                        Use {type}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {(healthState.addiction.alcohol > 30 || healthState.addiction.drugs > 30) && (
            <Alert className="bg-yellow-900/20 border-yellow-500">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-yellow-300">
                Substance use is affecting your mental health and career. Consider seeking help.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>

        <TabsContent value="treatment" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-black/20 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Therapy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300 text-sm">
                  Regular therapy sessions help manage stress, improve mood, and reduce burnout.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Cost per session</span>
                    <span className="text-white">$200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Sessions completed</span>
                    <span className="text-white">{healthState.therapy_sessions}</span>
                  </div>
                </div>
                <Button onClick={handleTherapy} className="w-full">
                  Book Session
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-black/20 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Rehabilitation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300 text-sm">
                  Intensive rehabilitation program for severe addiction and mental health issues.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Program cost</span>
                    <span className="text-white">$5,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Duration</span>
                    <span className="text-white">30 days</span>
                  </div>
                </div>
                <Button
                  onClick={handleRehab}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={healthState.addiction.alcohol < 50 && healthState.addiction.drugs < 50}
                >
                  Enter Program
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Mental Health Events</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {healthState.mental_health_events.length === 0 ? (
                    <p className="text-slate-400 text-center py-8">No events recorded yet</p>
                  ) : (
                    healthState.mental_health_events.map((event) => (
                      <div key={event.id} className="border-l-2 border-slate-600 pl-4 py-2">
                        <div className="flex items-center justify-between mb-1">
                          <Badge
                            className={
                              event.type === "breakdown"
                                ? "bg-red-500"
                                : event.type === "therapy"
                                  ? "bg-blue-500"
                                  : event.type === "recovery"
                                    ? "bg-green-500"
                                    : "bg-gray-500"
                            }
                          >
                            {event.type}
                          </Badge>
                          <span className="text-slate-400 text-xs">
                            {new Date(event.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-white text-sm">{event.description}</p>
                        <div className="text-xs text-slate-400 mt-1">Severity: {event.severity}/10</div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
