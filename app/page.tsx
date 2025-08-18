"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Trophy, Calendar, Users, Plus, Search } from "lucide-react"

interface Fighter {
  id: string
  name: string
  age: number
  nationality: string
  weightClass: string
  record: { wins: number; losses: number; draws: number; kos: number }
  morale: number
  isActive: boolean
}

interface Event {
  id: string
  name: string
  date: string
  venue: string
  city: string
  status: string
}

export default function SportsManagerPage() {
  const [fighters, setFighters] = useState<Fighter[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    // Load initial data
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // Try to fetch from backend, fall back to mock data
      const fightersResponse = await fetch('/api/fighters').catch(() => null)
      const eventsResponse = await fetch('/api/events').catch(() => null)

      if (fightersResponse?.ok) {
        const fightersData = await fightersResponse.json()
        setFighters(fightersData.data || [])
      } else {
        // Mock data for development
        setFighters([
          {
            id: '1',
            name: 'Mike "Thunder" Johnson',
            age: 28,
            nationality: 'USA',
            weightClass: 'HEAVYWEIGHT',
            record: { wins: 15, losses: 2, draws: 1, kos: 12 },
            morale: 85,
            isActive: true
          },
          {
            id: '2', 
            name: 'Carlos "El Toro" Rodriguez',
            age: 26,
            nationality: 'Mexico',
            weightClass: 'MIDDLEWEIGHT',
            record: { wins: 12, losses: 1, draws: 0, kos: 8 },
            morale: 90,
            isActive: true
          },
          {
            id: '3',
            name: 'Ahmed "The Hammer" Hassan',
            age: 24,
            nationality: 'Egypt',
            weightClass: 'WELTERWEIGHT', 
            record: { wins: 8, losses: 0, draws: 0, kos: 6 },
            morale: 95,
            isActive: true
          }
        ])
      }

      if (eventsResponse?.ok) {
        const eventsData = await eventsResponse.json()
        setEvents(eventsData.data || [])
      } else {
        // Mock events
        setEvents([
          {
            id: '1',
            name: 'Championship Night',
            date: '2024-02-15',
            venue: 'Madison Square Garden',
            city: 'New York',
            status: 'SCHEDULED'
          },
          {
            id: '2',
            name: 'Rising Stars Tournament',
            date: '2024-03-01',
            venue: 'MGM Grand',
            city: 'Las Vegas',
            status: 'SCHEDULED'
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
      'HEAVYWEIGHT': 'bg-red-100 text-red-800',
      'MIDDLEWEIGHT': 'bg-blue-100 text-blue-800',
      'WELTERWEIGHT': 'bg-green-100 text-green-800',
      'LIGHTWEIGHT': 'bg-yellow-100 text-yellow-800',
    }
    return colors[weightClass as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getMoraleColor = (morale: number) => {
    if (morale >= 80) return 'text-green-600'
    if (morale >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white text-xl">Loading Sports Manager...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Sports Manager</h1>
          <p className="text-slate-300">Manage your fighters and build a championship team</p>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Fighters</p>
                  <p className="text-2xl font-bold text-gray-900">{fighters.filter(f => f.isActive).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                  <p className="text-2xl font-bold text-gray-900">{events.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Trophy className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Wins</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {fighters.reduce((sum, f) => sum + f.record.wins, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <User className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Morale</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round(fighters.reduce((sum, f) => sum + f.morale, 0) / fighters.length)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="fighters" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="fighters">Fighters</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="fighters" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Fighter Roster</CardTitle>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Fighter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search fighters..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredFighters.map((fighter) => (
                    <div key={fighter.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarFallback>{fighter.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{fighter.name}</h3>
                          <p className="text-sm text-gray-600">{fighter.nationality} • Age {fighter.age}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <Badge className={getWeightClassColor(fighter.weightClass)}>
                          {fighter.weightClass}
                        </Badge>
                        <div className="text-right">
                          <p className="font-semibold">
                            {fighter.record.wins}-{fighter.record.losses}-{fighter.record.draws}
                          </p>
                          <p className="text-sm text-gray-600">{fighter.record.kos} KOs</p>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${getMoraleColor(fighter.morale)}`}>
                            {fighter.morale}%
                          </p>
                          <p className="text-sm text-gray-600">Morale</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Upcoming Events</CardTitle>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Event
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg">{event.name}</h3>
                          <p className="text-gray-600">{event.venue}, {event.city}</p>
                          <p className="text-sm text-gray-500">{new Date(event.date).toLocaleDateString()}</p>
                        </div>
                        <Badge variant={event.status === 'SCHEDULED' ? 'default' : 'secondary'}>
                          {event.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}