import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
  Target
} from 'lucide-react'
import type { Dream, DreamWorldState, DreamMemory, DreamSymbol } from '@/lib/game/combat/BoxingCombatManager'
import type { AINPCBehavior } from '@/lib/game/npc/AdvancedNPCManager'

interface DreamWorldVisualizerProps {
  npcId: string
  dreamWorld: DreamWorldState | null
  npcBehavior: AINPCBehavior | null
  onForceDream: (npcId: string, dreamType?: string) => void
  onShareDream: (npcIdA: string, npcIdB: string) => void
}

export function DreamWorldVisualizer({ 
  npcId, 
  dreamWorld, 
  npcBehavior, 
  onForceDream, 
  onShareDream 
}: DreamWorldVisualizerProps) {
  const [selectedDreamType, setSelectedDreamType] = useState<string>('')
  const [selectedTargetNPC, setSelectedTargetNPC] = useState<string>('')
  const [dreamIntensity, setDreamIntensity] = useState(50)
  const [lucidityLevel, setLucidityLevel] = useState(30)

  const dreamTypes = [
    { id: 'flashback', name: 'Flashback', icon: Clock, description: 'Relive past memories' },
    { id: 'prophetic', name: 'Prophetic', icon: Eye, description: 'See into the future' },
    { id: 'processing', name: 'Processing', icon: Brain, description: 'Work through current issues' },
    { id: 'escapist', name: 'Escapist', icon: Sparkles, description: 'Escape to fantasy worlds' },
    { id: 'nightmare', name: 'Nightmare', icon: Moon, description: 'Face fears and anxieties' },
    { id: 'lucid', name: 'Lucid', icon: Star, description: 'Conscious dreaming' },
    { id: 'shared', name: 'Shared', icon: Users, description: 'Connect with others' }
  ]

  const getDreamTypeIcon = (type: string) => {
    const dreamType = dreamTypes.find(dt => dt.id === type)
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

  const getDreamIntensityColor = (intensity: number) => {
    if (intensity < 30) return 'text-blue-500'
    if (intensity < 60) return 'text-green-500'
    if (intensity < 80) return 'text-yellow-500'
    return 'text-red-500'
  }

  const renderDreamCard = (dream: Dream) => {
    const IconComponent = getDreamTypeIcon(dream.type)
    const emotionalColor = getEmotionalColor(dream.emotionalTone)
    
    return (
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 border-slate-600 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IconComponent className={`w-5 h-5 ${emotionalColor}`} />
              <CardTitle className="text-lg">{dream.theme}</CardTitle>
            </div>
            <Badge variant="outline" className="border-slate-500">
              {dream.type}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Intensity: {dream.intensity}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              Lucidity: {dream.lucidityRequired}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {dream.duration}m
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Environment */}
          <div>
            <h4 className="font-semibold mb-2 text-slate-300">Environment</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                <span>{dream.environment.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Cloud className="w-3 h-3 text-slate-400" />
                <span>{dream.environment.weather}</span>
              </div>
              <div className="flex items-center gap-1">
                <Sun className="w-3 h-3 text-slate-400" />
                <span>{dream.environment.lighting}</span>
              </div>
              <div className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-slate-400" />
                <span>{dream.environment.atmosphere}</span>
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div>
            <h4 className="font-semibold mb-2 text-slate-300">Story</h4>
            <p className="text-sm text-slate-400 mb-2">{dream.narrative.mainStory}</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="font-medium text-slate-300">Subplots:</span>
                <ul className="text-slate-400 mt-1 space-y-1">
                  {dream.narrative.subplots.slice(0, 2).map((subplot, index) => (
                    <li key={index}>• {subplot}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-medium text-slate-300">Themes:</span>
                <ul className="text-slate-400 mt-1 space-y-1">
                  {dream.narrative.recurringThemes.slice(0, 2).map((theme, index) => (
                    <li key={index}>• {theme}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Participants */}
          <div>
            <h4 className="font-semibold mb-2 text-slate-300">Participants</h4>
            <div className="flex flex-wrap gap-1">
              {dream.participants.map((participant, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {participant}
                </Badge>
              ))}
            </div>
          </div>

          {/* Surreal Elements */}
          {dream.environment.surrealElements.length > 0 && (
            <div>
              <h4 className="font-semibold mb-2 text-slate-300">Surreal Elements</h4>
              <div className="flex flex-wrap gap-1">
                {dream.environment.surrealElements.map((element, index) => (
                  <Badge key={index} variant="outline" className="text-xs border-slate-500">
                    {element}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  const renderDreamMemories = (memories: DreamMemory[]) => {
    return (
      <div className="space-y-3">
        {memories.map((memory) => (
          <Card key={memory.id} className="bg-slate-800/30 border-slate-600">
            <CardContent className="pt-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-300">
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
              <p className="text-sm text-slate-400 mb-2">{memory.content}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Emotional Impact:</span>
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
    )
  }

  const renderDreamSymbols = (symbols: DreamSymbol[]) => {
    return (
      <div className="grid grid-cols-2 gap-3">
        {symbols.map((symbol) => (
          <Card key={symbol.id} className="bg-slate-800/30 border-slate-600">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-slate-300">{symbol.symbol}</h4>
                <Badge variant="outline" className="text-xs">
                  {symbol.recurringFrequency}x
                </Badge>
              </div>
              <p className="text-xs text-slate-400 mb-2">{symbol.meaning}</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Emotional Weight:</span>
                  <span className="text-slate-300">{symbol.emotionalWeight}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Personal Significance:</span>
                  <span className="text-slate-300">{symbol.personalSignificance}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const renderNPCBehavior = (behavior: AINPCBehavior) => {
    return (
      <div className="space-y-4">
        {/* Current State */}
        <Card className="bg-slate-800/30 border-slate-600">
          <CardHeader>
            <CardTitle className="text-lg">Current State</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Mood</span>
                  <span className={`text-sm font-medium ${
                    behavior.currentMood > 5 ? 'text-green-400' :
                    behavior.currentMood < -5 ? 'text-red-400' : 'text-yellow-400'
                  }`}>
                    {behavior.currentMood > 0 ? '+' : ''}{behavior.currentMood}
                  </span>
                </div>
                <Progress 
                  value={((behavior.currentMood + 10) / 20) * 100} 
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Social Energy</span>
                  <span className="text-sm font-medium text-slate-300">{behavior.socialEnergy}%</span>
                </div>
                <Progress value={behavior.socialEnergy} className="h-2" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-slate-400">Decision Style</span>
                <div className="mt-1">
                  <Badge variant="outline" className="text-xs">
                    {behavior.decisionMaking}
                  </Badge>
                </div>
              </div>
              <div>
                <span className="text-sm text-slate-400">Emotional State</span>
                <div className="mt-1">
                  <Badge variant="outline" className="text-xs">
                    {behavior.emotionalState.primary}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dream Influence */}
        <Card className="bg-slate-800/30 border-slate-600">
          <CardHeader>
            <CardTitle className="text-lg">Dream Influence</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Frequency</span>
                  <span className="text-sm font-medium text-slate-300">{behavior.dreamInfluence.dreamFrequency}%</span>
                </div>
                <Progress value={behavior.dreamInfluence.dreamFrequency} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Intensity</span>
                  <span className="text-sm font-medium text-slate-300">{behavior.dreamInfluence.dreamIntensity}%</span>
                </div>
                <Progress value={behavior.dreamInfluence.dreamIntensity} className="h-2" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Lucid Dreaming</span>
                  <span className="text-sm font-medium text-slate-300">{behavior.dreamInfluence.lucidDreaming}%</span>
                </div>
                <Progress value={behavior.dreamInfluence.lucidDreaming} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Dream Sharing</span>
                  <span className="text-sm font-medium text-slate-300">{behavior.dreamInfluence.dreamSharing}%</span>
                </div>
                <Progress value={behavior.dreamInfluence.dreamSharing} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">🌙 Dream World Visualizer</h1>
        <p className="text-muted-foreground">Explore the subconscious minds of NPCs</p>
      </div>

      {/* Dream Control Panel */}
      <Card className="bg-gradient-to-r from-slate-900/50 to-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle>Dream Control Panel</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Dream Type</label>
              <select
                value={selectedDreamType}
                onChange={(e) => setSelectedDreamType(e.target.value)}
                className="w-full mt-1 p-2 bg-slate-800 border-slate-600 rounded text-slate-300"
              >
                <option value="">Select Dream Type</option>
                {dreamTypes.map(dreamType => (
                  <option key={dreamType.id} value={dreamType.id}>
                    {dreamType.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300">Target NPC</label>
              <input
                type="text"
                value={selectedTargetNPC}
                onChange={(e) => setSelectedTargetNPC(e.target.value)}
                placeholder="Enter NPC ID"
                className="w-full mt-1 p-2 bg-slate-800 border-slate-600 rounded text-slate-300"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Dream Intensity</label>
              <input
                type="range"
                min="0"
                max="100"
                value={dreamIntensity}
                onChange={(e) => setDreamIntensity(Number(e.target.value))}
                className="w-full mt-1"
              />
              <span className="text-xs text-slate-400">{dreamIntensity}%</span>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300">Lucidity Level</label>
              <input
                type="range"
                min="0"
                max="100"
                value={lucidityLevel}
                onChange={(e) => setLucidityLevel(Number(e.target.value))}
                className="w-full mt-1"
              />
              <span className="text-xs text-slate-400">{lucidityLevel}%</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button 
              onClick={() => onForceDream(selectedTargetNPC || npcId, selectedDreamType)}
              disabled={!selectedDreamType}
              className="flex-1"
            >
              Force Dream State
            </Button>
            <Button 
              onClick={() => onShareDream(npcId, selectedTargetNPC)}
              disabled={!selectedTargetNPC}
              variant="outline"
              className="flex-1"
            >
              Share Dream
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="current" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="current">Current Dream</TabsTrigger>
          <TabsTrigger value="memories">Dream Memories</TabsTrigger>
          <TabsTrigger value="symbols">Dream Symbols</TabsTrigger>
          <TabsTrigger value="behavior">NPC Behavior</TabsTrigger>
        </TabsList>
        
        <TabsContent value="current" className="mt-6">
          {dreamWorld?.currentDream ? (
            renderDreamCard(dreamWorld.currentDream)
          ) : (
            <Card className="bg-slate-800/30 border-slate-600">
              <CardContent className="pt-6 text-center">
                <Moon className="w-16 h-16 mx-auto text-slate-600 mb-4" />
                <p className="text-slate-400">No active dream</p>
                <p className="text-sm text-slate-500">Use the control panel to trigger a dream</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="memories" className="mt-6">
          <Card className="bg-slate-800/30 border-slate-600">
            <CardHeader>
              <CardTitle>Dream Memories</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                {dreamWorld?.dreamMemories && dreamWorld.dreamMemories.length > 0 ? (
                  renderDreamMemories(dreamWorld.dreamMemories)
                ) : (
                  <p className="text-center text-slate-400 py-8">No dream memories yet</p>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="symbols" className="mt-6">
          <Card className="bg-slate-800/30 border-slate-600">
            <CardHeader>
              <CardTitle>Dream Symbols</CardTitle>
            </CardHeader>
            <CardContent>
              {dreamWorld?.dreamSymbols && dreamWorld.dreamSymbols.length > 0 ? (
                renderDreamSymbols(dreamWorld.dreamSymbols)
              ) : (
                <p className="text-center text-slate-400 py-8">No dream symbols yet</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="behavior" className="mt-6">
          {npcBehavior ? (
            renderNPCBehavior(npcBehavior)
          ) : (
            <Card className="bg-slate-800/30 border-slate-600">
              <CardContent className="pt-6 text-center">
                <Brain className="w-16 h-16 mx-auto text-slate-600 mb-4" />
                <p className="text-slate-400">No behavior data available</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
