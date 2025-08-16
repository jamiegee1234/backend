'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Calendar, 
  Clock, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Users,
  Microphone,
  Weight,
  Heart,
  TestTube,
  Music,
  Trophy
} from 'lucide-react'

interface FightWeekEvent {
  id: string
  name: string
  type: 'press-conference' | 'weigh-in' | 'medical' | 'drug-test' | 'ring-walk'
  date: Date
  time: string
  status: 'upcoming' | 'in-progress' | 'completed' | 'cancelled'
  moraleEffect: number
  confidenceEffect: number
  description: string
  outcome?: string
  notes?: string
}

interface Fighter {
  id: string
  name: string
  currentMorale: number
  currentConfidence: number
  weightStatus?: string
  medicalStatus?: string
  drugTestStatus?: string
}

interface FightWeekTimelineProps {
  events?: FightWeekEvent[]
  fighterA?: Fighter
  fighterB?: Fighter
}

export function FightWeekTimeline({ events, fighterA, fighterB }: FightWeekTimelineProps) {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null)

  // Mock data for demonstration
  const mockEvents: FightWeekEvent[] = [
    {
      id: '1',
      name: 'Press Conference',
      type: 'press-conference',
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      time: '14:00',
      status: 'upcoming',
      moraleEffect: 5,
      confidenceEffect: 3,
      description: 'Official press conference to promote the fight. Both fighters will face off and answer questions.'
    },
    {
      id: '2',
      name: 'Weigh-In Ceremony',
      type: 'weigh-in',
      date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
      time: '16:00',
      status: 'upcoming',
      moraleEffect: -2,
      confidenceEffect: 8,
      description: 'Official weigh-in ceremony. Fighters must make weight or face penalties.'
    },
    {
      id: '3',
      name: 'Final Medicals',
      type: 'medical',
      date: new Date(Date.now() + 12 * 60 * 60 * 1000), // 12 hours from now
      time: '10:00',
      status: 'upcoming',
      moraleEffect: 0,
      confidenceEffect: 0,
      description: 'Final medical examination to ensure both fighters are fit to compete.'
    },
    {
      id: '4',
      name: 'Drug Testing',
      type: 'drug-test',
      date: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours from now
      time: '08:00',
      status: 'upcoming',
      moraleEffect: 0,
      confidenceEffect: 0,
      description: 'Random drug testing conducted by VADA officials.'
    },
    {
      id: '5',
      name: 'Ring Walk',
      type: 'ring-walk',
      date: new Date(Date.now() + 18 * 60 * 60 * 1000), // 18 hours from now
      time: '22:00',
      status: 'upcoming',
      moraleEffect: 10,
      confidenceEffect: 15,
      description: 'Fighters enter the ring. Crowd reaction and atmosphere affect morale.'
    }
  ]

  const mockFighterA: Fighter = {
    id: '1',
    name: 'Anthony "AJ" Johnson',
    currentMorale: 85,
    currentConfidence: 90,
    weightStatus: 'On target',
    medicalStatus: 'Cleared',
    drugTestStatus: 'Pending'
  }

  const mockFighterB: Fighter = {
    id: '2',
    name: 'Deontay "Bronze Bomber" Wilder',
    currentMorale: 88,
    currentConfidence: 92,
    weightStatus: 'On target',
    medicalStatus: 'Cleared',
    drugTestStatus: 'Pending'
  }

  const eventList = events || mockEvents
  const fighterAData = fighterA || mockFighterA
  const fighterBData = fighterB || mockFighterB

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'press-conference': return <Microphone className="w-5 h-5" />
      case 'weigh-in': return <Weight className="w-5 h-5" />
      case 'medical': return <Heart className="w-5 h-5" />
      case 'drug-test': return <TestTube className="w-5 h-5" />
      case 'ring-walk': return <Music className="w-5 h-5" />
      default: return <Calendar className="w-5 h-5" />
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case 'press-conference': return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
      case 'weigh-in': return 'bg-orange-600/20 text-orange-400 border-orange-600/30'
      case 'medical': return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'drug-test': return 'bg-purple-600/20 text-purple-400 border-purple-600/30'
      case 'ring-walk': return 'bg-red-600/20 text-red-400 border-red-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
      case 'in-progress': return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
      case 'completed': return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'cancelled': return 'bg-red-600/20 text-red-400 border-red-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming': return <Clock className="w-4 h-4" />
      case 'in-progress': return <AlertTriangle className="w-4 h-4" />
      case 'completed': return <CheckCircle className="w-4 h-4" />
      case 'cancelled': return <AlertTriangle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const formatEventTime = (date: Date, time: string) => {
    const now = new Date()
    const eventDate = new Date(date)
    const diff = eventDate.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)

    if (days > 0) return `${days}d ${hours % 24}h`
    if (hours > 0) return `${hours}h`
    return 'Now'
  }

  const getMoraleColor = (effect: number) => {
    if (effect > 0) return 'text-green-400'
    if (effect < 0) return 'text-red-400'
    return 'text-slate-400'
  }

  const getConfidenceColor = (effect: number) => {
    if (effect > 0) return 'text-blue-400'
    if (effect < 0) return 'text-red-400'
    return 'text-slate-400'
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">📅 Fight Week Timeline</h1>
        <p className="text-slate-400">Track pre-fight events and their impact on fighter morale and confidence</p>
      </div>

      {/* Fighter Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2 text-blue-400" />
              {fighterAData.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-white">{fighterAData.currentMorale}%</div>
                <div className="text-xs text-slate-400">Morale</div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-white">{fighterAData.currentConfidence}%</div>
                <div className="text-xs text-slate-400">Confidence</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Weight:</span>
                <span className="text-white">{fighterAData.weightStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Medical:</span>
                <span className="text-white">{fighterAData.medicalStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Drug Test:</span>
                <span className="text-white">{fighterAData.drugTestStatus}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2 text-red-400" />
              {fighterBData.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-white">{fighterBData.currentMorale}%</div>
                <div className="text-xs text-slate-400">Morale</div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-white">{fighterBData.currentConfidence}%</div>
                <div className="text-xs text-slate-400">Confidence</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Weight:</span>
                <span className="text-white">{fighterBData.weightStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Medical:</span>
                <span className="text-white">{fighterBData.medicalStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Drug Test:</span>
                <span className="text-white">{fighterBData.drugTestStatus}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline Events */}
      <Card className="bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-emerald-400" />
            Pre-Fight Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {eventList.map((event, index) => (
              <div key={event.id} className="relative">
                {/* Timeline connector */}
                {index < eventList.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-16 bg-slate-600/50"></div>
                )}
                
                <div className="flex items-start space-x-4">
                  {/* Event icon and status */}
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getEventColor(event.type)}`}>
                      {getEventIcon(event.type)}
                    </div>
                    <div className="absolute -top-1 -right-1">
                      {getStatusIcon(event.status)}
                    </div>
                  </div>

                  {/* Event details */}
                  <div className="flex-1 bg-slate-700/20 rounded-lg p-4 border border-slate-700/30">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{event.name}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className={getEventColor(event.type)}>
                            {event.type.replace('-', ' ')}
                          </Badge>
                          <Badge className={getStatusColor(event.status)}>
                            {event.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-slate-400">
                          {formatEventTime(event.date, event.time)}
                        </div>
                        <div className="text-xs text-slate-500">
                          {event.date.toLocaleDateString()} at {event.time}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 mb-3">{event.description}</p>

                    {/* Morale and Confidence Effects */}
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div className="bg-slate-700/30 rounded-lg p-2 text-center">
                        <div className={`text-sm font-medium ${getMoraleColor(event.moraleEffect)}`}>
                          {event.moraleEffect > 0 ? '+' : ''}{event.moraleEffect}% Morale
                        </div>
                      </div>
                      <div className="bg-slate-700/30 rounded-lg p-2 text-center">
                        <div className={`text-sm font-medium ${getConfidenceColor(event.confidenceEffect)}`}>
                          {event.confidenceEffect > 0 ? '+' : ''}{event.confidenceEffect}% Confidence
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                        onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                      >
                        {selectedEvent === event.id ? 'Hide Details' : 'View Details'}
                      </Button>
                      {event.status === 'upcoming' && (
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                          Start Event
                        </Button>
                      )}
                    </div>

                    {/* Expanded details */}
                    {selectedEvent === event.id && (
                      <div className="mt-3 pt-3 border-t border-slate-700/30">
                        <div className="space-y-2">
                          {event.outcome && (
                            <div>
                              <div className="text-sm font-medium text-slate-400">Outcome:</div>
                              <div className="text-sm text-white">{event.outcome}</div>
                            </div>
                          )}
                          {event.notes && (
                            <div>
                              <div className="text-sm font-medium text-slate-400">Notes:</div>
                              <div className="text-sm text-slate-300">{event.notes}</div>
                            </div>
                          )}
                          <div className="text-xs text-slate-500">
                            Event ID: {event.id}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Schedule New Event
            </Button>
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
              Edit Timeline
            </Button>
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
              Export Schedule
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
