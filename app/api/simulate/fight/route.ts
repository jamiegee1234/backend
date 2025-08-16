import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { FightSimulationEngine } from '@/lib/game/combat/FightSimulationEngine'
import type { Fighter, FightSettings } from '@/lib/game/combat/FightSimulationTypes'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { fighterA, fighterB, settings, userId } = await request.json()

    if (!fighterA || !fighterB || !settings || !userId) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      )
    }

    // Initialize fight simulation engine
    const fightEngine = new FightSimulationEngine()
    
    // Simulate the fight
    const fightResult = await fightEngine.simulateFight(fighterA, fighterB, settings)
    
    // Save fight results to database
    const { data: fightData, error: fightError } = await supabase
      .from('fight_results')
      .insert({
        user_id: userId,
        match_id: fightResult.id,
        boxer_a_id: fighterA.id,
        boxer_b_id: fighterB.id,
        weight_class: settings.weightClass,
        rounds_scheduled: settings.rounds,
        rounds_completed: fightResult.roundResults.length,
        winner_id: fightResult.winner,
        result: fightResult.result,
        crowd_excitement_score: fightResult.statistics.crowdExcitement,
        total_fight_time: fightResult.roundResults.length * settings.roundTime
      })
      .select()
      .single()

    if (fightError) {
      console.error('Error saving fight results:', fightError)
      return NextResponse.json(
        { error: 'Failed to save fight results' },
        { status: 500 }
      )
    }

    // Save round-by-round data
    for (const round of fightResult.roundResults) {
      const { error: roundError } = await supabase
        .from('round_by_round')
        .insert({
          fight_id: fightData.id,
          round_number: round.round,
          boxer_a_score: round.fighterAScore,
          boxer_b_score: round.fighterBScore,
          boxer_a_punches_thrown: round.fighterAPunches.total.thrown,
          boxer_a_punches_landed: round.fighterAPunches.total.landed,
          boxer_b_punches_thrown: round.fighterBPunches.total.thrown,
          boxer_b_punches_landed: round.fighterBPunches.total.landed,
          knockdowns: round.knockdowns,
          highlights: round.highlights,
          corner_advice_a: round.cornerAdvice.fighterA,
          corner_advice_b: round.cornerAdvice.fighterB,
          strategy_changes: round.strategyChanges
        })

      if (roundError) {
        console.error('Error saving round data:', roundError)
      }
    }

    // Save punch statistics
    for (const [fighterId, punchStats] of Object.entries(fightResult.statistics.totalPunches)) {
      const fighterName = fighterId === fighterA.id ? fighterA.name : fighterB.name
      
      for (const [punchType, stats] of Object.entries(punchStats)) {
        if (punchType === 'total' || punchType === 'accuracy') continue
        
        const { error: punchError } = await supabase
          .from('punch_stats')
          .insert({
            fight_id: fightData.id,
            boxer_id: fighterId,
            punch_type: punchType,
            total_thrown: stats.thrown,
            total_landed: stats.landed,
            total_damage: stats.damage,
            accuracy_percentage: stats.thrown > 0 ? (stats.landed / stats.thrown) * 100 : 0,
            power_rating: stats.thrown > 0 ? stats.damage / stats.thrown : 0
          })

        if (punchError) {
          console.error('Error saving punch stats:', punchError)
        }
      }
    }

    return NextResponse.json({
      success: true,
      fightId: fightResult.id,
      result: fightResult.result,
      winner: fightResult.winner,
      statistics: fightResult.statistics,
      roundResults: fightResult.roundResults
    })

  } catch (error) {
    console.error('Fight simulation error:', error)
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

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID required' },
        { status: 400 }
      )
    }

    if (fightId) {
      // Get specific fight
      const { data: fight, error } = await supabase
        .from('fight_results')
        .select(`
          *,
          round_by_round(*),
          punch_stats(*)
        `)
        .eq('id', fightId)
        .eq('user_id', userId)
        .single()

      if (error) {
        return NextResponse.json(
          { error: 'Fight not found' },
          { status: 404 }
        )
      }

      return NextResponse.json({ fight })
    } else {
      // Get all fights for user
      const { data: fights, error } = await supabase
        .from('fight_results')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) {
        return NextResponse.json(
          { error: 'Failed to fetch fights' },
          { status: 500 }
        )
      }

      return NextResponse.json({ fights })
    }

  } catch (error) {
    console.error('Error fetching fights:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
