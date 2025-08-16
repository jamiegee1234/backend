"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import {
  ArrowLeft,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Music,
  Headphones,
  Radio,
  Heart,
  Download,
} from "lucide-react"

interface SoundtrackSystemProps {
  onBack: () => void
}

export default function SoundtrackSystem({ onBack }: SoundtrackSystemProps) {
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState([75])
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)

  const soundtrack = [
    {
      id: 1,
      title: "Static Truth",
      artist: "Aberdeen Symphony Orchestra",
      album: "Storm in Aberdeen OST",
      duration: "3:42",
      durationSeconds: 222,
      mood: "Ambient Tension",
      scene: "Press interview showdown",
      description: "Haunting strings build as media pressure mounts",
      unlocked: true,
      favorite: false,
      genre: "Orchestral Ambient",
      bpm: 85,
    },
    {
      id: 2,
      title: "Echoes in the Rain",
      artist: "Moody Collective ft. Elena Petrov",
      album: "Storm in Aberdeen OST",
      duration: "4:15",
      durationSeconds: 255,
      mood: "Emotional Depth",
      scene: "Memory rooftop flashback",
      description: "Piano-driven ballad with environmental soundscape",
      unlocked: true,
      favorite: true,
      genre: "Cinematic Pop",
      bpm: 72,
    },
    {
      id: 3,
      title: "The Final Surge",
      artist: "Lightning Strike Ensemble",
      album: "Storm in Aberdeen OST",
      duration: "5:28",
      durationSeconds: 328,
      mood: "Intense Buildup",
      scene: "Match intro montage",
      description: "Electronic orchestral fusion with thunderous percussion",
      unlocked: true,
      favorite: false,
      genre: "Electronic Orchestral",
      bpm: 128,
    },
    {
      id: 4,
      title: "Fanstorm Anthem",
      artist: "Aberdeen United Choir",
      album: "Storm in Aberdeen OST",
      duration: "2:58",
      durationSeconds: 178,
      mood: "Energized Pride",
      scene: "Banner Blitz protest chant",
      description: "Crowd vocals with stadium atmosphere and chanting",
      unlocked: false,
      favorite: false,
      genre: "Stadium Anthem",
      bpm: 110,
    },
    {
      id: 5,
      title: "Corporate Shadows",
      artist: "ZeroZone Investigation Theme",
      album: "Storm in Aberdeen OST",
      duration: "4:03",
      durationSeconds: 243,
      mood: "Suspenseful",
      scene: "Document leak revelation",
      description: "Dark electronic with investigative thriller elements",
      unlocked: false,
      favorite: false,
      genre: "Thriller Electronic",
      bpm: 95,
    },
    {
      id: 6,
      title: "Unity Rising",
      artist: "Marcus Torres & Elena Petrov",
      album: "Storm in Aberdeen OST",
      duration: "6:12",
      durationSeconds: 372,
      mood: "Triumphant Hope",
      scene: "Joint climate statement",
      description: "Soaring orchestral piece with dual vocal harmonies",
      unlocked: false,
      favorite: false,
      genre: "Inspirational Orchestral",
      bpm: 88,
    },
    {
      id: 7,
      title: "Storm's End",
      artist: "Aberdeen Weather Symphony",
      album: "Storm in Aberdeen OST",
      duration: "7:45",
      durationSeconds: 465,
      mood: "Reflective Resolution",
      scene: "Credits and legacy montage",
      description: "Ambient orchestral with weather sounds and character themes",
      unlocked: false,
      favorite: false,
      genre: "Ambient Orchestral",
      bpm: 65,
    },
  ]

  const playlists = [
    {
      id: "main_story",
      name: "Main Story Arc",
      description: "Complete Storm in Aberdeen narrative soundtrack",
      tracks: [1, 2, 3, 6, 7],
      duration: "26:22",
      cover: "🎭",
    },
    {
      id: "action_scenes",
      name: "High Energy Moments",
      description: "Intense scenes and climactic moments",
      tracks: [3, 4, 6],
      duration: "14:38",
      cover: "⚡",
    },
    {
      id: "emotional_core",
      name: "Heart of the Storm",
      description: "Character development and emotional beats",
      tracks: [2, 6, 7],
      duration: "18:12",
      cover: "💙",
    },
    {
      id: "investigation",
      name: "Corporate Conspiracy",
      description: "ZeroZone investigation and thriller elements",
      tracks: [1, 5],
      duration: "7:45",
      cover: "🕵️",
    },
  ]

  const currentTrackData = soundtrack[currentTrack]

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % soundtrack.length)
  }

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + soundtrack.length) % soundtrack.length)
  }

  const toggleFavorite = (trackId) => {
    // Implementation for favoriting tracks
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  // Simulate audio progress
  useEffect(() => {
    let interval
    if (isPlaying && currentTrackData) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentTrackData.durationSeconds) {
            nextTrack()
            return 0
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentTrackData])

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
                <Music className="h-8 w-8 text-purple-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Soundtrack System</h1>
                  <p className="text-sm text-slate-400">Storm in Aberdeen • Echoes in the Rain Edition</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Badge className="bg-purple-500/20 text-purple-400">
                <Headphones className="h-3 w-3 mr-1" />
                High Quality Audio
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400">
                <Download className="h-3 w-3 mr-1" />
                Downloadable
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Now Playing */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Album Art & Track Info */}
              <div className="flex items-center space-x-4">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Music className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{currentTrackData?.title}</h3>
                  <p className="text-slate-400">{currentTrackData?.artist}</p>
                  <p className="text-sm text-slate-500">{currentTrackData?.album}</p>
                  <Badge className="mt-2 bg-slate-700 text-slate-300">{currentTrackData?.mood}</Badge>
                </div>
              </div>

              {/* Player Controls */}
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex items-center justify-center space-x-4">
                  <Button variant="ghost" size="sm" onClick={prevTrack}>
                    <SkipBack className="h-5 w-5" />
                  </Button>
                  <Button variant="default" size="lg" onClick={togglePlayPause} className="w-12 h-12 rounded-full">
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={nextTrack}>
                    <SkipForward className="h-5 w-5" />
                  </Button>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>{formatTime(currentTime)}</span>
                    <span>{currentTrackData?.duration}</span>
                  </div>
                  <Progress value={(currentTime / (currentTrackData?.durationSeconds || 1)) * 100} className="h-2" />
                </div>
              </div>

              {/* Volume & Actions */}
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={toggleMute}>
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>
                  <Slider
                    value={isMuted ? [0] : volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm text-slate-400 w-8">{isMuted ? 0 : volume[0]}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={() => toggleFavorite(currentTrackData?.id)}>
                    <Heart className={`h-4 w-4 ${currentTrackData?.favorite ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Radio className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Track List */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Complete Soundtrack</CardTitle>
                <CardDescription className="text-slate-400">Storm in Aberdeen Original Soundtrack</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {soundtrack.map((track, index) => (
                    <div
                      key={track.id}
                      className={`flex items-center space-x-4 p-3 rounded-lg cursor-pointer transition-colors ${
                        currentTrack === index
                          ? "bg-purple-500/20 border border-purple-500/30"
                          : track.unlocked
                            ? "bg-slate-700 hover:bg-slate-650"
                            : "bg-slate-700/50"
                      }`}
                      onClick={() => track.unlocked && setCurrentTrack(index)}
                    >
                      <div className="w-8 text-center">
                        {track.unlocked ? (
                          <span className="text-slate-400 text-sm">{index + 1}</span>
                        ) : (
                          <div className="w-4 h-4 bg-slate-600 rounded mx-auto"></div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className={`font-medium ${track.unlocked ? "text-white" : "text-slate-500"}`}>
                              {track.title}
                            </h4>
                            <p className={`text-sm ${track.unlocked ? "text-slate-400" : "text-slate-600"}`}>
                              {track.artist}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            {track.favorite && <Heart className="h-4 w-4 fill-red-500 text-red-500" />}
                            <span className={`text-sm ${track.unlocked ? "text-slate-400" : "text-slate-600"}`}>
                              {track.duration}
                            </span>
                          </div>
                        </div>

                        {track.unlocked && (
                          <div className="mt-2">
                            <p className="text-xs text-slate-500">{track.description}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge className="bg-slate-600 text-slate-300 text-xs">{track.genre}</Badge>
                              <Badge className="bg-slate-600 text-slate-300 text-xs">{track.bpm} BPM</Badge>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Playlists */}
          <div>
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Curated Playlists</CardTitle>
                <CardDescription className="text-slate-400">Themed collections for different moods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {playlists.map((playlist) => (
                    <div key={playlist.id} className="p-4 bg-slate-700 rounded-lg">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="text-2xl">{playlist.cover}</div>
                        <div>
                          <h4 className="font-medium text-white">{playlist.name}</h4>
                          <p className="text-sm text-slate-400">{playlist.duration}</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mb-3">{playlist.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">{playlist.tracks.length} tracks</span>
                        <Button variant="ghost" size="sm">
                          <Play className="h-3 w-3 mr-1" />
                          Play
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Track Details */}
            {currentTrackData && (
              <Card className="bg-slate-800 border-slate-700 mt-6">
                <CardHeader>
                  <CardTitle className="text-white">Track Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-slate-400">Scene Context</p>
                    <p className="text-white">{currentTrackData.scene}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Musical Style</p>
                    <p className="text-white">{currentTrackData.genre}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Tempo</p>
                    <p className="text-white">{currentTrackData.bpm} BPM</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Emotional Tone</p>
                    <Badge className="bg-purple-500/20 text-purple-400">{currentTrackData.mood}</Badge>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
