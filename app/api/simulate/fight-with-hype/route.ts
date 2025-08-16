import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { IntegratedFightService } from '@/lib/game/combat/IntegratedFightService'
import type { Fighter, FightSettings } from '@/lib/game/combat/FightSimulationTypes'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { fighterA, fighterB, settings, userId } = await request.json()

    // Validate input
    if (!fighterA || !fighterB || !settings || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: fighterA, fighterB, settings, userId' },
        { status: 400 }
      )
    }

    // Initialize integrated service
    const integratedService = new IntegratedFightService()

    // Simulate fight with hype
    const integratedResult = await integratedService.simulateFightWithHype(
      fighterA,
      fighterB,
      settings,
      userId
    )

    // Save fight data to database
    const { data: fightData, error: fightError } = await supabase
      .from('fight_results')
      .insert({
        user_id: userId,
        match_id: `fight_${Date.now()}`,
        boxer_a_id: fighterA.id,
        boxer_b_id: fighterB.id,
        weight_class: settings.weightClass,
        rounds_scheduled: settings.rounds,
        rounds_completed: integratedResult.fightSimulation.roundResults.length,
        winner_id: integratedResult.fightSimulation.winner,
        result: integratedResult.fightSimulation.result,
        crowd_excitement_score: integratedResult.fightSimulation.crowdExcitement,
        total_fight_time: integratedResult.fightSimulation.roundResults.length * settings.roundTime
      })
      .select()
      .single()

    if (fightError) {
      console.error('Error saving fight data:', fightError)
      return NextResponse.json(
        { error: 'Failed to save fight data' },
        { status: 500 }
      )
    }

    // Save round-by-round data
    const roundData = integratedResult.fightSimulation.roundResults.map((round, index) => ({
      fight_id: fightData.id,
      round_number: index + 1,
      boxer_a_score: round.fighterAScore,
      boxer_b_score: round.fighterBScore,
      boxer_a_punches_thrown: round.punchStats.fighterA.thrown,
      boxer_a_punches_landed: round.punchStats.fighterA.landed,
      boxer_b_punches_thrown: round.punchStats.fighterB.thrown,
      boxer_b_punches_landed: round.punchStats.fighterB.landed,
      knockdowns: round.knockdowns,
      highlights: round.highlights,
      corner_advice_a: round.cornerAdvice?.fighterA,
      corner_advice_b: round.cornerAdvice?.fighterB,
      strategy_changes: round.strategyChanges
    }))

    const { error: roundError } = await supabase
      .from('round_by_round')
      .insert(roundData)

    if (roundError) {
      console.error('Error saving round data:', roundError)
    }

    // Save punch statistics
    const punchStats = []
    if (integratedResult.fightSimulation.statistics.punchStats) {
      Object.entries(integratedResult.fightSimulation.statistics.punchStats).forEach(([fighterId, stats]) => {
        Object.entries(stats).forEach(([punchType, data]) => {
          punchStats.push({
            fight_id: fightData.id,
            boxer_id: fighterId,
            punch_type: punchType,
            total_thrown: data.thrown,
            total_landed: data.landed,
            total_damage: data.damage,
            accuracy_percentage: data.accuracy,
            power_rating: data.power
          })
        })
      })
    }

    if (punchStats.length > 0) {
      const { error: punchError } = await supabase
        .from('punch_stats')
        .insert(punchStats)

      if (punchError) {
        console.error('Error saving punch stats:', punchError)
      }
    }

    return NextResponse.json({
      success: true,
      fightId: fightData.id,
      integratedResult
    })

  } catch (error) {
    console.error('Error in integrated fight simulation:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const fightId = searchParams.get('fightId')

    if (!userId || !fightId) {
      return NextResponse.json(
        { error: 'Missing userId or fightId' },
        { status: 400 }
      )
    }

    // Fetch integrated fight data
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

    return NextResponse.json({ fight })

  } catch (error) {
    console.error('Error fetching integrated fight:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
