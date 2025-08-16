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
    const { fighterA, fighterB, settings, roundNumber, userId, fightId } = await request.json()

    if (!fighterA || !fighterB || !settings || !roundNumber || !userId) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      )
    }

    // Initialize fight simulation engine
    const fightEngine = new FightSimulationEngine()
    
    // Create a temporary fight simulation for this round
    const tempFight = {
      id: fightId || `temp_${Date.now()}`,
      fighterA,
      fighterB,
      settings,
      currentRound: roundNumber,
      roundTime: 0,
      status: "in-progress" as const,
      roundResults: [],
      statistics: fightEngine['initializeFightStatistics'](fighterA.id, fighterB.id),
      crowdExcitement: 50,
      commentary: []
    }
    
    // Set the current fight temporarily
    ;(fightEngine as any).currentFight = tempFight
    
    // Simulate the specific round
    const roundResult = await fightEngine['simulateRound'](roundNumber)
    
    // Save round data if fightId is provided
    if (fightId) {
      const { error: roundError } = await supabase
        .from('round_by_round')
        .insert({
          fight_id: fightId,
          round_number: roundNumber,
          boxer_a_score: roundResult.fighterAScore,
          boxer_b_score: roundResult.fighterBScore,
          boxer_a_punches_thrown: roundResult.fighterAPunches.total.thrown,
          boxer_a_punches_landed: roundResult.fighterAPunches.total.landed,
          boxer_b_punches_thrown: roundResult.fighterBPunches.total.thrown,
          boxer_b_punches_landed: roundResult.fighterBPunches.total.landed,
          knockdowns: roundResult.knockdowns,
          highlights: roundResult.highlights,
          corner_advice_a: roundResult.cornerAdvice.fighterA,
          corner_advice_b: roundResult.cornerAdvice.fighterB,
          strategy_changes: roundResult.strategyChanges
        })

      if (roundError) {
        console.error('Error saving round data:', roundError)
      }
    }

    return NextResponse.json({
      success: true,
      roundNumber,
      roundResult,
      fighterConditions: fightEngine.getFighterConditions()
    })

  } catch (error) {
    console.error('Round simulation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fightId = searchParams.get('fightId')
    const roundNumber = searchParams.get('roundNumber')

    if (!fightId || !roundNumber) {
      return NextResponse.json(
        { error: 'Fight ID and round number required' },
        { status: 400 }
      )
    }

    // Get specific round data
    const { data: round, error } = await supabase
      .from('round_by_round')
      .select('*')
      .eq('fight_id', fightId)
      .eq('round_number', parseInt(roundNumber))
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Round not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ round })

  } catch (error) {
    console.error('Error fetching round:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
