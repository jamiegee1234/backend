import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Zap, 
  Heart, 
  Shield, 
  Target, 
  Clock, 
  Trophy, 
  Fist, 
  Eye,
  Brain,
  Activity
} from 'lucide-react'
import type { BoxingMatch, Boxer, BoxingSkill } from '@/lib/game/combat/BoxingCombatManager'

interface BoxingArenaProps {
  match: BoxingMatch | null
  onAction: (boxerId: string, actionId: string, targetId: string) => void
  onStartMatch: (boxerAId: string, boxerBId: string, rounds: number) => void
  boxers: Boxer[]
  skills: BoxingSkill[]
}

export function BoxingArena({ 
  match, 
  onAction, 
  onStartMatch, 
  boxers, 
  skills 
}: BoxingArenaProps) {
  const [selectedBoxerA, setSelectedBoxerA] = useState<string>('')
  const [selectedBoxerB, setSelectedBoxerB] = useState<string>('')
  const [rounds, setRounds] = useState(12)
  const [selectedAction, setSelectedAction] = useState<string>('')
  const [matchLog, setMatchLog] = useState<string[]>([])

  useEffect(() => {
    if (match) {
      setMatchLog(prev => [...prev, `Match started: ${match.boxerA.name} vs ${match.boxerB.name}`])
    }
  }, [match])

  const handleStartMatch = () => {
    if (selectedBoxerA && selectedBoxerB && selectedBoxerA !== selectedBoxerB) {
      onStartMatch(selectedBoxerA, selectedBoxerB, rounds)
    }
  }

  const handleAction = () => {
    if (match && selectedAction) {
      const currentBoxer = match.turn === 'player' ? match.boxerA.id : match.boxerB.id
      const targetBoxer = match.turn === 'player' ? match.boxerB.id : match.boxerA.id
      onAction(currentBoxer, selectedAction, targetBoxer)
      setSelectedAction('')
    }
  }

  const getBoxerStatus = (boxer: Boxer) => {
    if (boxer.currentCondition.health <= 0) return 'KO'
    if (boxer.currentCondition.health < 20) return 'Critical'
    if (boxer.currentCondition.health < 50) return 'Injured'
    if (boxer.currentCondition.energy < 20) return 'Exhausted'
    return 'Ready'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'KO': return 'destructive'
      case 'Critical': return 'destructive'
      case 'Injured': return 'secondary'
      case 'Exhausted': return 'secondary'
      default: return 'default'
    }
  }

  const renderBoxerCard = (boxer: Boxer, isPlayer: boolean) => {
    const status = getBoxerStatus(boxer)
    const statusColor = getStatusColor(status)
    
    return (
      <Card className={`w-full ${isPlayer ? 'border-blue-500' : 'border-red-500'}`}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">{boxer.name}</CardTitle>
              {boxer.nickname && (
                <p className="text-sm text-muted-foreground">"{boxer.nickname}"</p>
              )}
            </div>
            <Badge variant={statusColor as any}>{status}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline">{boxer.weightClass}</Badge>
            <Badge variant="outline">{boxer.fightingStyle}</Badge>
            <span>Record: {boxer.record.wins}-{boxer.record.losses}-{boxer.record.draws}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Health and Energy */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" />
              <span className="text-sm">Health</span>
              <span className="text-sm font-medium">{boxer.currentCondition.health}/{100}</span>
            </div>
            <Progress value={boxer.currentCondition.health} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm">Energy</span>
              <span className="text-sm font-medium">{boxer.currentCondition.energy}/{100}</span>
            </div>
            <Progress value={boxer.currentCondition.energy} className="h-2" />
          </div>

          {/* Attributes */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1">
              <Fist className="w-3 h-3" />
              <span>Power: {boxer.attributes.power}</span>
            </div>
            <div className="flex items-center gap-1">
              <Target className="w-3 h-3" />
              <span>Speed: {boxer.attributes.speed}</span>
            </div>
            <div className="flex items-center gap-1">
              <Activity className="w-3 h-3" />
              <span>Stamina: {boxer.attributes.stamina}</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3" />
              <span>Defense: {boxer.attributes.defense}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            <span>Technique: {boxer.attributes.technique}</span>
          </div>
          <div className="flex items-center gap-1">
            <Brain className="w-3 h-3" />
            <span>Ring IQ: {boxer.attributes.ringIQ}</span>
          </div>
        </div>

        {/* Injuries */}
        {(boxer.currentCondition.cuts > 0 || boxer.currentCondition.swelling > 0) && (
          <div className="space-y-1">
            {boxer.currentCondition.cuts > 0 && (
              <Badge variant="destructive" className="text-xs">
                Cuts: {boxer.currentCondition.cuts}
              </Badge>
            )}
            {boxer.currentCondition.swelling > 0 && (
              <Badge variant="secondary" className="text-xs">
                Swelling: {boxer.currentCondition.swelling}
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

const renderMatchStatistics = (match: BoxingMatch) => {
  const stats = match.statistics
  
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h4 className="font-semibold mb-2">{match.boxerA.name}</h4>
          <div className="space-y-1 text-sm">
            <div>Punches: {stats.punchesThrown[match.boxerA.id] || 0}</div>
            <div>Landed: {stats.punchesLanded[match.boxerA.id] || 0}</div>
            <div>Accuracy: {stats.accuracy[match.boxerA.id] || 0}%</div>
            <div>Power Shots: {stats.powerShots[match.boxerA.id] || 0}</div>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">{match.boxerB.name}</h4>
          <div className="space-y-1 text-sm">
            <div>Punches: {stats.punchesThrown[match.boxerB.id] || 0}</div>
            <div>Landed: {stats.punchesLanded[match.boxerB.id] || 0}</div>
            <div>Accuracy: {stats.accuracy[match.boxerB.id] || 0}%</div>
            <div>Power Shots: {stats.powerShots[match.boxerB.id] || 0}</div>
          </div>
        </div>
      </div>
      
      <Separator />
      
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <div className="font-semibold">Jabs</div>
          <div>{match.boxerA.name}: {stats.jabs[match.boxerA.id] || 0}</div>
          <div>{match.boxerB.name}: {stats.jabs[match.boxerB.id] || 0}</div>
        </div>
        <div>
          <div className="font-semibold">Hooks</div>
          <div>{match.boxerA.name}: {stats.hooks[match.boxerA.id] || 0}</div>
          <div>{match.boxerB.name}: {stats.hooks[match.boxerB.id] || 0}</div>
        </div>
        <div>
          <div className="font-semibold">Uppercuts</div>
          <div>{match.boxerA.name}: {stats.uppercuts[match.boxerA.id] || 0}</div>
          <div>{match.boxerB.name}: {stats.uppercuts[match.boxerB.id] || 0}</div>
        </div>
      </div>
    </div>
  )
}

const renderActionPanel = (match: BoxingMatch, skills: BoxingSkill[], onAction: (actionId: string) => void) => {
  const currentBoxer = match.turn === 'player' ? match.boxerA : match.boxerB
  const availableSkills = skills.filter(skill => 
    currentBoxer.currentCondition.energy >= skill.energyCost
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <span>Round {match.currentRound}</span>
        <span className="text-muted-foreground">|</span>
        <span>{match.turn === 'player' ? match.boxerA.name : match.boxerB.name}'s turn</span>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {availableSkills.map(skill => (
          <Button
            key={skill.id}
            variant="outline"
            size="sm"
            onClick={() => onAction(skill.id)}
            disabled={currentBoxer.currentCondition.energy < skill.energyCost}
            className="h-auto p-3 flex flex-col items-start gap-1"
          >
            <div className="font-semibold">{skill.name}</div>
            <div className="text-xs text-muted-foreground">{skill.description}</div>
            <div className="flex items-center gap-2 text-xs">
              <span>DMG: {skill.damage}</span>
              <span>ENG: {skill.energyCost}</span>
              {skill.cooldown > 0 && <span>CD: {skill.cooldown}</span>}
            </div>
            {skill.boxingSpecific && (
              <div className="flex gap-1">
                <Badge variant="secondary" className="text-xs">
                  {skill.boxingSpecific.range}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {skill.boxingSpecific.power}
                </Badge>
              </div>
            )}
          </Button>
        ))}
      </div>
    </div>
  )
}

return (
  <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-2">🥊 Boxing Arena</h1>
      <p className="text-muted-foreground">Experience the thrill of professional boxing</p>
    </div>

    {!match ? (
      // Match Setup
      <Card>
        <CardHeader>
          <CardTitle>Setup Boxing Match</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Boxer A</label>
              <select
                value={selectedBoxerA}
                onChange={(e) => setSelectedBoxerA(e.target.value)}
                className="w-full mt-1 p-2 border rounded"
              >
                <option value="">Select Boxer</option>
                {boxers.map(boxer => (
                  <option key={boxer.id} value={boxer.id}>
                    {boxer.name} ({boxer.weightClass})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Boxer B</label>
              <select
                value={selectedBoxerB}
                onChange={(e) => setSelectedBoxerB(e.target.value)}
                className="w-full mt-1 p-2 border rounded"
              >
                <option value="">Select Boxer</option>
                {boxers.map(boxer => (
                  <option key={boxer.id} value={boxer.id}>
                    {boxer.name} ({boxer.weightClass})
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium">Rounds</label>
            <select
              value={rounds}
              onChange={(e) => setRounds(Number(e.target.value))}
              className="w-full mt-1 p-2 border rounded"
            >
              <option value={4}>4 Rounds</option>
              <option value={6}>6 Rounds</option>
              <option value={8}>8 Rounds</option>
              <option value={10}>10 Rounds</option>
              <option value={12}>12 Rounds</option>
            </select>
          </div>
          
          <Button 
            onClick={handleStartMatch}
            disabled={!selectedBoxerA || !selectedBoxerB || selectedBoxerA === selectedBoxerB}
            className="w-full"
          >
            Start Match
          </Button>
        </CardContent>
      </Card>
    ) : (
      // Active Match
      <div className="space-y-6">
        {/* Match Header */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {match.boxerA.name} vs {match.boxerB.name}
            </CardTitle>
            <div className="flex items-center justify-center gap-4 text-muted-foreground">
              <span>Round {match.currentRound}/{match.rounds}</span>
              <span>•</span>
              <span>{match.weightClass}</span>
              <span>•</span>
              <span>{match.status}</span>
            </div>
          </CardHeader>
        </Card>

        {/* Boxer Cards */}
        <div className="grid grid-cols-2 gap-6">
          {renderBoxerCard(match.boxerA, true)}
          {renderBoxerCard(match.boxerB, false)}
        </div>

        {/* Action Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
          </CardHeader>
          <CardContent>
            {renderActionPanel(match, skills, (actionId) => {
              setSelectedAction(actionId)
              handleAction()
            })}
          </CardContent>
        </Card>

        {/* Match Details */}
        <Tabs defaultValue="stats" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="stats">Statistics</TabsTrigger>
            <TabsTrigger value="log">Match Log</TabsTrigger>
            <TabsTrigger value="details">Match Details</TabsTrigger>
          </TabsList>
          
          <TabsContent value="stats" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                {renderMatchStatistics(match)}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="log" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <ScrollArea className="h-64">
                  <div className="space-y-2">
                    {matchLog.map((log, index) => (
                      <div key={index} className="text-sm p-2 bg-muted rounded">
                        {log}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="details" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Venue</h4>
                    <p className="text-muted-foreground">Professional Boxing Arena</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Rules</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Standard boxing rules apply</li>
                      <li>• 3-minute rounds with 1-minute rest</li>
                      <li>• Knockdown rule: 10-count</li>
                      <li>• Referee can stop fight for safety</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Weight Class</h4>
                    <p className="text-muted-foreground">{match.weightClass}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    )}
  </div>
)
}
