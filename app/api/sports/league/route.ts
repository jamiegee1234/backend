import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { MultiSportExpansionEngine } from '@/lib/game/combat/multi-sport-expansion-engine/MultiSportExpansionEngine'
import type { LeagueCreationRequest } from '@/lib/game/combat/multi-sport-expansion-engine/types'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { name, sportId, country, level, seasonType, maxTeams, promotionRelegation, userId } = await request.json()

    // Validate input
    if (!name || !sportId || !country || !level || !seasonType || !maxTeams || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: name, sportId, country, level, seasonType, maxTeams, userId' },
        { status: 400 }
      )
    }

    // Initialize multi-sport expansion engine
    const expansionEngine = new MultiSportExpansionEngine()

    // Create the league
    const newLeague = await expansionEngine.createLeague({
      name,
      sportId,
      country,
      level,
      seasonType,
      maxTeams,
      promotionRelegation,
      userId
    })

    // Save league data to database
    const { data: leagueData, error: leagueError } = await supabase
      .from('organizations')
      .insert({
        id: newLeague.id,
        name: newLeague.name,
        sport_id: newLeague.sportId,
        organization_type: 'league',
        country: newLeague.country,
        region: newLeague.region,
        founded_date: new Date().toISOString().split('T')[0],
        headquarters: `${newLeague.country}`,
        is_major: newLeague.level === 'elite',
        recognition_level: newLeague.level,
        prestige_level: newLeague.level === 'elite' ? 90 : newLeague.level === 'professional' ? 75 : newLeague.level === 'semi_pro' ? 60 : 40,
        annual_revenue: 0,
        member_count: 0,
        logo_url: newLeague.logoUrl,
        description: `${newLeague.name} - ${newLeague.level} level league`,
        social_media: {},
        created_at: newLeague.createdAt,
        updated_at: newLeague.updatedAt
      })
      .select()
      .single()

    if (leagueError) {
      console.error('Error saving league data:', leagueError)
      return NextResponse.json(
        { error: 'Failed to save league data' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      leagueId: leagueData.id,
      newLeague
    })

  } catch (error) {
    console.error('Error creating league:', error)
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
    const sportId = searchParams.get('sportId')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      )
    }

    let query = supabase
      .from('organizations')
      .select('*')
      .eq('organization_type', 'league')

    if (sportId) {
      query = query.eq('sport_id', sportId)
    }

    const { data: leagues, error: leaguesError } = await query
      .order('created_at', { ascending: false })

    if (leaguesError) {
      return NextResponse.json(
        { error: 'Failed to fetch leagues' },
        { status: 500 }
      )
    }

    return NextResponse.json({ leagues })

  } catch (error) {
    console.error('Error fetching leagues:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
