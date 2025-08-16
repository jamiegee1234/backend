'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Activity, 
  Heart, 
  Brain, 
  Shield, 
  Zap, 
  Target,
  TrendingUp,
  AlertTriangle,
  User,
  Users,
  TestTube,
  Calendar,
  MapPin,
  Trophy
} from 'lucide-react'

interface FighterAttributes {
  // Technical
  jab: number
  power: number
  chin: number
  movement: number
  defense: number
  
  // Mental
  focus: number
  morale: number
  confidence: number
  fightIQ: number
  
  // Physical
  conditioning: number
  endurance: number
  recovery: number
  cutResistance: number
}

interface Injury {
  id: string
  type: string
  severity: 'minor' | 'moderate' | 'severe'
  date: Date
  recoveryTime: string
  status: 'healing' | 'healed' | 'recurring'
}

interface Cut {
  id: string
  location: string
  severity: number
  date: Date
  status: 'active' | 'healing' | 'healed'
  reopened: boolean
}

interface TeamMember {
  id: string
  name: string
  role: 'trainer' | 'cutman' | 'manager' | 'nutritionist'
  personality: string
  skill: number
  loyalty: number
  bio: string
}

interface DrugTest {
  id: string
  date: Date
  organization: 'VADA' | 'UKAD' | 'None'
  result: 'negative' | 'positive' | 'pending'
  substance?: string
  notes?: string
}

interface Fighter {
  id: string
  name: string
  nickname: string
  weightClass: string
  record: {
    wins: number
    losses: number
    draws: number
    knockouts: number
  }
  attributes: FighterAttributes
  injuries: Injury[]
  cuts: Cut[]
  team: TeamMember[]
  drugTests: DrugTest[]
  currentCondition: {
    health: number
    energy: number
    morale: number
    confidence: number
  }
}

interface FighterProfileProps {
  fighter?: Fighter
}

export function FighterProfile({ fighter }: FighterProfileProps) {
  const [activeTab, setActiveTab] = useState('attributes')

  // Mock fighter data for demonstration
  const mockFighter: Fighter = {
    id: '1',
    name: 'Anthony',
    nickname: 'AJ',
    weightClass: 'Heavyweight',
    record: {
      wins: 24,
      losses: 3,
      draws: 0,
      knockouts: 18
    },
    attributes: {
      jab: 85,
      power: 92,
      chin: 78,
      movement: 82,
      defense: 75,
      focus: 88,
      morale: 85,
      confidence: 90,
      fightIQ: 86,
      conditioning: 88,
      endurance: 85,
      recovery: 80,
      cutResistance: 72
    },
    injuries: [
      {
        id: '1',
        type: 'Right shoulder strain',
        severity: 'minor',
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        recoveryTime: '2 weeks',
        status: 'healed'
      }
    ],
    cuts: [
      {
        id: '1',
        location: 'Left eyebrow',
        severity: 3,
        date: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
        status: 'healed',
        reopened: false
      }
    ],
    team: [
      {
        id: '1',
        name: 'Rob McCracken',
        role: 'trainer',
        personality: 'Technical, methodical, builds confidence',
        skill: 95,
        loyalty: 90,
        bio: 'Former Olympic coach with 20+ years experience. Known for developing technical boxers.'
      },
      {
        id: '2',
        name: 'Stitch Duran',
        role: 'cutman',
        personality: 'Aggressive, quick to stop fights if needed',
        skill: 88,
        loyalty: 85,
        bio: 'Legendary cutman with 30+ years in boxing. Known for aggressive approach to cuts.'
      }
    ],
    drugTests: [
      {
        id: '1',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        organization: 'VADA',
        result: 'negative',
        notes: 'Random test - all clear'
      },
      {
        id: '2',
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        organization: 'VADA',
        result: 'negative',
        notes: 'Pre-fight test'
      }
    ],
    currentCondition: {
      health: 95,
      energy: 88,
      morale: 85,
      confidence: 90
    }
  }

  const fighterData = fighter || mockFighter

  const renderAttributeBar = (label: string, value: number, color: string = 'bg-blue-500') => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-slate-400">{label}</span>
        <span className="text-white font-medium">{value}%</span>
      </div>
      <Progress value={value} className={`h-2 ${color}`} />
    </div>
  )

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'minor': return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'moderate': return 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30'
      case 'severe': return 'bg-red-600/20 text-red-400 border-red-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const getTestResultColor = (result: string) => {
    switch (result) {
      case 'negative': return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'positive': return 'bg-red-600/20 text-red-400 border-red-600/30'
      case 'pending': return 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  return (
    <div className="space-y-6">
      {/* Fighter Header */}
      <Card className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 border-slate-700/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-white">
                {fighterData.name} "{fighterData.nickname}"
              </CardTitle>
              <div className="flex items-center space-x-4 mt-2">
                <Badge variant="outline" className="border-slate-600 text-slate-300">
                  {fighterData.weightClass}
                </Badge>
                <span className="text-slate-400">
                  Record: {fighterData.record.wins}-{fighterData.record.losses}-{fighterData.record.draws} ({fighterData.record.knockouts} KOs)
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">{fighterData.currentCondition.health}%</div>
              <div className="text-sm text-slate-400">Health</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 border-slate-700/50">
          <TabsTrigger value="attributes" className="text-slate-300 data-[state=active]:bg-slate-700 data-[state=active]:text-white">
            <Activity className="w-4 h-4 mr-2" />
            Attributes
          </TabsTrigger>
          <TabsTrigger value="medical" className="text-slate-300 data-[state=active]:bg-slate-700 data-[state=active]:text-white">
            <Heart className="w-4 h-4 mr-2" />
            Medical & Cuts
          </TabsTrigger>
          <TabsTrigger value="team" className="text-slate-300 data-[state=active]:bg-slate-700 data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" />
            Team
          </TabsTrigger>
          <TabsTrigger value="drug-tests" className="text-slate-300 data-[state=active]:bg-slate-700 data-[state=active]:text-white">
            <TestTube className="w-4 h-4 mr-2" />
            Drug Tests
          </TabsTrigger>
        </TabsList>

        {/* Attributes Tab */}
        <TabsContent value="attributes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Technical Attributes */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="w-5 h-5 mr-2 text-blue-400" />
                  Technical
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {renderAttributeBar('Jab', fighterData.attributes.jab, 'bg-blue-500')}
                {renderAttributeBar('Power', fighterData.attributes.power, 'bg-red-500')}
                {renderAttributeBar('Chin', fighterData.attributes.chin, 'bg-green-500')}
                {renderAttributeBar('Movement', fighterData.attributes.movement, 'bg-purple-500')}
                {renderAttributeBar('Defense', fighterData.attributes.defense, 'bg-yellow-500')}
              </CardContent>
            </Card>

            {/* Mental Attributes */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-purple-400" />
                  Mental
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {renderAttributeBar('Focus', fighterData.attributes.focus, 'bg-purple-500')}
                {renderAttributeBar('Morale', fighterData.attributes.morale, 'bg-green-500')}
                {renderAttributeBar('Confidence', fighterData.attributes.confidence, 'bg-yellow-500')}
                {renderAttributeBar('Fight IQ', fighterData.attributes.fightIQ, 'bg-indigo-500')}
              </CardContent>
            </Card>

            {/* Physical Attributes */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-yellow-400" />
                  Physical
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {renderAttributeBar('Conditioning', fighterData.attributes.conditioning, 'bg-green-500')}
                {renderAttributeBar('Endurance', fighterData.attributes.endurance, 'bg-blue-500')}
                {renderAttributeBar('Recovery', fighterData.attributes.recovery, 'bg-purple-500')}
                {renderAttributeBar('Cut Resistance', fighterData.attributes.cutResistance, 'bg-red-500')}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Medical & Cuts Tab */}
        <TabsContent value="medical" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Injuries */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
                  Past Injuries
                </CardTitle>
              </CardHeader>
              <CardContent>
                {fighterData.injuries.length > 0 ? (
                  <div className="space-y-3">
                    {fighterData.injuries.map((injury) => (
                      <div key={injury.id} className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium text-white">{injury.type}</h4>
                          <Badge className={getSeverityColor(injury.severity)}>
                            {injury.severity}
                          </Badge>
                        </div>
                        <div className="text-xs text-slate-400 space-y-1">
                          <div>Date: {injury.date.toLocaleDateString()}</div>
                          <div>Recovery: {injury.recoveryTime}</div>
                          <div>Status: {injury.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    <Heart className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No injuries recorded</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Cuts */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-orange-400" />
                  Cut History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {fighterData.cuts.length > 0 ? (
                  <div className="space-y-3">
                    {fighterData.cuts.map((cut) => (
                      <div key={cut.id} className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium text-white">{cut.location}</h4>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="border-slate-600 text-slate-300">
                              Severity: {cut.severity}/10
                            </Badge>
                            {cut.reopened && (
                              <Badge className="bg-red-600/20 text-red-400 border-red-600/30">
                                Reopened
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="text-xs text-slate-400 space-y-1">
                          <div>Date: {cut.date.toLocaleDateString()}</div>
                          <div>Status: {cut.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    <Shield className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No cuts recorded</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {fighterData.team.map((member) => (
              <Card key={member.id} className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span className="flex items-center">
                      <User className="w-5 h-5 mr-2 text-blue-400" />
                      {member.name}
                    </span>
                    <Badge variant="outline" className="border-slate-600 text-slate-300">
                      {member.role}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Personality</div>
                      <div className="text-sm text-white">{member.personality}</div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                        <div className="text-lg font-semibold text-white">{member.skill}%</div>
                        <div className="text-xs text-slate-400">Skill</div>
                      </div>
                      <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                        <div className="text-lg font-semibold text-white">{member.loyalty}%</div>
                        <div className="text-xs text-slate-400">Loyalty</div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Bio</div>
                      <div className="text-sm text-slate-300">{member.bio}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Drug Tests Tab */}
        <TabsContent value="drug-tests" className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <TestTube className="w-5 h-5 mr-2 text-purple-400" />
                Drug Testing History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {fighterData.drugTests.length > 0 ? (
                <div className="space-y-3">
                  {fighterData.drugTests.map((test) => (
                    <div key={test.id} className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-medium text-white">
                            {test.organization} Test
                          </h4>
                          <Badge className={getTestResultColor(test.result)}>
                            {test.result}
                          </Badge>
                        </div>
                        <div className="text-xs text-slate-400">
                          {test.date.toLocaleDateString()}
                        </div>
                      </div>
                      {test.notes && (
                        <div className="text-sm text-slate-300">{test.notes}</div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <TestTube className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No drug tests recorded</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
