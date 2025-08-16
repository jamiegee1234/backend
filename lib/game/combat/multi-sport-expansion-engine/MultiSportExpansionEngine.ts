import type {
  Sport,
  League,
  Team,
  Athlete,
  CrossSportEvent,
  PromotionOwnership,
  MultiSportKPIs,
  SportInstallationRequest,
  LeagueCreationRequest,
  TeamTransferRequest,
  CrossSportOpportunity
} from './types'
import {
  AVAILABLE_SPORTS,
  LEAGUE_LEVELS,
  SEASON_TYPES,
  DEFAULT_SEASON_STRUCTURES,
  DEFAULT_RANKING_SYSTEMS,
  SPORT_SPECIFIC_RULES,
  DLC_PACKAGES,
  CROSS_SPORT_OPPORTUNITIES
} from './constants'

export class MultiSportExpansionEngine {
  private installedSports: Map<string, Sport> = new Map()
  private leagues: Map<string, League> = new Map()
  private teams: Map<string, Team> = new Map()
  private athletes: Map<string, Athlete> = new Map()
  private crossSportEvents: Map<string, CrossSportEvent> = new Map()
  private promotionOwnership: Map<string, PromotionOwnership> = new Map()

  constructor() {
    this.initializeCoreSports()
  }

  /**
   * Initialize core sports (boxing is always available)
   */
  private initializeCoreSports(): void {
    const boxingSport: Sport = {
      id: 'boxing_core',
      name: 'Boxing',
      code: 'boxing',
      displayName: 'Professional Boxing',
      isCoreSport: true,
      isDlcSport: false,
      isEnabled: true,
      isInstalled: true,
      installationDate: new Date(),
      lastUpdated: new Date(),
      maxPlayersPerTeam: 1,
      seasonStructure: DEFAULT_SEASON_STRUCTURES.boxing,
      rankingSystem: DEFAULT_RANKING_SYSTEMS.boxing,
      rulesAndRegulations: SPORT_SPECIFIC_RULES.boxing.scoringSystem,
      tabConfiguration: {},
      colorScheme: AVAILABLE_SPORTS.BOXING.colorScheme,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.installedSports.set('boxing', boxingSport)
  }

  /**
   * Install a new sport (DLC)
   */
  async installSport(request: SportInstallationRequest): Promise<Sport> {
    const { sportCode, userId, installOptions } = request

    // Check if sport is available
    const availableSport = Object.values(AVAILABLE_SPORTS).find(s => s.code === sportCode)
    if (!availableSport) {
      throw new Error(`Sport ${sportCode} is not available for installation`)
    }

    // Check if already installed
    if (this.installedSports.has(sportCode)) {
      throw new Error(`Sport ${sportCode} is already installed`)
    }

    // Create new sport instance
    const newSport: Sport = {
      id: `${sportCode}_${Date.now()}`,
      name: availableSport.name,
      code: availableSport.code,
      displayName: availableSport.displayName,
      isCoreSport: false,
      isDlcSport: true,
      dlcPackage: DLC_PACKAGES[`${sportCode.toUpperCase()}_PACKAGE` as keyof typeof DLC_PACKAGES]?.name,
      dlcVersion: '1.0.0',
      dlcPrice: DLC_PACKAGES[`${sportCode.toUpperCase()}_PACKAGE` as keyof typeof DLC_PACKAGES]?.price,
      isEnabled: true,
      isInstalled: true,
      installationDate: new Date(),
      lastUpdated: new Date(),
      maxPlayersPerTeam: availableSport.maxPlayersPerTeam,
      seasonStructure: DEFAULT_SEASON_STRUCTURES[sportCode as keyof typeof DEFAULT_SEASON_STRUCTURES] || DEFAULT_SEASON_STRUCTURES.boxing,
      rankingSystem: DEFAULT_RANKING_SYSTEMS[sportCode as keyof typeof DEFAULT_RANKING_SYSTEMS] || DEFAULT_RANKING_SYSTEMS.boxing,
      rulesAndRegulations: SPORT_SPECIFIC_RULES[sportCode as keyof typeof SPORT_SPECIFIC_RULES]?.scoringSystem,
      tabConfiguration: {},
      colorScheme: availableSport.colorScheme,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    // Install with sample data if requested
    if (installOptions?.includeSampleData) {
      await this.installSampleData(newSport)
    }

    this.installedSports.set(sportCode, newSport)
    return newSport
  }

  /**
   * Install sample data for a new sport
   */
  private async installSampleData(sport: Sport): Promise<void> {
    switch (sport.code) {
      case 'mma':
        await this.installMMASampleData(sport)
        break
      case 'football':
        await this.installFootballSampleData(sport)
        break
      case 'basketball':
        await this.installBasketballSampleData(sport)
        break
      case 'tennis':
        await this.installTennisSampleData(sport)
        break
      case 'rugby':
        await this.installRugbySampleData(sport)
        break
    }
  }

  /**
   * Install MMA sample data
   */
  private async installMMASampleData(sport: Sport): Promise<void> {
    // Create sample MMA organizations
    const ufc: League = {
      id: 'ufc_league',
      name: 'Ultimate Fighting Championship',
      sportId: sport.id,
      country: 'United States',
      level: 'elite',
      seasonType: 'annual',
      currentSeason: 2024,
      maxTeams: 500, // Individual fighters
      promotionRelegation: false,
      revenueSharing: true,
      logoUrl: '/images/ufc-logo.png',
      primaryColors: ['#000000', '#D4AF37'],
      broadcastRights: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.leagues.set(ufc.id, ufc)

    // Create sample MMA fighters
    const sampleFighters: Athlete[] = [
      {
        id: 'fighter_001',
        name: 'Jon Jones',
        nickname: 'Bones',
        sportId: sport.id,
        country: 'United States',
        dateOfBirth: new Date('1987-07-19'),
        height: 193,
        weight: 93,
        attributes: {
          strength: 90,
          speed: 85,
          agility: 80,
          endurance: 85,
          flexibility: 75,
          intelligence: 85,
          leadership: 70,
          determination: 90,
          composure: 80,
          adaptability: 85,
          technique: 90,
          tactical: 85,
          creativity: 80,
          consistency: 85
        },
        stats: {
          'Striking': 88,
          'Grappling': 92,
          'Submissions': 85,
          'Takedowns': 90,
          'Defense': 87
        },
        contractStatus: 'active',
        salary: 500000,
        marketValue: 2000000,
        endorsementDeals: [],
        experience: 15,
        achievements: [],
        isRetired: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]

    sampleFighters.forEach(fighter => {
      this.athletes.set(fighter.id, fighter)
    })
  }

  /**
   * Install Football sample data
   */
  private async installFootballSampleData(sport: Sport): Promise<void> {
    // Create sample football league
    const premierLeague: League = {
      id: 'premier_league',
      name: 'Premier League',
      sportId: sport.id,
      country: 'United Kingdom',
      level: 'elite',
      seasonType: 'annual',
      currentSeason: 2024,
      maxTeams: 20,
      promotionRelegation: true,
      revenueSharing: true,
      logoUrl: '/images/premier-league-logo.png',
      primaryColors: ['#37003C', '#00FF85'],
      broadcastRights: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.leagues.set(premierLeague.id, premierLeague)

    // Create sample teams
    const sampleTeams: Team[] = [
      {
        id: 'team_001',
        name: 'Manchester United',
        nickname: 'Red Devils',
        sportId: sport.id,
        leagueId: premierLeague.id,
        country: 'United Kingdom',
        city: 'Manchester',
        foundedYear: 1878,
        gamesPlayed: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        budget: 500000000,
        transferBudget: 100000000,
        wageBill: 200000000,
        logoUrl: '/images/man-utd-logo.png',
        primaryColors: ['#DA020E', '#000000'],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]

    sampleTeams.forEach(team => {
      this.teams.set(team.id, team)
    })
  }

  /**
   * Install Basketball sample data
   */
  private async installBasketballSampleData(sport: Sport): Promise<void> {
    // Create sample basketball league
    const nba: League = {
      id: 'nba_league',
      name: 'National Basketball Association',
      sportId: sport.id,
      country: 'United States',
      level: 'elite',
      seasonType: 'annual',
      currentSeason: 2024,
      maxTeams: 30,
      promotionRelegation: false,
      salaryCap: 123655000,
      luxuryTax: 150267000,
      revenueSharing: true,
      logoUrl: '/images/nba-logo.png',
      primaryColors: ['#1D428A', '#C8102E'],
      broadcastRights: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.leagues.set(nba.id, nba)
  }

  /**
   * Install Tennis sample data
   */
  private async installTennisSampleData(sport: Sport): Promise<void> {
    // Create sample tennis organization
    const atp: League = {
      id: 'atp_tour',
      name: 'ATP Tour',
      sportId: sport.id,
      country: 'International',
      level: 'elite',
      seasonType: 'annual',
      currentSeason: 2024,
      maxTeams: 1000, // Individual players
      promotionRelegation: false,
      revenueSharing: true,
      logoUrl: '/images/atp-logo.png',
      primaryColors: ['#1E40AF', '#FFFFFF'],
      broadcastRights: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.leagues.set(atp.id, atp)
  }

  /**
   * Install Rugby sample data
   */
  private async installRugbySampleData(sport: Sport): Promise<void> {
    // Create sample rugby league
    const sixNations: League = {
      id: 'six_nations',
      name: 'Six Nations Championship',
      sportId: sport.id,
      country: 'International',
      level: 'elite',
      seasonType: 'annual',
      currentSeason: 2024,
      maxTeams: 6,
      promotionRelegation: false,
      revenueSharing: true,
      logoUrl: '/images/six-nations-logo.png',
      primaryColors: ['#1E40AF', '#FFFFFF'],
      broadcastRights: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.leagues.set(sixNations.id, sixNations)
  }

  /**
   * Create a new league
   */
  async createLeague(request: LeagueCreationRequest): Promise<League> {
    const { name, sportId, country, level, seasonType, maxTeams, promotionRelegation, userId } = request

    // Validate sport exists
    if (!this.installedSports.has(sportId)) {
      throw new Error(`Sport ${sportId} is not installed`)
    }

    const newLeague: League = {
      id: `league_${Date.now()}`,
      name,
      sportId,
      country,
      level,
      seasonType,
      currentSeason: new Date().getFullYear(),
      maxTeams,
      promotionRelegation,
      revenueSharing: false,
      logoUrl: '',
      primaryColors: ['#000000', '#FFFFFF'],
      broadcastRights: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.leagues.set(newLeague.id, newLeague)
    return newLeague
  }

  /**
   * Transfer an athlete between teams
   */
  async transferAthlete(request: TeamTransferRequest): Promise<Athlete> {
    const { athleteId, fromTeamId, toTeamId, transferFee, contractTerms, userId } = request

    // Validate athlete exists
    const athlete = this.athletes.get(athleteId)
    if (!athlete) {
      throw new Error(`Athlete ${athleteId} not found`)
    }

    // Validate teams exist
    const fromTeam = this.teams.get(fromTeamId)
    const toTeam = this.teams.get(toTeamId)
    if (!fromTeam || !toTeam) {
      throw new Error('One or both teams not found')
    }

    // Validate teams are in the same sport
    if (fromTeam.sportId !== toTeam.sportId) {
      throw new Error('Cannot transfer athlete between different sports')
    }

    // Update athlete
    athlete.teamId = toTeamId
    athlete.contractStatus = 'active'
    athlete.salary = contractTerms.salary
    athlete.updatedAt = new Date()

    // Update team financials
    if (fromTeam.budget !== undefined) {
      fromTeam.budget += transferFee
    }
    if (toTeam.budget !== undefined) {
      toTeam.budget -= transferFee
    }
    if (toTeam.wageBill !== undefined) {
      toTeam.wageBill += contractTerms.salary
    }

    this.athletes.set(athleteId, athlete)
    this.teams.set(fromTeamId, fromTeam)
    this.teams.set(toTeamId, toTeam)

    return athlete
  }

  /**
   * Create a cross-sport event
   */
  async createCrossSportEvent(
    name: string,
    description: string,
    sports: string[],
    teams: string[],
    athletes: string[],
    eventType: 'exhibition' | 'championship' | 'charity' | 'crossover',
    venueId: string,
    startDate: Date,
    endDate: Date,
    userId: string
  ): Promise<CrossSportEvent> {
    // Validate all sports are installed
    for (const sportId of sports) {
      if (!this.installedSports.has(sportId)) {
        throw new Error(`Sport ${sportId} is not installed`)
      }
    }

    const newEvent: CrossSportEvent = {
      id: `event_${Date.now()}`,
      name,
      description,
      sports,
      teams,
      athletes,
      eventType,
      venueId,
      startDate,
      endDate,
      ticketRevenue: 0,
      sponsorshipRevenue: 0,
      broadcastRevenue: 0,
      totalRevenue: 0,
      mediaCoverage: {
        tvNetworks: [],
        onlinePlatforms: [],
        printMedia: [],
        socialMedia: [],
        internationalCoverage: false
      },
      socialMediaReach: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.crossSportEvents.set(newEvent.id, newEvent)
    return newEvent
  }

  /**
   * Get cross-sport opportunities
   */
  getCrossSportOpportunities(): CrossSportOpportunity[] {
    return CROSS_SPORT_OPPORTUNITIES.filter(opportunity => {
      // Filter opportunities based on installed sports
      return opportunity.sports.every(sport => this.installedSports.has(sport))
    })
  }

  /**
   * Calculate multi-sport KPIs
   */
  calculateMultiSportKPIs(): MultiSportKPIs {
    const totalSports = this.installedSports.size
    const activeSports = Array.from(this.installedSports.values()).filter(s => s.isEnabled).length
    const dlcSportsInstalled = Array.from(this.installedSports.values()).filter(s => s.isDlcSport).length

    // Calculate cross-sport revenue
    const crossSportEventRevenue = Array.from(this.crossSportEvents.values())
      .reduce((total, event) => total + event.totalRevenue, 0)

    // Calculate athlete crossover value
    const multiSportAthletes = Array.from(this.athletes.values())
      .filter(athlete => athlete.endorsementDeals.length > 0).length

    const kpis: MultiSportKPIs = {
      totalSports,
      activeSports,
      dlcSportsInstalled,
      expansionRevenue: dlcSportsInstalled * 20000, // Estimated revenue per DLC
      crossSportEventRevenue,
      sharedVenueRevenue: 0, // Would need venue management system
      crossPromotionRevenue: 0, // Would need marketing system
      totalCrossSportRevenue: crossSportEventRevenue,
      multiSportAthletes,
      crossoverEndorsements: multiSportAthletes * 2, // Estimate
      crossSportSponsorships: 0, // Would need sponsorship system
      athleteCrossoverValue: multiSportAthletes * 50000, // Estimate
      sharedSystemsUtilization: Math.min(100, (totalSports / 6) * 100), // 6 sports = 100%
      crossSportEfficiency: Math.min(100, (this.crossSportEvents.size / 10) * 100), // 10 events = 100%
      unifiedManagementScore: Math.min(100, (totalSports + this.leagues.size + this.teams.size) / 50 * 100)
    }

    return kpis
  }

  /**
   * Get installed sports
   */
  getInstalledSports(): Sport[] {
    return Array.from(this.installedSports.values())
  }

  /**
   * Get leagues for a specific sport
   */
  getLeaguesForSport(sportId: string): League[] {
    return Array.from(this.leagues.values()).filter(league => league.sportId === sportId)
  }

  /**
   * Get teams for a specific league
   */
  getTeamsForLeague(leagueId: string): Team[] {
    return Array.from(this.teams.values()).filter(team => team.leagueId === leagueId)
  }

  /**
   * Get athletes for a specific team
   */
  getAthletesForTeam(teamId: string): Athlete[] {
    return Array.from(this.athletes.values()).filter(athlete => athlete.teamId === teamId)
  }

  /**
   * Get available DLC packages
   */
  getAvailableDLCPackages(): typeof DLC_PACKAGES {
    return DLC_PACKAGES
  }

  /**
   * Uninstall a sport (removes all related data)
   */
  async uninstallSport(sportCode: string, userId: string): Promise<boolean> {
    const sport = this.installedSports.get(sportCode)
    if (!sport) {
      throw new Error(`Sport ${sportCode} is not installed`)
    }

    if (sport.isCoreSport) {
      throw new Error('Cannot uninstall core sports')
    }

    // Remove all related data
    const sportId = sport.id

    // Remove leagues
    const leaguesToRemove = Array.from(this.leagues.values()).filter(league => league.sportId === sportId)
    leaguesToRemove.forEach(league => this.leagues.delete(league.id))

    // Remove teams
    const teamsToRemove = Array.from(this.teams.values()).filter(team => team.sportId === sportId)
    teamsToRemove.forEach(team => this.teams.delete(team.id))

    // Remove athletes
    const athletesToRemove = Array.from(this.athletes.values()).filter(athlete => athlete.sportId === sportId)
    athletesToRemove.forEach(athlete => this.athletes.delete(athlete.id))

    // Remove cross-sport events
    const eventsToRemove = Array.from(this.crossSportEvents.values()).filter(event => 
      event.sports.includes(sportId)
    )
    eventsToRemove.forEach(event => this.crossSportEvents.delete(event.id))

    // Remove the sport
    this.installedSports.delete(sportCode)

    return true
  }
}
