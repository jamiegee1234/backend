"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { 
  User, Trophy, Calendar, Users, Plus, Search, 
  TrendingUp, Shield, Zap, Heart, Star, 
  DollarSign, Target, Award, Clock
} from "lucide-react"

interface Fighter {
  id: string
  name: string
  age: number
  nationality: string
  weightClass: string
  record: { wins: number; losses: number; draws: number; kos: number }
  morale: number
  isActive: boolean
  attributes?: {
    strength: number
    speed: number
    endurance: number
    technique: number
    chin: number
    power: number
  }
  earnings?: number
  ranking?: number
  nextFight?: string
}

interface Event {
  id: string
  name: string
  date: string
  venue: string
  city: string
  status: string
  purse?: number
  mainEvent?: boolean
}

export default function SportsManagerPage() {
  const [fighters, setFighters] = useState<Fighter[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const fightersResponse = await fetch('/api/fighters').catch(() => null)
      const eventsResponse = await fetch('/api/events').catch(() => null)

      if (fightersResponse?.ok) {
        const fightersData = await fightersResponse.json()
        setFighters(fightersData.data || [])
      } else {
        // Enhanced mock data with detailed attributes
        setFighters([
          {
            id: '1',
            name: 'Mike "Thunder" Johnson',
            age: 28,
            nationality: 'USA',
            weightClass: 'HEAVYWEIGHT',
            record: { wins: 15, losses: 2, draws: 1, kos: 12 },
            morale: 85,
            isActive: true,
            attributes: { strength: 92, speed: 78, endurance: 85, technique: 82, chin: 88, power: 95 },
            earnings: 2500000,
            ranking: 3,
            nextFight: 'Championship Night'
          },
          {
            id: '2', 
            name: 'Carlos "El Toro" Rodriguez',
            age: 26,
            nationality: 'Mexico',
            weightClass: 'MIDDLEWEIGHT',
            record: { wins: 12, losses: 1, draws: 0, kos: 8 },
            morale: 90,
            isActive: true,
            attributes: { strength: 85, speed: 90, endurance: 88, technique: 92, chin: 80, power: 87 },
            earnings: 1800000,
            ranking: 1,
            nextFight: 'Rising Stars Tournament'
          },
          {
            id: '3',
            name: 'Ahmed "The Hammer" Hassan',
            age: 24,
            nationality: 'Egypt',
            weightClass: 'WELTERWEIGHT', 
            record: { wins: 8, losses: 0, draws: 0, kos: 6 },
            morale: 95,
            isActive: true,
            attributes: { strength: 88, speed: 85, endurance: 82, technique: 90, chin: 85, power: 89 },
            earnings: 950000,
            ranking: 2,
            nextFight: 'Rising Stars Tournament'
          },
          {
            id: '4',
            name: 'Ivan "The Siberian" Volkov',
            age: 30,
            nationality: 'Russia',
            weightClass: 'LIGHT_HEAVYWEIGHT',
            record: { wins: 18, losses: 3, draws: 2, kos: 14 },
            morale: 78,
            isActive: true,
            attributes: { strength: 94, speed: 75, endurance: 90, technique: 85, chin: 92, power: 93 },
            earnings: 3200000,
            ranking: 4,
            nextFight: 'Championship Night'
          },
          {
            id: '5',
            name: 'Maria "Lightning" Santos',
            age: 25,
            nationality: 'Brazil',
            weightClass: 'FEATHERWEIGHT',
            record: { wins: 14, losses: 1, draws: 0, kos: 7 },
            morale: 88,
            isActive: true,
            attributes: { strength: 80, speed: 95, endurance: 85, technique: 88, chin: 82, power: 78 },
            earnings: 1200000,
            ranking: 1,
            nextFight: 'Rising Stars Tournament'
          }
        ])
      }

      if (eventsResponse?.ok) {
        const eventsData = await eventsResponse.json()
        setEvents(eventsData.data || [])
      } else {
        setEvents([
          {
            id: '1',
            name: 'Championship Night',
            date: '2024-02-15',
            venue: 'Madison Square Garden',
            city: 'New York',
            status: 'SCHEDULED',
            purse: 10000000,
            mainEvent: true
          },
          {
            id: '2',
            name: 'Rising Stars Tournament',
            date: '2024-03-01',
            venue: 'MGM Grand',
            city: 'Las Vegas',
            status: 'SCHEDULED',
            purse: 5000000,
            mainEvent: false
          },
          {
            id: '3',
            name: 'International Showdown',
            date: '2024-03-15',
            venue: 'O2 Arena',
            city: 'London',
            status: 'SCHEDULED',
            purse: 8000000,
            mainEvent: true
          }
        ])
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredFighters = fighters.filter(fighter =>
    fighter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fighter.nationality.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getWeightClassColor = (weightClass: string) => {
    const colors = {
      'HEAVYWEIGHT': 'bg-red-100 text-red-800 border-red-200',
      'LIGHT_HEAVYWEIGHT': 'bg-orange-100 text-orange-800 border-orange-200',
      'MIDDLEWEIGHT': 'bg-blue-100 text-blue-800 border-blue-200',
      'WELTERWEIGHT': 'bg-green-100 text-green-800 border-green-200',
      'LIGHTWEIGHT': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'FEATHERWEIGHT': 'bg-purple-100 text-purple-800 border-purple-200',
    }
    return colors[weightClass as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200'
  }

  const getMoraleColor = (morale: number) => {
    if (morale >= 90) return 'text-green-600'
    if (morale >= 80) return 'text-blue-600'
    if (morale >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getRankingBadge = (ranking: number) => {
    if (ranking === 1) return '🥇'
    if (ranking === 2) return '🥈' 
    if (ranking === 3) return '🥉'
    return `#${ranking}`
  }

  const getAttributeColor = (value: number) => {
    if (value >= 90) return 'bg-green-500'
    if (value >= 80) return 'bg-blue-500'
    if (value >= 70) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const simulateFight = async (fighterId: string) => {
    const fighter = fighters.find(f => f.id === fighterId)
    if (!fighter) return

    // Simple simulation logic
    const winChance = (fighter.morale + (fighter.attributes?.technique || 75)) / 2
    const isWin = Math.random() * 100 < winChance

    const updatedRecord = { ...fighter.record }
    if (isWin) {
      updatedRecord.wins += 1
      if (Math.random() < 0.4) updatedRecord.kos += 1
    } else {
      updatedRecord.losses += 1
    }

    const updatedFighter = {
      ...fighter,
      record: updatedRecord,
      morale: Math.min(100, fighter.morale + (isWin ? 5 : -3)),
      earnings: (fighter.earnings || 0) + (isWin ? 500000 : 200000)
    }

    setFighters(prev => prev.map(f => f.id === fighterId ? updatedFighter : f))
    
    alert(`${fighter.name} ${isWin ? 'WON' : 'LOST'} the fight! ${isWin && updatedRecord.kos > fighter.record.kos ? '(KO Victory!)' : ''}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white text-xl flex items-center gap-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          Loading Sports Manager...
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 flex items-center gap-3">
            <Trophy className="h-12 w-12 text-yellow-400" />
            Elite Sports Manager
          </h1>
          <p className="text-slate-300 text-lg">Build champions, manage careers, dominate the ring</p>
        </div>

        {/* Enhanced Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 border-0 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Active Fighters</p>
                  <p className="text-3xl font-bold">{fighters.filter(f => f.isActive).length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 border-0 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Total Earnings</p>
                  <p className="text-3xl font-bold">
                    {formatCurrency(fighters.reduce((sum, f) => sum + (f.earnings || 0), 0))}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 border-0 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Championship Wins</p>
                  <p className="text-3xl font-bold">
                    {fighters.reduce((sum, f) => sum + f.record.wins, 0)}
                  </p>
                </div>
                <Award className="h-8 w-8 text-yellow-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 border-0 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Upcoming Events</p>
                  <p className="text-3xl font-bold">{events.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="fighters" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="fighters" className="text-lg">Fighter Roster</TabsTrigger>
            <TabsTrigger value="events" className="text-lg">Events & Tournaments</TabsTrigger>
            <TabsTrigger value="analytics" className="text-lg">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="fighters" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Users className="h-6 w-6" />
                    Elite Fighter Roster
                  </CardTitle>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Sign New Fighter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search fighters by name or nationality..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 text-lg py-3"
                    />
                  </div>
                </div>

                <div className="grid gap-6">
                  {filteredFighters.map((fighter) => (
                    <Card key={fighter.id} className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <Avatar className="h-16 w-16">
                              <AvatarFallback className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                {fighter.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-xl font-bold">{fighter.name}</h3>
                                <span className="text-2xl">{getRankingBadge(fighter.ranking || 99)}</span>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                <span className="flex items-center gap-1">
                                  <User className="h-4 w-4" />
                                  {fighter.nationality} • Age {fighter.age}
                                </span>
                                <Badge className={getWeightClassColor(fighter.weightClass)}>
                                  {fighter.weightClass.replace('_', ' ')}
                                </Badge>
                                <span className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4" />
                                  {formatCurrency(fighter.earnings || 0)}
                                </span>
                              </div>
                              
                              {/* Fighter Attributes */}
                              {fighter.attributes && (
                                <div className="grid grid-cols-3 gap-4 mb-4">
                                  <div>
                                    <div className="flex items-center justify-between text-xs mb-1">
                                      <span className="flex items-center gap-1">
                                        <Zap className="h-3 w-3" /> Power
                                      </span>
                                      <span>{fighter.attributes.power}</span>
                                    </div>
                                    <Progress 
                                      value={fighter.attributes.power} 
                                      className="h-2"
                                    />
                                  </div>
                                  <div>
                                    <div className="flex items-center justify-between text-xs mb-1">
                                      <span className="flex items-center gap-1">
                                        <TrendingUp className="h-3 w-3" /> Speed
                                      </span>
                                      <span>{fighter.attributes.speed}</span>
                                    </div>
                                    <Progress 
                                      value={fighter.attributes.speed} 
                                      className="h-2"
                                    />
                                  </div>
                                  <div>
                                    <div className="flex items-center justify-between text-xs mb-1">
                                      <span className="flex items-center gap-1">
                                        <Shield className="h-3 w-3" /> Defense
                                      </span>
                                      <span>{fighter.attributes.technique}</span>
                                    </div>
                                    <Progress 
                                      value={fighter.attributes.technique} 
                                      className="h-2"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="text-right space-y-3">
                            <div>
                              <p className="text-2xl font-bold text-green-600">
                                {fighter.record.wins}-{fighter.record.losses}-{fighter.record.draws}
                              </p>
                              <p className="text-sm text-gray-600">{fighter.record.kos} KOs</p>
                            </div>
                            <div>
                              <p className={`text-lg font-semibold ${getMoraleColor(fighter.morale)}`}>
                                {fighter.morale}% Morale
                              </p>
                              <Progress value={fighter.morale} className="w-20 h-2" />
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                onClick={() => setSelectedFighter(fighter)}
                                variant="outline"
                              >
                                View Details
                              </Button>
                              <Button 
                                size="sm" 
                                onClick={() => simulateFight(fighter.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Quick Fight
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Calendar className="h-6 w-6" />
                    Championship Events
                  </CardTitle>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Event
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {events.map((event) => (
                    <Card key={event.id} className={`hover:shadow-lg transition-shadow ${event.mainEvent ? 'border-l-4 border-l-yellow-500 bg-gradient-to-r from-yellow-50 to-white' : ''}`}>
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold">{event.name}</h3>
                              {event.mainEvent && (
                                <Badge className="bg-yellow-500 text-white">
                                  <Star className="h-3 w-3 mr-1" />
                                  Main Event
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-6 text-gray-600 mb-3">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {new Date(event.date).toLocaleDateString('en-US', { 
                                  weekday: 'long', 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </span>
                              <span>{event.venue}, {event.city}</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <Badge variant={event.status === 'SCHEDULED' ? 'default' : 'secondary'}>
                                {event.status}
                              </Badge>
                              {event.purse && (
                                <span className="flex items-center gap-1 text-green-600 font-semibold">
                                  <DollarSign className="h-4 w-4" />
                                  {formatCurrency(event.purse)} Prize Pool
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              Manage Event
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Win Rate</span>
                      <span className="font-bold text-green-600">
                        {Math.round((fighters.reduce((sum, f) => sum + f.record.wins, 0) / 
                        fighters.reduce((sum, f) => sum + f.record.wins + f.record.losses, 0)) * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>KO Rate</span>
                      <span className="font-bold text-red-600">
                        {Math.round((fighters.reduce((sum, f) => sum + f.record.kos, 0) / 
                        fighters.reduce((sum, f) => sum + f.record.wins, 0)) * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average Morale</span>
                      <span className="font-bold text-blue-600">
                        {Math.round(fighters.reduce((sum, f) => sum + f.morale, 0) / fighters.length)}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Top Performers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {fighters
                      .sort((a, b) => (b.record.wins / Math.max(1, b.record.wins + b.record.losses)) - 
                                     (a.record.wins / Math.max(1, a.record.wins + a.record.losses)))
                      .slice(0, 3)
                      .map((fighter, index) => (
                        <div key={fighter.id} className="flex items-center gap-3">
                          <span className="text-2xl">{getRankingBadge(index + 1)}</span>
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {fighter.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-semibold text-sm">{fighter.name}</p>
                            <p className="text-xs text-gray-600">
                              {fighter.record.wins}-{fighter.record.losses}-{fighter.record.draws}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}