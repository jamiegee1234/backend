'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calendar, 
  Users, 
  Bell, 
  TrendingUp, 
  Trophy, 
  Activity,
  MapPin,
  Clock,
  AlertTriangle
} from 'lucide-react'
import { FighterCard } from './FighterCard'
import { UpcomingFightCountdown } from './UpcomingFightCountdown'
import { NotificationsPanel } from './NotificationsPanel'
import { MediaBuzzScore } from './MediaBuzzScore'
import { StableOverview } from './StableOverview'

interface BoxingManagerDashboardProps {
  // Add props as needed
}

export function BoxingManagerDashboard({}: BoxingManagerDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Top Navigation Bar */}
      <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-white">🥊 Boxing Manager</h1>
            <Badge variant="secondary" className="bg-emerald-600/20 text-emerald-400 border-emerald-600/30">
              Career Mode
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </Button>
            <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
            <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
              <Users className="w-4 h-4 mr-2" />
              Stable
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar Navigation */}
        <div className="w-64 bg-slate-800/30 border-r border-slate-700/50 min-h-screen">
          <nav className="p-4 space-y-2">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700/50"
              onClick={() => setActiveTab('overview')}
            >
              <Activity className="w-4 h-4 mr-3" />
              Overview
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700/50"
              onClick={() => setActiveTab('fighters')}
            >
              <Users className="w-4 h-4 mr-3" />
              Fighters
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700/50"
              onClick={() => setActiveTab('events')}
            >
              <Trophy className="w-4 h-4 mr-3" />
              Events
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700/50"
              onClick={() => setActiveTab('rankings')}
            >
              <TrendingUp className="w-4 h-4 mr-3" />
              Rankings
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700/50"
              onClick={() => setActiveTab('inbox')}
            >
              <Bell className="w-4 h-4 mr-3" />
              Inbox
            </Button>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsContent value="overview" className="space-y-6">
              {/* Upcoming Fight Countdown */}
              <UpcomingFightCountdown />
              
              {/* Main Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Stable Overview */}
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      Stable Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <StableOverview />
                  </CardContent>
                </Card>

                {/* Media Buzz Score */}
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Media Buzz
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <MediaBuzzScore />
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Book Bout
                    </Button>
                    <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                      Schedule Media
                    </Button>
                    <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                      Review Contracts
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Notifications Panel */}
              <NotificationsPanel />
            </TabsContent>

            <TabsContent value="fighters" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Fighter Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Fighter cards will be rendered here */}
                    <div className="text-slate-400 text-center py-8">
                      Fighter profiles will be displayed here
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="events" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Event Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate-400 text-center py-8">
                    Event scheduling and management will be displayed here
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rankings" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">World Rankings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate-400 text-center py-8">
                    World rankings and title picture will be displayed here
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inbox" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Inbox</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate-400 text-center py-8">
                    Messages, offers, and notifications will be displayed here
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
