import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { MultiSportExpansionEngine } from '@/lib/game/combat/multi-sport-expansion-engine/MultiSportExpansionEngine'
import type { CrossSportEvent } from '@/lib/game/combat/multi-sport-expansion-engine/types'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { 
      name, 
      description, 
      sports, 
      teams, 
      athletes, 
      eventType, 
      venueId, 
      startDate, 
      endDate, 
      userId 
    } = await request.json()

    // Validate input
    if (!name || !description || !sports || !eventType || !venueId || !startDate || !endDate || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: name, description, sports, eventType, venueId, startDate, endDate, userId' },
        { status: 400 }
      )
    }

    // Initialize multi-sport expansion engine
    const expansionEngine = new MultiSportExpansionEngine()

    // Create the cross-sport event
    const newEvent = await expansionEngine.createCrossSportEvent(
      name,
      description,
      sports,
      teams || [],
      athletes || [],
      eventType,
      venueId,
      new Date(startDate),
      new Date(endDate),
      userId
    )

    // Save event data to database
    const { data: eventData, error: eventError } = await supabase
      .from('game_events')
      .insert({
        id: newEvent.id,
        event_name: newEvent.name,
        event_type: 'sporting',
        description: newEvent.description,
        sport_id: sports[0], // Primary sport
        venue_id: newEvent.venueId,
        start_date: newEvent.startDate,
        end_date: newEvent.endDate,
        ticket_revenue: newEvent.ticketRevenue,
        sponsorship_revenue: newEvent.sponsorshipRevenue,
        broadcast_revenue: newEvent.broadcastRevenue,
        total_revenue: newEvent.totalRevenue,
        media_coverage: newEvent.mediaCoverage,
        social_media_reach: newEvent.socialMediaReach,
        created_at: newEvent.createdAt,
        updated_at: newEvent.updatedAt
      })
      .select()
      .single()

    if (eventError) {
      console.error('Error saving event data:', eventError)
      return NextResponse.json(
        { error: 'Failed to save event data' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      eventId: eventData.id,
      newEvent
    })

  } catch (error) {
    console.error('Error creating cross-sport event:', error)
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
    const eventType = searchParams.get('eventType')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      )
    }

    let query = supabase
      .from('game_events')
      .select('*')
      .eq('event_type', 'sporting')

    if (eventType) {
      query = query.eq('event_type', eventType)
    }

    const { data: events, error: eventsError } = await query
      .order('start_date', { ascending: false })

    if (eventsError) {
      return NextResponse.json(
        { error: 'Failed to fetch events' },
        { status: 500 }
      )
    }

    return NextResponse.json({ events })

  } catch (error) {
    console.error('Error fetching events:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
