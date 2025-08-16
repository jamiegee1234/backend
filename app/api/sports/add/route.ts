import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { MultiSportExpansionEngine } from '@/lib/game/combat/multi-sport-expansion-engine/MultiSportExpansionEngine'
import type { SportInstallationRequest } from '@/lib/game/combat/multi-sport-expansion-engine/types'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { sportCode, userId, installOptions } = await request.json()

    // Validate input
    if (!sportCode || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: sportCode, userId' },
        { status: 400 }
      )
    }

    // Initialize multi-sport expansion engine
    const expansionEngine = new MultiSportExpansionEngine()

    // Install the sport
    const installedSport = await expansionEngine.installSport({
      sportCode,
      userId,
      installOptions
    })

    // Save sport data to database
    const { data: sportData, error: sportError } = await supabase
      .from('sports')
      .insert({
        id: installedSport.id,
        name: installedSport.name,
        code: installedSport.code,
        display_name: installedSport.displayName,
        description: installedSport.description,
        is_core_sport: installedSport.isCoreSport,
        is_dlc_sport: installedSport.isDlcSport,
        dlc_package: installedSport.dlcPackage,
        dlc_version: installedSport.dlcVersion,
        dlc_price: installedSport.dlcPrice,
        is_enabled: installedSport.isEnabled,
        is_installed: installedSport.isInstalled,
        installation_date: installedSport.installationDate,
        last_updated: installedSport.lastUpdated,
        max_players_per_team: installedSport.maxPlayersPerTeam,
        season_structure: installedSport.seasonStructure,
        ranking_system: installedSport.rankingSystem,
        rules_and_regulations: installedSport.rulesAndRegulations,
        tab_configuration: installedSport.tabConfiguration,
        color_scheme: installedSport.colorScheme,
        icon_url: installedSport.iconUrl,
        created_at: installedSport.createdAt,
        updated_at: installedSport.updatedAt
      })
      .select()
      .single()

    if (sportError) {
      console.error('Error saving sport data:', sportError)
      return NextResponse.json(
        { error: 'Failed to save sport data' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      sportId: sportData.id,
      installedSport
    })

  } catch (error) {
    console.error('Error installing sport:', error)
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

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      )
    }

    // Fetch installed sports from database
    const { data: sports, error: sportsError } = await supabase
      .from('sports')
      .select('*')
      .eq('is_installed', true)
      .order('created_at', { ascending: false })

    if (sportsError) {
      return NextResponse.json(
        { error: 'Failed to fetch sports' },
        { status: 500 }
      )
    }

    return NextResponse.json({ sports })

  } catch (error) {
    console.error('Error fetching sports:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
