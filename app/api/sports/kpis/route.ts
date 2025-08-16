import { NextRequest, NextResponse } from 'next/server'
import { MultiSportExpansionEngine } from '@/lib/game/combat/multi-sport-expansion-engine/MultiSportExpansionEngine'
import { CROSS_SPORT_OPPORTUNITIES } from '@/lib/game/combat/multi-sport-expansion-engine/constants'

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

    // Initialize multi-sport expansion engine
    const expansionEngine = new MultiSportExpansionEngine()

    // Get multi-sport KPIs
    const kpis = expansionEngine.calculateMultiSportKPIs()

    // Get cross-sport opportunities
    const opportunities = expansionEngine.getCrossSportOpportunities()

    // Get available DLC packages
    const dlcPackages = expansionEngine.getAvailableDLCPackages()

    // Get installed sports
    const installedSports = expansionEngine.getInstalledSports()

    return NextResponse.json({
      success: true,
      kpis,
      opportunities,
      dlcPackages,
      installedSports
    })

  } catch (error) {
    console.error('Error fetching multi-sport data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
