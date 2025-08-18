import { EventEmitter } from "events"

export interface Sport {
  name: "Boxing" | "MMA" | "Football" | "Basketball" | "Tennis"
  governingBody: string
  dopingRegime: string
  injuryProfile: InjuryProfile
  seasonSchedule: SeasonSchedule
  venueRequirements: VenueRequirements
  sponsorPreferences: SponsorPreference[]
}

export interface InjuryProfile {
  commonInjuries: string[]
  recoveryTimes: Map<string, number>
  longTermEffects: string[]
  preventionMeasures: string[]
  insuranceRequirements: number
}

export interface SeasonSchedule {
  startDate: Date
  endDate: Date
  breaks: DateRange[]
  conflicts: string[]
  priority: number // 1-10, higher = more important
}

export interface DateRange {
  start: Date
  end: Date
  reason: string
}

export interface VenueRequirements {
  sport: string
  setupTime: number // hours
  teardownTime: number // hours
  equipment: string[]
  staffRequirements: number
  cost: number
}

export interface SponsorPreference {
  sponsor: string
  preferredSports: string[]
  athleteRequirements: {
    minPerformance: number
    maxControversy: number
    socialMediaPresence: number
  }
  conflicts: string[]
}

export interface CrossSportEvent {
  id: string
  sports: string[]
  athletes: CrossSportAthlete[]
  venue: string
  logistics: CrossSportLogistics
  hype: number
  revenue: number
  risks: string[]
}

export interface CrossSportAthlete {
  id: string
  primarySport: string
  secondarySport: string
  crossoverPotential: number
  injuryRisk: number
  marketability: number
  availability: boolean
}

export interface CrossSportLogistics {
  setupTime: number
  teardownTime: number
  equipmentChanges: string[]
  staffChanges: number
  cost: number
  conflicts: string[]
}

export interface HooliganClash {
  id: string
  teams: string[]
  severity: "Minor" | "Major" | "Critical"
  securityCosts: number
  stadiumDamage: number
  mediaCoverage: "Local" | "National" | "International"
  consequences: string[]
  resolution: string
}

export interface DopingRegime {
  sport: string
  testingFrequency: number
  substances: string[]
  penalties: Map<string, number>
  testingCost: number
  bustPotential: number
}

export interface GoverningBody {
  name: string
  sports: string[]
  regulations: string[]
  favoritism: number // 1-100, higher = more biased
  redTape: number // 1-100, higher = more bureaucratic
  corruption: number // 1-100, higher = more corrupt
}

export interface OlympicTieIn {
  year: number
  sports: string[]
  amateurAthletes: string[]
  hypeBoost: number
  fanbaseGrowth: number
  sponsorInterest: number
  legacyImpact: number
}

export interface CrossSportScandal {
  id: string
  athletes: string[]
  sports: string[]
  type: "Brawl" | "Cheating" | "Drama" | "Controversy"
  severity: "Minor" | "Major" | "Career-Ending"
  impact: {
    teamRelations: number
    pressCoverage: number
    legalRisk: number
    sponsorReaction: number
  }
  resolution: string
  duration: number
}

export class MultiSportExpansionEngine extends EventEmitter {
  private sports: Map<string, Sport>
  private crossSportEvents: CrossSportEvent[]
  private hooliganClashes: HooliganClash[]
  private dopingRegimes: Map<string, DopingRegime>
  private governingBodies: GoverningBody[]
  private olympicTieIns: OlympicTieIn[]
  private crossSportScandals: CrossSportScandal[]
  private venueConflicts: Map<string, string[]>
  private scheduleConflicts: Map<string, DateRange[]>

  constructor() {
    super()
    this.initializeDefaultValues()
  }

  private initializeDefaultValues(): void {
    this.sports = new Map()
    this.crossSportEvents = []
    this.hooliganClashes = []
    this.dopingRegimes = new Map()
    this.governingBodies = []
    this.olympicTieIns = []
    this.crossSportScandals = []
    this.venueConflicts = new Map()
    this.scheduleConflicts = new Map()
    
    this.initializeSports()
    this.initializeDopingRegimes()
    this.initializeGoverningBodies()
  }

  private initializeSports(): void {
    const sportsData: Sport[] = [
      {
        name: "Boxing",
        governingBody: "WBC",
        dopingRegime: "Commission-Based",
        injuryProfile: {
          commonInjuries: ["Hand fractures", "Concussions", "Cuts", "Eye injuries"],
          recoveryTimes: new Map([
            ["Hand fractures", 60],
            ["Concussions", 90],
            ["Cuts", 7],
            ["Eye injuries", 120]
          ]),
          longTermEffects: ["CTE", "Vision problems", "Joint damage"],
          preventionMeasures: ["Proper wrapping", "Headgear in training", "Regular checkups"],
          insuranceRequirements: 1000000
        },
        seasonSchedule: {
          startDate: new Date("2024-01-01"),
          endDate: new Date("2024-12-31"),
          breaks: [],
          conflicts: [],
          priority: 7
        },
        venueRequirements: {
          sport: "Boxing",
          setupTime: 4,
          teardownTime: 2,
          equipment: ["Ring", "Corner stools", "Bell", "Scorecards"],
          staffRequirements: 15,
          cost: 50000
        },
        sponsorPreferences: [
          {
            sponsor: "Everlast",
            preferredSports: ["Boxing"],
            athleteRequirements: { minPerformance: 70, maxControversy: 30, socialMediaPresence: 50 },
            conflicts: ["MMA"]
          }
        ]
      },
      {
        name: "MMA",
        governingBody: "USADA",
        dopingRegime: "USADA",
        injuryProfile: {
          commonInjuries: ["ACL tears", "Shoulder dislocations", "Facial fractures", "Joint injuries"],
          recoveryTimes: new Map([
            ["ACL tears", 180],
            ["Shoulder dislocations", 90],
            ["Facial fractures", 60],
            ["Joint injuries", 120]
          ]),
          longTermEffects: ["Joint arthritis", "Brain damage", "Chronic pain"],
          preventionMeasures: ["Strength training", "Proper technique", "Recovery protocols"],
          insuranceRequirements: 2000000
        },
        seasonSchedule: {
          startDate: new Date("2024-01-01"),
          endDate: new Date("2024-12-31"),
          breaks: [],
          conflicts: [],
          priority: 8
        },
        venueRequirements: {
          sport: "MMA",
          setupTime: 6,
          teardownTime: 3,
          equipment: ["Cage", "Corner stools", "Timer", "Scorecards"],
          staffRequirements: 20,
          cost: 75000
        },
        sponsorPreferences: [
          {
            sponsor: "Reebok",
            preferredSports: ["MMA"],
            athleteRequirements: { minPerformance: 75, maxControversy: 25, socialMediaPresence: 60 },
            conflicts: ["Boxing"]
          }
        ]
      },
      {
        name: "Football",
        governingBody: "FIFA",
        dopingRegime: "WADA",
        injuryProfile: {
          commonInjuries: ["ACL tears", "Hamstring strains", "Ankle sprains", "Concussions"],
          recoveryTimes: new Map([
            ["ACL tears", 240],
            ["Hamstring strains", 30],
            ["Ankle sprains", 21],
            ["Concussions", 14]
          ]),
          longTermEffects: ["Joint problems", "Brain damage", "Chronic pain"],
          preventionMeasures: ["Warm-up routines", "Strength training", "Recovery protocols"],
          insuranceRequirements: 5000000
        },
        seasonSchedule: {
          startDate: new Date("2024-08-01"),
          endDate: new Date("2025-05-31"),
          breaks: [
            { start: new Date("2024-12-20"), end: new Date("2025-01-05"), reason: "Winter break" }
          ],
          conflicts: ["Boxing events", "MMA events"],
          priority: 9
        },
        venueRequirements: {
          sport: "Football",
          setupTime: 2,
          teardownTime: 1,
          equipment: ["Goal posts", "Field markings", "Ball"],
          staffRequirements: 25,
          cost: 100000
        },
        sponsorPreferences: [
          {
            sponsor: "Nike",
            preferredSports: ["Football"],
            athleteRequirements: { minPerformance: 80, maxControversy: 20, socialMediaPresence: 70 },
            conflicts: []
          }
        ]
      }
    ]

    sportsData.forEach(sport => {
      this.sports.set(sport.name, sport)
    })
  }

  private initializeDopingRegimes(): void {
    const regimes: DopingRegime[] = [
      {
        sport: "Boxing",
        testingFrequency: 30, // days between tests
        substances: ["Anabolic steroids", "Stimulants", "Diuretics"],
        penalties: new Map([
          ["Anabolic steroids", 365],
          ["Stimulants", 180],
          ["Diuretics", 90]
        ]),
        testingCost: 500,
        bustPotential: 15
      },
      {
        sport: "MMA",
        testingFrequency: 14,
        substances: ["Anabolic steroids", "Stimulants", "Diuretics", "HGH"],
        penalties: new Map([
          ["Anabolic steroids", 730],
          ["Stimulants", 365],
          ["Diuretics", 180],
          ["HGH", 1095]
        ]),
        testingCost: 1000,
        bustPotential: 25
      },
      {
        sport: "Football",
        testingFrequency: 7,
        substances: ["Anabolic steroids", "Stimulants", "Diuretics", "EPO"],
        penalties: new Map([
          ["Anabolic steroids", 730],
          ["Stimulants", 365],
          ["Diuretics", 180],
          ["EPO", 1095]
        ]),
        testingCost: 2000,
        bustPotential: 35
      }
    ]

    regimes.forEach(regime => {
      this.dopingRegimes.set(regime.sport, regime)
    })
  }

  private initializeGoverningBodies(): void {
    this.governingBodies = [
      {
        name: "WBC",
        sports: ["Boxing"],
        regulations: ["Weight classes", "Drug testing", "Safety protocols"],
        favoritism: 40,
        redTape: 60,
        corruption: 30
      },
      {
        name: "USADA",
        sports: ["MMA", "Olympics"],
        regulations: ["Anti-doping", "Testing protocols", "Penalties"],
        favoritism: 20,
        redTape: 80,
        corruption: 15
      },
      {
        name: "FIFA",
        sports: ["Football"],
        regulations: ["Transfer rules", "Financial fair play", "Disciplinary codes"],
        favoritism: 70,
        redTape: 90,
        corruption: 60
      }
    ]
  }

  // Football Hooligan Clash System
  simulateHooliganClash(teams: string[], eventType: string): HooliganClash {
    const clash: HooliganClash = {
      id: `clash_${Date.now()}`,
      teams,
      severity: this.determineClashSeverity(teams, eventType),
      securityCosts: this.calculateSecurityCosts(teams),
      stadiumDamage: this.calculateStadiumDamage(teams),
      mediaCoverage: this.determineMediaCoverage(teams),
      consequences: this.generateClashConsequences(teams),
      resolution: this.generateClashResolution(teams)
    }

    this.hooliganClashes.push(clash)
    this.emit("hooliganClashOccurred", clash)
    
    return clash
  }

  private determineClashSeverity(teams: string[], eventType: string): "Minor" | "Major" | "Critical" {
    const rivalries = [
      ["Manchester United", "Manchester City"],
      ["Liverpool", "Everton"],
      ["Arsenal", "Tottenham"],
      ["Real Madrid", "Barcelona"],
      ["AC Milan", "Inter Milan"]
    ]
    
    let severity = "Minor"
    
    // Check for intense rivalries
    rivalries.forEach(rivalry => {
      if (teams.includes(rivalry[0]) && teams.includes(rivalry[1])) {
        severity = "Major"
      }
    })
    
    // Event type modifier
    if (eventType === "Championship" || eventType === "Derby") {
      if (severity === "Major") severity = "Critical"
      else severity = "Major"
    }
    
    return severity as any
  }

  private calculateSecurityCosts(teams: string[]): number {
    const baseCost = 50000
    const teamMultiplier = teams.length * 0.5
    const rivalryBonus = this.hasIntenseRivalry(teams) ? 1.5 : 1.0
    
    return Math.round(baseCost * teamMultiplier * rivalryBonus)
  }

  private calculateStadiumDamage(teams: string[]): number {
    const baseDamage = 10000
    const severity = this.determineClashSeverity(teams, "Regular")
    
    const multipliers = {
      Minor: 1.0,
      Major: 2.5,
      Critical: 5.0
    }
    
    return Math.round(baseDamage * multipliers[severity])
  }

  private determineMediaCoverage(teams: string[]): "Local" | "National" | "International" {
    const hasRivalry = this.hasIntenseRivalry(teams)
    const teamCount = teams.length
    
    if (teamCount > 2 || hasRivalry) return "International"
    if (teamCount === 2) return "National"
    return "Local"
  }

  private hasIntenseRivalry(teams: string[]): boolean {
    const rivalries = [
      ["Manchester United", "Manchester City"],
      ["Liverpool", "Everton"],
      ["Real Madrid", "Barcelona"]
    ]
    
    return rivalries.some(rivalry => 
      teams.includes(rivalry[0]) && teams.includes(rivalry[1])
    )
  }

  private generateClashConsequences(teams: string[]): string[] {
    const consequences: string[] = []
    
    if (this.hasIntenseRivalry(teams)) {
      consequences.push("Increased security for future matches", "Fan restrictions", "Police presence")
    }
    
    consequences.push("Stadium repairs required", "Insurance claims", "League investigation")
    
    return consequences
  }

  private generateClashResolution(teams: string[]): string {
    if (this.hasIntenseRivalry(teams)) {
      return "Enhanced security protocols, fan education programs, community outreach"
    }
    
    return "Standard security review, damage assessment, preventive measures"
  }

  // MMA Cage vs Boxing Ring Logistics
  calculateVenueTransition(fromSport: string, toSport: string): {
    setupTime: number
    teardownTime: number
    totalCost: number
    conflicts: string[]
  } {
    const fromVenue = this.sports.get(fromSport)?.venueRequirements
    const toVenue = this.sports.get(toSport)?.venueRequirements
    
    if (!fromVenue || !toVenue) {
      return { setupTime: 0, teardownTime: 0, totalCost: 0, conflicts: [] }
    }
    
    const setupTime = fromVenue.teardownTime + toVenue.setupTime
    const teardownTime = toVenue.teardownTime
    const totalCost = fromVenue.teardownTime * 1000 + toVenue.setupTime * 1000
    const conflicts = this.identifyVenueConflicts(fromSport, toSport)
    
    return { setupTime, teardownTime, totalCost, conflicts }
  }

  private identifyVenueConflicts(fromSport: string, toSport: string): string[] {
    const conflicts: string[] = []
    
    if (fromSport === "Boxing" && toSport === "MMA") {
      conflicts.push("Ring removal required", "Cage installation", "Equipment storage")
    } else if (fromSport === "MMA" && toSport === "Boxing") {
      conflicts.push("Cage removal required", "Ring installation", "Safety barrier changes")
    }
    
    return conflicts
  }

  // Athlete Crossover System
  evaluateCrossoverPotential(athleteId: string, primarySport: string, targetSport: string): {
    potential: number
    risks: string[]
    marketability: number
    requirements: string[]
  } {
    const primary = this.sports.get(primarySport)
    const target = this.sports.get(targetSport)
    
    if (!primary || !target) {
      return { potential: 0, risks: [], marketability: 0, requirements: [] }
    }
    
    const potential = this.calculateCrossoverPotential(primarySport, targetSport)
    const risks = this.identifyCrossoverRisks(primarySport, targetSport)
    const marketability = this.calculateCrossoverMarketability(primarySport, targetSport)
    const requirements = this.identifyCrossoverRequirements(primarySport, targetSport)
    
    return { potential, risks, marketability, requirements }
  }

  private calculateCrossoverPotential(primarySport: string, targetSport: string): number {
    const crossoverMatrix: Record<string, Record<string, number>> = {
      "Boxing": {
        "MMA": 70,
        "Football": 30,
        "Basketball": 20,
        "Tennis": 25
      },
      "MMA": {
        "Boxing": 80,
        "Football": 40,
        "Basketball": 30,
        "Tennis": 35
      },
      "Football": {
        "Boxing": 25,
        "MMA": 35,
        "Basketball": 60,
        "Tennis": 45
      }
    }
    
    return crossoverMatrix[primarySport]?.[targetSport] || 20
  }

  private identifyCrossoverRisks(primarySport: string, targetSport: string): string[] {
    const risks: string[] = []
    
    if (primarySport === "Football" && targetSport === "Boxing") {
      risks.push("Injury risk from contact", "Different training requirements", "Season conflicts")
    } else if (primarySport === "Boxing" && targetSport === "MMA") {
      risks.push("Ground game learning curve", "Different rule sets", "Injury patterns")
    }
    
    risks.push("Sponsor conflicts", "Governing body restrictions", "Fan expectations")
    
    return risks
  }

  private calculateCrossoverMarketability(primarySport: string, targetSport: string): number {
    const baseMarketability = 50
    const crossoverBonus = this.calculateCrossoverPotential(primarySport, targetSport) * 0.5
    
    return Math.min(100, baseMarketability + crossoverBonus)
  }

  private identifyCrossoverRequirements(primarySport: string, targetSport: string): string[] {
    const requirements: string[] = []
    
    if (targetSport === "Boxing") {
      requirements.push("Boxing license", "Medical clearance", "Training certification")
    } else if (targetSport === "MMA") {
      requirements.push("MMA license", "Medical clearance", "Multiple discipline training")
    } else if (targetSport === "Football") {
      requirements.push("Team contract", "Medical clearance", "Fitness standards")
    }
    
    return requirements
  }

  // Injuries Across Sports
  simulateCrossSportInjury(athleteId: string, primarySport: string, secondarySport: string): {
    injury: string
    severity: number
    impact: any
    recoveryTime: number
    sportConflicts: string[]
  } {
    const primary = this.sports.get(primarySport)
    const secondary = this.sports.get(secondarySport)
    
    if (!primary || !secondary) {
      return { injury: "", severity: 0, impact: {}, recoveryTime: 0, sportConflicts: [] }
    }
    
    const injury = this.selectCrossSportInjury(primarySport, secondarySport)
    const severity = this.calculateInjurySeverity(injury, secondarySport)
    const impact = this.calculateInjuryImpact(injury, severity)
    const recoveryTime = this.calculateRecoveryTime(injury, secondarySport)
    const sportConflicts = this.identifySportConflicts(injury, primarySport, secondarySport)
    
    this.emit("crossSportInjuryOccurred", { athleteId, injury, severity, impact, recoveryTime })
    
    return { injury, severity, impact, recoveryTime, sportConflicts }
  }

  private selectCrossSportInjury(primarySport: string, secondarySport: string): string {
    const injuryTypes = {
      "Boxing-MMA": ["Hand fractures", "Facial injuries", "Concussions"],
      "Football-Boxing": ["ACL tears", "Ankle sprains", "Concussions"],
      "MMA-Football": ["Joint injuries", "Muscle strains", "Concussions"]
    }
    
    const key = `${primarySport}-${secondarySport}`
    const injuries = injuryTypes[key as keyof typeof injuryTypes] || ["General injury"]
    
    return injuries[Math.floor(Math.random() * injuries.length)]
  }

  private calculateInjurySeverity(injury: string, sport: string): number {
    const baseSeverity = 50
    
    const sportModifiers = {
      "Boxing": 1.2,
      "MMA": 1.5,
      "Football": 1.3
    }
    
    const injuryModifiers = {
      "Concussions": 1.4,
      "ACL tears": 1.6,
      "Hand fractures": 1.1,
      "Facial injuries": 1.3
    }
    
    const sportModifier = sportModifiers[sport as keyof typeof sportModifiers] || 1.0
    const injuryModifier = injuryModifiers[injury as keyof typeof injuryModifiers] || 1.0
    
    return Math.min(100, Math.round(baseSeverity * sportModifier * injuryModifier))
  }

  private calculateInjuryImpact(injury: string, severity: number): any {
    const multiplier = severity / 100
    
    return {
      primarySport: -(100 * multiplier),
      secondarySport: -(80 * multiplier),
      training: -(90 * multiplier),
      marketability: -(30 * multiplier)
    }
  }

  private calculateRecoveryTime(injury: string, sport: string): number {
    const sport = this.sports.get(sport)
    if (!sport) return 30
    
    return sport.injuryProfile.recoveryTimes.get(injury) || 30
  }

  private identifySportConflicts(injury: string, primarySport: string, secondarySport: string): string[] {
    const conflicts: string[] = []
    
    if (injury === "Concussions") {
      conflicts.push("Both sports require medical clearance", "Extended recovery period", "Return-to-play protocols")
    } else if (injury === "ACL tears") {
      conflicts.push("Long-term rehabilitation", "Season conflicts", "Performance impact")
    }
    
    return conflicts
  }

  // Doping Differences
  compareDopingRegimes(sportA: string, sportB: string): {
    differences: string[]
    risks: string[]
    costs: number
    bustPotential: number
  } {
    const regimeA = this.dopingRegimes.get(sportA)
    const regimeB = this.dopingRegimes.get(sportB)
    
    if (!regimeA || !regimeB) {
      return { differences: [], risks: [], costs: 0, bustPotential: 0 }
    }
    
    const differences = this.identifyRegimeDifferences(regimeA, regimeB)
    const risks = this.calculateRegimeRisks(regimeA, regimeB)
    const costs = regimeA.testingCost + regimeB.testingCost
    const bustPotential = Math.max(regimeA.bustPotential, regimeB.bustPotential)
    
    return { differences, risks, costs, bustPotential }
  }

  private identifyRegimeDifferences(regimeA: DopingRegime, regimeB: DopingRegime): string[] {
    const differences: string[] = []
    
    if (regimeA.testingFrequency !== regimeB.testingFrequency) {
      differences.push(`Testing frequency: ${regimeA.testingFrequency} vs ${regimeB.testingFrequency} days`)
    }
    
    if (regimeA.substances.length !== regimeB.substances.length) {
      differences.push(`Substance list: ${regimeA.substances.length} vs ${regimeB.substances.length} substances`)
    }
    
    if (regimeA.testingCost !== regimeB.testingCost) {
      differences.push(`Testing cost: $${regimeA.testingCost} vs $${regimeB.testingCost}`)
    }
    
    return differences
  }

  private calculateRegimeRisks(regimeA: DopingRegime, regimeB: DopingRegime): string[] {
    const risks: string[] = []
    
    if (regimeA.testingFrequency < regimeB.testingFrequency) {
      risks.push("More frequent testing in secondary sport")
    }
    
    if (regimeA.bustPotential > regimeB.bustPotential) {
      risks.push("Higher detection rate in primary sport")
    }
    
    risks.push("Different penalty structures", "Substance list variations", "Testing protocol differences")
    
    return risks
  }

  // League Scheduling Conflicts
  identifyScheduleConflicts(sportA: string, sportB: string, dateRange: DateRange): {
    conflicts: string[]
    severity: "Low" | "Medium" | "High"
    solutions: string[]
  } {
    const sportA_schedule = this.sports.get(sportA)?.seasonSchedule
    const sportB_schedule = this.sports.get(sportB)?.seasonSchedule
    
    if (!sportA_schedule || !sportB_schedule) {
      return { conflicts: [], severity: "Low", solutions: [] }
    }
    
    const conflicts = this.findScheduleOverlaps(sportA_schedule, sportB_schedule, dateRange)
    const severity = this.calculateConflictSeverity(conflicts, sportA_schedule.priority, sportB_schedule.priority)
    const solutions = this.generateConflictSolutions(conflicts, severity)
    
    return { conflicts, severity, solutions }
  }

  private findScheduleOverlaps(scheduleA: SeasonSchedule, scheduleB: SeasonSchedule, dateRange: DateRange): string[] {
    const conflicts: string[] = []
    
    // Check if date range overlaps with either sport's season
    if (dateRange.start < scheduleA.endDate && dateRange.end > scheduleA.startDate) {
      conflicts.push(`${scheduleA.startDate.getFullYear()} ${scheduleA.startDate.getFullYear()} season overlap`)
    }
    
    if (dateRange.start < scheduleB.endDate && dateRange.end > scheduleB.startDate) {
      conflicts.push(`${scheduleB.startDate.getFullYear()} ${scheduleB.startDate.getFullYear()} season overlap`)
    }
    
    // Check for specific break conflicts
    scheduleA.breaks.forEach(break_ => {
      if (dateRange.start < break_.end && dateRange.end > break_.start) {
        conflicts.push(`Conflicts with ${break_.reason}`)
      }
    })
    
    return conflicts
  }

  private calculateConflictSeverity(conflicts: string[], priorityA: number, priorityB: number): "Low" | "Medium" | "High" {
    if (conflicts.length === 0) return "Low"
    
    const priorityConflict = Math.abs(priorityA - priorityB) > 3
    const conflictCount = conflicts.length
    
    if (priorityConflict && conflictCount > 2) return "High"
    if (priorityConflict || conflictCount > 1) return "Medium"
    return "Low"
  }

  private generateConflictSolutions(conflicts: string[], severity: "Low" | "Medium" | "High"): string[] {
    const solutions: string[] = []
    
    if (severity === "Low") {
      solutions.push("Minor schedule adjustment", "Communication with both leagues")
    } else if (severity === "Medium") {
      solutions.push("Significant rescheduling", "League coordination", "Athlete availability check")
    } else {
      solutions.push("Major event rescheduling", "League negotiation", "Alternative venue consideration", "Athlete replacement")
    }
    
    return solutions
  }

  // Governing Body Navigation
  navigateGoverningBodies(sports: string[]): {
    challenges: string[]
    costs: number
    timeDelays: number
    corruptionRisk: number
  } {
    const bodies = this.governingBodies.filter(body => 
      body.sports.some(sport => sports.includes(sport))
    )
    
    const challenges = this.identifyGoverningChallenges(bodies)
    const costs = this.calculateGoverningCosts(bodies)
    const timeDelays = this.calculateTimeDelays(bodies)
    const corruptionRisk = this.calculateCorruptionRisk(bodies)
    
    return { challenges, costs, timeDelays, corruptionRisk }
  }

  private identifyGoverningChallenges(bodies: GoverningBody[]): string[] {
    const challenges: string[] = []
    
    bodies.forEach(body => {
      if (body.redTape > 70) {
        challenges.push(`High bureaucracy in ${body.name}`)
      }
      
      if (body.favoritism > 60) {
        challenges.push(`Potential favoritism in ${body.name}`)
      }
      
      if (body.corruption > 50) {
        challenges.push(`Corruption concerns in ${body.name}`)
      }
    })
    
    if (bodies.length > 1) {
      challenges.push("Multiple governing body coordination", "Conflicting regulations", "Jurisdiction disputes")
    }
    
    return challenges
  }

  private calculateGoverningCosts(bodies: GoverningBody[]): number {
    let totalCost = 0
    
    bodies.forEach(body => {
      totalCost += body.redTape * 100 // Bureaucracy cost
      totalCost += body.corruption * 200 // Corruption cost
    })
    
    return totalCost
  }

  private calculateTimeDelays(bodies: GoverningBody[]): number {
    let totalDelay = 0
    
    bodies.forEach(body => {
      totalDelay += body.redTape * 0.5 // Days of delay
    })
    
    return Math.round(totalDelay)
  }

  private calculateCorruptionRisk(bodies: GoverningBody[]): number {
    const avgCorruption = bodies.reduce((sum, body) => sum + body.corruption, 0) / bodies.length
    return Math.round(avgCorruption)
  }

  // Sport-Specific Sponsors
  matchAthleteToSponsor(athleteId: string, sports: string[]): {
    bestMatches: SponsorPreference[]
    conflicts: string[]
    recommendations: string[]
  } {
    const allSponsors: SponsorPreference[] = []
    
    // Collect all sponsor preferences from sports
    sports.forEach(sport => {
      const sportData = this.sports.get(sport)
      if (sportData) {
        allSponsors.push(...sportData.sponsorPreferences)
      }
    })
    
    const bestMatches = this.findBestSponsorMatches(allSponsors, sports)
    const conflicts = this.identifySponsorConflicts(bestMatches)
    const recommendations = this.generateSponsorRecommendations(bestMatches, conflicts)
    
    return { bestMatches, conflicts, recommendations }
  }

  private findBestSponsorMatches(sponsors: SponsorPreference[], sports: string[]): SponsorPreference[] {
    return sponsors.filter(sponsor => 
      sponsor.preferredSports.some(sport => sports.includes(sport))
    ).sort((a, b) => {
      const aMatch = a.preferredSports.filter(sport => sports.includes(sport)).length
      const bMatch = b.preferredSports.filter(sport => sports.includes(sport)).length
      return bMatch - aMatch
    })
  }

  private identifySponsorConflicts(sponsors: SponsorPreference[]): string[] {
    const conflicts: string[] = []
    
    sponsors.forEach(sponsor => {
      if (sponsor.conflicts.length > 0) {
        conflicts.push(`${sponsor.sponsor}: ${sponsor.conflicts.join(", ")}`)
      }
    })
    
    return conflicts
  }

  private generateSponsorRecommendations(sponsors: SponsorPreference[], conflicts: string[]): string[] {
    const recommendations: string[] = []
    
    if (sponsors.length > 0) {
      recommendations.push(`Primary recommendation: ${sponsors[0].sponsor}`)
      
      if (sponsors.length > 1) {
        recommendations.push(`Secondary option: ${sponsors[1].sponsor}`)
      }
    }
    
    if (conflicts.length > 0) {
      recommendations.push("Address sponsor conflicts before signing", "Consider exclusive deals")
    }
    
    return recommendations
  }

  // Cross-Sport Scandals
  simulateCrossSportScandal(athletes: string[], sports: string[], scandalType: string): CrossSportScandal {
    const scandal: CrossSportScandal = {
      id: `scandal_${Date.now()}`,
      athletes,
      sports,
      type: scandalType as any,
      severity: this.determineScandalSeverity(scandalType, sports),
      impact: this.calculateScandalImpact(scandalType, sports),
      resolution: this.generateScandalResolution(scandalType, sports),
      duration: this.calculateScandalDuration(scandalType, sports)
    }

    this.crossSportScandals.push(scandal)
    this.emit("crossSportScandalOccurred", scandal)
    
    return scandal
  }

  private determineScandalSeverity(scandalType: string, sports: string[]): "Minor" | "Major" | "Career-Ending" {
    const severityMap: Record<string, "Minor" | "Major" | "Career-Ending"> = {
      "Brawl": "Major",
      "Cheating": "Career-Ending",
      "Drama": "Minor",
      "Controversy": "Major"
    }
    
    const baseSeverity = severityMap[scandalType] || "Minor"
    
    // Multiple sports increase severity
    if (sports.length > 1) {
      if (baseSeverity === "Minor") return "Major"
      if (baseSeverity === "Major") return "Career-Ending"
    }
    
    return baseSeverity
  }

  private calculateScandalImpact(scandalType: string, sports: string[]): any {
    const baseImpact = {
      teamRelations: -30,
      pressCoverage: 60,
      legalRisk: 25,
      sponsorReaction: -40
    }
    
    const sportMultiplier = sports.length * 0.3
    
    return {
      teamRelations: Math.max(-100, baseImpact.teamRelations * (1 + sportMultiplier)),
      pressCoverage: Math.min(100, baseImpact.pressCoverage * (1 + sportMultiplier)),
      legalRisk: Math.min(100, baseImpact.legalRisk * (1 + sportMultiplier)),
      sponsorReaction: Math.max(-100, baseImpact.sponsorReaction * (1 + sportMultiplier))
    }
  }

  private generateScandalResolution(scandalType: string, sports: string[]): string {
    const resolutions = {
      "Brawl": "Security review, disciplinary action, public apology",
      "Cheating": "Investigation, suspension, potential ban",
      "Drama": "Public statement, media management, reconciliation",
      "Controversy": "Damage control, sponsor communication, reputation repair"
    }
    
    let resolution = resolutions[scandalType as keyof typeof resolutions] || "Standard resolution"
    
    if (sports.length > 1) {
      resolution += ", multi-sport coordination required"
    }
    
    return resolution
  }

  private calculateScandalDuration(scandalType: string, sports: string[]): number {
    const baseDuration = {
      "Brawl": 30,
      "Cheating": 180,
      "Drama": 14,
      "Controversy": 60
    }
    
    const duration = baseDuration[scandalType as keyof typeof baseDuration] || 30
    const sportMultiplier = sports.length * 0.2
    
    return Math.round(duration * (1 + sportMultiplier))
  }

  // Olympics Tie-In
  createOlympicTieIn(year: number, sports: string[]): OlympicTieIn {
    const tieIn: OlympicTieIn = {
      year,
      sports,
      amateurAthletes: this.generateAmateurAthletes(sports),
      hypeBoost: this.calculateOlympicHype(sports),
      fanbaseGrowth: this.calculateFanbaseGrowth(sports),
      sponsorInterest: this.calculateSponsorInterest(sports),
      legacyImpact: this.calculateLegacyImpact(sports)
    }

    this.olympicTieIns.push(tieIn)
    this.emit("olympicTieInCreated", tieIn)
    
    return tieIn
  }

  private generateAmateurAthletes(sports: string[]): string[] {
    const athletes: string[] = []
    
    sports.forEach(sport => {
      if (sport === "Boxing") {
        athletes.push("Amateur boxing champion", "Olympic hopeful", "Youth champion")
      } else if (sport === "MMA") {
        athletes.push("Amateur MMA fighter", "Grappling champion", "Striking specialist")
      }
    })
    
    return athletes
  }

  private calculateOlympicHype(sports: string[]): number {
    const baseHype = 50
    const sportBonus = sports.length * 10
    const boxingBonus = sports.includes("Boxing") ? 20 : 0
    
    return Math.min(100, baseHype + sportBonus + boxingBonus)
  }

  private calculateFanbaseGrowth(sports: string[]): number {
    return this.calculateOlympicHype(sports) * 0.8
  }

  private calculateSponsorInterest(sports: string[]): number {
    return this.calculateOlympicHype(sports) * 0.9
  }

  private calculateLegacyImpact(sports: string[]): number {
    return this.calculateOlympicHype(sports) * 1.2
  }

  // Getters for UI integration
  getSports(): Sport[] {
    return Array.from(this.sports.values())
  }

  getCrossSportEvents(): CrossSportEvent[] {
    return [...this.crossSportEvents]
  }

  getHooliganClashes(): HooliganClash[] {
    return [...this.hooliganClashes]
  }

  getDopingRegimes(): DopingRegime[] {
    return Array.from(this.dopingRegimes.values())
  }

  getGoverningBodies(): GoverningBody[] {
    return [...this.governingBodies]
  }

  getOlympicTieIns(): OlympicTieIn[] {
    return [...this.olympicTieIns]
  }

  getCrossSportScandals(): CrossSportScandal[] {
    return [...this.crossSportScandals]
  }
}
