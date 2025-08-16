import { NextRequest, NextResponse } from 'next/server'
import { DreamWorldEngine } from '@/lib/game/combat/dream-world-engine/DreamWorldEngine'

// Initialize the Dream World Engine
const dreamWorldEngine = new DreamWorldEngine()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId parameter' },
        { status: 400 }
      )
    }

    // Initialize engine if not already done
    if (!dreamWorldEngine.isReady()) {
      await dreamWorldEngine.initialize()
    }

    // Get KPIs
    const kpis = dreamWorldEngine.calculateKPIs()
    
    // Get game state
    const gameState = dreamWorldEngine.getGameState()
    
    // Get event log
    const eventLog = dreamWorldEngine.getEventLog()

    return NextResponse.json({
      success: true,
      kpis,
      gameState,
      eventLog: eventLog.slice(-10) // Last 10 events
    })

  } catch (error) {
    console.error('Error fetching dream world KPIs:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
