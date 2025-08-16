"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Clock,
  DollarSign,
  Users,
  Star,
  Home,
  Music,
  Store,
  Heart,
  Coffee,
  Building,
  Lock,
  CheckCircle,
} from "lucide-react"
import type { GameEngine } from "@/lib/game/GameEngine"
import type { Location, Activity } from "@/lib/game/world/LocationManager"

interface LocationPanelProps {
  gameEngine: GameEngine
}

export function LocationPanel({ gameEngine }: LocationPanelProps) {
  const [locationManager] = useState(() => gameEngine.getLocationManager())
  const [currentLocation, setCurrentLocation] = useState<Location | undefined>()
  const [availableLocations, setAvailableLocations] = useState<Location[]>([])
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)

  useEffect(() => {
    // Initialize data
    setCurrentLocation(locationManager.getCurrentLocation())
    setAvailableLocations(locationManager.getAvailableLocations())

    // Listen for location events
    const handleLocationChanged = (data: any) => {
      setCurrentLocation(data.location)
      setAvailableLocations(locationManager.getAvailableLocations())
    }

    const handleLocationUnlocked = (location: Location) => {
      setAvailableLocations(locationManager.getAvailableLocations())
    }

    const handleActivityCompleted = (data: any) => {
      // Refresh current location data
      setCurrentLocation(locationManager.getCurrentLocation())
    }

    locationManager.on("locationChanged", handleLocationChanged)
    locationManager.on("locationUnlocked", handleLocationUnlocked)
    locationManager.on("activityCompleted", handleActivityCompleted)

    return () => {
      locationManager.off("locationChanged", handleLocationChanged)
      locationManager.off("locationUnlocked", handleLocationUnlocked)
      locationManager.off("activityCompleted", handleActivityCompleted)
    }
  }, [locationManager])

  const handleTravelTo = (locationId: string) => {
    const success = locationManager.travelTo(locationId)
    if (!success) {
      console.log("Cannot travel to location")
    }
  }

  const handlePerformActivity = (activityId: string) => {
    const success = locationManager.performActivity(activityId)
    if (!success) {
      console.log("Cannot perform activity")
    }
  }

  const getLocationIcon = (type: Location["type"]) => {
    switch (type) {
      case "home":
        return <Home className="w-5 h-5" />
      case "studio":
        return <Music className="w-5 h-5" />
      case "venue":
        return <Star className="w-5 h-5" />
      case "store":
        return <Store className="w-5 h-5" />
      case "social":
        return <Coffee className="w-5 h-5" />
      case "business":
        return <Building className="w-5 h-5" />
      case "health":
        return <Heart className="w-5 h-5" />
      default:
        return <MapPin className="w-5 h-5" />
    }
  }

  const getActivityTypeColor = (type: Activity["type"]) => {
    switch (type) {
      case "work":
        return "bg-blue-500"
      case "social":
        return "bg-green-500"
      case "health":
        return "bg-red-500"
      case "shopping":
        return "bg-purple-500"
      case "entertainment":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  const canPerformActivity = (activity: Activity) => {
    const character = gameEngine.getCharacterManager().getCharacter()

    // Check cooldown
    if (activity.cooldown && activity.last_used) {
      const timeSinceLastUse = Date.now() - activity.last_used
      if (timeSinceLastUse < activity.cooldown * 60 * 1000) {
        return false
      }
    }

    // Check cost
    if (activity.cost && character.gold < activity.cost) {
      return false
    }

    // Check requirements
    if (activity.requirements) {
      for (const [requirement, value] of Object.entries(activity.requirements)) {
        if (requirement === "gold" && character.gold < value) {
          return false
        }
        if (character.skills[requirement] && character.skills[requirement] < value) {
          return false
        }
      }
    }

    return true
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`
  }

  const getCooldownRemaining = (activity: Activity) => {
    if (!activity.cooldown || !activity.last_used) return null

    const timeSinceLastUse = Date.now() - activity.last_used
    const cooldownMs = activity.cooldown * 60 * 1000

    if (timeSinceLastUse >= cooldownMs) return null

    const remainingMs = cooldownMs - timeSinceLastUse
    const remainingMinutes = Math.ceil(remainingMs / (60 * 1000))

    return formatDuration(remainingMinutes)
  }

  return (
    <div className="space-y-6">
      {/* Current Location */}
      {currentLocation && (
        <Card className="bg-black/20 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {getLocationIcon(currentLocation.type)}
              {currentLocation.name}
              <Badge className="ml-2 bg-green-600">Current</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 mb-4">{currentLocation.description}</p>

            {currentLocation.mood_modifier !== 0 && (
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-4 h-4" />
                <span className="text-slate-300">Mood Effect:</span>
                <span className={currentLocation.mood_modifier > 0 ? "text-green-400" : "text-red-400"}>
                  {currentLocation.mood_modifier > 0 ? "+" : ""}
                  {currentLocation.mood_modifier}
                </span>
              </div>
            )}

            <div className="text-sm text-slate-400 mb-4">
              Visits: {currentLocation.visit_count} • NPCs: {currentLocation.npcs.length}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Tabs */}
      <Tabs defaultValue="activities" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-slate-800">
          <TabsTrigger value="activities" className="text-white">
            Activities
          </TabsTrigger>
          <TabsTrigger value="travel" className="text-white">
            Travel
          </TabsTrigger>
        </TabsList>

        <TabsContent value="activities" className="space-y-4">
          {currentLocation ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentLocation.activities.map((activity) => {
                const canPerform = canPerformActivity(activity)
                const cooldownRemaining = getCooldownRemaining(activity)

                return (
                  <Card key={activity.id} className="bg-black/20 border-slate-700">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-white text-lg">{activity.name}</CardTitle>
                          <Badge className={`mt-1 ${getActivityTypeColor(activity.type)}`}>{activity.type}</Badge>
                        </div>
                        <div className="text-right text-sm text-slate-400">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDuration(activity.duration)}
                          </div>
                          {activity.cost && (
                            <div className="flex items-center gap-1 mt-1">
                              <DollarSign className="w-3 h-3" />${activity.cost}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-slate-300 text-sm">{activity.description}</p>

                      {/* Effects Preview */}
                      <div className="space-y-1">
                        <div className="text-xs text-slate-400 font-medium">Effects:</div>
                        {activity.effects.slice(0, 3).map((effect, index) => (
                          <div key={index} className="text-xs text-slate-300 flex items-center gap-1">
                            <span className="capitalize">{effect.type}:</span>
                            <span className={effect.value > 0 ? "text-green-400" : "text-red-400"}>
                              {effect.value > 0 ? "+" : ""}
                              {effect.value} {effect.target.replace("_", " ")}
                            </span>
                            {effect.chance && effect.chance < 1 && (
                              <span className="text-slate-500">({Math.round(effect.chance * 100)}%)</span>
                            )}
                          </div>
                        ))}
                        {activity.effects.length > 3 && (
                          <div className="text-xs text-slate-500">+{activity.effects.length - 3} more effects...</div>
                        )}
                      </div>

                      {/* Requirements */}
                      {activity.requirements && (
                        <div className="space-y-1">
                          <div className="text-xs text-slate-400 font-medium">Requirements:</div>
                          {Object.entries(activity.requirements).map(([req, value]) => (
                            <div key={req} className="text-xs text-slate-300 flex items-center gap-1">
                              <span className="capitalize">{req.replace("_", " ")}:</span>
                              <span>{value}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Cooldown */}
                      {cooldownRemaining && (
                        <div className="text-xs text-orange-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Cooldown: {cooldownRemaining}
                        </div>
                      )}

                      <Button
                        onClick={() => handlePerformActivity(activity.id)}
                        disabled={!canPerform || !!cooldownRemaining}
                        className="w-full"
                        size="sm"
                      >
                        {cooldownRemaining
                          ? `Wait ${cooldownRemaining}`
                          : !canPerform
                            ? "Cannot Perform"
                            : "Perform Activity"}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card className="bg-black/20 border-slate-700">
              <CardContent className="py-8">
                <p className="text-slate-400 text-center">No current location selected</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="travel" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableLocations.map((location) => {
              const isCurrent = currentLocation?.id === location.id
              const character = gameEngine.getCharacterManager().getCharacter()
              const canTravel =
                !location.requirements ||
                ((!location.requirements.gold || character.gold >= location.requirements.gold) &&
                  (!location.requirements.fame ||
                    gameEngine.getCareerManager().getFame() >= location.requirements.fame) &&
                  (!location.requirements.reputation || character.reputation >= location.requirements.reputation))

              return (
                <Card
                  key={location.id}
                  className={`border-slate-700 ${isCurrent ? "bg-green-900/20 border-green-500" : "bg-black/20"}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          {getLocationIcon(location.type)}
                          {location.name}
                          {isCurrent && <Badge className="bg-green-600">Current</Badge>}
                          {!location.unlocked && <Lock className="w-4 h-4 text-slate-500" />}
                        </CardTitle>
                        <Badge className="mt-1 bg-slate-600">{location.type}</Badge>
                      </div>
                      <div className="text-right text-sm text-slate-400">
                        <div>Visits: {location.visit_count}</div>
                        {location.mood_modifier !== 0 && (
                          <div
                            className={`flex items-center gap-1 ${location.mood_modifier > 0 ? "text-green-400" : "text-red-400"}`}
                          >
                            <Heart className="w-3 h-3" />
                            {location.mood_modifier > 0 ? "+" : ""}
                            {location.mood_modifier}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-slate-300 text-sm">{location.description}</p>

                    <div className="text-xs text-slate-400">
                      Activities: {location.activities.length} • NPCs: {location.npcs.length}
                    </div>

                    {/* Requirements */}
                    {location.requirements && (
                      <div className="space-y-1">
                        <div className="text-xs text-slate-400 font-medium">Requirements:</div>
                        {location.requirements.fame && (
                          <div className="text-xs flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            <span className="text-slate-300">Fame:</span>
                            <span
                              className={
                                gameEngine.getCareerManager().getFame() >= location.requirements.fame
                                  ? "text-green-400"
                                  : "text-red-400"
                              }
                            >
                              {location.requirements.fame}
                            </span>
                            {gameEngine.getCareerManager().getFame() >= location.requirements.fame && (
                              <CheckCircle className="w-3 h-3 text-green-400" />
                            )}
                          </div>
                        )}
                        {location.requirements.gold && (
                          <div className="text-xs flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            <span className="text-slate-300">Gold:</span>
                            <span
                              className={
                                character.gold >= location.requirements.gold ? "text-green-400" : "text-red-400"
                              }
                            >
                              ${location.requirements.gold}
                            </span>
                            {character.gold >= location.requirements.gold && (
                              <CheckCircle className="w-3 h-3 text-green-400" />
                            )}
                          </div>
                        )}
                        {location.requirements.reputation && (
                          <div className="text-xs flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span className="text-slate-300">Reputation:</span>
                            <span
                              className={
                                character.reputation >= location.requirements.reputation
                                  ? "text-green-400"
                                  : "text-red-400"
                              }
                            >
                              {location.requirements.reputation}
                            </span>
                            {character.reputation >= location.requirements.reputation && (
                              <CheckCircle className="w-3 h-3 text-green-400" />
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <Button
                      onClick={() => handleTravelTo(location.id)}
                      disabled={isCurrent || !canTravel || !location.unlocked}
                      className="w-full"
                      size="sm"
                    >
                      {isCurrent
                        ? "Current Location"
                        : !location.unlocked
                          ? "Locked"
                          : !canTravel
                            ? "Requirements Not Met"
                            : "Travel Here ($10)"}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
