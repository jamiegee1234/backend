import { NextRequest, NextResponse } from 'next/server'
import { DreamWorldEngine } from '@/lib/game/combat/dream-world-engine/DreamWorldEngine'
import type { DreamWorldRequest } from '@/lib/game/combat/dream-world-engine/types'

// Initialize the Dream World Engine
const dreamWorldEngine = new DreamWorldEngine()

export async function POST(request: NextRequest) {
  try {
    const requestData: DreamWorldRequest = await request.json()

    // Validate required fields
    if (!requestData.userId) {
      return NextResponse.json(
        { error: 'Missing required field: userId' },
        { status: 400 }
      )
    }

    // Initialize engine if not already done
    if (!dreamWorldEngine.isReady()) {
      await dreamWorldEngine.initialize()
    }

    // Trigger the dream
    const response = await dreamWorldEngine.triggerDream(requestData)

    if (response.success) {
      return NextResponse.json({
        success: true,
        dream: response.dream,
        storyEvent: response.storyEvent
      })
    } else {
      return NextResponse.json(
        { error: response.error || 'Failed to trigger dream' },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Error triggering dream:', error)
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
        { error: 'Missing userId parameter' },
        { status: 400 }
      )
    }

    // Initialize engine if not already done
    if (!dreamWorldEngine.isReady()) {
      await dreamWorldEngine.initialize()
    }

    // Get dream world state for the user
    const dreamWorld = dreamWorldEngine.getDreamWorld(userId)
    const dreamMemories = dreamWorldEngine.getDreamMemories(userId)
    const dreamSymbols = dreamWorldEngine.getDreamSymbols(userId)

    return NextResponse.json({
      success: true,
      dreamWorld,
      dreamMemories,
      dreamSymbols
    })

  } catch (error) {
    console.error('Error fetching dream world data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
