import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { EnhancedIntegratedFightService } from '@/lib/game/combat/EnhancedIntegratedFightService'
import type { ScoutingParams } from '@/lib/game/combat/scouting-&-recruitment-engine/types'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { currentFighters, scoutingParams, userId } = await request.json()

    // Validate input
    if (!currentFighters || !scoutingParams || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: currentFighters, scoutingParams, userId' },
        { status: 400 }
      )
    }

    // Initialize enhanced service
    const enhancedService = new EnhancedIntegratedFightService()

    // Scout for new fighters
    const scoutingResult = await enhancedService.scoutForNewFighters(
      currentFighters,
      scoutingParams,
      userId
    )

    // Save scouting results to database
    const { data: savedScouting, error: scoutingError } = await supabase
      .from('scouting_results')
      .insert({
        user_id: userId,
        scouting_params: scoutingParams,
        discovered_prospects: scoutingResult.prospects,
        scouting_kpis: scoutingResult.scoutingKPIs,
        trip_summary: `Scouting trip to ${scoutingParams.location} for ${scoutingParams.sport.name}`,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (scoutingError) {
      console.error('Error saving scouting results:', scoutingError)
    }

    return NextResponse.json({
      success: true,
      scoutingId: savedScouting?.id,
      scoutingResult
    })

  } catch (error) {
    console.error('Error in fighter scouting:', error)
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
    const scoutingId = searchParams.get('scoutingId')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      )
    }

    let query = supabase
      .from('scouting_results')
      .select('*')
      .eq('user_id', userId)

    if (scoutingId) {
      query = query.eq('id', scoutingId)
    }

    const { data: scoutingResults, error: scoutingError } = await query
      .order('created_at', { ascending: false })

    if (scoutingError) {
      return NextResponse.json(
        { error: 'Failed to fetch scouting results' },
        { status: 500 }
      )
    }

    return NextResponse.json({ scoutingResults })

  } catch (error) {
    console.error('Error fetching scouting results:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
