'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Clock, MapPin, Users, Trophy } from 'lucide-react'

interface UpcomingFight {
  id: string
  date: Date
  fighterA: {
    name: string
    record: string
    weightClass: string
  }
  fighterB: {
    name: string
    record: string
    weightClass: string
  }
  venue: string
  title: string
  rounds: number
}

interface UpcomingFightCountdownProps {
  upcomingFight?: UpcomingFight
}

export function UpcomingFightCountdown({ upcomingFight }: UpcomingFightCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  // Mock data for demonstration
  const mockFight: UpcomingFight = {
    id: '1',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    fighterA: {
      name: 'Anthony "AJ" Johnson',
      record: '24-3-0 (18 KOs)',
      weightClass: 'Heavyweight'
    },
    fighterB: {
      name: 'Deontay "Bronze Bomber" Wilder',
      record: '42-2-1 (41 KOs)',
      weightClass: 'Heavyweight'
    },
    venue: 'T-Mobile Arena, Las Vegas',
    title: 'WBC Heavyweight Championship',
    rounds: 12
  }

  const fight = upcomingFight || mockFight

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = fight.date.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [fight.date])

  const getProgressPercentage = () => {
    const totalTime = 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
    const elapsed = totalTime - (fight.date.getTime() - Date.now())
    return Math.max(0, Math.min(100, (elapsed / totalTime) * 100))
  }

  return (
    <Card className="bg-gradient-to-r from-red-900/20 to-red-800/20 border-red-700/50">
      <CardHeader>
        <CardTitle className="text-white flex items-center justify-between">
          <span className="flex items-center">
            <Clock className="w-5 h-5 mr-2 text-red-400" />
            Next Fight Countdown
          </span>
          <Badge variant="destructive" className="bg-red-600/20 text-red-400 border-red-600/30">
            {fight.title}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Countdown Timer */}
        <div className="grid grid-cols-4 gap-4 text-center">
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">{timeLeft.days}</div>
            <div className="text-xs text-slate-400">Days</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">{timeLeft.hours}</div>
            <div className="text-xs text-slate-400">Hours</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">{timeLeft.minutes}</div>
            <div className="text-xs text-slate-400">Minutes</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
            <div className="text-2xl font-bold text-white">{timeLeft.seconds}</div>
            <div className="text-xs text-slate-400">Seconds</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Fight Week Progress</span>
            <span>{Math.round(getProgressPercentage())}%</span>
          </div>
          <Progress value={getProgressPercentage()} className="h-2 bg-slate-700" />
        </div>

        {/* Fight Details */}
        <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Main Event</span>
            </div>
            <Badge variant="outline" className="border-slate-600 text-slate-300">
              {fight.rounds} Rounds
            </Badge>
          </div>

          {/* Fighter Matchup */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="font-semibold text-white">{fight.fighterA.name}</div>
              <div className="text-sm text-slate-400">{fight.fighterA.record}</div>
              <div className="text-xs text-slate-500">{fight.fighterA.weightClass}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-slate-400">VS</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-white">{fight.fighterB.name}</div>
              <div className="text-sm text-slate-400">{fight.fighterB.record}</div>
              <div className="text-xs text-slate-500">{fight.fighterB.weightClass}</div>
            </div>
          </div>

          {/* Venue Info */}
          <div className="flex items-center justify-center mt-3 text-sm text-slate-400">
            <MapPin className="w-4 h-4 mr-1" />
            {fight.venue}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button className="flex-1 bg-red-600 hover:bg-red-700">
            View Fight Details
          </Button>
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
            Edit Fight
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
