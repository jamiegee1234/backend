"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Swords } from "lucide-react"

interface RivalAgencySystemProps {
  onBack: () => void
}

/**
 * Placeholder screen for the rival-agency interaction mechanics
 * (poaching, bidding wars, reputation battles, etc.).
 */
export default function RivalAgencySystem({ onBack }: RivalAgencySystemProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-center">
      <Swords className="h-16 w-16 text-red-500 mb-6" />
      <h1 className="text-3xl font-bold text-white mb-2">Rival Agencies</h1>
      <p className="text-slate-400 mb-8">Competitive interactions between agencies will be developed here.</p>
      <Button onClick={onBack} className="bg-blue-600 hover:bg-blue-700">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
      </Button>
    </div>
  )
}
