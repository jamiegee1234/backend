"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Eye, Navigation, Compass } from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { GameState, Location, Position } from "@/lib/game/types/GameTypes"

interface WorldMapProps {
  gameEngine: GameEngine
  gameState: GameState
}

export function WorldMap({ gameEngine, gameState }: WorldMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [playerPosition, setPlayerPosition] = useState<Position>(gameState.character.position)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    drawMap()
  }, [gameState, zoom, offset])

  const drawMap = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Get current region
    const currentRegion = gameState.world.regions[gameState.world.currentRegion]
    if (!currentRegion) return

    // Set up coordinate system
    const scale =
      zoom * Math.min(canvas.width / currentRegion.size.width, canvas.height / currentRegion.size.height) * 0.8
    const centerX = canvas.width / 2 + offset.x
    const centerY = canvas.height / 2 + offset.y

    // Draw region background
    drawRegionBackground(ctx, currentRegion, centerX, centerY, scale)

    // Draw locations
    currentRegion.locations.forEach((location) => {
      drawLocation(ctx, location, centerX, centerY, scale)
    })

    // Draw player position
    drawPlayer(ctx, playerPosition, centerX, centerY, scale)

    // Draw region connections
    currentRegion.connections.forEach((connection) => {
      drawConnection(ctx, connection, centerX, centerY, scale)
    })
  }

  const drawRegionBackground = (
    ctx: CanvasRenderingContext2D,
    region: any,
    centerX: number,
    centerY: number,
    scale: number,
  ) => {
    const biomeColors = {
      urban: "#8B7355",
      forest: "#228B22",
      mountain: "#696969",
      grassland: "#9ACD32",
      desert: "#F4A460",
      coastal: "#4682B4",
    }

    ctx.fillStyle = biomeColors[region.biome as keyof typeof biomeColors] || "#8B7355"
    ctx.globalAlpha = 0.3

    const x = centerX - (region.size.width * scale) / 2
    const y = centerY - (region.size.height * scale) / 2
    const width = region.size.width * scale
    const height = region.size.height * scale

    ctx.fillRect(x, y, width, height)
    ctx.globalAlpha = 1
  }

  const drawLocation = (
    ctx: CanvasRenderingContext2D,
    location: Location,
    centerX: number,
    centerY: number,
    scale: number,
  ) => {
    const x = centerX + (location.position.x - 500) * scale
    const y = centerY + (location.position.y - 500) * scale

    // Location icon based on type
    const locationColors = {
      town: "#FFD700",
      shop: "#32CD32",
      inn: "#FF6347",
      dungeon: "#8B0000",
      landmark: "#4169E1",
      temple: "#DDA0DD",
      ruins: "#A0522D",
      cave: "#2F4F4F",
    }

    const color = locationColors[location.type as keyof typeof locationColors] || "#808080"

    // Draw location marker
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, 6 * zoom, 0, 2 * Math.PI)
    ctx.fill()

    // Draw border if discovered
    if (location.discovered) {
      ctx.strokeStyle = "#FFFFFF"
      ctx.lineWidth = 2
      ctx.stroke()
    }

    // Draw name if discovered and zoomed in
    if (location.discovered && zoom > 0.5) {
      ctx.fillStyle = "#FFFFFF"
      ctx.font = `${12 * zoom}px Arial`
      ctx.textAlign = "center"
      ctx.fillText(location.name, x, y - 10 * zoom)
    }
  }

  const drawPlayer = (
    ctx: CanvasRenderingContext2D,
    position: Position,
    centerX: number,
    centerY: number,
    scale: number,
  ) => {
    const x = centerX + (position.x - 500) * scale
    const y = centerY + (position.y - 500) * scale

    // Draw player marker
    ctx.fillStyle = "#FF0000"
    ctx.beginPath()
    ctx.arc(x, y, 8 * zoom, 0, 2 * Math.PI)
    ctx.fill()

    // Draw player border
    ctx.strokeStyle = "#FFFFFF"
    ctx.lineWidth = 3
    ctx.stroke()

    // Draw direction indicator
    ctx.beginPath()
    ctx.moveTo(x, y - 12 * zoom)
    ctx.lineTo(x - 6 * zoom, y - 6 * zoom)
    ctx.lineTo(x + 6 * zoom, y - 6 * zoom)
    ctx.closePath()
    ctx.fill()
  }

  const drawConnection = (
    ctx: CanvasRenderingContext2D,
    connection: any,
    centerX: number,
    centerY: number,
    scale: number,
  ) => {
    const x = centerX + (connection.position.x - 500) * scale
    const y = centerY + (connection.position.y - 500) * scale

    // Draw connection point
    ctx.fillStyle = "#FFD700"
    ctx.beginPath()
    ctx.rect(x - 4 * zoom, y - 4 * zoom, 8 * zoom, 8 * zoom)
    ctx.fill()

    ctx.strokeStyle = "#FFFFFF"
    ctx.lineWidth = 2
    ctx.stroke()
  }

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const clickX = event.clientX - rect.left
    const clickY = event.clientY - rect.top

    const currentRegion = gameState.world.regions[gameState.world.currentRegion]
    if (!currentRegion) return

    const scale =
      zoom * Math.min(canvas.width / currentRegion.size.width, canvas.height / currentRegion.size.height) * 0.8
    const centerX = canvas.width / 2 + offset.x
    const centerY = canvas.height / 2 + offset.y

    // Check if clicked on a location
    for (const location of currentRegion.locations) {
      const locationX = centerX + (location.position.x - 500) * scale
      const locationY = centerY + (location.position.y - 500) * scale

      const distance = Math.sqrt(Math.pow(clickX - locationX, 2) + Math.pow(clickY - locationY, 2))

      if (distance <= 10 * zoom) {
        setSelectedLocation(location)
        return
      }
    }

    setSelectedLocation(null)
  }

  const handleTravelToLocation = (location: Location) => {
    if (!location.discovered) {
      console.log("Cannot travel to undiscovered location")
      return
    }

    // Update player position
    setPlayerPosition(location.position)

    // Emit travel event to game engine
    gameEngine.emit("playerMoved", {
      from: playerPosition,
      to: location.position,
    })
  }

  const handleExploreArea = () => {
    // Discover nearby locations
    const currentRegion = gameState.world.regions[gameState.world.currentRegion]
    if (!currentRegion) return

    const nearbyLocations = currentRegion.locations.filter((location) => {
      const distance = Math.sqrt(
        Math.pow(location.position.x - playerPosition.x, 2) + Math.pow(location.position.y - playerPosition.y, 2),
      )
      return distance <= 50 && !location.discovered
    })

    nearbyLocations.forEach((location) => {
      gameEngine.getWorldManager().discoverLocation(location.id)
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Map Canvas */}
      <div className="lg:col-span-2">
        <Card className="bg-black/20 border-slate-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <Compass className="w-5 h-5" />
                {gameState.world.currentRegion}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => setZoom(Math.max(0.5, zoom - 0.2))}>
                  -
                </Button>
                <span className="text-white text-sm">{Math.round(zoom * 100)}%</span>
                <Button size="sm" variant="outline" onClick={() => setZoom(Math.min(2, zoom + 0.2))}>
                  +
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <canvas
              ref={canvasRef}
              width={600}
              height={400}
              className="border border-slate-600 rounded cursor-crosshair bg-slate-800"
              onClick={handleCanvasClick}
            />
            <div className="flex items-center justify-between mt-4">
              <Button onClick={handleExploreArea} className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Explore Area
              </Button>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Player</span>
                <div className="w-3 h-3 bg-yellow-500 rounded-full ml-4"></div>
                <span>Locations</span>
                <div className="w-3 h-3 bg-yellow-600 rounded-square ml-4"></div>
                <span>Connections</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Location Info Panel */}
      <div className="space-y-4">
        {/* Current Location */}
        <Card className="bg-black/20 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">Current Position</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-slate-300">
                <strong>Region:</strong> {playerPosition.region}
              </p>
              <p className="text-slate-300">
                <strong>Coordinates:</strong> ({Math.round(playerPosition.x)}, {Math.round(playerPosition.y)})
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Selected Location */}
        {selectedLocation && (
          <Card className="bg-black/20 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                {selectedLocation.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Badge variant="outline" className="text-white border-white">
                  {selectedLocation.type}
                </Badge>
                <p className="text-slate-300 text-sm">{selectedLocation.description}</p>
                {selectedLocation.discovered ? (
                  <Button
                    onClick={() => handleTravelToLocation(selectedLocation)}
                    className="w-full flex items-center gap-2"
                  >
                    <Navigation className="w-4 h-4" />
                    Travel Here
                  </Button>
                ) : (
                  <p className="text-slate-500 text-sm italic">Location not yet discovered</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Discovered Locations */}
        <Card className="bg-black/20 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">Discovered Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {gameState.world.regions[gameState.world.currentRegion]?.locations
                .filter((loc) => loc.discovered)
                .map((location) => (
                  <div
                    key={location.id}
                    className="flex items-center justify-between p-2 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer"
                    onClick={() => setSelectedLocation(location)}
                  >
                    <div>
                      <p className="text-white text-sm font-medium">{location.name}</p>
                      <p className="text-slate-400 text-xs">{location.type}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleTravelToLocation(location)
                      }}
                    >
                      <Navigation className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
