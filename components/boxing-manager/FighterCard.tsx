'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Users, Activity, Heart, TrendingUp } from 'lucide-react'

interface FighterCardProps {
  fighter: {
    id: string
    name: string
    nickname: string
    weightClass: string
    record: string
    status: 'active' | 'injured' | 'training' | 'resting'
    health: number
    morale: number
    nextFight?: string
  }
}

export function FighterCard({ fighter }: FighterCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-600/20 text-green-400 border-green-600/30'
      case 'training': return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
      case 'resting': return 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30'
      case 'injured': return 'bg-red-600/20 text-red-400 border-red-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return '🥊'
      case 'training': return '💪'
      case 'resting': return '😴'
      case 'injured': return '🏥'
      default: return '❓'
    }
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700/50 hover:bg-slate-700/50 transition-colors cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg text-white">{fighter.name}</CardTitle>
            <div className="text-sm text-slate-400">"{fighter.nickname}"</div>
          </div>
          <span className="text-2xl">{getStatusIcon(fighter.status)}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Weight Class</span>
          <span className="text-white font-medium">{fighter.weightClass}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Record</span>
          <span className="text-white font-medium">{fighter.record}</span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Health</span>
            <span className="text-white font-medium">{fighter.health}%</span>
          </div>
          <Progress value={fighter.health} className="h-2 bg-slate-700" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Morale</span>
            <span className="text-white font-medium">{fighter.morale}%</span>
          </div>
          <Progress value={fighter.morale} className="h-2 bg-slate-700" />
        </div>

        <div className="flex items-center justify-between">
          <Badge className={getStatusColor(fighter.status)}>
            {fighter.status.charAt(0).toUpperCase() + fighter.status.slice(1)}
          </Badge>
          {fighter.nextFight && (
            <Badge variant="outline" className="border-emerald-600/30 text-emerald-400 text-xs">
              {fighter.nextFight}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
