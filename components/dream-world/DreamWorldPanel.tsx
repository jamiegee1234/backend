'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Moon, 
  Eye, 
  Brain, 
  Sparkles, 
  Clock, 
  Users, 
  MapPin, 
  Cloud,
  Sun,
  Star,
  Zap,
  Heart,
  Shield,
  Target,
  Play,
  Pause,
  Share2,
  BarChart3,
  Settings,
  BookOpen,
  MessageSquare
} from 'lucide-react'

import type {
  Dream,
  DreamWorldState,
  DreamMemory,
  DreamSymbol,
  DreamType,
  DreamWorldKPIs,
  DreamWorldGameState,
  StoryEvent,
  LogEntry
} from '@/lib/game/combat/dream-world-engine/types'

interface DreamWorldPanelProps {
  userId: string
}

export default function DreamWorldPanel({ userId }: DreamWorldPanelProps) {
  const [dreamWorld, setDreamWorld] = useState<DreamWorldState | null>(null)
  const [dreamMemories, setDreamMemories] = useState<DreamMemory[]>([])
  const [dreamSymbols, setDreamSymbols] = useState<DreamSymbol[]>([])
  const [kpis, setKpis] = useState<DreamWorldKPIs | null>(null)
  const [gameState, setGameState] = useState<DreamWorldGameState | null>(null)
  const [eventLog, setEventLog] = useState<LogEntry[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentStoryEvent, setCurrentStoryEvent] = useState<StoryEvent | null>(null)

  // Dream control states
  const [selectedDreamType, setSelectedDreamType] = useState<DreamType>('lucid')
  const [dreamIntensity, setDreamIntensity] = useState(50)
  const [dreamDuration, setDreamDuration] = useState(30)
  const [customElements, setCustomElements] = useState<string[]>([])
  const [newElement, setNewElement] = useState('')
  const [targetUserId, setTargetUserId] = useState('')

  const dreamTypes: { value: DreamType; label: string; icon: any; description: string }[] = [
    { value: 'flashback', label: 'Flashback', icon: Clock, description: 'Relive past memories' },
    { value: 'prophetic', label: 'Prophetic', icon: Eye, description: 'See into the future' },
    { value: 'processing', label: 'Processing', icon: Brain, description: 'Work through current issues' },
    { value: 'escapist', label: 'Escapist', icon: Sparkles, description: 'Escape to fantasy worlds' },
    { value: 'nightmare', label: 'Nightmare', icon: Moon, description: 'Face fears and anxieties' },
    { value: 'lucid', label: 'Lucid', icon: Star, description: 'Conscious dreaming' },
    { value: 'shared', label: 'Shared', icon: Users, description: 'Connect with others' },
    { value: 'lucid_path', label: 'Lucid Path', icon: Target, description: 'Navigate dream realms' },
    { value: 'dream_fight', label: 'Dream Fight', icon: Shield, description: 'Combat in dream space' },
    { value: 'time_travel', label: 'Time Travel', icon: Zap, description: 'Journey through time' },
    { value: 'prophetic_vision', label: 'Prophetic Vision', icon: Eye, description: 'Divine insights' }
  ]

  useEffect(() => {
    fetchDreamWorldData()
  }, [userId])

  const fetchDreamWorldData = async () => {
    try {
      setIsLoading(true)

      // Fetch dream world state
      const dreamResponse = await fetch(`/api/dream-world/trigger?userId=${userId}`)
      if (dreamResponse.ok) {
        const data = await dreamResponse.json()
        setDreamWorld(data.dreamWorld)
        setDreamMemories(data.dreamMemories)
        setDreamSymbols(data.dreamSymbols)
      }

      // Fetch KPIs and analytics
      const kpisResponse = await fetch(`/api/dream-world/kpis?userId=${userId}`)
      if (kpisResponse.ok) {
        const data = await kpisResponse.json()
        setKpis(data.kpis)
        setGameState(data.gameState)
        setEventLog(data.eventLog)
      }

    } catch (error) {
      console.error('Error fetching dream world data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const triggerDream = async () => {
    try {
      setIsLoading(true)

      const response = await fetch('/api/dream-world/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          dreamType: selectedDreamType,
          intensity: dreamIntensity,
          duration: dreamDuration,
          customElements
        })
      })

      if (response.ok) {
        const data = await response.json()
        if (data.dream) {
          setDreamWorld(prev => prev ? { ...prev, currentDream: data.dream, isActive: true } : null)
        }
        if (data.storyEvent) {
          setCurrentStoryEvent(data.storyEvent)
        }
        await fetchDreamWorldData()
      } else {
        console.error('Failed to trigger dream')
      }
    } catch (error) {
      console.error('Error triggering dream:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const shareDream = async () => {
    if (!targetUserId) return

    try {
      setIsLoading(true)

      const response = await fetch('/api/dream-world/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userIdA: userId,
          userIdB: targetUserId,
          dreamType: selectedDreamType
        })
      })

      if (response.ok) {
        await fetchDreamWorldData()
        setTargetUserId('')
      } else {
        console.error('Failed to share dream')
      }
    } catch (error) {
      console.error('Error sharing dream:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const endDream = async () => {
    try {
      setIsLoading(true)

      // This would call an API endpoint to end the dream
      // For now, we'll just update the local state
      setDreamWorld(prev => prev ? { ...prev, currentDream: null, isActive: false } : null)
      setCurrentStoryEvent(null)
      await fetchDreamWorldData()
    } catch (error) {
      console.error('Error ending dream:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const addCustomElement = () => {
    if (newElement.trim() && !customElements.includes(newElement.trim())) {
      setCustomElements([...customElements, newElement.trim()])
      setNewElement('')
    }
  }

  const removeCustomElement = (element: string) => {
    setCustomElements(customElements.filter(e => e !== element))
  }

  const getDreamTypeIcon = (type: DreamType) => {
    const dreamType = dreamTypes.find(dt => dt.value === type)
    return dreamType ? dreamType.icon : Moon
  }

  const getEmotionalColor = (tone: string) => {
    switch (tone) {
      case 'peaceful': return 'text-green-500'
      case 'joyful': return 'text-yellow-500'
      case 'excited': return 'text-orange-500'
      case 'anxious': return 'text-yellow-600'
      case 'melancholic': return 'text-blue-500'
      case 'furious': return 'text-red-500'
      case 'terrified': return 'text-red-600'
      case 'nostalgic': return 'text-purple-500'
      default: return 'text-gray-500'
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading Dream World...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">🌙 Dream World Engine</h1>
        <p className="text-muted-foreground">Explore the subconscious and shape reality through dreams</p>
      </div>

      <Tabs defaultValue="control" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="control">Dream Control</TabsTrigger>
          <TabsTrigger value="current">Current Dream</TabsTrigger>
          <TabsTrigger value="memories">Memories</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="log">Event Log</TabsTrigger>
        </TabsList>

        {/* Dream Control Tab */}
        <TabsContent value="control" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dream Control Panel</CardTitle>
              <CardDescription>Trigger and control dream experiences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dreamType">Dream Type</Label>
                  <Select value={selectedDreamType} onValueChange={(value: DreamType) => setSelectedDreamType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {dreamTypes.map((dreamType) => {
                        const IconComponent = dreamType.icon
                        return (
                          <SelectItem key={dreamType.value} value={dreamType.value}>
                            <div className="flex items-center gap-2">
                              <IconComponent className="w-4 h-4" />
                              {dreamType.label}
                            </div>
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-1">
                    {dreamTypes.find(dt => dt.value === selectedDreamType)?.description}
                  </p>
                </div>

                <div>
                  <Label htmlFor="intensity">Dream Intensity</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="range"
                      min="0"
                      max="100"
                      value={dreamIntensity}
                      onChange={(e) => setDreamIntensity(Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-sm font-medium w-12">{dreamIntensity}%</span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    type="number"
                    min="5"
                    max="120"
                    value={dreamDuration}
                    onChange={(e) => setDreamDuration(Number(e.target.value))}
                  />
                </div>

                <div>
                  <Label htmlFor="targetUser">Target User (for sharing)</Label>
                  <Input
                    placeholder="Enter user ID to share dream with"
                    value={targetUserId}
                    onChange={(e) => setTargetUserId(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label>Custom Surreal Elements</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    placeholder="Add custom element"
                    value={newElement}
                    onChange={(e) => setNewElement(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCustomElement()}
                  />
                  <Button onClick={addCustomElement} size="sm">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {customElements.map((element, index) => (
                    <Badge key={index} variant="secondary" className="cursor-pointer" onClick={() => removeCustomElement(element)}>
                      {element} ×
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={triggerDream}
                  disabled={isLoading}
                  className="flex-1"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Trigger Dream
                </Button>
                <Button 
                  onClick={shareDream}
                  disabled={!targetUserId || isLoading}
                  variant="outline"
                  className="flex-1"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Dream
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Current Dream Tab */}
        <TabsContent value="current" className="space-y-6">
          {dreamWorld?.currentDream ? (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Active Dream</CardTitle>
                    <Button onClick={endDream} variant="destructive" size="sm">
                      <Pause className="h-4 w-4 mr-2" />
                      End Dream
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Dream Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Type:</span>
                          <Badge variant="outline">{dreamWorld.currentDream.type}</Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Theme:</span>
                          <span>{dreamWorld.currentDream.theme}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Intensity:</span>
                          <span>{dreamWorld.currentDream.intensity}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Duration:</span>
                          <span>{dreamWorld.currentDream.duration}m</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Environment</h4>
                      <div className="space-y-1 text-sm">
                        <div><span className="font-medium">Location:</span> {dreamWorld.currentDream.environment.location}</div>
                        <div><span className="font-medium">Weather:</span> {dreamWorld.currentDream.environment.weather}</div>
                        <div><span className="font-medium">Lighting:</span> {dreamWorld.currentDream.environment.lighting}</div>
                        <div><span className="font-medium">Atmosphere:</span> {dreamWorld.currentDream.environment.atmosphere}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {currentStoryEvent && (
                <Card>
                  <CardHeader>
                    <CardTitle>Story Event</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-2">{currentStoryEvent.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{currentStoryEvent.description}</p>
                    {currentStoryEvent.choices && (
                      <div>
                        <h5 className="font-medium mb-2">Choices:</h5>
                        <div className="space-y-2">
                          {currentStoryEvent.choices.map((choice, index) => (
                            <div key={index} className="p-2 border rounded">
                              <div className="font-medium">{choice.text}</div>
                              <div className="text-sm text-muted-foreground">{choice.consequence}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          ) : (
            <Card>
              <CardContent className="pt-6 text-center">
                <Moon className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No active dream</p>
                <p className="text-sm text-muted-foreground">Use the Dream Control panel to trigger a dream</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Memories Tab */}
        <TabsContent value="memories" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dream Memories</CardTitle>
              <CardDescription>Recollections of past dream experiences</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                {dreamMemories.length > 0 ? (
                  <div className="space-y-3">
                    {dreamMemories.map((memory) => (
                      <Card key={memory.id} className="bg-muted/30">
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">
                                {new Date(memory.timestamp).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex gap-1">
                              <Badge variant="outline" className="text-xs">
                                Clarity: {memory.clarity}%
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                Significance: {memory.significance}%
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm mb-2">{memory.content}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">Emotional Impact:</span>
                            <div className="flex items-center gap-1">
                              {memory.emotionalImpact > 0 ? (
                                <Heart className="w-3 h-3 text-red-500" />
                              ) : (
                                <Shield className="w-3 h-3 text-blue-500" />
                              )}
                              <span className={`text-xs ${memory.emotionalImpact > 0 ? 'text-red-400' : 'text-blue-400'}`}>
                                {memory.emotionalImpact > 0 ? '+' : ''}{memory.emotionalImpact}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No dream memories yet</p>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          {kpis && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Dreams</CardTitle>
                  <Moon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpis.totalDreams}</div>
                  <p className="text-xs text-muted-foreground">
                    Average intensity: {kpis.averageDreamIntensity}%
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Lucid Dreams</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpis.lucidDreamRate}%</div>
                  <Progress value={kpis.lucidDreamRate} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Dream Sharing</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpis.dreamSharingRate}%</div>
                  <Progress value={kpis.dreamSharingRate} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Player Immersion</CardTitle>
                  <Brain className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpis.playerImmersionLevel}%</div>
                  <Progress value={kpis.playerImmersionLevel} className="mt-2" />
                </CardContent>
              </Card>
            </div>
          )}

          {gameState && (
            <Card>
              <CardHeader>
                <CardTitle>Game State</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Career Progress</div>
                    <div className="text-2xl font-bold">{gameState.careerProgress}%</div>
                    <Progress value={gameState.careerProgress} className="mt-2" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Story Progression</div>
                    <div className="text-2xl font-bold">{gameState.storyProgression}%</div>
                    <Progress value={gameState.storyProgression} className="mt-2" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Dream World Access</div>
                    <div className="text-2xl font-bold">{gameState.dreamWorldAccess}%</div>
                    <Progress value={gameState.dreamWorldAccess} className="mt-2" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Lucidity Level</div>
                    <div className="text-2xl font-bold">{gameState.lucidityLevel}%</div>
                    <Progress value={gameState.lucidityLevel} className="mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Event Log Tab */}
        <TabsContent value="log" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Log</CardTitle>
              <CardDescription>Recent dream world activities and events</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                {eventLog.length > 0 ? (
                  <div className="space-y-3">
                    {eventLog.map((entry) => (
                      <Card key={entry.id} className="bg-muted/30">
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {entry.type}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {new Date(entry.timestamp).toLocaleString()}
                              </span>
                            </div>
                            {entry.dreamWorldInfluence && (
                              <Badge variant="secondary" className="text-xs">
                                Influence: {entry.dreamWorldInfluence}
                              </Badge>
                            )}
                          </div>
                          <h4 className="font-medium mb-1">{entry.title}</h4>
                          <p className="text-sm text-muted-foreground">{entry.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No events logged yet</p>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
