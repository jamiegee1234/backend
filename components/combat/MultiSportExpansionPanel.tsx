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
import { Separator } from '@/components/ui/separator'
import { 
  Trophy, 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Globe, 
  Plus,
  Download,
  Trash2,
  Settings,
  BarChart3
} from 'lucide-react'

import type {
  Sport,
  League,
  Team,
  Athlete,
  CrossSportEvent,
  MultiSportKPIs,
  CrossSportOpportunity
} from '@/lib/game/combat/multi-sport-expansion-engine/types'
import {
  AVAILABLE_SPORTS,
  LEAGUE_LEVELS,
  SEASON_TYPES,
  COUNTRIES,
  CITIES,
  DLC_PACKAGES
} from '@/lib/game/combat/multi-sport-expansion-engine/constants'

interface MultiSportExpansionPanelProps {
  userId: string
}

export default function MultiSportExpansionPanel({ userId }: MultiSportExpansionPanelProps) {
  const [installedSports, setInstalledSports] = useState<Sport[]>([])
  const [leagues, setLeagues] = useState<League[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [athletes, setAthletes] = useState<Athlete[]>([])
  const [crossSportEvents, setCrossSportEvents] = useState<CrossSportEvent[]>([])
  const [kpis, setKpis] = useState<MultiSportKPIs | null>(null)
  const [opportunities, setOpportunities] = useState<CrossSportOpportunity[]>([])
  const [dlcPackages, setDlcPackages] = useState<typeof DLC_PACKAGES | null>(null)
  
  const [isLoading, setIsLoading] = useState(false)
  const [selectedSport, setSelectedSport] = useState<string>('')
  const [selectedLeague, setSelectedLeague] = useState<string>('')

  // Form states
  const [newLeagueForm, setNewLeagueForm] = useState({
    name: '',
    country: '',
    level: 'professional' as const,
    seasonType: 'annual' as const,
    maxTeams: 20,
    promotionRelegation: false
  })

  const [newEventForm, setNewEventForm] = useState({
    name: '',
    description: '',
    eventType: 'exhibition' as const,
    startDate: '',
    endDate: ''
  })

  useEffect(() => {
    fetchMultiSportData()
  }, [userId])

  const fetchMultiSportData = async () => {
    try {
      setIsLoading(true)
      
      // Fetch KPIs and opportunities
      const kpisResponse = await fetch(`/api/sports/kpis?userId=${userId}`)
      if (kpisResponse.ok) {
        const data = await kpisResponse.json()
        setKpis(data.kpis)
        setOpportunities(data.opportunities)
        setDlcPackages(data.dlcPackages)
        setInstalledSports(data.installedSports)
      }

      // Fetch leagues
      const leaguesResponse = await fetch(`/api/sports/league?userId=${userId}`)
      if (leaguesResponse.ok) {
        const data = await leaguesResponse.json()
        setLeagues(data.leagues)
      }

    } catch (error) {
      console.error('Error fetching multi-sport data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const installSport = async (sportCode: string) => {
    try {
      setIsLoading(true)
      
      const response = await fetch('/api/sports/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sportCode,
          userId,
          installOptions: {
            includeSampleData: true,
            includeHistoricalData: false
          }
        })
      })

      if (response.ok) {
        await fetchMultiSportData()
      } else {
        console.error('Failed to install sport')
      }
    } catch (error) {
      console.error('Error installing sport:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const createLeague = async () => {
    if (!selectedSport || !newLeagueForm.name || !newLeagueForm.country) return

    try {
      setIsLoading(true)
      
      const response = await fetch('/api/sports/league', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newLeagueForm,
          sportId: selectedSport,
          userId
        })
      })

      if (response.ok) {
        await fetchMultiSportData()
        setNewLeagueForm({
          name: '',
          country: '',
          level: 'professional',
          seasonType: 'annual',
          maxTeams: 20,
          promotionRelegation: false
        })
      } else {
        console.error('Failed to create league')
      }
    } catch (error) {
      console.error('Error creating league:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const createCrossSportEvent = async () => {
    if (!newEventForm.name || !newEventForm.description || !newEventForm.startDate || !newEventForm.endDate) return

    try {
      setIsLoading(true)
      
      const response = await fetch('/api/sports/cross-sport', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newEventForm,
          sports: installedSports.map(s => s.id),
          teams: [],
          athletes: [],
          venueId: 'default_venue',
          userId
        })
      })

      if (response.ok) {
        await fetchMultiSportData()
        setNewEventForm({
          name: '',
          description: '',
          eventType: 'exhibition',
          startDate: '',
          endDate: ''
        })
      } else {
        console.error('Failed to create cross-sport event')
      }
    } catch (error) {
      console.error('Error creating cross-sport event:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const uninstallSport = async (sportCode: string) => {
    if (!confirm(`Are you sure you want to uninstall ${sportCode}? This will remove all related data.`)) return

    try {
      setIsLoading(true)
      
      // This would need to be implemented in the API
      console.log('Uninstalling sport:', sportCode)
      await fetchMultiSportData()
    } catch (error) {
      console.error('Error uninstalling sport:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getSportIcon = (sportCode: string) => {
    switch (sportCode) {
      case 'boxing': return '🥊'
      case 'mma': return '🥋'
      case 'football': return '⚽'
      case 'basketball': return '🏀'
      case 'tennis': return '🎾'
      case 'rugby': return '🏉'
      default: return '🏆'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-orange-100 text-orange-800'
      case 'expert': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading Multi-Sport Expansion Engine...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Multi-Sport Expansion Engine</h1>
          <p className="text-gray-600">Manage multiple sports, leagues, and cross-sport opportunities</p>
        </div>
        <Badge variant="outline" className="text-sm">
          {installedSports.length} Sports Installed
        </Badge>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sports">Sports</TabsTrigger>
          <TabsTrigger value="leagues">Leagues</TabsTrigger>
          <TabsTrigger value="events">Cross-Sport Events</TabsTrigger>
          <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {kpis && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Sports</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpis.totalSports}</div>
                  <p className="text-xs text-muted-foreground">
                    {kpis.activeSports} active, {kpis.dlcSportsInstalled} DLC
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Cross-Sport Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${kpis.totalCrossSportRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    +${kpis.expansionRevenue.toLocaleString()} from expansion
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">System Integration</CardTitle>
                  <Settings className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpis.unifiedManagementScore}%</div>
                  <Progress value={kpis.unifiedManagementScore} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Athlete Crossover</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpis.multiSportAthletes}</div>
                  <p className="text-xs text-muted-foreground">
                    Value: ${kpis.athleteCrossoverValue.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Recent Cross-Sport Events</CardTitle>
              <CardDescription>Latest multi-sport activities and revenue</CardDescription>
            </CardHeader>
            <CardContent>
              {crossSportEvents.length > 0 ? (
                <div className="space-y-4">
                  {crossSportEvents.slice(0, 5).map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{event.name}</h4>
                        <p className="text-sm text-gray-600">{event.description}</p>
                        <div className="flex gap-2 mt-1">
                          <Badge variant="outline">{event.eventType}</Badge>
                          <Badge variant="secondary">{event.sports.length} sports</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${event.totalRevenue.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">
                          {new Date(event.startDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No cross-sport events yet</p>
                  <p className="text-sm">Create your first multi-sport event to get started</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sports Tab */}
        <TabsContent value="sports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Available Sports</CardTitle>
              <CardDescription>Install new sports and manage existing ones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(AVAILABLE_SPORTS).map(([key, sport]) => {
                  const isInstalled = installedSports.some(s => s.code === sport.code)
                  const dlcPackage = DLC_PACKAGES[`${sport.code.toUpperCase()}_PACKAGE` as keyof typeof DLC_PACKAGES]
                  
                  return (
                    <Card key={sport.code} className={`${isInstalled ? 'border-green-200 bg-green-50' : ''}`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="text-2xl">{getSportIcon(sport.code)}</div>
                          {isInstalled && <Badge className="bg-green-100 text-green-800">Installed</Badge>}
                        </div>
                        <CardTitle className="text-lg">{sport.displayName}</CardTitle>
                        <CardDescription>{sport.maxPlayersPerTeam} player{sport.maxPlayersPerTeam > 1 ? 's' : ''} per team</CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        {dlcPackage && (
                          <div className="mb-3">
                            <div className="text-sm font-medium text-gray-700">{dlcPackage.name}</div>
                            <div className="text-lg font-bold text-green-600">${dlcPackage.price}</div>
                            <div className="text-xs text-gray-600 mt-1">
                              {dlcPackage.features.slice(0, 2).join(', ')}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex gap-2">
                          {!isInstalled ? (
                            <Button 
                              onClick={() => installSport(sport.code)}
                              disabled={isLoading}
                              className="flex-1"
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Install
                            </Button>
                          ) : (
                            <>
                              <Button variant="outline" className="flex-1">
                                <Settings className="h-4 w-4 mr-2" />
                                Configure
                              </Button>
                              {!sport.isCoreSport && (
                                <Button 
                                  variant="destructive" 
                                  size="sm"
                                  onClick={() => uninstallSport(sport.code)}
                                  disabled={isLoading}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leagues Tab */}
        <TabsContent value="leagues" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New League</CardTitle>
              <CardDescription>Set up a new league for any installed sport</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sport">Sport</Label>
                  <Select value={selectedSport} onValueChange={setSelectedSport}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a sport" />
                    </SelectTrigger>
                    <SelectContent>
                      {installedSports.map((sport) => (
                        <SelectItem key={sport.id} value={sport.id}>
                          {getSportIcon(sport.code)} {sport.displayName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="name">League Name</Label>
                  <Input
                    id="name"
                    value={newLeagueForm.name}
                    onChange={(e) => setNewLeagueForm({ ...newLeagueForm, name: e.target.value })}
                    placeholder="Enter league name"
                  />
                </div>

                <div>
                  <Label htmlFor="country">Country</Label>
                  <Select value={newLeagueForm.country} onValueChange={(value) => setNewLeagueForm({ ...newLeagueForm, country: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRIES.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="level">Level</Label>
                  <Select value={newLeagueForm.level} onValueChange={(value: any) => setNewLeagueForm({ ...newLeagueForm, level: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(LEAGUE_LEVELS).map(([key, value]) => (
                        <SelectItem key={value} value={value}>
                          {key.charAt(0) + key.slice(1).toLowerCase().replace('_', ' ')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="seasonType">Season Type</Label>
                  <Select value={newLeagueForm.seasonType} onValueChange={(value: any) => setNewLeagueForm({ ...newLeagueForm, seasonType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(SEASON_TYPES).map(([key, value]) => (
                        <SelectItem key={value} value={value}>
                          {key.charAt(0) + key.slice(1).toLowerCase()}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="maxTeams">Max Teams</Label>
                  <Input
                    id="maxTeams"
                    type="number"
                    value={newLeagueForm.maxTeams}
                    onChange={(e) => setNewLeagueForm({ ...newLeagueForm, maxTeams: parseInt(e.target.value) })}
                    min="2"
                    max="100"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 mt-4">
                <input
                  type="checkbox"
                  id="promotionRelegation"
                  checked={newLeagueForm.promotionRelegation}
                  onChange={(e) => setNewLeagueForm({ ...newLeagueForm, promotionRelegation: e.target.checked })}
                />
                <Label htmlFor="promotionRelegation">Enable promotion/relegation</Label>
              </div>

              <Button 
                onClick={createLeague}
                disabled={!selectedSport || !newLeagueForm.name || !newLeagueForm.country || isLoading}
                className="mt-4"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create League
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Existing Leagues</CardTitle>
              <CardDescription>Manage your current leagues and organizations</CardDescription>
            </CardHeader>
            <CardContent>
              {leagues.length > 0 ? (
                <div className="space-y-4">
                  {leagues.map((league) => (
                    <div key={league.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{league.name}</h4>
                        <p className="text-sm text-gray-600">
                          {league.country} • {league.level} • {league.seasonType}
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline">{league.maxTeams} teams</Badge>
                          {league.promotionRelegation && (
                            <Badge variant="secondary">Promotion/Relegation</Badge>
                          )}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4 mr-2" />
                        Manage
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Trophy className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No leagues created yet</p>
                  <p className="text-sm">Create your first league above</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cross-Sport Events Tab */}
        <TabsContent value="events" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create Cross-Sport Event</CardTitle>
              <CardDescription>Organize events that span multiple sports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="eventName">Event Name</Label>
                  <Input
                    id="eventName"
                    value={newEventForm.name}
                    onChange={(e) => setNewEventForm({ ...newEventForm, name: e.target.value })}
                    placeholder="Enter event name"
                  />
                </div>

                <div>
                  <Label htmlFor="eventType">Event Type</Label>
                  <Select value={newEventForm.eventType} onValueChange={(value: any) => setNewEventForm({ ...newEventForm, eventType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exhibition">Exhibition</SelectItem>
                      <SelectItem value="championship">Championship</SelectItem>
                      <SelectItem value="charity">Charity</SelectItem>
                      <SelectItem value="crossover">Crossover</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newEventForm.startDate}
                    onChange={(e) => setNewEventForm({ ...newEventForm, startDate: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={newEventForm.endDate}
                    onChange={(e) => setNewEventForm({ ...newEventForm, endDate: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newEventForm.description}
                    onChange={(e) => setNewEventForm({ ...newEventForm, description: e.target.value })}
                    placeholder="Describe your cross-sport event"
                  />
                </div>
              </div>

              <Button 
                onClick={createCrossSportEvent}
                disabled={!newEventForm.name || !newEventForm.description || !newEventForm.startDate || !newEventForm.endDate || isLoading}
                className="mt-4"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Event
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Opportunities Tab */}
        <TabsContent value="opportunities" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cross-Sport Opportunities</CardTitle>
              <CardDescription>Discover ways to expand your multi-sport empire</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {opportunities.map((opportunity) => (
                  <Card key={opportunity.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                        <Badge className={getDifficultyColor(opportunity.difficulty)}>
                          {opportunity.difficulty}
                        </Badge>
                      </div>
                      <CardDescription>{opportunity.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Potential Revenue:</span>
                          <span className="font-medium text-green-600">
                            ${opportunity.potentialRevenue.toLocaleString()}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Duration:</span>
                          <span className="text-sm">{opportunity.estimatedDuration} days</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Risk Level:</span>
                          <Badge variant={opportunity.riskLevel === 'high' ? 'destructive' : opportunity.riskLevel === 'medium' ? 'default' : 'secondary'}>
                            {opportunity.riskLevel}
                          </Badge>
                        </div>

                        <div>
                          <div className="text-sm text-gray-600 mb-2">Requirements:</div>
                          <div className="space-y-1">
                            {opportunity.requirements.map((req, index) => (
                              <div key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                {req}
                              </div>
                            ))}
                          </div>
                        </div>

                        <Button className="w-full" variant="outline">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Pursue Opportunity
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
