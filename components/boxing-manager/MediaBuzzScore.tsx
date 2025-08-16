'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { TrendingUp, TrendingDown, Activity, Users, Eye } from 'lucide-react'

interface MediaBuzzScoreProps {
  buzzScore?: number
  mediaCoverage?: string
  publicSentiment?: 'positive' | 'neutral' | 'negative'
  trendingTopics?: string[]
}

export function MediaBuzzScore({ 
  buzzScore = 78, 
  mediaCoverage = 'High',
  publicSentiment = 'positive',
  trendingTopics = []
}: MediaBuzzScorePropsProps) {
  // Mock trending topics
  const mockTrendingTopics = [
    'AJ vs Wilder rematch confirmed',
    'Tyson comeback rumors',
    'Mayweather exhibition tour',
    'Pacquiao retirement speculation'
  ]

  const topics = trendingTopics.length > 0 ? trendingTopics : mockTrendingTopics

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'negative': return 'bg-red-600/20 text-red-400 border-red-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '📈'
      case 'negative': return '📉'
      default: return '➡️'
    }
  }

  const getBuzzLevel = (score: number) => {
    if (score >= 80) return { level: 'Viral', color: 'text-purple-400', bg: 'bg-purple-600/20' }
    if (score >= 60) return { level: 'High', color: 'text-green-400', bg: 'bg-green-600/20' }
    if (score >= 40) return { level: 'Medium', color: 'text-yellow-400', bg: 'bg-yellow-600/20' }
    return { level: 'Low', color: 'text-red-400', bg: 'bg-red-600/20' }
  }

  const buzzLevel = getBuzzLevel(buzzScore)

  return (
    <div className="space-y-4">
      {/* Main Buzz Score */}
      <div className="text-center">
        <div className="text-3xl font-bold text-white mb-2">{buzzScore}</div>
        <div className={`text-sm font-medium ${buzzLevel.color}`}>
          {buzzLevel.level} Buzz Level
        </div>
        <Progress value={buzzScore} className="h-2 bg-slate-700 mt-2" />
      </div>

      {/* Media Coverage & Sentiment */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-white">{mediaCoverage}</div>
          <div className="text-xs text-slate-400">Media Coverage</div>
        </div>
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-white flex items-center justify-center">
            <span className="mr-1">{getSentimentIcon(publicSentiment)}</span>
            {publicSentiment.charAt(0).toUpperCase() + publicSentiment.slice(1)}
          </div>
          <div className="text-xs text-slate-400">Public Sentiment</div>
        </div>
      </div>

      {/* Trending Topics */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-white flex items-center">
          <TrendingUp className="w-4 h-4 mr-2 text-emerald-400" />
          Trending Topics
        </h4>
        <div className="space-y-2">
          {topics.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-slate-700/20 rounded-lg border border-slate-700/30">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500">#{index + 1}</span>
                <span className="text-sm text-slate-300">{topic}</span>
              </div>
              <Badge variant="outline" className="border-emerald-600/30 text-emerald-400 text-xs">
                Trending
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Social Media Metrics */}
      <div className="bg-slate-700/20 rounded-lg p-3 border border-slate-700/30">
        <h4 className="text-sm font-medium text-white mb-3">Social Media Impact</h4>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-lg font-semibold text-white">2.4M</div>
            <div className="text-xs text-slate-400">Impressions</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-white">156K</div>
            <div className="text-xs text-slate-400">Engagements</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-white">89%</div>
            <div className="text-xs text-slate-400">Positive</div>
          </div>
        </div>
      </div>

      {/* Recent Media Events */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-white">Recent Media Events</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2 p-2 bg-slate-700/20 rounded-lg border border-slate-700/30">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span className="text-sm text-slate-300">Press conference scheduled for Dec 10</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-700/20 rounded-lg border border-slate-700/30">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-sm text-slate-300">ESPN interview confirmed</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-700/20 rounded-lg border border-slate-700/30">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="text-sm text-slate-300">Social media campaign launched</span>
          </div>
        </div>
      </div>
    </div>
  )
}
