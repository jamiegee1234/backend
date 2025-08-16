import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import type { FightReport } from '@/lib/game/combat/FightSimulationTypes'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fightId = searchParams.get('fightId')
    const userId = searchParams.get('userId')

    if (!fightId || !userId) {
      return NextResponse.json(
        { error: 'Fight ID and user ID required' },
        { status: 400 }
      )
    }

    // Get fight data with all related information
    const { data: fight, error: fightError } = await supabase
      .from('fight_results')
      .select(`
        *,
        round_by_round(*),
        punch_stats(*)
      `)
      .eq('id', fightId)
      .eq('user_id', userId)
      .single()

    if (fightError || !fight) {
      return NextResponse.json(
        { error: 'Fight not found' },
        { status: 404 }
      )
    }

    // Generate comprehensive fight report
    const fightReport = await generateFightReport(fight)

    return NextResponse.json({ fightReport })

  } catch (error) {
    console.error('Error generating fight report:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function generateFightReport(fight: any): Promise<FightReport> {
  const rounds = fight.round_by_round || []
  const punchStats = fight.punch_stats || []
  
  // Calculate key statistics
  const totalRounds = rounds.length
  const totalFightTime = fight.total_fight_time || 0
  
  // Analyze rounds won
  let roundsWonA = 0
  let roundsWonB = 0
  
  rounds.forEach((round: any) => {
    if (round.boxer_a_score > round.boxer_b_score) {
      roundsWonA++
    } else if (round.boxer_b_score > round.boxer_a_score) {
      roundsWonB++
    }
  })

  // Calculate total damage
  const totalDamageA = rounds.reduce((sum: number, round: any) => sum + round.boxer_a_score, 0)
  const totalDamageB = rounds.reduce((sum: number, round: any) => sum + round.boxer_b_score, 0)

  // Analyze punch statistics
  const fighterAPunches = analyzePunchStats(punchStats, fight.boxer_a_id)
  const fighterBPunches = analyzePunchStats(punchStats, fight.boxer_b_id)

  // Find key moments
  const keyMoments = findKeyMoments(rounds)

  // Generate analysis
  const analysis = generateAnalysis(rounds, fighterAPunches, fighterBPunches, fight)

  // Generate recommendations
  const recommendations = generateRecommendations(rounds, fighterAPunches, fighterBPunches)

  return {
    fightId: fight.id,
    summary: generateSummary(fight, rounds, totalDamageA, totalDamageB),
    keyMoments,
    statistics: {
      totalPunches: {
        [fight.boxer_a_id]: fighterAPunches,
        [fight.boxer_b_id]: fighterBPunches
      },
      roundsWon: {
        [fight.boxer_a_id]: roundsWonA,
        [fight.boxer_b_id]: roundsWonB
      },
      totalDamage: {
        [fight.boxer_a_id]: totalDamageA,
        [fight.boxer_b_id]: totalDamageB
      },
      staminaLoss: {
        [fight.boxer_a_id]: calculateStaminaLoss(rounds, fight.boxer_a_id),
        [fight.boxer_b_id]: calculateStaminaLoss(rounds, fight.boxer_b_id)
      },
      accuracy: {
        [fight.boxer_a_id]: fighterAPunches.accuracy,
        [fight.boxer_b_id]: fighterBPunches.accuracy
      },
      powerRating: {
        [fight.boxer_a_id]: calculatePowerRating(fighterAPunches),
        [fight.boxer_b_id]: calculatePowerRating(fighterBPunches)
      },
      defenseRating: {
        [fight.boxer_a_id]: calculateDefenseRating(rounds, fight.boxer_a_id, totalDamageB),
        [fight.boxer_b_id]: calculateDefenseRating(rounds, fight.boxer_b_id, totalDamageA)
      },
      crowdExcitement: fight.crowd_excitement_score || 50
    },
    analysis,
    recommendations
  }
}

function analyzePunchStats(punchStats: any[], fighterId: string) {
  const fighterStats = punchStats.filter((stat: any) => stat.boxer_id === fighterId)
  
  const jabs = { thrown: 0, landed: 0, damage: 0 }
  const hooks = { thrown: 0, landed: 0, damage: 0 }
  const uppercuts = { thrown: 0, landed: 0, damage: 0 }
  const bodyShots = { thrown: 0, landed: 0, damage: 0 }
  const powerShots = { thrown: 0, landed: 0, damage: 0 }
  
  fighterStats.forEach((stat: any) => {
    const stats = {
      thrown: stat.total_thrown,
      landed: stat.total_landed,
      damage: stat.total_damage
    }
    
    switch (stat.punch_type) {
      case 'jabs':
        Object.assign(jabs, stats)
        break
      case 'hooks':
        Object.assign(hooks, stats)
        break
      case 'uppercuts':
        Object.assign(uppercuts, stats)
        break
      case 'bodyShots':
        Object.assign(bodyShots, stats)
        break
      case 'powerShots':
        Object.assign(powerShots, stats)
        break
    }
  })
  
  const total = {
    thrown: jabs.thrown + hooks.thrown + uppercuts.thrown + bodyShots.thrown + powerShots.thrown,
    landed: jabs.landed + hooks.landed + uppercuts.landed + bodyShots.landed + powerShots.landed,
    damage: jabs.damage + hooks.damage + uppercuts.damage + bodyShots.damage + powerShots.damage
  }
  
  return {
    jabs,
    hooks,
    uppercuts,
    bodyShots,
    powerShots,
    total,
    accuracy: total.thrown > 0 ? (total.landed / total.thrown) * 100 : 0
  }
}

function findKeyMoments(rounds: any[]): string[] {
  const keyMoments: string[] = []
  
  rounds.forEach((round: any) => {
    // Check for knockdowns
    if (round.knockdowns && round.knockdowns.length > 0) {
      round.knockdowns.forEach((knockdown: any) => {
        keyMoments.push(`Round ${round.round_number}: ${knockdown.severity} knockdown`)
      })
    }
    
    // Check for high-scoring rounds
    if (round.boxer_a_score > 20 || round.boxer_b_score > 20) {
      keyMoments.push(`Round ${round.round_number}: High-action round with scores ${round.boxer_a_score}-${round.boxer_b_score}`)
    }
    
    // Check for highlights
    if (round.highlights && round.highlights.length > 0) {
      round.highlights.forEach((highlight: string) => {
        keyMoments.push(`Round ${round.round_number}: ${highlight}`)
      })
    }
  })
  
  return keyMoments
}

function generateAnalysis(rounds: any[], fighterAPunches: any, fighterBPunches: any, fight: any) {
  const analysis = {
    fighterAStrengths: [] as string[],
    fighterAWeaknesses: [] as string[],
    fighterBStrengths: [] as string[],
    fighterBWeaknesses: [] as string[],
    turningPoint: '',
    crowdReaction: ''
  }
  
  // Analyze fighter A
  if (fighterAPunches.accuracy > 60) {
    analysis.fighterAStrengths.push('High accuracy')
  }
  if (fighterAPunches.powerShots.damage > 50) {
    analysis.fighterAStrengths.push('Power punching')
  }
  if (fighterAPunches.total.thrown > 100) {
    analysis.fighterAStrengths.push('High volume')
  }
  
  if (fighterAPunches.accuracy < 40) {
    analysis.fighterAWeaknesses.push('Low accuracy')
  }
  if (fighterAPunches.total.landed < 30) {
    analysis.fighterAWeaknesses.push('Difficulty landing shots')
  }
  
  // Analyze fighter B
  if (fighterBPunches.accuracy > 60) {
    analysis.fighterBStrengths.push('High accuracy')
  }
  if (fighterBPunches.powerShots.damage > 50) {
    analysis.fighterBStrengths.push('Power punching')
  }
  if (fighterBPunches.total.thrown > 100) {
    analysis.fighterBStrengths.push('High volume')
  }
  
  if (fighterBPunches.accuracy < 40) {
    analysis.fighterBWeaknesses.push('Low accuracy')
  }
  if (fighterBPunches.total.landed < 30) {
    analysis.fighterBWeaknesses.push('Difficulty landing shots')
  }
  
  // Find turning point
  const midPoint = Math.ceil(rounds.length / 2)
  if (rounds.length > 2) {
    const earlyRounds = rounds.slice(0, midPoint)
    const lateRounds = rounds.slice(midPoint)
    
    const earlyScoreA = earlyRounds.reduce((sum: number, r: any) => sum + r.boxer_a_score, 0)
    const earlyScoreB = earlyRounds.reduce((sum: number, r: any) => sum + r.boxer_b_score, 0)
    const lateScoreA = lateRounds.reduce((sum: number, r: any) => sum + r.boxer_a_score, 0)
    const lateScoreB = lateRounds.reduce((sum: number, r: any) => sum + r.boxer_b_score, 0)
    
    if (earlyScoreA > earlyScoreB && lateScoreB > lateScoreA) {
      analysis.turningPoint = `Fighter B turned the tide after round ${midPoint}`
    } else if (earlyScoreB > earlyScoreA && lateScoreA > lateScoreB) {
      analysis.turningPoint = `Fighter A turned the tide after round ${midPoint}`
    } else {
      analysis.turningPoint = 'Fight remained competitive throughout'
    }
  }
  
  // Crowd reaction
  if (fight.crowd_excitement_score > 80) {
    analysis.crowdReaction = 'Crowd was highly entertained'
  } else if (fight.crowd_excitement_score > 60) {
    analysis.crowdReaction = 'Crowd enjoyed the action'
  } else {
    analysis.crowdReaction = 'Crowd was somewhat disappointed'
  }
  
  return analysis
}

function generateRecommendations(rounds: any[], fighterAPunches: any, fighterBPunches: any): string[] {
  const recommendations: string[] = []
  
  // General recommendations based on fight patterns
  if (rounds.length > 6) {
    recommendations.push('Consider shorter fights for better pacing')
  }
  
  if (fighterAPunches.accuracy < 40 && fighterBPunches.accuracy < 40) {
    recommendations.push('Both fighters need to improve accuracy')
  }
  
  if (fighterAPunches.total.thrown < 50 || fighterBPunches.total.thrown < 50) {
    recommendations.push('Increase punch output for more exciting fights')
  }
  
  // Specific fighter recommendations
  if (fighterAPunches.powerShots.damage < 30) {
    recommendations.push('Fighter A should focus on power punching')
  }
  
  if (fighterBPunches.bodyShots.landed < 10) {
    recommendations.push('Fighter B should target the body more')
  }
  
  return recommendations
}

function generateSummary(fight: any, rounds: any[], totalDamageA: number, totalDamageB: number): string {
  const winner = fight.winner_id === fight.boxer_a_id ? 'Fighter A' : 'Fighter B'
  const result = fight.result
  const totalRounds = rounds.length
  
  return `${winner} won by ${result} in ${totalRounds} rounds. Total damage: Fighter A (${totalDamageA}), Fighter B (${totalDamageB}). Crowd excitement: ${fight.crowd_excitement_score}/100.`
}

function calculateStaminaLoss(rounds: any[], fighterId: string): number {
  // Estimate stamina loss based on rounds fought and damage taken
  const fighterRounds = rounds.filter((round: any) => {
    const score = fighterId === 'fighterA' ? round.boxer_a_score : round.boxer_b_score
    return score > 0
  })
  
  return Math.min(100, fighterRounds.length * 15)
}

function calculatePowerRating(punchStats: any): number {
  if (punchStats.total.landed === 0) return 0
  return punchStats.total.damage / punchStats.total.landed
}

function calculateDefenseRating(rounds: any[], fighterId: string, damageTaken: number): number {
  // Higher defense rating means less damage taken
  const maxPossibleDamage = rounds.length * 50 // Assume max 50 damage per round
  return Math.max(0, 100 - (damageTaken / maxPossibleDamage) * 100)
}
