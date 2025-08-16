"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Thermometer,
  Eye,
  Mountain,
  Waves,
  Volume2,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  MapPin,
  Calendar,
  Clock,
} from "lucide-react"

interface WeatherEnvironmentSystemProps {
  onBack: () => void
}

export default function WeatherEnvironmentSystem({ onBack }: WeatherEnvironmentSystemProps) {
  const [selectedVenue, setSelectedVenue] = useState("wembley")
  const [currentWeather, setCurrentWeather] = useState({
    temperature: 18,
    humidity: 65,
    windSpeed: 12,
    visibility: 8.5,
    precipitation: 0,
    condition: "partly_cloudy",
  })

  const venues = [
    {
      id: "wembley",
      name: "Wembley Stadium",
      location: "London, UK",
      sport: "Football",
      capacity: 90000,
      type: "Outdoor",
      altitude: 35,
      surface: "Natural Grass",
      roofType: "Partial",
      weatherSensitivity: "Medium",
      coordinates: { lat: 51.556, lng: -0.279 },
    },
    {
      id: "wimbledon",
      name: "All England Club",
      location: "Wimbledon, UK",
      sport: "Tennis",
      capacity: 15000,
      type: "Outdoor",
      altitude: 59,
      surface: "Grass Courts",
      roofType: "Centre Court Only",
      weatherSensitivity: "High",
      coordinates: { lat: 51.434, lng: -0.214 },
    },
    {
      id: "madison_square",
      name: "Madison Square Garden",
      location: "New York, USA",
      sport: "Boxing",
      capacity: 20789,
      type: "Indoor",
      altitude: 10,
      surface: "Canvas",
      roofType: "Full Roof",
      weatherSensitivity: "Low",
      coordinates: { lat: 40.751, lng: -73.993 },
    },
    {
      id: "augusta",
      name: "Augusta National",
      location: "Georgia, USA",
      sport: "Golf",
      capacity: 0,
      type: "Outdoor",
      altitude: 150,
      surface: "Bentgrass",
      roofType: "None",
      weatherSensitivity: "Very High",
      coordinates: { lat: 33.503, lng: -82.02 },
    },
  ]

  const weatherConditions = [
    {
      id: "sunny",
      name: "Sunny",
      icon: Sun,
      color: "text-yellow-500",
      effects: {
        football: { performance: +5, visibility: +10, fatigue: -5 },
        tennis: { performance: +8, ball_speed: +3, player_comfort: +5 },
        boxing: { performance: 0, crowd_energy: +5, venue_temp: +10 },
        golf: { performance: +10, ball_flight: +5, putting: +8 },
      },
    },
    {
      id: "partly_cloudy",
      name: "Partly Cloudy",
      icon: Cloud,
      color: "text-gray-400",
      effects: {
        football: { performance: +2, visibility: +5, fatigue: 0 },
        tennis: { performance: +3, ball_speed: 0, player_comfort: +2 },
        boxing: { performance: 0, crowd_energy: 0, venue_temp: 0 },
        golf: { performance: +5, ball_flight: +2, putting: +3 },
      },
    },
    {
      id: "rainy",
      name: "Rainy",
      icon: CloudRain,
      color: "text-blue-500",
      effects: {
        football: { performance: -10, visibility: -15, fatigue: +10 },
        tennis: { performance: -15, ball_speed: -8, player_comfort: -10 },
        boxing: { performance: 0, crowd_energy: -5, venue_temp: -5 },
        golf: { performance: -20, ball_flight: -10, putting: -15 },
      },
    },
    {
      id: "windy",
      name: "Windy",
      icon: Wind,
      color: "text-cyan-500",
      effects: {
        football: { performance: -5, visibility: 0, fatigue: +5 },
        tennis: { performance: -12, ball_speed: -15, player_comfort: -5 },
        boxing: { performance: 0, crowd_energy: 0, venue_temp: -3 },
        golf: { performance: -25, ball_flight: -20, putting: -5 },
      },
    },
  ]

  const environmentalFactors = [
    {
      id: "altitude",
      name: "Altitude",
      icon: Mountain,
      description: "Height above sea level affects air density and performance",
      currentValue: 35,
      unit: "meters",
      impact: "Low",
      effects: {
        football: "Ball travels 2% further per 300m altitude",
        tennis: "Ball speed increases by 1% per 300m",
        boxing: "Reduced oxygen affects stamina by 3% per 300m",
        golf: "Ball carries 2% further per 300m altitude",
      },
    },
    {
      id: "air_quality",
      name: "Air Quality",
      icon: Wind,
      description: "Pollution and air purity levels",
      currentValue: 85,
      unit: "AQI",
      impact: "Good",
      effects: {
        football: "Good air quality improves endurance by 5%",
        tennis: "Clean air reduces fatigue by 8%",
        boxing: "Air quality directly affects breathing efficiency",
        golf: "Minimal direct impact on performance",
      },
    },
    {
      id: "noise_level",
      name: "Noise Level",
      icon: Volume2,
      description: "Ambient sound and crowd noise",
      currentValue: 75,
      unit: "dB",
      impact: "High",
      effects: {
        football: "Crowd noise affects communication by 15%",
        tennis: "High noise disrupts concentration by 10%",
        boxing: "Crowd energy boosts performance by 8%",
        golf: "Noise severely impacts concentration by 20%",
      },
    },
    {
      id: "surface_condition",
      name: "Surface Condition",
      icon: Waves,
      description: "Playing surface quality and characteristics",
      currentValue: 92,
      unit: "%",
      impact: "Excellent",
      effects: {
        football: "Perfect pitch improves ball control by 12%",
        tennis: "Court condition affects ball bounce by 15%",
        boxing: "Canvas condition impacts footwork by 5%",
        golf: "Green condition crucial for putting accuracy",
      },
    },
  ]

  const weatherForecast = [
    {
      day: "Today",
      date: "Jan 21",
      condition: "partly_cloudy",
      high: 20,
      low: 12,
      precipitation: 10,
      wind: 15,
      impact: "Minimal",
    },
    {
      day: "Tomorrow",
      date: "Jan 22",
      condition: "rainy",
      high: 16,
      low: 8,
      precipitation: 80,
      wind: 25,
      impact: "Significant",
    },
    {
      day: "Wednesday",
      date: "Jan 23",
      condition: "sunny",
      high: 22,
      low: 14,
      precipitation: 0,
      wind: 8,
      impact: "Positive",
    },
    {
      day: "Thursday",
      date: "Jan 24",
      condition: "windy",
      high: 18,
      low: 10,
      precipitation: 20,
      wind: 35,
      impact: "Moderate",
    },
    {
      day: "Friday",
      date: "Jan 25",
      condition: "partly_cloudy",
      high: 19,
      low: 11,
      precipitation: 15,
      wind: 12,
      impact: "Minimal",
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      name: "Premier League Final",
      venue: "Wembley Stadium",
      date: "Jan 22, 2025",
      time: "15:00",
      sport: "Football",
      weatherRisk: "High",
      expectedConditions: "Heavy Rain",
      recommendations: ["Consider roof closure", "Adjust kick-off time", "Prepare drainage"],
    },
    {
      id: 2,
      name: "Wimbledon Quarter-Final",
      venue: "All England Club",
      date: "Jan 23, 2025",
      time: "14:00",
      sport: "Tennis",
      weatherRisk: "Low",
      expectedConditions: "Sunny",
      recommendations: ["Optimal playing conditions", "Ensure hydration stations", "UV protection"],
    },
    {
      id: 3,
      name: "Heavyweight Championship",
      venue: "Madison Square Garden",
      date: "Jan 24, 2025",
      time: "21:00",
      sport: "Boxing",
      weatherRisk: "None",
      expectedConditions: "Indoor Event",
      recommendations: ["Climate control optimal", "No weather concerns"],
    },
  ]

  const selectedVenueData = venues.find((venue) => venue.id === selectedVenue)
  const currentCondition = weatherConditions.find((condition) => condition.id === currentWeather.condition)

  // Simulate real-time weather updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWeather((prev) => ({
        ...prev,
        temperature: prev.temperature + (Math.random() - 0.5) * 2,
        humidity: Math.max(30, Math.min(90, prev.humidity + (Math.random() - 0.5) * 10)),
        windSpeed: Math.max(0, prev.windSpeed + (Math.random() - 0.5) * 5),
        visibility: Math.max(1, Math.min(10, prev.visibility + (Math.random() - 0.5) * 2)),
      }))
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack} className="text-slate-300 hover:bg-slate-700">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center space-x-2">
                <Cloud className="h-8 w-8 text-blue-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Weather & Environment</h1>
                  <p className="text-sm text-slate-400">Real-time conditions and performance impact</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Current Temp</p>
                <p className="text-lg font-bold text-blue-400">{Math.round(currentWeather.temperature)}°C</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Wind Speed</p>
                <p className="text-lg font-bold text-cyan-400">{Math.round(currentWeather.windSpeed)} km/h</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Humidity</p>
                <p className="text-lg font-bold text-green-400">{Math.round(currentWeather.humidity)}%</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="current" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="current" className="data-[state=active]:bg-slate-700">
              Current Conditions
            </TabsTrigger>
            <TabsTrigger value="forecast" className="data-[state=active]:bg-slate-700">
              Weather Forecast
            </TabsTrigger>
            <TabsTrigger value="environmental" className="data-[state=active]:bg-slate-700">
              Environmental Factors
            </TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-slate-700">
              Event Planning
            </TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Venue Selection */}
              <div className="lg:col-span-1">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Select Venue</CardTitle>
                    <CardDescription className="text-slate-400">
                      Choose a venue to view current conditions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {venues.map((venue) => (
                      <div
                        key={venue.id}
                        className={`p-4 rounded-lg cursor-pointer transition-all ${
                          selectedVenue === venue.id
                            ? "bg-slate-600 border border-slate-500"
                            : "bg-slate-700 hover:bg-slate-600"
                        }`}
                        onClick={() => setSelectedVenue(venue.id)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-white">{venue.name}</h3>
                          <Badge
                            className={
                              venue.weatherSensitivity === "Very High"
                                ? "bg-red-500/20 text-red-400"
                                : venue.weatherSensitivity === "High"
                                  ? "bg-orange-500/20 text-orange-400"
                                  : venue.weatherSensitivity === "Medium"
                                    ? "bg-yellow-500/20 text-yellow-400"
                                    : "bg-green-500/20 text-green-400"
                            }
                          >
                            {venue.weatherSensitivity}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-400 mb-1">{venue.location}</p>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>{venue.sport}</span>
                          <span>{venue.type}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Current Weather */}
              <div className="lg:col-span-2">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white">Current Weather</CardTitle>
                        <CardDescription className="text-slate-400">
                          {selectedVenueData?.name} - Live conditions
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        {currentCondition && (
                          <>
                            <currentCondition.icon className={`h-8 w-8 ${currentCondition.color}`} />
                            <span className="text-white font-semibold">{currentCondition.name}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Weather Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 bg-slate-700 rounded-lg text-center">
                        <Thermometer className="h-6 w-6 text-red-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-white">{Math.round(currentWeather.temperature)}°C</p>
                        <p className="text-sm text-slate-400">Temperature</p>
                      </div>
                      <div className="p-4 bg-slate-700 rounded-lg text-center">
                        <Wind className="h-6 w-6 text-cyan-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-white">{Math.round(currentWeather.windSpeed)}</p>
                        <p className="text-sm text-slate-400">Wind (km/h)</p>
                      </div>
                      <div className="p-4 bg-slate-700 rounded-lg text-center">
                        <CloudRain className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-white">{Math.round(currentWeather.humidity)}%</p>
                        <p className="text-sm text-slate-400">Humidity</p>
                      </div>
                      <div className="p-4 bg-slate-700 rounded-lg text-center">
                        <Eye className="h-6 w-6 text-green-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-white">{currentWeather.visibility.toFixed(1)}</p>
                        <p className="text-sm text-slate-400">Visibility (km)</p>
                      </div>
                    </div>

                    {/* Performance Impact */}
                    {selectedVenueData && currentCondition && (
                      <div>
                        <h4 className="font-semibold text-white mb-3">Performance Impact</h4>
                        <div className="p-4 bg-slate-700 rounded-lg">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {Object.entries(currentCondition.effects[selectedVenueData.sport.toLowerCase()] || {}).map(
                              ([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                  <span className="text-slate-300 capitalize">{key.replace("_", " ")}</span>
                                  <div className="flex items-center space-x-2">
                                    {value > 0 ? (
                                      <TrendingUp className="h-4 w-4 text-green-500" />
                                    ) : value < 0 ? (
                                      <TrendingDown className="h-4 w-4 text-red-500" />
                                    ) : (
                                      <Activity className="h-4 w-4 text-slate-400" />
                                    )}
                                    <span
                                      className={`font-semibold ${
                                        value > 0 ? "text-green-400" : value < 0 ? "text-red-400" : "text-slate-400"
                                      }`}
                                    >
                                      {value > 0 ? "+" : ""}
                                      {value}%
                                    </span>
                                  </div>
                                </div>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Venue Details */}
                    {selectedVenueData && (
                      <div>
                        <h4 className="font-semibold text-white mb-3">Venue Information</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="p-3 bg-slate-700 rounded-lg">
                            <p className="text-sm text-slate-400">Altitude</p>
                            <p className="text-white font-semibold">{selectedVenueData.altitude}m</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg">
                            <p className="text-sm text-slate-400">Surface</p>
                            <p className="text-white font-semibold">{selectedVenueData.surface}</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg">
                            <p className="text-sm text-slate-400">Roof</p>
                            <p className="text-white font-semibold">{selectedVenueData.roofType}</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg">
                            <p className="text-sm text-slate-400">Capacity</p>
                            <p className="text-white font-semibold">
                              {selectedVenueData.capacity > 0 ? selectedVenueData.capacity.toLocaleString() : "N/A"}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="forecast" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">5-Day Weather Forecast</CardTitle>
                <CardDescription className="text-slate-400">
                  Extended forecast for {selectedVenueData?.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {weatherForecast.map((day, index) => {
                    const condition = weatherConditions.find((c) => c.id === day.condition)
                    const IconComponent = condition?.icon || Cloud
                    return (
                      <div key={index} className="p-4 bg-slate-700 rounded-lg text-center">
                        <h3 className="font-semibold text-white mb-2">{day.day}</h3>
                        <p className="text-sm text-slate-400 mb-3">{day.date}</p>
                        <IconComponent className={`h-8 w-8 mx-auto mb-3 ${condition?.color || "text-gray-400"}`} />
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-slate-400">High</span>
                            <span className="text-white font-semibold">{day.high}°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Low</span>
                            <span className="text-white font-semibold">{day.low}°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Rain</span>
                            <span className="text-blue-400">{day.precipitation}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Wind</span>
                            <span className="text-cyan-400">{day.wind} km/h</span>
                          </div>
                        </div>
                        <Badge
                          className={`mt-3 ${
                            day.impact === "Positive"
                              ? "bg-green-500/20 text-green-400"
                              : day.impact === "Significant"
                                ? "bg-red-500/20 text-red-400"
                                : day.impact === "Moderate"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-slate-500/20 text-slate-400"
                          }`}
                        >
                          {day.impact}
                        </Badge>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="environmental" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {environmentalFactors.map((factor) => {
                const IconComponent = factor.icon
                return (
                  <Card key={factor.id} className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <IconComponent className="h-6 w-6 text-blue-500" />
                        <div>
                          <CardTitle className="text-white">{factor.name}</CardTitle>
                          <CardDescription className="text-slate-400">{factor.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">Current Value</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-semibold">
                            {factor.currentValue} {factor.unit}
                          </span>
                          <Badge
                            className={
                              factor.impact === "Excellent" || factor.impact === "Good"
                                ? "bg-green-500/20 text-green-400"
                                : factor.impact === "High"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-red-500/20 text-red-400"
                            }
                          >
                            {factor.impact}
                          </Badge>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-white mb-2">Sport-Specific Effects</h4>
                        <div className="space-y-2">
                          {Object.entries(factor.effects).map(([sport, effect]) => (
                            <div key={sport} className="p-2 bg-slate-700 rounded">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-white font-medium capitalize">{sport}</span>
                              </div>
                              <p className="text-sm text-slate-300">{effect}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Upcoming Events Weather Planning</CardTitle>
                <CardDescription className="text-slate-400">
                  Weather risk assessment and recommendations for scheduled events
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="p-4 bg-slate-700 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-white">{event.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-slate-400">
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{event.venue}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{event.time}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={
                              event.weatherRisk === "High"
                                ? "bg-red-500/20 text-red-400"
                                : event.weatherRisk === "Medium"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : event.weatherRisk === "Low"
                                    ? "bg-green-500/20 text-green-400"
                                    : "bg-slate-500/20 text-slate-400"
                            }
                          >
                            {event.weatherRisk} Risk
                          </Badge>
                          <p className="text-sm text-slate-400 mt-1">{event.expectedConditions}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-white mb-2">Recommendations</h4>
                        <div className="space-y-1">
                          {event.recommendations.map((rec, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <AlertTriangle className="h-3 w-3 text-yellow-500" />
                              <span className="text-slate-300 text-sm">{rec}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
