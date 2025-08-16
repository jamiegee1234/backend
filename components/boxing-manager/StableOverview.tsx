'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Users, Activity, AlertTriangle, TrendingUp, Heart } from 'lucide-react'

interface Fighter {
  id: string
  name: string
  weightClass: string
  record: string
  status: 'active' | 'injured' | 'training' | 'resting'
  morale: number
  health: number
  nextFight?: string
}

interface StableOverviewProps {
  fighters?: Fighter[]
}

export function StableOverview({ fighters }: StableOverviewProps) {
  // Mock data for demonstration
  const mockFighters: Fighter[] = [
    {
      id: '1',
      name: 'Anthony "AJ" Johnson',
      weightClass: 'Heavyweight',
      record: '24-3-0',
      status: 'active',
      morale: 85,
      health: 95,
      nextFight: 'Dec 15 vs Wilder'
    },
    {
      id: '2',
      name: 'Mike "Iron" Tyson',
      weightClass: 'Heavyweight',
      record: '50-6-0',
      status: 'training',
      morale: 92,
      health: 88,
      nextFight: 'Jan 20 vs Holyfield'
    },
    {
      id: '3',
      name: 'Floyd "Money" Mayweather',
      weightClass: 'Welterweight',
      record: '50-0-0',
      status: 'resting',
      morale: 78,
      health: 100,
      nextFight: undefined
    },
    {
      id: '4',
      name: 'Manny "Pac-Man" Pacquiao',
      weightClass: 'Welterweight',
      record: '62-8-2',
      status: 'injured',
      morale: 65,
      health: 72,
      nextFight: undefined
    }
  ]

  const stableFighters = fighters || mockFighters

  const stats = {
    total: stableFighters.length,
    active: stableFighters.filter(f => f.status === 'active').length,
    injured: stableFighters.filter(f => f.status === 'injured').length,
    training: stableFighters.filter(f => f.status === 'training').length,
    averageMorale: Math.round(stableFighters.reduce((sum, f) => sum + f.morale, 0) / stableFighters.length),
    averageHealth: Math.round(stableFighters.reduce((sum, f) => sum + f.health, 0) / stableFighters.length)
  }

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
    <div className="space-y-4">
      {/* Stable Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-white">{stats.total}</div>
          <div className="text-xs text-slate-400">Total Fighters</div>
        </div>
        <div className="bg-slate-700/30 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-white">{stats.active}</div>
          <div className="text-xs text-slate-400">Active</div>
        </div>
      </div>

      {/* Health & Morale Averages */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Average Morale</span>
          <span className="text-white font-medium">{stats.averageMorale}%</span>
        </div>
        <Progress value={stats.averageMorale} className="h-2 bg-slate-700" />
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Average Health</span>
          <span className="text-white font-medium">{stats.averageHealth}%</span>
        </div>
        <Progress value={stats.averageHealth} className="h-2 bg-slate-700" />
      </div>

      {/* Fighter Status Overview */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-white">Fighter Status</h4>
        <div className="space-y-2">
          {stableFighters.map((fighter) => (
            <div key={fighter.id} className="flex items-center justify-between p-2 bg-slate-700/20 rounded-lg border border-slate-700/30">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{getStatusIcon(fighter.status)}</span>
                <div>
                  <div className="text-sm font-medium text-white">{fighter.name}</div>
                  <div className="text-xs text-slate-400">{fighter.weightClass} • {fighter.record}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getStatusColor(fighter.status)}>
                  {fighter.status.charAt(0).toUpperCase() + fighter.status.slice(1)}
                </Badge>
                {fighter.nextFight && (
                  <Badge variant="outline" className="border-emerald-600/30 text-emerald-400 text-xs">
                    {fighter.nextFight}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      {stats.injured > 0 && (
        <div className="flex items-center space-x-2 p-2 bg-red-600/20 rounded-lg border border-red-600/30">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <span className="text-sm text-red-400">{stats.injured} fighter(s) injured</span>
        </div>
      )}

      {stats.averageMorale < 70 && (
        <div className="flex items-center space-x-2 p-2 bg-yellow-600/20 rounded-lg border border-yellow-600/30">
          <TrendingUp className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-yellow-400">Low stable morale - consider team building</span>
        </div>
      )}
    </div>
  )
}
