"use client"

import { useState, useEffect } from "react"
// import { JGPGameEngine } from "@/lib/game/JGPGameEngine"
import { AgentDashboard } from "@/components/jerry-maguire/AgentDashboard"
import { ClientManagement } from "@/components/jerry-maguire/ClientManagement"
import { ContractNegotiation } from "@/components/jerry-maguire/ContractNegotiation"
import { MediaCenter } from "@/components/jerry-maguire/MediaCenter"
import { FinancialCenter } from "@/components/jerry-maguire/FinancialCenter"
import { GameControls } from "@/components/jerry-maguire/GameControls"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Play, Pause, Save, Load, Settings, Trophy, Users, FileText, Newspaper, DollarSign } from "lucide-react"
import { toast } from "sonner"

export default function JerryMaguirePage() {
  const [gameEngine, setGameEngine] = useState<JGPGameEngine | null>(null)
  const [gameState, setGameState] = useState<any>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initializeGame()
  }, [])

  const initializeGame = async () => {
    try {
      setLoading(true)
      
      // Create new game engine
      const engine = new JGPGameEngine({
        startDate: new Date('2024-01-01'),
        gameSpeed: 1,
        difficulty: 'normal',
        enableAI: true,
        enableWorldEvents: true,
        enableMediaCrises: true
      })

      // Set up event listeners
      engine.on('gameStarted', () => {
        setIsRunning(true)
        toast.success('🎯 Game Started! Welcome to Jerry Maguire Sports Manager!')
      })

      engine.on('gamePaused', () => {
        setIsRunning(false)
        toast.info('⏸️ Game Paused')
      })

      engine.on('gameResumed', () => {
        setIsRunning(true)
        toast.success('▶️ Game Resumed')
      })

      engine.on('stateUpdate', (state: any) => {
        setGameState(state)
      })

      engine.on('agentCreated', (agent: any) => {
        toast.success(`👔 Agent ${agent.name} created successfully!`)
      })

      engine.on('clientSigned', (clientId: string) => {
        toast.success('🎉 New client signed!')
      })

      engine.on('contractSigned', (contractId: string) => {
        toast.success('📝 Contract signed successfully!')
      })

      engine.on('crisisOccurred', (crisisId: string) => {
        toast.error('🚨 Crisis alert! Check Media Center immediately!')
      })

      engine.on('bankruptcyRisk', (agentId: string) => {
        toast.error('💸 Bankruptcy risk! Check your finances!')
      })

      // Create default agent (Jerry Maguire)
      await engine.getAgentManager().createAgent({
        name: 'Jerry Maguire',
        email: 'jerry@maguire.com',
        reputation: 75,
        charisma: 85,
        negotiation_skill: 80,
        media_savvy: 75,
        funds: 100000.00,
        agency_name: 'Maguire Sports Management',
        office_location: 'Los Angeles, CA',
        primary_sports: ['football', 'boxing', 'basketball']
      })

      setGameEngine(engine)
      setGameState(engine.getGameState())
      
      // Start the game
      await engine.start()
      
    } catch (error) {
      console.error('Failed to initialize game:', error)
      toast.error('Failed to initialize game')
    } finally {
      setLoading(false)
    }
  }

  const handleStartStop = () => {
    if (!gameEngine) return

    if (isRunning) {
      gameEngine.pause()
    } else {
      gameEngine.resume()
    }
  }

  const handleSave = async () => {
    if (!gameEngine) return

    try {
      const success = await gameEngine.saveGame('autosave')
      if (success) {
        toast.success('💾 Game saved successfully!')
      } else {
        toast.error('Failed to save game')
      }
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Failed to save game')
    }
  }

  const handleLoad = async () => {
    if (!gameEngine) return

    try {
      const success = await gameEngine.loadGame('autosave')
      if (success) {
        toast.success('📂 Game loaded successfully!')
      } else {
        toast.error('No save file found')
      }
    } catch (error) {
      console.error('Load error:', error)
      toast.error('Failed to load game')
    }
  }

  const handleGameSpeedChange = (speed: number) => {
    if (!gameEngine) return
    gameEngine.setGameSpeed(speed)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg">Initializing Jerry Maguire Sports Manager...</p>
          <p className="mt-2 text-sm text-gray-600">Setting up your sports empire...</p>
        </div>
      </div>
    )
  }

  if (!gameEngine || !gameState) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600">Game Engine Error</h1>
          <p className="mt-2">Failed to initialize game engine</p>
          <Button onClick={initializeGame} className="mt-4">
            Retry
          </Button>
        </div>
      </div>
    )
  }

  const currentAgent = gameEngine.getAgentManager().getCurrentAgent()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Trophy className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                Jerry Maguire Sports Manager
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <GameControls
                isRunning={isRunning}
                onStartStop={handleStartStop}
                onSave={handleSave}
                onLoad={handleLoad}
                onSpeedChange={handleGameSpeedChange}
                currentSpeed={gameEngine.getGameSpeed()}
              />
              
              {currentAgent && (
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {currentAgent.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    ${currentAgent.funds.toLocaleString()} | Rep: {currentAgent.reputation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <Trophy className="h-4 w-4" />
              <span>Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="clients" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Clients</span>
            </TabsTrigger>
            <TabsTrigger value="contracts" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Contracts</span>
            </TabsTrigger>
            <TabsTrigger value="media" className="flex items-center space-x-2">
              <Newspaper className="h-4 w-4" />
              <span>Media</span>
            </TabsTrigger>
            <TabsTrigger value="finance" className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4" />
              <span>Finance</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <AgentDashboard gameEngine={gameEngine} gameState={gameState} />
          </TabsContent>

          <TabsContent value="clients" className="space-y-6">
            <ClientManagement gameEngine={gameEngine} gameState={gameState} />
          </TabsContent>

          <TabsContent value="contracts" className="space-y-6">
            <ContractNegotiation gameEngine={gameEngine} gameState={gameState} />
          </TabsContent>

          <TabsContent value="media" className="space-y-6">
            <MediaCenter gameEngine={gameEngine} gameState={gameState} />
          </TabsContent>

          <TabsContent value="finance" className="space-y-6">
            <FinancialCenter gameEngine={gameEngine} gameState={gameState} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Game Status Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">
                Date: {gameState?.currentDate?.toLocaleDateString() || 'Unknown'}
              </span>
              <span className="text-gray-600">
                Speed: {gameEngine.getGameSpeed()}x
              </span>
              <span className="text-gray-600">
                Clients: {gameState?.clients?.length || 0}
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">
                Contracts: {gameState?.contracts?.length || 0}
              </span>
              <span className="text-gray-600">
                Endorsements: {gameState?.endorsements?.length || 0}
              </span>
              <span className="text-gray-600">
                News: {gameState?.newsEvents?.length || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
