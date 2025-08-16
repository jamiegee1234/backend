"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth/AuthProvider"
import { LoginForm } from "@/components/auth/LoginForm"
import { GameEngine } from "@/lib/game/GameEngine"
import { WorldMap } from "@/components/world/WorldMap"
import { CharacterPanel } from "@/components/character/CharacterPanel"
import { InventoryPanel } from "@/components/inventory/InventoryPanel"
import { QuestPanel } from "@/components/quest/QuestPanel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, Save, Settings, LogOut, Cloud, Download, Upload } from "lucide-react"
import { cloudSaveService } from "@/lib/supabase/game-saves"
import { toast } from "sonner"

export default function GamePage() {
  const { user, profile, loading, signOut } = useAuth()
  const [gameEngine, setGameEngine] = useState<GameEngine | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [gameState, setGameState] = useState<any>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user && !gameEngine) {
      initializeGame()
    }
  }, [user, gameEngine])

  const initializeGame = async () => {
    try {
      const engine = new GameEngine()
      setGameEngine(engine)

      // Initialize game
      await engine.initialize()
      
      // Try to load cloud save first
      if (user) {
        const cloudSave = await cloudSaveService.loadAutoSave(user.id)
        if (cloudSave.success && cloudSave.gameState) {
          // Load cloud save
          await engine.load('cloud_autosave')
          toast.success('Loaded cloud save!')
        }
      }

      setGameState(engine.getGameState())

      // Listen for game state updates
      const handleStateUpdate = (state: any) => {
        setGameState(state)
      }

      engine.on("stateUpdate", handleStateUpdate)

      return () => {
        engine.off("stateUpdate", handleStateUpdate)
      }
    } catch (error) {
      console.error('Failed to initialize game:', error)
      toast.error('Failed to initialize game')
    }
  }

  const handleStartStop = () => {
    if (!gameEngine) return

    if (isRunning) {
      gameEngine.pause()
    } else {
      gameEngine.start()
    }
    setIsRunning(!isRunning)
  }

  const handleSave = async () => {
    if (!gameEngine || !user) return

    setIsSaving(true)
    try {
      const gameState = gameEngine.getGameState()
      const metadata = {
        play_time: gameState.gameTime,
        save_count: 1,
        game_version: "1.0.0",
        player_name: gameState.character.name,
        last_played: new Date().toISOString()
      }

      const result = await cloudSaveService.saveGame(user.id, 'manual_save', gameState, metadata)
      
      if (result.success) {
        toast.success('Game saved to cloud!')
      } else {
        toast.error('Failed to save to cloud')
      }
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Failed to save game')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCloudSave = async () => {
    if (!gameEngine || !user) return

    setIsSaving(true)
    try {
      const gameState = gameEngine.getGameState()
      const metadata = {
        play_time: gameState.gameTime,
        save_count: 1,
        game_version: "1.0.0",
        player_name: gameState.character.name,
        last_played: new Date().toISOString()
      }

      const result = await cloudSaveService.autoSave(user.id, gameState, metadata)
      
      if (result.success) {
        toast.success('Auto-saved to cloud!')
      } else {
        toast.error('Failed to auto-save to cloud')
      }
    } catch (error) {
      console.error('Auto-save error:', error)
      toast.error('Failed to auto-save')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCloudLoad = async () => {
    if (!gameEngine || !user) return

    setIsLoading(true)
    try {
      const result = await cloudSaveService.loadAutoSave(user.id)
      
      if (result.success && result.gameState) {
        // Restore game state
        await gameEngine.load('cloud_autosave')
        toast.success('Loaded from cloud!')
      } else {
        toast.error('No cloud save found')
      }
    } catch (error) {
      console.error('Load error:', error)
      toast.error('Failed to load from cloud')
    } finally {
      setIsLoading(false)
    }
  }

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-lg">Loading Aberdeen Life...</p>
        </div>
      </div>
    )
  }

  // Show login if not authenticated
  if (!user) {
    return <LoginForm />
  }

  // Show loading if game not initialized
  if (!gameEngine || !gameState) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-lg">Initializing Game World...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <CardTitle className="text-3xl font-bold text-gray-800">Aberdeen Life - Open World</CardTitle>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>Welcome, {profile?.username || user.email}</span>
                  <Button variant="ghost" size="sm" onClick={signOut}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleStartStop} variant={isRunning ? "destructive" : "default"}>
                  {isRunning ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isRunning ? "Pause" : "Start"}
                </Button>
                <Button onClick={handleSave} variant="outline" disabled={isSaving}>
                  <Save className="w-4 h-4 mr-2" />
                  {isSaving ? "Saving..." : "Save"}
                </Button>
                <Button onClick={handleCloudSave} variant="outline" disabled={isSaving}>
                  <Upload className="w-4 h-4 mr-2" />
                  Cloud Save
                </Button>
                <Button onClick={handleCloudLoad} variant="outline" disabled={isLoading}>
                  <Download className="w-4 h-4 mr-2" />
                  Cloud Load
                </Button>
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Main Game Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Character & Inventory */}
          <div className="space-y-6">
            <CharacterPanel character={gameState.character} />
            <InventoryPanel inventory={gameState.inventory} />
          </div>

          {/* Center Panel - World Map */}
          <div className="lg:col-span-1">
            <WorldMap
              world={gameState.world}
              character={gameState.character}
              onLocationSelect={(location) => {
                gameEngine.moveCharacterTo(location.id)
              }}
            />
          </div>

          {/* Right Panel - Quests & Activities */}
          <div className="space-y-6">
            <QuestPanel quests={gameState.quests} />

            {/* Game Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Game Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Game Time:</span>
                    <span>
                      {Math.floor(gameState.gameTime / 60)}h {gameState.gameTime % 60}m
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Locations Discovered:</span>
                    <span>{gameState.world.discoveredLocations.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quests Completed:</span>
                    <span>{gameState.quests.filter((q: any) => q.status === "completed").length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Gold Earned:</span>
                    <span>{gameState.character.stats.totalGoldEarned || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Panel - Activity Log */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Activity Log</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-32 overflow-y-auto space-y-1">
              {gameState.activityLog?.slice(-10).map((activity: any, index: number) => (
                <div key={index} className="text-sm text-gray-600">
                  <span className="text-gray-400">[{activity.timestamp}]</span> {activity.message}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
