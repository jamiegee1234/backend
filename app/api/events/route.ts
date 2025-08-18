import { NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000'

export async function GET(request: Request) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/events`, {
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
    console.error('Error fetching events:', error)
    // Return mock data if backend is not available
    return NextResponse.json({
      success: true,
      data: [
        {
          id: '1',
          name: 'Championship Night',
          date: '2024-02-15',
          venue: 'Madison Square Garden',
          city: 'New York',
          status: 'SCHEDULED'
        },
        {
          id: '2',
          name: 'Rising Stars Tournament',
          date: '2024-03-01',
          venue: 'MGM Grand',
          city: 'Las Vegas',
          status: 'SCHEDULED'
        }
      ]
    })
  }
}