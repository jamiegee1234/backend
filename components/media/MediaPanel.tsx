"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Newspaper, TrendingUp, TrendingDown, AlertTriangle, Mic, Users, Calendar, DollarSign } from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { NewsStory, Scandal, Interview } from "@/lib/game/media/MediaManager"

interface MediaPanelProps {
  gameEngine: GameEngine
}

export function MediaPanel({ gameEngine }: MediaPanelProps) {
  const [mediaManager] = useState(() => gameEngine.getMediaManager())
  const [newsStories, setNewsStories] = useState<NewsStory[]>([])
  const [activeScandals, setActiveScandals] = useState<Scandal[]>([])
  const [scheduledInterviews, setScheduledInterviews] = useState<Interview[]>([])
  const [mediaRelationships, setMediaRelationships] = useState<Map<string, number>>(new Map())

  useEffect(() => {
    // Initialize data
    setNewsStories(mediaManager.getRecentNews(20))
    setActiveScandals(mediaManager.getActiveScandals())
    setScheduledInterviews(mediaManager.getScheduledInterviews())
    setMediaRelationships(mediaManager.getAllMediaRelationships())

    // Listen for media events
    const handleNewsStory = (story: NewsStory) => {
      setNewsStories((prev) => [story, ...prev.slice(0, 19)])
    }

    const handleScandalCreated = (scandal: Scandal) => {
      setActiveScandals((prev) => [...prev, scandal])
    }

    const handleScandalResolved = (scandal: Scandal) => {
      setActiveScandals((prev) => prev.filter((s) => s.id !== scandal.id))
    }

    const handleInterviewOpportunity = (interview: Interview) => {
      setScheduledInterviews((prev) => [...prev, interview])
    }

    const handleInterviewCompleted = (interview: Interview) => {
      setScheduledInterviews((prev) => prev.filter((i) => i.id !== interview.id))
    }

    mediaManager.on("newsStory", handleNewsStory)
    mediaManager.on("scandalCreated", handleScandalCreated)
    mediaManager.on("scandalResolved", handleScandalResolved)
    mediaManager.on("interviewOpportunity", handleInterviewOpportunity)
    mediaManager.on("interviewCompleted", handleInterviewCompleted)

    return () => {
      mediaManager.off("newsStory", handleNewsStory)
      mediaManager.off("scandalCreated", handleScandalCreated)
      mediaManager.off("scandalResolved", handleScandalResolved)
      mediaManager.off("interviewOpportunity", handleInterviewOpportunity)
      mediaManager.off("interviewCompleted", handleInterviewCompleted)
    }
  }, [mediaManager])

  const handleAcceptInterview = (interviewId: string) => {
    const success = mediaManager.acceptInterview(interviewId)
    if (success) {
      setScheduledInterviews((prev) => prev.filter((i) => i.id !== interviewId))
    }
  }

  const handleHirePR = () => {
    const success = mediaManager.hirePRManager()
    if (!success) {
      console.log("Cannot afford PR manager")
    } else {
      // Refresh data
      setActiveScandals(mediaManager.getActiveScandals())
      setMediaRelationships(mediaManager.getAllMediaRelationships())
    }
  }

  const getNewsIcon = (type: NewsStory["type"]) => {
    switch (type) {
      case "positive":
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case "negative":
        return <TrendingDown className="w-4 h-4 text-red-500" />
      case "scandal":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />
      default:
        return <Newspaper className="w-4 h-4 text-blue-500" />
    }
  }

  const getScandalSeverityColor = (severity: number) => {
    if (severity <= 3) return "bg-yellow-100 text-yellow-800"
    if (severity <= 6) return "bg-orange-100 text-orange-800"
    return "bg-red-100 text-red-800"
  }

  const getRelationshipColor = (relationship: number) => {
    if (relationship >= 80) return "text-green-500"
    if (relationship >= 60) return "text-blue-500"
    if (relationship >= 40) return "text-yellow-500"
    if (relationship >= 20) return "text-orange-500"
    return "text-red-500"
  }

  return (
    <div className="space-y-6">
      {/* Media Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Newspaper className="w-5 h-5" />
              Recent Stories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{newsStories.length}</div>
            <div className="text-sm text-slate-400">Last 30 days</div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Active Scandals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{activeScandals.length}</div>
            <div className="text-sm text-slate-400">Ongoing issues</div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Mic className="w-5 h-5" />
              Interviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{scheduledInterviews.length}</div>
            <div className="text-sm text-slate-400">Scheduled</div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="w-5 h-5" />
              Media Relations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {Math.round(
                Array.from(mediaRelationships.values()).reduce((a, b) => a + b, 0) / mediaRelationships.size || 0,
              )}
            </div>
            <div className="text-sm text-slate-400">Average score</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="news" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-800">
          <TabsTrigger value="news" className="text-white">
            News
          </TabsTrigger>
          <TabsTrigger value="scandals" className="text-white">
            Scandals
          </TabsTrigger>
          <TabsTrigger value="interviews" className="text-white">
            Interviews
          </TabsTrigger>
          <TabsTrigger value="relations" className="text-white">
            Relations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="news" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent News Coverage</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  {newsStories.length === 0 ? (
                    <p className="text-slate-400 text-center py-8">No news stories yet</p>
                  ) : (
                    newsStories.map((story) => (
                      <div key={story.id} className="border border-slate-600 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {getNewsIcon(story.type)}
                            <Badge
                              className={
                                story.type === "positive"
                                  ? "bg-green-500"
                                  : story.type === "negative"
                                    ? "bg-red-500"
                                    : story.type === "scandal"
                                      ? "bg-orange-500"
                                      : "bg-blue-500"
                              }
                            >
                              {story.type}
                            </Badge>
                            {story.trending && (
                              <Badge className="bg-purple-500">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                Trending
                              </Badge>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-slate-400">{story.outlet}</div>
                            <div className="text-xs text-slate-400">
                              {new Date(story.timestamp).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <h3 className="text-white font-semibold mb-2">{story.headline}</h3>
                        <p className="text-slate-300 text-sm mb-3">{story.content}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            <span className="text-slate-400">Fame:</span>
                            <span
                              className={
                                story.impact.fame > 0
                                  ? "text-green-400"
                                  : story.impact.fame < 0
                                    ? "text-red-400"
                                    : "text-slate-400"
                              }
                            >
                              {story.impact.fame > 0 ? "+" : ""}
                              {story.impact.fame}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span className="text-slate-400">Fans:</span>
                            <span className={story.impact.fanGain > 0 ? "text-green-400" : "text-slate-400"}>
                              +{story.impact.fanGain}
                            </span>
                          </div>
                          {story.impact.fanLoss > 0 && (
                            <div className="flex items-center gap-1">
                              <TrendingDown className="w-3 h-3" />
                              <span className="text-slate-400">Lost:</span>
                              <span className="text-red-400">-{story.impact.fanLoss}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scandals" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-white text-lg font-semibold">Active Scandals</h3>
            <Button onClick={handleHirePR} className="bg-blue-600 hover:bg-blue-700">
              <DollarSign className="w-4 h-4 mr-2" />
              Hire PR Manager ($2000)
            </Button>
          </div>

          {activeScandals.length === 0 ? (
            <Card className="bg-black/20 border-slate-700">
              <CardContent className="py-8">
                <p className="text-slate-400 text-center">No active scandals - keep it clean!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {activeScandals.map((scandal) => (
                <Card key={scandal.id} className="bg-black/20 border-slate-700">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-white text-lg">{scandal.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={getScandalSeverityColor(scandal.severity)}>
                            Severity: {scandal.severity}/10
                          </Badge>
                          <Badge className="bg-slate-600 text-slate-200">{scandal.type}</Badge>
                        </div>
                      </div>
                      <div className="text-right text-sm text-slate-400">
                        {new Date(scandal.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-slate-300">{scandal.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Public Awareness</span>
                          <span className="text-white">{scandal.public_awareness}%</span>
                        </div>
                        <Progress value={scandal.public_awareness} className="h-2" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Evidence Strength</span>
                          <span className="text-white">{scandal.evidence_strength}%</span>
                        </div>
                        <Progress value={scandal.evidence_strength} className="h-2" />
                      </div>
                    </div>

                    {scandal.public_awareness > 70 && (
                      <Alert className="bg-red-900/20 border-red-500">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription className="text-red-300">
                          This scandal is getting major media attention!
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="interviews" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Scheduled Interviews</CardTitle>
            </CardHeader>
            <CardContent>
              {scheduledInterviews.length === 0 ? (
                <p className="text-slate-400 text-center py-8">No interviews scheduled</p>
              ) : (
                <div className="space-y-4">
                  {scheduledInterviews.map((interview) => (
                    <div key={interview.id} className="border border-slate-600 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-white font-semibold">{interview.outlet}</h4>
                          <p className="text-slate-400 text-sm">with {interview.interviewer}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-slate-400 text-sm">
                            <Calendar className="w-3 h-3" />
                            {new Date(interview.scheduled_time).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <h5 className="text-white text-sm font-medium">Sample Questions:</h5>
                        {interview.questions.slice(0, 2).map((question) => (
                          <div key={question.id} className="text-slate-300 text-sm pl-4 border-l-2 border-slate-600">
                            "{question.question}"
                          </div>
                        ))}
                        {interview.questions.length > 2 && (
                          <div className="text-slate-400 text-xs pl-4">
                            +{interview.questions.length - 2} more questions...
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleAcceptInterview(interview.id)}
                          className="bg-green-600 hover:bg-green-700"
                          size="sm"
                        >
                          Accept Interview
                        </Button>
                        <Button
                          onClick={() => {
                            setScheduledInterviews((prev) => prev.filter((i) => i.id !== interview.id))
                          }}
                          variant="outline"
                          size="sm"
                        >
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="relations" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Media Outlet Relationships</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from(mediaRelationships.entries()).map(([outlet, relationship]) => (
                  <div
                    key={outlet}
                    className="flex items-center justify-between p-3 border border-slate-600 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Newspaper className="w-5 h-5 text-slate-400" />
                      <span className="text-white font-medium">{outlet}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-32">
                        <Progress value={relationship} className="h-2" />
                      </div>
                      <span className={`font-bold ${getRelationshipColor(relationship)}`}>
                        {Math.round(relationship)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-slate-800/50 rounded-lg">
                <h4 className="text-white font-medium mb-2">Relationship Guide</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-slate-300">80-100: Excellent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-slate-300">60-79: Good</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                    <span className="text-slate-300">40-59: Neutral</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span className="text-slate-300">0-39: Poor</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
