import { NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = searchParams.get('page') || '1'
    const limit = searchParams.get('limit') || '20'
    
    const response = await fetch(`${BACKEND_URL}/api/fighters?page=${page}&limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error('Backend not available')
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching fighters:', error)
    // Return mock data if backend is not available
    return NextResponse.json({
      success: true,
      data: [
        {
          id: '1',
          name: 'Mike "Thunder" Johnson',
          age: 28,
          nationality: 'USA',
          weightClass: 'HEAVYWEIGHT',
          record: { wins: 15, losses: 2, draws: 1, kos: 12 },
          morale: 85,
          isActive: true
        },
        {
          id: '2', 
          name: 'Carlos "El Toro" Rodriguez',
          age: 26,
          nationality: 'Mexico',
          weightClass: 'MIDDLEWEIGHT',
          record: { wins: 12, losses: 1, draws: 0, kos: 8 },
          morale: 90,
          isActive: true
        }
      ],
      pagination: {
        page: 1,
        limit: 20,
        total: 2,
        totalPages: 1
      }
    })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const response = await fetch(`${BACKEND_URL}/api/fighters`, {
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
    console.error('Error creating fighter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create fighter' },
      { status: 500 }
    )
  }
}