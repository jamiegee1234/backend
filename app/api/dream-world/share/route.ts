import { NextRequest, NextResponse } from 'next/server'
import { DreamWorldEngine } from '@/lib/game/combat/dream-world-engine/DreamWorldEngine'
import type { DreamType } from '@/lib/game/combat/dream-world-engine/types'

// Initialize the Dream World Engine
const dreamWorldEngine = new DreamWorldEngine()

export async function POST(request: NextRequest) {
  try {
    const { userIdA, userIdB, dreamType } = await request.json()

    // Validate required fields
    if (!userIdA || !userIdB) {
      return NextResponse.json(
        { error: 'Missing required fields: userIdA, userIdB' },
        { status: 400 }
      )
    }

    // Initialize engine if not already done
    if (!dreamWorldEngine.isReady()) {
      await dreamWorldEngine.initialize()
    }

    // Share the dream
    const response = await dreamWorldEngine.shareDream(userIdA, userIdB, dreamType as DreamType)

    if (response.success) {
      return NextResponse.json({
        success: true,
        dream: response.dream
      })
    } else {
      return NextResponse.json(
        { error: response.error || 'Failed to share dream' },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Error sharing dream:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
