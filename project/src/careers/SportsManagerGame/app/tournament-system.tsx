"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Trophy, Calendar, MapPin, Crown, Award, TrendingUp, Activity } from "lucide-react"

interface TournamentSystemProps {
  onBack: () => void;
  character: any;
  onCharacterUpdate: (updatedCharacter: any) => void;
  showToast?: (msg: string) => void;
}

export default function TournamentSystem({ onBack, character, onCharacterUpdate, showToast }: TournamentSystemProps) {
  const [selectedTournament, setSelectedTournament] = useState("premier_league")
  const [liveMatches, setLiveMatches] = useState([])

  const tournaments = [
    {
      id: "premier_league",
      name: "Premier League",
      sport: "Football",
      type: "League",
      season: "2024/25",
      status: "Active",
      participants: 20,
      matchesPlayed: 228,
      totalMatches: 380,
      prizePool: 2500000000,
      startDate: "2024-08-17",
      endDate: "2025-05-25",
      currentMatchday: 21,
      totalMatchdays: 38,
    },
    {
      id: "wimbledon",
      name: "Wimbledon Championships",
      sport: "Tennis",
      type: "Knockout",
      season: "2025",
      status: "Upcoming",
      participants: 128,
      matchesPlayed: 0,
      totalMatches: 127,
      prizePool: 50000000,
      startDate: "2025-06-30",
      endDate: "2025-07-13",
      currentRound: "First Round",
      totalRounds: 7,
    },
    {
      id: "heavyweight_championship",
      name: "World Heavyweight Championship",
      sport: "Boxing",
      type: "Title Fight",
      season: "2025",
      status: "Scheduled",
      participants: 2,
      matchesPlayed: 0,
      totalMatches: 1,
      prizePool: 100000000,
      startDate: "2025-03-15",
      endDate: "2025-03-15",
      venue: "Madison Square Garden",
      weightClass: "Heavyweight",
    },
  ]

  const standings = {
    premier_league: [
      {
        position: 1,
        team: "Manchester City",
        played: 21,
        won: 16,
        drawn: 3,
        lost: 2,
        goalsFor: 48,
        goalsAgainst: 18,
        goalDifference: 30,
        points: 51,
        form: ["W", "W", "D", "W", "W"],
        change: 0,
      },
      {
        position: 2,
        team: "Arsenal",
        played: 21,
        won: 15,
        drawn: 4,
        lost: 2,
        goalsFor: 45,
        goalsAgainst: 20,
        goalDifference: 25,
        points: 49,
        form: ["W", "W", "W", "D", "W"],
        change: 1,
      },
      {
        position: 3,
        team: "Liverpool",
        played: 21,
        won: 14,
        drawn: 5,
        lost: 2,
        goalsFor: 52,
        goalsAgainst: 24,
        goalDifference: 28,
        points: 47,
        form: ["D", "W", "W", "W", "D"],
        change: -1,
      },
      {
        position: 4,
        team: "Chelsea",
        played: 21,
        won: 12,
        drawn: 6,
        lost: 3,
        goalsFor: 38,
        goalsAgainst: 25,
        goalDifference: 13,
        points: 42,
        form: ["W", "D", "W", "L", "W"],
        change: 0,
      },
      {
        position: 5,
        team: "Newcastle United",
        played: 21,
        won: 11,
        drawn: 7,
        lost: 3,
        goalsFor: 35,
        goalsAgainst: 22,
        goalDifference: 13,
        points: 40,
        form: ["D", "W", "D", "W", "W"],
        change: 2,
      },
    ],
    wimbledon: [
      {
        position: 1,
        player: "Novak Djokovic",
        country: "Serbia",
        ranking: 1,
        seedNumber: 1,
        previousBest: "Winner (2023)",
        currentRound: "Not Started",
        matchesWon: 0,
        setsWon: 0,
        gamesWon: 0,
      },
      {
        position: 2,
        player: "Carlos Alcaraz",
        country: "Spain",
        ranking: 2,
        seedNumber: 2,
        previousBest: "Winner (2023)",
        currentRound: "Not Started",
        matchesWon: 0,
        setsWon: 0,
        gamesWon: 0,
      },
      {
        position: 3,
        player: "Daniil Medvedev",
        country: "Russia",
        ranking: 3,
        seedNumber: 3,
        previousBest: "Semi-Final (2023)",
        currentRound: "Not Started",
        matchesWon: 0,
        setsWon: 0,
        gamesWon: 0,
      },
    ],
  }

  const fixtures = {
    premier_league: [
      {
        id: 1,
        homeTeam: "Manchester United",
        awayTeam: "Liverpool",
        date: "2025-01-22",
        time: "17:30",
        venue: "Old Trafford",
        status: "Upcoming",
        odds: { home: 2.1, draw: 3.2, away: 3.8 },
        importance: "High",
      },
      {
        id: 2,
        homeTeam: "Arsenal",
        awayTeam: "Chelsea",
        date: "2025-01-23",
        time: "16:00",
        venue: "Emirates Stadium",
        status: "Upcoming",
        odds: { home: 1.9, draw: 3.5, away: 4.2 },
        importance: "High",
      },
      {
        id: 3,
        homeTeam: "Manchester City",
        awayTeam: "Newcastle United",
        date: "2025-01-24",
        time: "20:00",
        venue: "Etihad Stadium",
        status: "Live",
        score: { home: 2, away: 1 },
        minute: 67,
        importance: "Medium",
      },
    ],
    wimbledon: [
      {
        id: 1,
        player1: "Novak Djokovic",
        player2: "Qualifier TBD",
        round: "First Round",
        court: "Centre Court",
        date: "2025-06-30",
        time: "14:00",
        status: "Scheduled",
      },
      {
        id: 2,
        player1: "Carlos Alcaraz",
        player2: "Qualifier TBD",
        round: "First Round",
        court: "Court 1",
        date: "2025-06-30",
        time: "15:30",
        status: "Scheduled",
      },
    ],
  }

  const tournamentStats = {
    premier_league: {
      topScorer: { name: "Erling Haaland", team: "Manchester City", goals: 18 },
      topAssists: { name: "Kevin De Bruyne", team: "Manchester City", assists: 12 },
      cleanSheets: { name: "Alisson", team: "Liverpool", cleanSheets: 11 },
      averageGoals: 2.8,
      totalGoals: 638,
      redCards: 45,
      yellowCards: 892,
    },
    wimbledon: {
      defendingChampion: { name: "Carlos Alcaraz", country: "Spain" },
      recordHolder: { name: "Roger Federer", titles: 8 },
      surfaceType: "Grass",
      ballSpeed: "Medium-Fast",
      courtDimensions: "78ft x 36ft",
    },
  }

  const qualificationInfo = [
    {
      tournament: "Premier League",
      positions: [
        { range: "1st", qualification: "Champions League (Group Stage)", color: "bg-blue-500" },
        { range: "2nd-4th", qualification: "Champions League (Group Stage)", color: "bg-blue-500" },
        { range: "5th", qualification: "Europa League (Group Stage)", color: "bg-orange-500" },
        { range: "6th", qualification: "Europa Conference League", color: "bg-green-500" },
        { range: "18th-20th", qualification: "Relegation to Championship", color: "bg-red-500" },
      ],
    },
    {
      tournament: "Wimbledon",
      rounds: [
        { round: "Winner", prize: "£2,350,000", points: 2000 },
        { round: "Runner-up", prize: "£1,175,000", points: 1200 },
        { round: "Semi-Final", prize: "£600,000", points: 720 },
        { round: "Quarter-Final", prize: "£310,000", points: 360 },
        { round: "Fourth Round", prize: "£190,000", points: 180 },
      ],
    },
  ]

  const selectedTournamentData = tournaments.find((t) => t.id === selectedTournament)
  const currentStandings = standings[selectedTournament] || []
  const currentFixtures = fixtures[selectedTournament] || []
  const currentStats = tournamentStats[selectedTournament] || {}

  const handleWinTournament = (prize: number) => {
    if (onCharacterUpdate) {
      const updatedCharacter = { ...character };
      updatedCharacter.finances.bankBalance = (character.finances.bankBalance || 0) + prize;
      updatedCharacter.career.performance = Math.min(100, (character.career.performance || 50) + 10);
      updatedCharacter.achievements.push({ id: 'tournament_champ', name: 'Tournament Champion', description: 'Won a major tournament', category: 'Career', unlocked: true, points: 30 });
      onCharacterUpdate(updatedCharacter);
      if (showToast) showToast('Tournament Won! Stats Updated.');
    }
  };

  // Simulate live match updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMatches([
        {
          id: 1,
          homeTeam: "Manchester City",
          awayTeam: "Newcastle United",
          score: { home: 2, away: 1 },
          minute: Math.floor(Math.random() * 90) + 1,
          events: ["Goal", "Yellow Card", "Substitution"],
        },
        {
          id: 2,
          homeTeam: "Barcelona",
          awayTeam: "Real Madrid",
          score: { home: 1, away: 2 },
          minute: Math.floor(Math.random() * 90) + 1,
          events: ["Goal", "Red Card"],
        },
      ])
    }, 5000)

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
                <Trophy className="h-8 w-8 text-yellow-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Tournament System</h1>
                  <p className="text-sm text-slate-400">Multi-sport competition management</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-white font-medium">Active Tournaments</p>
                <p className="text-lg font-bold text-yellow-400">
                  {tournaments.filter((t) => t.status === "Active").length}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Live Matches</p>
                <p className="text-lg font-bold text-red-400">{liveMatches.length}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white font-medium">Total Prize Pool</p>
                <p className="text-lg font-bold text-green-400">
                  £{(tournaments.reduce((sum, t) => sum + t.prizePool, 0) / 1000000).toFixed(0)}M
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Live Matches Ticker */}
        {liveMatches.length > 0 && (
          <Card className="bg-slate-800 border-slate-700 mb-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Activity className="h-5 w-5 mr-2 text-red-500" />
                Live Matches
                <Badge className="ml-2 bg-red-500/20 text-red-400">LIVE</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 overflow-x-auto">
                {liveMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex items-center space-x-4 whitespace-nowrap p-3 bg-slate-700 rounded-lg"
                  >
                    <div className="text-center">
                      <p className="text-white font-semibold">{match.homeTeam}</p>
                      <p className="text-2xl font-bold text-green-400">{match.score.home}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-slate-400">vs</p>
                      <p className="text-red-400 font-semibold">{match.minute}'</p>
                    </div>
                    <div className="text-center">
                      <p className="text-white font-semibold">{match.awayTeam}</p>
                      <p className="text-2xl font-bold text-green-400">{match.score.away}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tournament Selection */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Select Tournament</h2>
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {tournaments.map((tournament) => (
              <Button
                key={tournament.id}
                variant={selectedTournament === tournament.id ? "default" : "outline"}
                className={`flex items-center space-x-2 whitespace-nowrap ${
                  selectedTournament === tournament.id
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-slate-600 text-slate-300 hover:bg-slate-700"
                }`}
                onClick={() => setSelectedTournament(tournament.id)}
              >
                <Trophy className="h-4 w-4" />
                <span>{tournament.name}</span>
                <Badge
                  className={
                    tournament.status === "Active"
                      ? "bg-green-500/20 text-green-400"
                      : tournament.status === "Upcoming"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-slate-500/20 text-slate-400"
                  }
                >
                  {tournament.status}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">
              Overview
            </TabsTrigger>
            <TabsTrigger value="standings" className="data-[state=active]:bg-slate-700">
              Standings
            </TabsTrigger>
            <TabsTrigger value="fixtures" className="data-[state=active]:bg-slate-700">
              Fixtures & Results
            </TabsTrigger>
            <TabsTrigger value="statistics" className="data-[state=active]:bg-slate-700">
              Statistics
            </TabsTrigger>
            <TabsTrigger value="qualification" className="data-[state=active]:bg-slate-700">
              Qualification
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {selectedTournamentData && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Tournament Info */}
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">{selectedTournamentData.name}</CardTitle>
                    <CardDescription className="text-slate-400">
                      {selectedTournamentData.sport} • {selectedTournamentData.type}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400">Season</p>
                        <p className="text-white font-semibold">{selectedTournamentData.season}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Status</p>
                        <Badge
                          className={
                            selectedTournamentData.status === "Active"
                              ? "bg-green-500/20 text-green-400"
                              : selectedTournamentData.status === "Upcoming"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-slate-500/20 text-slate-400"
                          }
                        >
                          {selectedTournamentData.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Participants</p>
                        <p className="text-white font-semibold">{selectedTournamentData.participants}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Prize Pool</p>
                        <p className="text-green-400 font-semibold">
                          £{(selectedTournamentData.prizePool / 1000000).toFixed(0)}M
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-slate-400 mb-2">Progress</p>
                      <Progress
                        value={(selectedTournamentData.matchesPlayed / selectedTournamentData.totalMatches) * 100}
                        className="h-3"
                      />
                      <div className="flex justify-between text-xs text-slate-400 mt-1">
                        <span>{selectedTournamentData.matchesPlayed} matches played</span>
                        <span>{selectedTournamentData.totalMatches} total matches</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400">Start Date</p>
                        <p className="text-white">{new Date(selectedTournamentData.startDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">End Date</p>
                        <p className="text-white">{new Date(selectedTournamentData.endDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Key Statistics */}
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Key Statistics</CardTitle>
                    <CardDescription className="text-slate-400">Tournament highlights and records</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedTournament === "premier_league" && (
                      <>
                        <div className="p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-slate-400">Top Scorer</p>
                              <p className="text-white font-semibold">{currentStats.topScorer?.name}</p>
                              <p className="text-xs text-slate-500">{currentStats.topScorer?.team}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-yellow-400">{currentStats.topScorer?.goals}</p>
                              <p className="text-xs text-slate-400">goals</p>
                            </div>
                          </div>
                        </div>

                        <div className="p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-slate-400">Most Assists</p>
                              <p className="text-white font-semibold">{currentStats.topAssists?.name}</p>
                              <p className="text-xs text-slate-500">{currentStats.topAssists?.team}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-blue-400">{currentStats.topAssists?.assists}</p>
                              <p className="text-xs text-slate-400">assists</p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <p className="text-lg font-bold text-green-400">{currentStats.averageGoals}</p>
                            <p className="text-xs text-slate-400">Avg Goals/Game</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <p className="text-lg font-bold text-red-400">{currentStats.redCards}</p>
                            <p className="text-xs text-slate-400">Red Cards</p>
                          </div>
                        </div>
                      </>
                    )}

                    {selectedTournament === "wimbledon" && (
                      <>
                        <div className="p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-slate-400">Defending Champion</p>
                              <p className="text-white font-semibold">{currentStats.defendingChampion?.name}</p>
                              <p className="text-xs text-slate-500">{currentStats.defendingChampion?.country}</p>
                            </div>
                            <Crown className="h-8 w-8 text-yellow-500" />
                          </div>
                        </div>

                        <div className="p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-slate-400">Record Holder</p>
                              <p className="text-white font-semibold">{currentStats.recordHolder?.name}</p>
                              <p className="text-xs text-slate-500">{currentStats.recordHolder?.titles} titles</p>
                            </div>
                            <Award className="h-8 w-8 text-purple-500" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <p className="text-sm font-bold text-green-400">{currentStats.surfaceType}</p>
                            <p className="text-xs text-slate-400">Surface</p>
                          </div>
                          <div className="p-3 bg-slate-700 rounded-lg text-center">
                            <p className="text-sm font-bold text-blue-400">{currentStats.ballSpeed}</p>
                            <p className="text-xs text-slate-400">Ball Speed</p>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                {/* Recent Results */}
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Recent Results</CardTitle>
                    <CardDescription className="text-slate-400">Latest completed matches</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {currentFixtures.slice(0, 5).map((fixture) => (
                        <div key={fixture.id} className="p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="text-center">
                                <p className="text-white font-medium text-sm">{fixture.homeTeam || fixture.player1}</p>
                                {fixture.score && (
                                  <p className="text-lg font-bold text-green-400">{fixture.score.home}</p>
                                )}
                              </div>
                              <div className="text-center">
                                <p className="text-slate-400 text-xs">vs</p>
                                {fixture.status === "Live" && (
                                  <Badge className="bg-red-500/20 text-red-400 text-xs">{fixture.minute}'</Badge>
                                )}
                              </div>
                              <div className="text-center">
                                <p className="text-white font-medium text-sm">{fixture.awayTeam || fixture.player2}</p>
                                {fixture.score && (
                                  <p className="text-lg font-bold text-green-400">{fixture.score.away}</p>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-slate-400">{fixture.date}</p>
                              <p className="text-xs text-slate-500">{fixture.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="standings" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">{selectedTournamentData?.name} Standings</CardTitle>
                <CardDescription className="text-slate-400">Current league table and positions</CardDescription>
              </CardHeader>
              <CardContent>
                {selectedTournament === "premier_league" && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-700">
                          <th className="text-left text-slate-400 p-2">Pos</th>
                          <th className="text-left text-slate-400 p-2">Team</th>
                          <th className="text-center text-slate-400 p-2">P</th>
                          <th className="text-center text-slate-400 p-2">W</th>
                          <th className="text-center text-slate-400 p-2">D</th>
                          <th className="text-center text-slate-400 p-2">L</th>
                          <th className="text-center text-slate-400 p-2">GF</th>
                          <th className="text-center text-slate-400 p-2">GA</th>
                          <th className="text-center text-slate-400 p-2">GD</th>
                          <th className="text-center text-slate-400 p-2">Pts</th>
                          <th className="text-center text-slate-400 p-2">Form</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentStandings.map((team) => (
                          <tr key={team.position} className="border-b border-slate-800 hover:bg-slate-700">
                            <td className="p-2">
                              <div className="flex items-center space-x-2">
                                <span className="text-white font-semibold">{team.position}</span>
                                {team.change > 0 && <TrendingUp className="h-3 w-3 text-green-500" />}
                                {team.change < 0 && <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />}
                              </div>
                            </td>
                            <td className="p-2">
                              <div className="flex items-center space-x-2">
                                <Avatar className="w-6 h-6">
                                  <AvatarFallback className="text-xs">
                                    {team.team
                                      .split(" ")
                                      .map((word) => word[0])
                                      .join("")
                                      .slice(0, 2)}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-white font-medium">{team.team}</span>
                              </div>
                            </td>
                            <td className="text-center text-slate-300 p-2">{team.played}</td>
                            <td className="text-center text-green-400 p-2">{team.won}</td>
                            <td className="text-center text-yellow-400 p-2">{team.drawn}</td>
                            <td className="text-center text-red-400 p-2">{team.lost}</td>
                            <td className="text-center text-slate-300 p-2">{team.goalsFor}</td>
                            <td className="text-center text-slate-300 p-2">{team.goalsAgainst}</td>
                            <td className="text-center text-slate-300 p-2">
                              {team.goalDifference > 0 ? "+" : ""}
                              {team.goalDifference}
                            </td>
                            <td className="text-center text-white font-bold p-2">{team.points}</td>
                            <td className="p-2">
                              <div className="flex space-x-1">
                                {team.form.map((result, index) => (
                                  <div
                                    key={index}
                                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                                      result === "W"
                                        ? "bg-green-500 text-white"
                                        : result === "D"
                                          ? "bg-yellow-500 text-white"
                                          : "bg-red-500 text-white"
                                    }`}
                                  >
                                    {result}
                                  </div>
                                ))}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {selectedTournament === "wimbledon" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currentStandings.map((player) => (
                      <div key={player.position} className="p-4 bg-slate-700 rounded-lg">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-sm">{player.seedNumber}</span>
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">{player.player}</h3>
                            <p className="text-slate-400 text-sm">{player.country}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Ranking</span>
                            <span className="text-white">#{player.ranking}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Previous Best</span>
                            <span className="text-white text-sm">{player.previousBest}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Current Round</span>
                            <Badge className="bg-blue-500/20 text-blue-400">{player.currentRound}</Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fixtures" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Fixtures & Results</CardTitle>
                <CardDescription className="text-slate-400">Upcoming matches and recent results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentFixtures.map((fixture) => (
                    <div key={fixture.id} className="p-4 bg-slate-700 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <p className="text-white font-semibold">{fixture.homeTeam || fixture.player1}</p>
                            {fixture.score && <p className="text-2xl font-bold text-green-400">{fixture.score.home}</p>}
                          </div>

                          <div className="text-center">
                            <p className="text-slate-400 mb-1">vs</p>
                            {fixture.status === "Live" && (
                              <Badge className="bg-red-500/20 text-red-400">{fixture.minute}' LIVE</Badge>
                            )}
                            {fixture.status === "Upcoming" && (
                              <Badge className="bg-blue-500/20 text-blue-400">{fixture.time}</Badge>
                            )}
                          </div>

                          <div className="text-center">
                            <p className="text-white font-semibold">{fixture.awayTeam || fixture.player2}</p>
                            {fixture.score && <p className="text-2xl font-bold text-green-400">{fixture.score.away}</p>}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <MapPin className="h-4 w-4 text-slate-400" />
                            <span className="text-slate-300 text-sm">{fixture.venue || fixture.court}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-slate-400" />
                            <span className="text-slate-300 text-sm">{fixture.date}</span>
                          </div>
                          {fixture.importance && (
                            <Badge
                              className={`mt-2 ${
                                fixture.importance === "High"
                                  ? "bg-red-500/20 text-red-400"
                                  : fixture.importance === "Medium"
                                    ? "bg-yellow-500/20 text-yellow-400"
                                    : "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {fixture.importance} Priority
                            </Badge>
                          )}
                        </div>
                      </div>

                      {fixture.odds && (
                        <div className="mt-4 pt-4 border-t border-slate-600">
                          <p className="text-slate-400 text-sm mb-2">Betting Odds</p>
                          <div className="flex space-x-4">
                            <div className="text-center">
                              <p className="text-xs text-slate-400">Home</p>
                              <p className="text-white font-semibold">{fixture.odds.home}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-slate-400">Draw</p>
                              <p className="text-white font-semibold">{fixture.odds.draw}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-slate-400">Away</p>
                              <p className="text-white font-semibold">{fixture.odds.away}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statistics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedTournament === "premier_league" && (
                <>
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Top Scorers</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "Erling Haaland", team: "Manchester City", goals: 18 },
                          { name: "Harry Kane", team: "Bayern Munich", goals: 16 },
                          { name: "Mohamed Salah", team: "Liverpool", goals: 14 },
                          { name: "Marcus Rashford", team: "Manchester United", goals: 12 },
                        ].map((player, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-slate-700 rounded">
                            <div>
                              <p className="text-white font-medium">{player.name}</p>
                              <p className="text-slate-400 text-sm">{player.team}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-yellow-400 font-bold">{player.goals}</p>
                              <p className="text-slate-400 text-xs">goals</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Most Assists</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "Kevin De Bruyne", team: "Manchester City", assists: 12 },
                          { name: "Bruno Fernandes", team: "Manchester United", assists: 10 },
                          { name: "Martin Ødegaard", team: "Arsenal", assists: 9 },
                          { name: "Bukayo Saka", team: "Arsenal", assists: 8 },
                        ].map((player, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-slate-700 rounded">
                            <div>
                              <p className="text-white font-medium">{player.name}</p>
                              <p className="text-slate-400 text-sm">{player.team}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-blue-400 font-bold">{player.assists}</p>
                              <p className="text-slate-400 text-xs">assists</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Clean Sheets</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "Alisson", team: "Liverpool", cleanSheets: 11 },
                          { name: "Ederson", team: "Manchester City", cleanSheets: 10 },
                          { name: "Aaron Ramsdale", team: "Arsenal", cleanSheets: 9 },
                          { name: "Nick Pope", team: "Newcastle United", cleanSheets: 8 },
                        ].map((player, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-slate-700 rounded">
                            <div>
                              <p className="text-white font-medium">{player.name}</p>
                              <p className="text-slate-400 text-sm">{player.team}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-green-400 font-bold">{player.cleanSheets}</p>
                              <p className="text-slate-400 text-xs">clean sheets</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}

              {selectedTournament === "wimbledon" && (
                <>
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Tournament Records</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Most Titles (Men's)</p>
                          <p className="text-white font-semibold">Roger Federer - 8 titles</p>
                        </div>
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Most Titles (Women's)</p>
                          <p className="text-white font-semibold">Martina Navratilova - 9 titles</p>
                        </div>
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Longest Match</p>
                          <p className="text-white font-semibold">11 hours 5 minutes (2010)</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Surface Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Surface Type</p>
                          <p className="text-white font-semibold">Grass (Perennial Ryegrass)</p>
                        </div>
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Court Speed</p>
                          <p className="text-white font-semibold">Medium-Fast</p>
                        </div>
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Grass Height</p>
                          <p className="text-white font-semibold">8mm</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Prize Money</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Winner</p>
                          <p className="text-green-400 font-semibold">£2,350,000</p>
                        </div>
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Runner-up</p>
                          <p className="text-green-400 font-semibold">£1,175,000</p>
                        </div>
                        <div className="p-3 bg-slate-700 rounded">
                          <p className="text-slate-400 text-sm">Total Prize Pool</p>
                          <p className="text-green-400 font-semibold">£50,000,000</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          </TabsContent>

          <TabsContent value="qualification" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Qualification & Rewards</CardTitle>
                <CardDescription className="text-slate-400">
                  Tournament qualification criteria and prize distribution
                </CardDescription>
              </CardHeader>
              <CardContent>
                {qualificationInfo.map((info, index) => (
                  <div key={index} className="mb-8">
                    <h3 className="text-white font-semibold mb-4">{info.tournament}</h3>

                    {info.positions && (
                      <div className="space-y-3">
                        {info.positions.map((pos, posIndex) => (
                          <div key={posIndex} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className={`w-4 h-4 rounded ${pos.color}`}></div>
                              <span className="text-white font-medium">{pos.range}</span>
                            </div>
                            <span className="text-slate-300">{pos.qualification}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {info.rounds && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {info.rounds.map((round, roundIndex) => (
                          <div key={roundIndex} className="p-4 bg-slate-700 rounded-lg">
                            <h4 className="text-white font-semibold mb-2">{round.round}</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-slate-400">Prize Money</span>
                                <span className="text-green-400 font-semibold">{round.prize}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">Ranking Points</span>
                                <span className="text-blue-400 font-semibold">{round.points}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
