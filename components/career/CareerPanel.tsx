"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { Star, TrendingUp, Users, Music, Camera, MessageSquare, Trophy, Clock } from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { GameState } from "@/lib/game/types/GameTypes"

interface CareerPanelProps {
  gameEngine: GameEngine
  gameState: GameState
}

export function CareerPanel({ gameEngine, gameState }: CareerPanelProps) {
  const [careerManager] = useState(() => gameEngine.getCareerManager())
  const [fame, setFame] = useState(0)
  const [fameLevel, setFameLevel] = useState<string>('unknown')
  const [followers, setFollowers] = useState(100)
  const [opportunities, setOpportunities] = useState<any[]>([])
  const [careerEvents, setCareerEvents] = useState<any[]>([])
  const [socialPosts, setSocialPosts] = useState<any[]>([])
  const [newPostContent, setNewPostContent] = useState('')
  const [selectedPostType, setSelectedPostType] = useState('music_snippet')

  useEffect(() => {
    // Initialize career data
    setFame(careerManager.getFame())
    setFameLevel(careerManager.getFameLevel())
    setFollowers(careerManager.getFollowers())
    setOpportunities(careerManager.getActiveOpportunities())
    setCareerEvents(careerManager.getCareerEvents())
    setSocialPosts(careerManager.getSocialMediaPosts())

    // Listen for career events
    const handleFameChange = (data: any) => {
      setFame(data.fame)
      setFameLevel(data.level)
    }

    const handleOpportunityUpdate = () => {
      setOpportunities(careerManager.getActiveOpportunities())
    }

    const handleCareerEvent = () => {
      setCareerEvents(careerManager.getCareerEvents())
    }

    const handleSocialPost = () => {
      setSocialPosts(careerManager.getSocialMediaPosts())
      setFollowers(careerManager.getFollowers())
    }

    careerManager.on('fameChanged', handleFameChange)
    careerManager.on('opportunityCompleted', handleOpportunityUpdate)
    careerManager.on('opportunityUnlocked', handleOpportunityUpdate)
    careerManager.on('careerEvent', handleCareerEvent)
    careerManager.on('socialMediaPost', handleSocialPost)

    return () => {
      careerManager.off('fameChanged', handleFameChange)
      careerManager.off('opportunityCompleted', handleOpportunityUpdate)
      careerManager.off('opportunityUnlocked', handleOpportunityUpdate)
      careerManager.off('careerEvent', handleCareerEvent)
      careerManager.off('socialMediaPost', handleSocialPost)
    }
  }, [careerManager])

  const handleAcceptOpportunity = (opportunityId: string) => {
    const success = careerManager.acceptOpportunity(opportunityId)
    if (success) {
      setOpportunities(careerManager.getActiveOpportunities())
    }
  }

  const handleCreatePost = () => {
    if (newPostContent.trim()) {
      careerManager.createSocialMediaPost(newPostContent, selectedPostType)
      setNewPostContent('')
    }
  }

  const getFameLevelColor = (level: string) => {
    const colors = {
      unknown: 'bg-gray-500',
      local: 'bg-green-500',
      regional: 'bg-blue-500',
      national: 'bg-purple-500',
      international: 'bg-gold-500'
    }
    return colors[level as keyof typeof colors] || 'bg-gray-500'
  }

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      hard: 'bg-orange-100 text-orange-800',
      expert: 'bg-red-100 text-red-800'
    }
    return colors[difficulty as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const formatTimeRemaining = (deadline: number) => {
    const now = Date.now()
    const remaining = deadline - now
    const days = Math.floor(remaining / (24 * 60 * 60 * 1000))
    const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
    
    if (days > 0) {
      return `${days}d ${hours}h`
    } else if (hours > 0) {
      return `${hours}h`
    } else {
      return 'Expires soon'
    }
  }

  return (
    <div className="space-y-6">
      {/* Fame Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Star className="w-5 h-5" />
              Fame Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge className={`${getFameLevelColor(fameLevel)} text-white`}>
                  {fameLevel.toUpperCase()}
                </Badge>
                <span className="text-white font-bold">{fame}</span>
              </div>
              <Progress value={(fame % 100)} className="h-2" />
              <p className="text-slate-400 text-sm">
                {fame < 50 ? 'Nobody knows you yet' :
                 fame < 200 ? 'Getting recognized locally' :
                 fame < 500 ? 'Regional recognition' :
                 fame < 1000 ? 'National attention' :
                 'International superstar!'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="w-5 h-5" />
              Social Media
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Followers</span>
                <span className="text-white font-bold">{followers.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm">
                  +{Math.floor(followers * 0.05)} this week
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-white font-bold">
                {careerEvents.filter(e => e.type === 'success').length}
              </div>
              <p className="text-slate-400 text-sm">Career milestones reached</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Career Tabs */}
      <Tabs defaultValue="opportunities" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-800">
          <TabsTrigger value="opportunities" className="text-white">Opportunities</TabsTrigger>
          <TabsTrigger value="social" className="text-white">Social Media</TabsTrigger>
          <TabsTrigger value="events" className="text-white">Career Events</TabsTrigger>
          <TabsTrigger value="analytics" className="text-white">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="opportunities" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Available Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  {opportunities.filter(op => op.available).map((opportunity) => (
                    <Card key={opportunity.id} className="bg-slate-800 border-slate-600">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-white font-semibold">{opportunity.title}</h3>
                              <p className="text-slate-300 text-sm">{opportunity.description}</p>
                            </div>
                            <Badge className={getDifficultyColor(opportunity.difficulty)}>
                              {opportunity.difficulty}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400" />
                              <span className="text-slate-300">+{opportunity.rewards.fame || 0} Fame</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-green-400">$</span>
                              <span className="text-slate-300">{opportunity.rewards.gold || 0}</span>
                            </div>
                            {opportunity.deadline && (
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4 text-orange-400" />
                                <span className="text-slate-300">{formatTimeRemaining(opportunity.deadline)}</span>
                              </div>
                            )}
                          </div>

                          {opportunity.requirements && (
                            <div className="text-xs text-slate-400">
                              Requirements: {Object.entries(opportunity.requirements).map(([key, value]) => 
                                `${key}: ${value}`
                              ).join(', ')}
                            </div>
                          )}

                          <Button 
                            onClick={() => handleAcceptOpportunity(opportunity.id)}
                            className="w-full"
                            variant="outline"
                          >
                            Accept Opportunity
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {opportunities.filter(op => op.available).length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-slate-400">No opportunities available right now.</p>
                      <p className="text-slate-500 text-sm">Keep building your fame to unlock more!</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Create New Post</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={selectedPostType === 'music_snippet' ? 'default' : 'outline'}
                  onClick={() => setSelectedPostType('music_snippet')}
                >
                  <Music className="w-4 h-4 mr-1" />
                  Music
                </Button>
                <Button
                  size="sm"
                  variant={selectedPostType === 'behind_scenes' ? 'default' : 'outline'}
                  onClick={() => setSelectedPostType('behind_scenes')}
                >
                  <Camera className="w-4 h-4 mr-1" />
                  Behind Scenes
                </Button>
                <Button
                  size="sm"
                  variant={selectedPostType === 'personal' ? 'default' : 'outline'}
                  onClick={() => setSelectedPostType('personal')}
                >
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Personal
                </Button>
              </div>
              
              <Textarea
                placeholder="What's happening in your music career?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white"
              />
              
              <Button onClick={handleCreatePost} disabled={!newPostContent.trim()}>
                Post to Social Media
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  {socialPosts.map((post) => (
                    <Card key={post.id} className="bg-slate-800 border-slate-600">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {post.type.replace('_', ' ')}
                            </Badge>
                            <span className="text-slate-400 text-xs">
                              {new Date(post.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-white">{post.content}</p>
                          <div className="flex items-center gap-4 text-sm text-slate-400">
                            <span>❤️ {post.engagement}</span>
                            <span>Sentiment: {(post.sentiment * 100).toFixed(0)}%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Career Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  {careerEvents.map((event) => (
                    <Card key={event.id} className="bg-slate-800 border-slate-600">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            event.type === 'success' ? 'bg-green-400' :
                            event.type === 'failure' ? 'bg-red-400' :
                            event.type === 'scandal' ? 'bg-orange-400' :
                            'bg-blue-400'
                          }`} />
                          <div className="flex-1">
                            <h4 className="text-white font-medium">{event.title}</h4>
                            <p className="text-slate-300 text-sm">{event.description}</p>
                            <span className="text-slate-400 text-xs">
                              {new Date(event.timestamp).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {careerEvents.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-slate-400">Your career story starts here!</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>\
