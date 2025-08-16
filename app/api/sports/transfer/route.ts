import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { MultiSportExpansionEngine } from '@/lib/game/combat/multi-sport-expansion-engine/MultiSportExpansionEngine'
import type { TeamTransferRequest } from '@/lib/game/combat/multi-sport-expansion-engine/types'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { athleteId, fromTeamId, toTeamId, transferFee, contractTerms, userId } = await request.json()

    // Validate input
    if (!athleteId || !fromTeamId || !toTeamId || !transferFee || !contractTerms || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: athleteId, fromTeamId, toTeamId, transferFee, contractTerms, userId' },
        { status: 400 }
      )
    }

    // Initialize multi-sport expansion engine
    const expansionEngine = new MultiSportExpansionEngine()

    // Process the transfer
    const transferredAthlete = await expansionEngine.transferAthlete({
      athleteId,
      fromTeamId,
      toTeamId,
      transferFee,
      contractTerms,
      userId
    })

    // Update athlete in database
    const { error: athleteError } = await supabase
      .from('boxers') // Using existing boxers table for now
      .update({
        team_id: toTeamId,
        contract_status: transferredAthlete.contractStatus,
        salary: transferredAthlete.salary,
        updated_at: new Date().toISOString()
      })
      .eq('id', athleteId)

    if (athleteError) {
      console.error('Error updating athlete:', athleteError)
      return NextResponse.json(
        { error: 'Failed to update athlete' },
        { status: 500 }
      )
    }

    // Log the transfer
    const { error: transferError } = await supabase
      .from('transfers') // You may need to create this table
      .insert({
        athlete_id: athleteId,
        from_team_id: fromTeamId,
        to_team_id: toTeamId,
        transfer_fee: transferFee,
        contract_terms: contractTerms,
        transfer_date: new Date().toISOString(),
        user_id: userId,
        created_at: new Date().toISOString()
      })

    if (transferError) {
      console.error('Error logging transfer:', transferError)
      // Don't fail the transfer if logging fails
    }

    return NextResponse.json({
      success: true,
      transferId: `transfer_${Date.now()}`,
      transferredAthlete
    })

  } catch (error) {
    console.error('Error processing transfer:', error)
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
    const athleteId = searchParams.get('athleteId')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      )
    }

    let query = supabase
      .from('transfers')
      .select('*')

    if (athleteId) {
      query = query.eq('athlete_id', athleteId)
    }

    const { data: transfers, error: transfersError } = await query
      .order('transfer_date', { ascending: false })

    if (transfersError) {
      return NextResponse.json(
        { error: 'Failed to fetch transfers' },
        { status: 500 }
      )
    }

    return NextResponse.json({ transfers })

  } catch (error) {
    console.error('Error fetching transfers:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
