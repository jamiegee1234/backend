import { NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const response = await fetch(`${BACKEND_URL}/api/fights/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      throw new Error('Backend not available')
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error simulating fight:', error)
    
    // Fallback simulation for when backend is not available
    const { fighter1Id, fighter2Id } = await request.json().catch(() => ({ fighter1Id: '1', fighter2Id: '2' }))
    
    const mockResult = {
      winnerId: Math.random() > 0.5 ? fighter1Id : fighter2Id,
      loserId: Math.random() > 0.5 ? fighter2Id : fighter1Id,
      method: ['DECISION', 'TKO', 'KO'][Math.floor(Math.random() * 3)],
      round: Math.floor(Math.random() * 12) + 1,
      time: Math.floor(Math.random() * 180),
      statistics: {
        fighter1: {
          punchesLanded: Math.floor(Math.random() * 100) + 50,
          punchesThrown: Math.floor(Math.random() * 200) + 100,
          accuracy: Math.floor(Math.random() * 50) + 30,
          knockdowns: Math.floor(Math.random() * 3)
        },
        fighter2: {
          punchesLanded: Math.floor(Math.random() * 100) + 50,
          punchesThrown: Math.floor(Math.random() * 200) + 100,
          accuracy: Math.floor(Math.random() * 50) + 30,
          knockdowns: Math.floor(Math.random() * 3)
        }
      },
      highlights: [
        'Round 1: Intense opening round with both fighters testing each other',
        'Round 3: Significant exchange in the center of the ring',
        'Round 6: Close round with technical boxing on display',
        'Final Round: Both fighters leave everything in the ring'
      ]
    }

    return NextResponse.json({
      success: true,
      data: mockResult,
      message: 'Fight simulation completed (mock data)'
    })
  }
}