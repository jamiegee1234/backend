'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { 
  Users, 
  MapPin, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  Trophy,
  Gavel,
  Plane,
  Weight,
  TestTube,
  Music,
  Target
} from 'lucide-react'

interface Referee {
  id: string
  name: string
  tendency: 'strict' | 'lenient' | 'balanced'
  experience: number
  bio: string
}

interface Venue {
  id: string
  name: string
  location: string
  capacity: number
  homeAdvantage?: string
  travelFatigue?: number
}

interface SanctioningBody {
  id: string
  name: string
  prestige: number
  titleValue: number
  mandatoryPressure: number
}

interface FightSimulationSetupProps {
  onStartSimulation?: (settings: any) => void
}

export function FightSimulationSetup({ onStartSimulation }: FightSimulationSetupProps) {
  const [fightSettings, setFightSettings] = useState({
    referee: '',
    sanctioningBody: '',
    venue: '',
    rounds: 12,
    roundTime: 180,
    title: '',
    travelFatigue: 0,
    ringWalkMorale: 50,
    theatricsEnabled: true,
    weighInResult: 'on-weight',
    drugTestAlert: false
  })

  // Mock data for demonstration
  const mockReferees: Referee[] = [
    {
      id: '1',
      name: 'Kenny Bayless',
      tendency: 'strict',
      experience: 25,
      bio: 'Veteran referee known for strict enforcement of rules. Quick to deduct points for fouls.'
    },
    {
      id: '2',
      name: 'Tony Weeks',
      tendency: 'balanced',
      experience: 20,
      bio: 'Experienced referee with balanced approach. Allows fighters to work but maintains control.'
    },
    {
      id: '3',
      name: 'Russell Mora',
      tendency: 'lenient',
      experience: 15,
      bio: 'Younger referee who tends to let fighters work through minor infractions.'
    }
  ]

  const mockVenues: Venue[] = [
    {
      id: '1',
      name: 'T-Mobile Arena',
      location: 'Las Vegas, NV',
      capacity: 20000,
      homeAdvantage: 'none',
      travelFatigue: 0
    },
    {
      id: '2',
      name: 'Madison Square Garden',
      location: 'New York, NY',
      capacity: 20789,
      homeAdvantage: 'none',
      travelFatigue: 0
    },
    {
      id: '3',
      name: 'O2 Arena',
      location: 'London, UK',
      capacity: 20000,
      homeAdvantage: 'fighter-b',
      travelFatigue: 15
    }
  ]

  const mockSanctioningBodies: SanctioningBody[] = [
    {
      id: '1',
      name: 'WBC',
      prestige: 95,
      titleValue: 1000000,
      mandatoryPressure: 80
    },
    {
      id: '2',
      name: 'WBA',
      prestige: 90,
      titleValue: 800000,
      mandatoryPressure: 75
    },
    {
      id: '3',
      name: 'IBF',
      prestige: 85,
      titleValue: 700000,
      mandatoryPressure: 70
    }
  ]

  const getTendencyColor = (tendency: string) => {
    switch (tendency) {
      case 'strict': return 'bg-red-600/20 text-red-400 border-red-600/30'
      case 'lenient': return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'balanced': return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const getPrestigeColor = (prestige: number) => {
    if (prestige >= 90) return 'bg-purple-600/20 text-purple-400 border-purple-600/30'
    if (prestige >= 80) return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
    if (prestige >= 70) return 'bg-green-600/20 text-green-400 border-green-600/30'
    return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
  }

  const handleSettingChange = (key: string, value: any) => {
    setFightSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleStartSimulation = () => {
    if (onStartSimulation) {
      onStartSimulation(fightSettings)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">🥊 Fight Simulation Setup</h1>
        <p className="text-slate-400">Configure all variables for your upcoming fight simulation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Referee Assignment */}
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Gavel className="w-5 h-5 mr-2 text-blue-400" />
              Referee Assignment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="referee" className="text-slate-300">Select Referee</Label>
              <Select value={fightSettings.referee} onValueChange={(value) => handleSettingChange('referee', value)}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-white">
                  <SelectValue placeholder="Choose a referee" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {mockReferees.map((ref) => (
                    <SelectItem key={ref.id} value={ref.id} className="text-white">
                      {ref.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {fightSettings.referee && (
              <div className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
                {(() => {
                  const selectedRef = mockReferees.find(r => r.id === fightSettings.referee)
                  if (!selectedRef) return null
                  
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white">{selectedRef.name}</span>
                        <Badge className={getTendencyColor(selectedRef.tendency)}>
                          {selectedRef.tendency}
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-400">
                        <div>Experience: {selectedRef.experience} years</div>
                        <div className="mt-1">{selectedRef.bio}</div>
                      </div>
                    </div>
                  )
                })()}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sanctioning Body */}
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
              Sanctioning Body
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sanctioningBody" className="text-slate-300">Select Organization</Label>
              <Select value={fightSettings.sanctioningBody} onValueChange={(value) => handleSettingChange('sanctioningBody', value)}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-white">
                  <SelectValue placeholder="Choose sanctioning body" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {mockSanctioningBodies.map((body) => (
                    <SelectItem key={body.id} value={body.id} className="text-white">
                      {body.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {fightSettings.sanctioningBody && (
              <div className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
                {(() => {
                  const selectedBody = mockSanctioningBodies.find(b => b.id === fightSettings.sanctioningBody)
                  if (!selectedBody) return null
                  
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white">{selectedBody.name}</span>
                        <Badge className={getPrestigeColor(selectedBody.prestige)}>
                          Prestige: {selectedBody.prestige}
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-400 space-y-1">
                        <div>Title Value: ${selectedBody.titleValue.toLocaleString()}</div>
                        <div>Mandatory Pressure: {selectedBody.mandatoryPressure}%</div>
                      </div>
                    </div>
                  )
                })()}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-300">Title at Stake</Label>
              <Input
                id="title"
                value={fightSettings.title}
                onChange={(e) => handleSettingChange('title', e.target.value)}
                placeholder="e.g., WBC Heavyweight Championship"
                className="bg-slate-700/50 border-slate-600/50 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Venue & Travel */}
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-green-400" />
              Venue & Travel
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="venue" className="text-slate-300">Select Venue</Label>
              <Select value={fightSettings.venue} onValueChange={(value) => handleSettingChange('venue', value)}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-white">
                  <SelectValue placeholder="Choose venue" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {mockVenues.map((venue) => (
                    <SelectItem key={venue.id} value={venue.id} className="text-white">
                      {venue.name} - {venue.location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {fightSettings.venue && (
              <div className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
                {(() => {
                  const selectedVenue = mockVenues.find(v => v.id === fightSettings.venue)
                  if (!selectedVenue) return null
                  
                  return (
                    <div className="space-y-2">
                      <div className="text-sm font-medium text-white">{selectedVenue.name}</div>
                      <div className="text-xs text-slate-400 space-y-1">
                        <div>Location: {selectedVenue.location}</div>
                        <div>Capacity: {selectedVenue.capacity.toLocaleString()}</div>
                        {selectedVenue.travelFatigue > 0 && (
                          <div className="text-orange-400">
                            ⚠️ Travel Fatigue: +{selectedVenue.travelFatigue}% stat penalty
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })()}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Ring Walk & Morale */}
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Music className="w-5 h-5 mr-2 text-purple-400" />
              Ring Walk & Morale
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ringWalkMorale" className="text-slate-300">Ring Walk Morale</Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="ringWalkMorale"
                  type="range"
                  min="0"
                  max="100"
                  value={fightSettings.ringWalkMorale}
                  onChange={(e) => handleSettingChange('ringWalkMorale', parseInt(e.target.value))}
                  className="flex-1"
                />
                <span className="text-white font-medium w-12">{fightSettings.ringWalkMorale}%</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="theatrics"
                checked={fightSettings.theatricsEnabled}
                onCheckedChange={(checked) => handleSettingChange('theatricsEnabled', checked)}
              />
              <Label htmlFor="theatrics" className="text-slate-300">Enable Ring Walk Theatrics</Label>
            </div>

            <div className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
              <div className="text-xs text-slate-400">
                <div>Morale Effect: {fightSettings.ringWalkMorale > 50 ? '+' : ''}{fightSettings.ringWalkMorale - 50}%</div>
                <div>Theatrics: {fightSettings.theatricsEnabled ? 'Enabled' : 'Disabled'}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weigh-In Result */}
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Weight className="w-5 h-5 mr-2 text-orange-400" />
              Weigh-In Result
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="weighInResult" className="text-slate-300">Weight Status</Label>
              <Select value={fightSettings.weighInResult} onValueChange={(value) => handleSettingChange('weighInResult', value)}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="on-weight" className="text-white">On Weight</SelectItem>
                  <SelectItem value="slightly-over" className="text-white">Slightly Over (1-2 lbs)</SelectItem>
                  <SelectItem value="over-weight" className="text-white">Over Weight (3-5 lbs)</SelectItem>
                  <SelectItem value="significantly-over" className="text-white">Significantly Over (5+ lbs)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {fightSettings.weighInResult !== 'on-weight' && (
              <div className="p-3 bg-orange-600/20 rounded-lg border border-orange-600/30">
                <div className="text-sm text-orange-400 font-medium">Weight Penalties</div>
                <div className="text-xs text-orange-300 mt-1">
                  {fightSettings.weighInResult === 'slightly-over' && '10% purse penalty'}
                  {fightSettings.weighInResult === 'over-weight' && '20% purse penalty, possible title stripping'}
                  {fightSettings.weighInResult === 'significantly-over' && '30% purse penalty, title stripped'}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Drug Testing */}
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <TestTube className="w-5 h-5 mr-2 text-purple-400" />
              Drug Testing Alert
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="drugTest"
                checked={fightSettings.drugTestAlert}
                onCheckedChange={(checked) => handleSettingChange('drugTestAlert', checked)}
              />
              <Label htmlFor="drugTest" className="text-slate-300">Random Drug Test</Label>
            </div>

            {fightSettings.drugTestAlert && (
              <div className="p-3 bg-purple-600/20 rounded-lg border border-purple-600/30">
                <div className="text-sm text-purple-400 font-medium">Drug Test Scheduled</div>
                <div className="text-xs text-purple-300 mt-1">
                  Random VADA test will be conducted pre/post-fight. Results affect public perception and future opportunities.
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Fight Settings Summary */}
      <Card className="bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Target className="w-5 h-5 mr-2 text-emerald-400" />
            Fight Settings Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="bg-slate-700/30 rounded-lg p-3">
              <div className="text-lg font-semibold text-white">{fightSettings.rounds}</div>
              <div className="text-xs text-slate-400">Rounds</div>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-3">
              <div className="text-lg font-semibold text-white">{fightSettings.roundTime}s</div>
              <div className="text-xs text-slate-400">Round Time</div>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-3">
              <div className="text-lg font-semibold text-white">{fightSettings.ringWalkMorale}%</div>
              <div className="text-xs text-slate-400">Morale</div>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-3">
              <div className="text-lg font-semibold text-white">
                {fightSettings.theatricsEnabled ? 'Yes' : 'No'}
              </div>
              <div className="text-xs text-slate-400">Theatrics</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <Button 
          size="lg" 
          className="bg-emerald-600 hover:bg-emerald-700 px-8"
          onClick={handleStartSimulation}
        >
          Start Fight Simulation
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="border-slate-600 text-slate-300 hover:bg-slate-700 px-8"
        >
          Save Configuration
        </Button>
      </div>
    </div>
  )
}
