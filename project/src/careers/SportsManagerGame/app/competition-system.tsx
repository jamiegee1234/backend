"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Trophy } from "lucide-react"

interface CompetitionSystemProps {
  onBack: () => void
}

/**
 * Lightweight placeholder for the future match-/league-simulation engine.
 * Keeps routing intact until the full module is implemented.
 */
export default function CompetitionSystem({ onBack }: CompetitionSystemProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-center">
      <Trophy className="h-16 w-16 text-yellow-500 mb-6" />
      <h1 className="text-3xl font-bold text-white mb-2">Competition System</h1>
      <p className="text-slate-400 mb-8">
        This module will host league, cup & match simulations. <br />
        Build details coming soon.
      </p>
      <Button onClick={onBack} className="bg-blue-600 hover:bg-blue-700">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
      </Button>
    </div>
  )
}
