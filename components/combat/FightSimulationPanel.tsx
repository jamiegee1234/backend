'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  TrendingUp, 
  Target, 
  Zap,
  Heart,
  Shield,
  Activity
} from 'lucide-react'
import type { 
  Fighter, 
  FightSettings, 
  FightSimulation, 
  RoundResult,
  FightReport,
  MediaFallout,
  IntegratedFightResult
} from '@/lib/game/combat/FightSimulationTypes'
import { IntegratedFightService } from '@/lib/game/combat/IntegratedFightService'
import type { 
  Prospect, 
  ScoutingParams, 
  Sport, 
  ScoutingResult, 
  KPIs as ScoutingKPIs 
} from '@/lib/game/combat/scouting-&-recruitment-engine/types'
import { SPORTS, LOCATIONS, EVENT_TYPES } from '@/lib/game/combat/scouting-&-recruitment-engine/constants'

interface FightSimulationPanelProps {
  onFightComplete?: (fightResult: FightSimulation) => void
}

export function FightSimulationPanel({ onFightComplete }: FightSimulationPanelProps) {
  const [isSimulating, setIsSimulating] = useState(false)
  const [currentFight, setCurrentFight] = useState<FightSimulation | null>(null)
  const [currentRound, setCurrentRound] = useState(0)
  const [roundProgress, setRoundProgress] = useState(0)
  const [fightReport, setFightReport] = useState<FightReport | null>(null)
  const [mediaFallout, setMediaFallout] = useState<MediaFallout | null>(null)
  const [integratedResult, setIntegratedResult] = useState<IntegratedFightResult | null>(null)
  const [selectedFighterA, setSelectedFighterA] = useState<Fighter | null>(null)
  const [selectedFighterB, setSelectedFighterB] = useState<Fighter | null>(null)
  
  // Scouting state
  const [scoutingResults, setScoutingResults] = useState<{
    prospects: Prospect[]
    scoutingKPIs: ScoutingKPIs
    recommendations: string[]
  } | null>(null)
  const [isScouting, setIsScouting] = useState(false)
  const [scoutingParams, setScoutingParams] = useState<ScoutingParams>({
    budget: 100000,
    location: 'USA',
    eventType: 'Regional Championship',
    sport: SPORTS[2] // MMA
  })
  const [fightSettings, setFightSettings] = useState<FightSettings>({
    rounds: 12,
    roundTime: 180,
    weightClass: "Welterweight",
    rules: {
      allowLowBlows: false,
      allowClinching: true,
      knockdownCount: 3,
      standing8Count: true,
      threeKnockdownRule: true
    },
    venue: {
      name: "Madison Square Garden",
      crowdSize: 20000,
      homeAdvantage: undefined
    },
    hypeSettings: {
      eventSize: "National",
      controversyLevel: "Clean",
      mediaFocus: "Sports"
    }
  })

  // Initialize integrated service
  const integratedService = new IntegratedFightService()

  // Sample fighters for demonstration
  const sampleFighters: Fighter[] = [
    {
      id: "fighter_1",
      name: "Mike 'The Hammer' Johnson",
      nickname: "The Hammer",
      weightClass: "Welterweight",
      record: { wins: 25, losses: 3, draws: 1, knockouts: 18, tkos: 2 },
      attributes: {
        power: 85, speed: 75, stamina: 80, defense: 70, technique: 80,
        chin: 75, determination: 90, aggression: 85, composure: 70, ringIQ: 75,
        footwork: 70, headMovement: 65
      },
      fightingStyle: "Power",
      signatureMoves: ["Hammer Hook", "Thunder Uppercut"],
      currentCondition: {
        health: 100, energy: 100, cuts: 0, swelling: 0, stamina: 100,
        morale: 100, confidence: 100
      },
      aiPersonality: {
        aggression: 85, patience: 40, adaptability: 60, riskTolerance: 80,
        cornerAdviceReceptiveness: 70
      }
    },
    {
      id: "fighter_2",
      name: "Carlos 'El Slick' Rodriguez",
      nickname: "El Slick",
      weightClass: "Welterweight",
      record: { wins: 28, losses: 2, draws: 0, knockouts: 12, tkos: 3 },
      attributes: {
        power: 65, speed: 90, stamina: 85, defense: 85, technique: 90,
        chin: 70, determination: 80, aggression: 60, composure: 90, ringIQ: 90,
        footwork: 95, headMovement: 90
      },
      fightingStyle: "Slick",
      signatureMoves: ["Slippery Counter", "Dancing Jab"],
      currentCondition: {
        health: 100, energy: 100, cuts: 0, swelling: 0, stamina: 100,
        morale: 100, confidence: 100
      },
      aiPersonality: {
        aggression: 50, patience: 85, adaptability: 90, riskTolerance: 40,
        cornerAdviceReceptiveness: 85
      }
    }
  ]

  useEffect(() => {
    if (sampleFighters.length >= 2) {
      setSelectedFighterA(sampleFighters[0])
      setSelectedFighterB(sampleFighters[1])
    }
  }, [])

  const startFight = async () => {
    if (!selectedFighterA || !selectedFighterB) return

    setIsSimulating(true)
    setCurrentRound(1)
    setRoundProgress(0)

    try {
      // Use integrated API endpoint for fight simulation with hype
      const response = await fetch('/api/simulate/fight-with-hype', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fighterA: selectedFighterA,
          fighterB: selectedFighterB,
          settings: fightSettings,
          userId: 'demo-user' // Replace with actual user ID
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to simulate fight with hype')
      }

      const result = await response.json()
      const integratedResult = result.integratedResult

      setCurrentFight(integratedResult.fightSimulation)
      setMediaFallout(integratedResult.mediaFallout)
      setIntegratedResult(integratedResult)
      
      // Simulate round-by-round progress
      for (let round = 1; round <= fightSettings.rounds; round++) {
        setCurrentRound(round)
        
        // Simulate round progress
        for (let progress = 0; progress <= 100; progress += 10) {
          setRoundProgress(progress)
          await new Promise(resolve => setTimeout(resolve, 100))
        }
        
        if (round < fightSettings.rounds) {
          // Between rounds
          await new Promise(resolve => setTimeout(resolve, 500))
        }
      }
      
      // Get fight report
      if (integratedResult.fightSimulation.id) {
        await getFightReport(integratedResult.fightSimulation.id)
      }
      
      if (onFightComplete) {
        onFightComplete(integratedResult.fightSimulation)
      }
    } catch (error) {
      console.error('Fight simulation failed:', error)
    } finally {
      setIsSimulating(false)
      setRoundProgress(0)
    }
  }

  const getFightReport = async (fightId: string) => {
    try {
      const response = await fetch(`/api/stats/fight_report?fightId=${fightId}&userId=demo-user`)
      if (response.ok) {
        const result = await response.json()
        setFightReport(result.fightReport)
      }
    } catch (error) {
      console.error('Failed to get fight report:', error)
    }
  }

  const resetFight = () => {
    setCurrentFight(null)
    setCurrentRound(0)
    setRoundProgress(0)
    setFightReport(null)
    setMediaFallout(null)
    setIntegratedResult(null)
    setScoutingResults(null)
  }

  const performScouting = async () => {
    if (!selectedFighterA || !selectedFighterB) {
      alert('Please select both fighters first')
      return
    }

    setIsScouting(true)
    try {
      const response = await fetch('/api/scout/fighters', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentFighters: [selectedFighterA, selectedFighterB],
          scoutingParams,
          userId: 'demo-user'
        }),
      })

      if (!response.ok) {
        throw new Error('Scouting failed')
      }

      const result = await response.json()
      setScoutingResults(result.scoutingResult)
    } catch (error) {
      console.error('Scouting failed:', error)
      alert('Scouting failed. Please try again.')
    } finally {
      setIsScouting(false)
    }
  }

  const FighterCard = ({ fighter, isSelected, onSelect }: { 
    fighter: Fighter; 
    isSelected: boolean; 
    onSelect: () => void 
  }) => (
    <Card 
      className={`cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}
      onClick={onSelect}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{fighter.name}</CardTitle>
        <CardDescription>{fighter.nickname} • {fighter.weightClass}</CardDescription>
        <div className="flex gap-2">
          <Badge variant="secondary">{fighter.fightingStyle}</Badge>
          <Badge variant="outline">{fighter.record.wins}-{fighter.record.losses}-{fighter.record.draws}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-500" />
            <span>Power: {fighter.attributes.power}</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-blue-500" />
            <span>Speed: {fighter.attributes.speed}</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-red-500" />
            <span>Stamina: {fighter.attributes.stamina}</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-green-500" />
            <span>Defense: {fighter.attributes.defense}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const RoundDisplay = ({ round, result }: { round: number; result?: RoundResult }) => (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-center">Round {round}</CardTitle>
      </CardHeader>
      <CardContent>
        {result ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{result.fighterAScore}</div>
                <div className="text-sm text-muted-foreground">Fighter A</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{result.fighterBScore}</div>
                <div className="text-sm text-muted-foreground">Fighter B</div>
              </div>
            </div>
            
            {result.knockdowns.length > 0 && (
              <Alert>
                <AlertDescription>
                  {result.knockdowns.length} knockdown(s) in this round!
                </AlertDescription>
              </Alert>
            )}
            
            <div className="text-sm space-y-1">
              {result.highlights.slice(0, 3).map((highlight, index) => (
                <div key={index} className="text-muted-foreground">• {highlight}</div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            {isSimulating && round === currentRound ? (
              <div className="space-y-2">
                <Activity className="h-8 w-8 mx-auto animate-pulse" />
                <div>Round in progress...</div>
                <Progress value={roundProgress} className="w-full" />
              </div>
            ) : (
              "Round not started"
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🥊 Fight Simulation Engine
          </CardTitle>
          <CardDescription>
            Simulate realistic boxing matches with AI fighters, round-by-round action, and comprehensive statistics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="font-semibold mb-2">Fighter A</h3>
              {selectedFighterA && <FighterCard 
                fighter={selectedFighterA} 
                isSelected={true} 
                onSelect={() => {}} 
              />}
            </div>
            <div>
              <h3 className="font-semibold mb-2">Fighter B</h3>
              {selectedFighterB && <FighterCard 
                fighter={selectedFighterB} 
                isSelected={true} 
                onSelect={() => {}} 
              />}
            </div>
          </div>

          {/* Hype Engine Settings */}
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-lg">Media & Hype Settings</CardTitle>
              <CardDescription>Configure the hype engine for media fallout generation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium">Event Size</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={fightSettings.hypeSettings.eventSize}
                    onChange={(e) => setFightSettings(prev => ({
                      ...prev,
                      hypeSettings: {
                        ...prev.hypeSettings,
                        eventSize: e.target.value as any
                      }
                    }))}
                  >
                    <option value="Local">Local</option>
                    <option value="Regional">Regional</option>
                    <option value="National">National</option>
                    <option value="International">International</option>
                    <option value="World Championship">World Championship</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Controversy Level</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={fightSettings.hypeSettings.controversyLevel}
                    onChange={(e) => setFightSettings(prev => ({
                      ...prev,
                      hypeSettings: {
                        ...prev.hypeSettings,
                        controversyLevel: e.target.value as any
                      }
                    }))}
                  >
                    <option value="Clean">Clean</option>
                    <option value="Minor Controversy">Minor Controversy</option>
                    <option value="Major Controversy">Major Controversy</option>
                    <option value="Scandal">Scandal</option>
                    <option value="Career-Ending">Career-Ending</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Media Focus</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={fightSettings.hypeSettings.mediaFocus}
                    onChange={(e) => setFightSettings(prev => ({
                      ...prev,
                      hypeSettings: {
                        ...prev.hypeSettings,
                        mediaFocus: e.target.value as any
                      }
                    }))}
                  >
                    <option value="Sports">Sports</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Drama">Drama</option>
                    <option value="Scandal">Scandal</option>
                    <option value="Inspiration">Inspiration</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Scouting Settings */}
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-lg">Talent Scouting Settings</CardTitle>
              <CardDescription>Configure scouting parameters for discovering new fighters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium">Budget</label>
                  <input 
                    type="number"
                    className="w-full mt-1 p-2 border rounded-md"
                    value={scoutingParams.budget}
                    onChange={(e) => setScoutingParams(prev => ({
                      ...prev,
                      budget: parseInt(e.target.value) || 0
                    }))}
                    placeholder="100000"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Location</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={scoutingParams.location}
                    onChange={(e) => setScoutingParams(prev => ({
                      ...prev,
                      location: e.target.value
                    }))}
                  >
                    {LOCATIONS.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Event Type</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={scoutingParams.eventType}
                    onChange={(e) => setScoutingParams(prev => ({
                      ...prev,
                      eventType: e.target.value
                    }))}
                  >
                    {EVENT_TYPES.map(eventType => (
                      <option key={eventType} value={eventType}>{eventType}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Sport Focus</label>
                  <select 
                    className="w-full mt-1 p-2 border rounded-md"
                    value={scoutingParams.sport.name}
                    onChange={(e) => setScoutingParams(prev => ({
                      ...prev,
                      sport: SPORTS.find(s => s.name === e.target.value) || SPORTS[2]
                    }))}
                  >
                    {SPORTS.map(sport => (
                      <option key={sport.name} value={sport.name}>{sport.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2 mb-4">
            <Button 
              onClick={startFight} 
              disabled={isSimulating || !selectedFighterA || !selectedFighterB}
              className="flex items-center gap-2"
            >
              <Play className="h-4 w-4" />
              {isSimulating ? 'Simulating...' : 'Start Fight'}
            </Button>
            <Button 
              variant="outline" 
              onClick={resetFight}
              disabled={isSimulating}
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button 
              variant="outline" 
              onClick={performScouting}
              disabled={isScouting || !selectedFighterA || !selectedFighterB}
              className="flex items-center gap-2"
            >
              <Target className="h-4 w-4" />
              {isScouting ? 'Scouting...' : 'Scout Talent'}
            </Button>
          </div>

          {currentFight && (
            <Alert>
              <AlertDescription>
                <strong>Fight Status:</strong> {currentFight.status} • 
                <strong>Current Round:</strong> {currentRound} • 
                <strong>Winner:</strong> {currentFight.winner || 'TBD'} • 
                <strong>Result:</strong> {currentFight.result || 'TBD'}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {currentFight && (
        <Tabs defaultValue="rounds" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="rounds">Round by Round</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="report">Fight Report</TabsTrigger>
            <TabsTrigger value="media">Media Fallout</TabsTrigger>
            <TabsTrigger value="scouting">Talent Scouting</TabsTrigger>
          </TabsList>

          <TabsContent value="rounds" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: fightSettings.rounds }, (_, i) => (
                <RoundDisplay 
                  key={i + 1} 
                  round={i + 1} 
                  result={currentFight.roundResults[i]}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="statistics" className="space-y-4">
            {currentFight.statistics && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Fighter A Statistics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Accuracy:</span>
                      <span>{currentFight.statistics.accuracy[selectedFighterA?.id || '']?.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Power Rating:</span>
                      <span>{currentFight.statistics.powerRating[selectedFighterA?.id || '']?.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Defense Rating:</span>
                      <span>{currentFight.statistics.defenseRating[selectedFighterA?.id || '']?.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Damage:</span>
                      <span>{currentFight.statistics.totalDamage[selectedFighterA?.id || '']}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Fighter B Statistics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Accuracy:</span>
                      <span>{currentFight.statistics.accuracy[selectedFighterB?.id || '']?.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Power Rating:</span>
                      <span>{currentFight.statistics.powerRating[selectedFighterB?.id || '']?.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Defense Rating:</span>
                      <span>{currentFight.statistics.defenseRating[selectedFighterB?.id || '']?.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Damage:</span>
                      <span>{currentFight.statistics.totalDamage[selectedFighterB?.id || '']}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Overall Fight Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{currentFight.statistics.crowdExcitement}</div>
                        <div className="text-sm text-muted-foreground">Crowd Excitement</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{currentFight.roundResults.length}</div>
                        <div className="text-sm text-muted-foreground">Rounds Completed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">
                          {currentFight.statistics.totalPunches[selectedFighterA?.id || '']?.total.thrown || 0}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Punches A</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">
                          {currentFight.statistics.totalPunches[selectedFighterB?.id || '']?.total.thrown || 0}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Punches B</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="report" className="space-y-4">
            {fightReport ? (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Fight Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{fightReport.summary}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Key Moments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {fightReport.keyMoments.map((moment, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Badge variant="secondary" className="mt-1">!</Badge>
                          <span>{moment}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Fighter A Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-green-600 mb-2">Strengths</h4>
                        <ul className="space-y-1">
                          {fightReport.analysis.fighterAStrengths.map((strength, index) => (
                            <li key={index} className="text-sm">• {strength}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-600 mb-2">Weaknesses</h4>
                        <ul className="space-y-1">
                          {fightReport.analysis.fighterAWeaknesses.map((weakness, index) => (
                            <li key={index} className="text-sm">• {weakness}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Fighter B Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-green-600 mb-2">Strengths</h4>
                        <ul className="space-y-1">
                          {fightReport.analysis.fighterBStrengths.map((strength, index) => (
                            <li key={index} className="text-sm">• {strength}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-600 mb-2">Weaknesses</h4>
                        <ul className="space-y-1">
                          {fightReport.analysis.fighterBWeaknesses.map((weakness, index) => (
                            <li key={index} className="text-sm">• {weakness}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {fightReport.recommendations.map((recommendation, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-500 mt-1" />
                          <span>{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                Fight report will be available after the fight is completed
              </div>
            )}
          </TabsContent>

          <TabsContent value="media" className="space-y-4">
            {mediaFallout ? (
              <div className="space-y-6">
                {/* Headlines */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Media Headlines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mediaFallout.headlines.map((headline, index) => (
                        <div key={index} className="p-3 bg-muted rounded-lg">
                          <h4 className="font-semibold text-lg">{headline}</h4>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media Posts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Social Media Buzz
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mediaFallout.socialPosts.map((post, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline">{post.platform}</Badge>
                            <span className="text-sm text-muted-foreground">
                              {new Date(post.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm">{post.content}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-muted-foreground">
                              Engagement: {post.engagement.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Press Conference Quotes */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Press Conference Highlights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mediaFallout.pressConferenceQuotes.map((quote, index) => (
                        <div key={index} className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                          <p className="italic text-sm">"{quote}"</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* KPIs */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Media Impact KPIs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {mediaFallout.kpis.reputationChange > 0 ? '+' : ''}{mediaFallout.kpis.reputationChange}
                        </div>
                        <div className="text-sm text-muted-foreground">Reputation Change</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {mediaFallout.kpis.ppvInterest}
                        </div>
                        <div className="text-sm text-muted-foreground">PPV Interest</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {mediaFallout.kpis.socialReach}
                        </div>
                        <div className="text-sm text-muted-foreground">Social Reach</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {mediaFallout.kpis.scandalImpact}
                        </div>
                        <div className="text-sm text-muted-foreground">Scandal Impact</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                Media fallout will be available after the fight is completed
              </div>
            )}
          </TabsContent>

          <TabsContent value="scouting" className="space-y-4">
            {scoutingResults ? (
              <div className="space-y-6">
                {/* Scouting Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Scouting Trip Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {scoutingResults.prospects.length}
                        </div>
                        <div className="text-sm text-muted-foreground">Prospects Found</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {scoutingResults.scoutingKPIs.hiddenGemsDiscovered}
                        </div>
                        <div className="text-sm text-muted-foreground">Hidden Gems</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {scoutingResults.scoutingKPIs.highValueProspects || 0}
                        </div>
                        <div className="text-sm text-muted-foreground">High Value</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          ${scoutingResults.scoutingKPIs.scoutingROI.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">Scouting ROI</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Discovered Prospects */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Discovered Prospects
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {scoutingResults.prospects.map((prospect, index) => (
                        <Card key={index} className="p-4">
                          <CardHeader className="pb-2">
                            <CardTitle className="text-lg">{prospect.name}</CardTitle>
                            <CardDescription>
                              {prospect.age} years • {prospect.country} • {prospect.sport}
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="text-sm text-muted-foreground">
                              {prospect.backstory}
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              {Object.entries(prospect.stats).slice(0, 4).map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span>{key}:</span>
                                  <span className="font-semibold">{value}</span>
                                </div>
                              ))}
                            </div>
                            <div className="flex items-center justify-between">
                              <Badge variant="secondary">
                                Potential: {prospect.potentialRating}
                              </Badge>
                              <Badge variant="outline">
                                {prospect.isSigned ? 'Signed' : 'Available'}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Scouting Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Scouting Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {scoutingResults.recommendations.map((recommendation, index) => (
                        <div key={index} className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                          <p className="text-sm">• {recommendation}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Target className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Scouting Results Yet</h3>
                <p className="text-sm mb-4">
                  Configure your scouting parameters and click "Scout Talent" to discover new fighters.
                </p>
                <Button 
                  onClick={performScouting}
                  disabled={isScouting || !selectedFighterA || !selectedFighterB}
                  className="flex items-center gap-2 mx-auto"
                >
                  <Target className="h-4 w-4" />
                  {isScouting ? 'Scouting...' : 'Start Scouting'}
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
