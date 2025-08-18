import { EventEmitter } from "events"

export interface PressConferenceEvent {
  type: "Pre-Fight" | "Post-Fight" | "Controversy" | "Announcement"
  participants: string[]
  controversyLevel: number // 1-100
  fines: number
  suspensions: number
  viralPotential: number
  mediaReaction: "Positive" | "Neutral" | "Negative" | "Scandalous"
  consequences: string[]
}

export interface TabloidScandal {
  type: "Club Fight" | "Arrest" | "Cheating" | "Drama" | "Controversy"
  severity: "Minor" | "Major" | "Career-Ending"
  fighter: string
  details: string
  marketabilityImpact: number
  sponsorReaction: "Support" | "Neutral" | "Drop" | "Legal Action"
  publicPerception: number
  resolution: string
  duration: number // days
}

export interface FakeNewsEvent {
  headline: string
  source: string
  credibility: number // 1-100
  fighter: string
  responseOptions: {
    confirm: { impact: any; consequences: string[] }
    deny: { impact: any; consequences: string[] }
    silence: { impact: any; consequences: string[] }
  }
  publicPerception: number
  mediaFallout: string[]
}

export interface NationalPrideEvent {
  countries: string[]
  eventType: "Fight" | "Tournament" | "Championship"
  intensity: number // 1-100
  ticketSalesBoost: number
  ppvInterestBoost: number
  commentaryModifiers: string[]
  specialEventStatus: boolean
  diplomaticImplications: string[]
}

export interface FanStalkerEvent {
  fanId: string
  fighter: string
  boundaryCrossed: "Minor" | "Major" | "Criminal"
  securityRequired: boolean
  stressImpact: number
  legalAction: boolean
  mediaCoverage: "None" | "Local" | "National" | "International"
  resolution: string
}

export interface SocialMediaMetrics {
  platform: "Instagram" | "TikTok" | "Twitter" | "YouTube"
  followers: number
  engagement: number
  viralPosts: number
  brandDeals: number
  influenceScore: number
  controversyLevel: number
  monetization: number
}

export interface PostFightInterview {
  fighter: string
  response: "Humble" | "Arrogant" | "Controversial" | "Professional"
  fanbaseReaction: number
  sponsorReaction: number
  mediaReaction: number
  futureOpportunities: string[]
  consequences: string[]
}

export interface PressLeak {
  type: "Sparring Footage" | "Injury Report" | "Strategy" | "Personal Life"
  source: "Internal" | "External" | "Accidental" | "Intentional"
  impact: {
    bettingLines: number
    fighterConfidence: number
    opponentPreparation: number
    mediaInterest: number
  }
  containment: "Contained" | "Limited Spread" | "Viral" | "Uncontrollable"
  consequences: string[]
}

export interface RingAnnouncer {
  name: string
  tier: "Amateur" | "Professional" | "Elite" | "Iconic"
  cost: number
  brandPerception: number
  crowdReaction: number
  availability: boolean
  specialties: string[]
}

export interface WalkoutMusic {
  track: string
  artist: string
  licensingCost: number
  fanExcitement: number
  brandAlignment: number
  availability: "Free" | "Licensed" | "Exclusive" | "Custom"
  restrictions: string[]
}

export class MediaDynamicsEngine extends EventEmitter {
  private pressConferences: PressConferenceEvent[]
  private tabloidScandals: TabloidScandal[]
  private fakeNewsEvents: FakeNewsEvent[]
  private nationalPrideEvents: NationalPrideEvent[]
  private fanStalkerEvents: FanStalkerEvent[]
  private socialMediaMetrics: Map<string, SocialMediaMetrics>
  private postFightInterviews: PostFightInterview[]
  private pressLeaks: PressLeak[]
  private ringAnnouncers: RingAnnouncer[]
  private walkoutMusic: WalkoutMusic[]
  private mediaFallout: Map<string, any>

  constructor() {
    super()
    this.initializeDefaultValues()
  }

  private initializeDefaultValues(): void {
    this.pressConferences = []
    this.tabloidScandals = []
    this.fakeNewsEvents = []
    this.nationalPrideEvents = []
    this.fanStalkerEvents = []
    this.socialMediaMetrics = new Map()
    this.postFightInterviews = []
    this.pressLeaks = []
    this.ringAnnouncers = []
    this.walkoutMusic = []
    this.mediaFallout = new Map()
  }

  // Press Conference System
  simulatePressConference(
    type: string, 
    participants: string[], 
    controversyLevel: number
  ): PressConferenceEvent {
    const event: PressConferenceEvent = {
      type: type as any,
      participants,
      controversyLevel,
      fines: this.calculateFines(controversyLevel),
      suspensions: this.calculateSuspensions(controversyLevel),
      viralPotential: this.calculateViralPotential(controversyLevel),
      mediaReaction: this.determineMediaReaction(controversyLevel),
      consequences: this.generateConsequences(controversyLevel)
    }

    this.pressConferences.push(event)
    this.emit("pressConferenceHeld", event)
    return event
  }

  private calculateFines(controversyLevel: number): number {
    if (controversyLevel > 80) return 50000
    if (controversyLevel > 60) return 25000
    if (controversyLevel > 40) return 10000
    if (controversyLevel > 20) return 5000
    return 0
  }

  private calculateSuspensions(controversyLevel: number): number {
    if (controversyLevel > 90) return 365 // 1 year
    if (controversyLevel > 80) return 180 // 6 months
    if (controversyLevel > 60) return 90  // 3 months
    if (controversyLevel > 40) return 30  // 1 month
    return 0
  }

  private calculateViralPotential(controversyLevel: number): number {
    return Math.min(100, controversyLevel * 1.2)
  }

  private determineMediaReaction(controversyLevel: number): "Positive" | "Neutral" | "Negative" | "Scandalous" {
    if (controversyLevel > 80) return "Scandalous"
    if (controversyLevel > 60) return "Negative"
    if (controversyLevel > 40) return "Neutral"
    if (controversyLevel > 20) return "Positive"
    return "Positive"
  }

  private generateConsequences(controversyLevel: number): string[] {
    const consequences: string[] = []
    
    if (controversyLevel > 80) {
      consequences.push("Sponsor reviews", "Commission investigation", "Media blackout")
    } else if (controversyLevel > 60) {
      consequences.push("Sponsor warnings", "Commission fine", "Negative press")
    } else if (controversyLevel > 40) {
      consequences.push("Minor media attention", "Fan reaction")
    } else {
      consequences.push("Positive media coverage", "Fan engagement")
    }
    
    return consequences
  }

  // Tabloid Scandal System
  generateTabloidScandal(fighterId: string, scandalType: string): TabloidScandal {
    const scandal: TabloidScandal = this.createTabloidScandal(fighterId, scandalType)
    
    this.tabloidScandals.push(scandal)
    this.emit("tabloidScandalGenerated", scandal)
    
    return scandal
  }

  private createTabloidScandal(fighterId: string, scandalType: string): TabloidScandal {
    const scandals = {
      "Club Fight": {
        severity: "Minor" as const,
        details: "Involved in altercation at nightclub",
        marketabilityImpact: -15,
        sponsorReaction: "Warning" as const,
        publicPerception: -20,
        resolution: "Apology issued, community service",
        duration: 30
      },
      "Arrest": {
        severity: "Major" as const,
        details: "Arrested for disorderly conduct",
        marketabilityImpact: -40,
        sponsorReaction: "Drop" as const,
        publicPerception: -50,
        resolution: "Legal proceedings, probation",
        duration: 90
      },
      "Cheating": {
        severity: "Career-Ending" as const,
        details: "Allegations of performance enhancement",
        marketabilityImpact: -80,
        sponsorReaction: "Legal Action" as const,
        publicPerception: -90,
        resolution: "Commission investigation, potential ban",
        duration: 365
      },
      "Drama": {
        severity: "Minor" as const,
        details: "Social media feud with rival",
        marketabilityImpact: -10,
        sponsorReaction: "Neutral" as const,
        publicPerception: -15,
        resolution: "Public apology, reconciliation",
        duration: 14
      },
      "Controversy": {
        severity: "Major" as const,
        details: "Inappropriate comments during interview",
        marketabilityImpact: -30,
        sponsorReaction: "Warning" as const,
        publicPerception: -35,
        resolution: "Sensitivity training, public statement",
        duration: 60
      }
    }

    const scandal = scandals[scandalType as keyof typeof scandals] || scandals.Drama
    return {
      type: scandalType as any,
      fighter: fighterId,
      ...scandal
    }
  }

  // Fake News System
  createFakeNewsEvent(fighterId: string, headline: string, source: string): FakeNewsEvent {
    const event: FakeNewsEvent = {
      headline,
      source,
      credibility: Math.random() * 100,
      fighter: fighterId,
      responseOptions: this.generateResponseOptions(),
      publicPerception: 50,
      mediaFallout: []
    }

    this.fakeNewsEvents.push(event)
    this.emit("fakeNewsCreated", event)
    
    return event
  }

  private generateResponseOptions(): any {
    return {
      confirm: {
        impact: { marketability: -30, sponsorRelations: -25, legalRisk: 40 },
        consequences: ["Sponsor termination", "Legal investigation", "Public backlash"]
      },
      deny: {
        impact: { marketability: -10, sponsorRelations: -5, legalRisk: 20 },
        consequences: ["Legal action against source", "Public statement", "Minor reputation hit"]
      },
      silence: {
        impact: { marketability: -20, sponsorRelations: -15, legalRisk: 30 },
        consequences: ["Speculation continues", "Sponsor concern", "Media pressure"]
      }
    }
  }

  handleFakeNewsResponse(fighterId: string, response: "confirm" | "deny" | "silence"): {
    impact: any
    consequences: string[]
    mediaFallout: string[]
  } {
    const event = this.fakeNewsEvents.find(e => e.fighter === fighterId)
    if (!event) return { impact: {}, consequences: [], mediaFallout: [] }

    const option = event.responseOptions[response]
    event.publicPerception = this.calculatePublicPerception(response, event.credibility)
    
    const mediaFallout = this.generateMediaFallout(response, event.credibility)
    event.mediaFallout = mediaFallout

    this.emit("fakeNewsResponse", { fighterId, response, impact: option.impact, consequences: option.consequences })
    
    return {
      impact: option.impact,
      consequences: option.consequences,
      mediaFallout
    }
  }

  private calculatePublicPerception(response: string, credibility: number): number {
    const basePerception = 50
    
    switch (response) {
      case "confirm":
        return Math.max(0, basePerception - 40)
      case "deny":
        return Math.min(100, basePerception + (100 - credibility) * 0.5)
      case "silence":
        return Math.max(0, basePerception - 20)
      default:
        return basePerception
    }
  }

  private generateMediaFallout(response: string, credibility: number): string[] {
    const fallout: string[] = []
    
    if (credibility < 30) {
      fallout.push("Source credibility questioned", "Fact-checking initiated")
    }
    
    switch (response) {
      case "confirm":
        fallout.push("Major media coverage", "Sponsor statements", "Commission review")
        break
      case "deny":
        fallout.push("Legal threats", "Source investigation", "Public support")
        break
      case "silence":
        fallout.push("Speculation continues", "Media pressure", "Fan concern")
        break
    }
    
    return fallout
  }

  // National Pride System
  createNationalPrideEvent(countries: string[], eventType: string): NationalPrideEvent {
    const event: NationalPrideEvent = {
      countries,
      eventType: eventType as any,
      intensity: this.calculateNationalPrideIntensity(countries),
      ticketSalesBoost: this.calculateTicketBoost(countries),
      ppvInterestBoost: this.calculatePPVBoost(countries),
      commentaryModifiers: this.generateCommentaryModifiers(countries),
      specialEventStatus: countries.length > 2,
      diplomaticImplications: this.generateDiplomaticImplications(countries)
    }

    this.nationalPrideEvents.push(event)
    this.emit("nationalPrideEventCreated", event)
    
    return event
  }

  private calculateNationalPrideIntensity(countries: string[]): number {
    const rivalries = [
      ["USA", "Mexico"],
      ["UK", "Ireland"],
      ["Brazil", "Argentina"],
      ["Japan", "South Korea"],
      ["Russia", "Ukraine"]
    ]
    
    let intensity = 50
    
    rivalries.forEach(rivalry => {
      if (countries.includes(rivalry[0]) && countries.includes(rivalry[1])) {
        intensity += 30
      }
    })
    
    if (countries.length > 2) intensity += 20
    
    return Math.min(100, intensity)
  }

  private calculateTicketBoost(countries: string[]): number {
    const baseBoost = 20
    const rivalryBonus = this.calculateNationalPrideIntensity(countries) * 0.5
    return Math.min(100, baseBoost + rivalryBonus)
  }

  private calculatePPVBoost(countries: string[]): number {
    return this.calculateTicketBoost(countries) * 0.8
  }

  private generateCommentaryModifiers(countries: string[]): string[] {
    const modifiers: string[] = []
    
    countries.forEach(country => {
      modifiers.push(`${country} national anthem`, `${country} flag display`, `${country} commentary team`)
    })
    
    if (countries.length > 2) {
      modifiers.push("International broadcast", "Multi-language commentary", "Global press coverage")
    }
    
    return modifiers
  }

  private generateDiplomaticImplications(countries: string[]): string[] {
    const implications: string[] = []
    
    if (countries.includes("USA") && countries.includes("Russia")) {
      implications.push("Political tension", "Diplomatic presence", "Security concerns")
    }
    
    if (countries.includes("UK") && countries.includes("Ireland")) {
      implications.push("Historical significance", "Cultural sensitivity", "Political attention")
    }
    
    return implications
  }

  // Fan Stalker System
  simulateFanStalkerEvent(fighterId: string, boundaryLevel: string): FanStalkerEvent {
    const event: FanStalkerEvent = {
      fanId: `fan_${Date.now()}`,
      fighter: fighterId,
      boundaryCrossed: boundaryLevel as any,
      securityRequired: boundaryLevel !== "Minor",
      stressImpact: this.calculateStressImpact(boundaryLevel),
      legalAction: boundaryLevel === "Criminal",
      mediaCoverage: this.determineMediaCoverage(boundaryLevel),
      resolution: this.generateStalkerResolution(boundaryLevel)
    }

    this.fanStalkerEvents.push(event)
    this.emit("fanStalkerEventOccurred", event)
    
    return event
  }

  private calculateStressImpact(boundaryLevel: string): number {
    const impacts = {
      Minor: 15,
      Major: 35,
      Criminal: 60
    }
    return impacts[boundaryLevel as keyof typeof impacts] || 0
  }

  private determineMediaCoverage(boundaryLevel: string): "None" | "Local" | "National" | "International" {
    const coverage = {
      Minor: "None" as const,
      Major: "Local" as const,
      Criminal: "National" as const
    }
    return coverage[boundaryLevel as keyof typeof coverage] || "None"
  }

  private generateStalkerResolution(boundaryLevel: string): string {
    const resolutions = {
      Minor: "Warning issued, no further action",
      Major: "Restraining order, security increased",
      Criminal: "Arrest, prosecution, permanent ban"
    }
    return resolutions[boundaryLevel as keyof typeof resolutions] || "Unknown"
  }

  // Social Media System
  updateSocialMediaMetrics(fighterId: string, platform: string, metrics: Partial<SocialMediaMetrics>): {
    newMetrics: SocialMediaMetrics
    influenceChange: number
    monetizationChange: number
  } {
    const current = this.socialMediaMetrics.get(fighterId) || this.initializeSocialMediaMetrics(fighterId, platform)
    const oldInfluence = current.influenceScore
    const oldMonetization = current.monetization
    
    const newMetrics: SocialMediaMetrics = {
      ...current,
      ...metrics,
      influenceScore: this.calculateInfluenceScore({ ...current, ...metrics }),
      monetization: this.calculateMonetization({ ...current, ...metrics })
    }
    
    this.socialMediaMetrics.set(fighterId, newMetrics)
    
    const influenceChange = newMetrics.influenceScore - oldInfluence
    const monetizationChange = newMetrics.monetization - oldMonetization
    
    this.emit("socialMediaUpdated", { fighterId, newMetrics, influenceChange, monetizationChange })
    
    return { newMetrics, influenceChange, monetizationChange }
  }

  private initializeSocialMediaMetrics(fighterId: string, platform: string): SocialMediaMetrics {
    return {
      platform: platform as any,
      followers: 1000,
      engagement: 5,
      viralPosts: 0,
      brandDeals: 0,
      influenceScore: 25,
      controversyLevel: 0,
      monetization: 100
    }
  }

  private calculateInfluenceScore(metrics: SocialMediaMetrics): number {
    let score = 0
    
    score += Math.min(50, metrics.followers / 10000) // Follower bonus
    score += Math.min(20, metrics.engagement * 2) // Engagement bonus
    score += Math.min(15, metrics.viralPosts * 3) // Viral bonus
    score += Math.min(15, metrics.brandDeals * 3) // Brand deal bonus
    score -= Math.min(30, metrics.controversyLevel * 0.3) // Controversy penalty
    
    return Math.max(0, Math.min(100, score))
  }

  private calculateMonetization(metrics: SocialMediaMetrics): number {
    const baseMonetization = 100
    const followerBonus = metrics.followers * 0.01
    const engagementBonus = metrics.engagement * 10
    const brandDealBonus = metrics.brandDeals * 500
    const controversyPenalty = metrics.controversyLevel * 2
    
    return Math.max(0, baseMonetization + followerBonus + engagementBonus + brandDealBonus - controversyPenalty)
  }

  // Post-Fight Interview System
  conductPostFightInterview(fighterId: string, response: string): PostFightInterview {
    const interview: PostFightInterview = {
      fighter: fighterId,
      response: response as any,
      fanbaseReaction: this.calculateFanbaseReaction(response),
      sponsorReaction: this.calculateSponsorReaction(response),
      mediaReaction: this.calculateMediaReaction(response),
      futureOpportunities: this.generateFutureOpportunities(response),
      consequences: this.generateInterviewConsequences(response)
    }

    this.postFightInterviews.push(interview)
    this.emit("postFightInterviewConducted", interview)
    
    return interview
  }

  private calculateFanbaseReaction(response: string): number {
    const reactions = {
      Humble: 85,
      Professional: 75,
      Controversial: 40,
      Arrogant: 30
    }
    return reactions[response as keyof typeof reactions] || 50
  }

  private calculateSponsorReaction(response: string): number {
    const reactions = {
      Humble: 90,
      Professional: 85,
      Controversial: 35,
      Arrogant: 25
    }
    return reactions[response as keyof typeof reactions] || 50
  }

  private calculateMediaReaction(response: string): number {
    const reactions = {
      Humble: 70,
      Professional: 80,
      Controversial: 90,
      Arrogant: 60
    }
    return reactions[response as keyof typeof reactions] || 50
  }

  private generateFutureOpportunities(response: string): string[] {
    const opportunities = {
      Humble: ["Sponsor deals", "Media appearances", "Fan events"],
      Professional: ["Business opportunities", "Commentary roles", "Brand partnerships"],
      Controversial: ["Reality TV", "Podcast appearances", "Controversial sponsors"],
      Arrogant: ["Limited opportunities", "Fan backlash", "Sponsor concerns"]
    }
    return opportunities[response as keyof typeof opportunities] || []
  }

  private generateInterviewConsequences(response: string): string[] {
    const consequences = {
      Humble: ["Positive fan reaction", "Sponsor interest", "Media praise"],
      Professional: ["Respect from industry", "Business opportunities", "Fan support"],
      Controversial: ["Media attention", "Fan division", "Sponsor review"],
      Arrogant: ["Fan backlash", "Sponsor concern", "Negative press"]
    }
    return consequences[response as keyof typeof consequences] || []
  }

  // Press Leak System
  simulatePressLeak(fighterId: string, leakType: string, source: string): PressLeak {
    const leak: PressLeak = {
      type: leakType as any,
      source: source as any,
      impact: this.calculateLeakImpact(leakType),
      containment: this.determineContainment(source),
      consequences: this.generateLeakConsequences(leakType, source)
    }

    this.pressLeaks.push(leak)
    this.emit("pressLeakOccurred", { fighterId, leak })
    
    return leak
  }

  private calculateLeakImpact(leakType: string): any {
    const impacts = {
      "Sparring Footage": { bettingLines: 20, fighterConfidence: -15, opponentPreparation: 25, mediaInterest: 30 },
      "Injury Report": { bettingLines: 40, fighterConfidence: -25, opponentPreparation: 35, mediaInterest: 50 },
      "Strategy": { bettingLines: 60, fighterConfidence: -35, opponentPreparation: 45, mediaInterest: 40 },
      "Personal Life": { bettingLines: 10, fighterConfidence: -10, opponentPreparation: 5, mediaInterest: 60 }
    }
    return impacts[leakType as keyof typeof impacts] || impacts["Personal Life"]
  }

  private determineContainment(source: string): "Contained" | "Limited Spread" | "Viral" | "Uncontrollable" {
    const containment = {
      Internal: "Contained" as const,
      External: "Limited Spread" as const,
      Accidental: "Viral" as const,
      Intentional: "Uncontrollable" as const
    }
    return containment[source as keyof typeof containment] || "Limited Spread"
  }

  private generateLeakConsequences(leakType: string, source: string): string[] {
    const consequences: string[] = []
    
    if (source === "Internal") {
      consequences.push("Internal investigation", "Disciplinary action", "Security review")
    } else if (source === "External") {
      consequences.push("Legal action", "Security breach", "Damage control")
    } else if (source === "Accidental") {
      consequences.push("Public statement", "Apology", "Security improvement")
    } else if (source === "Intentional") {
      consequences.push("Criminal investigation", "Legal prosecution", "Industry ban")
    }
    
    if (leakType === "Strategy") {
      consequences.push("Fight plan compromised", "Opponent advantage", "Tactical adjustment required")
    }
    
    return consequences
  }

  // Ring Announcer System
  hireRingAnnouncer(announcer: RingAnnouncer): {
    cost: number
    brandPerception: number
    crowdReaction: number
  } {
    this.ringAnnouncers.push(announcer)
    this.emit("ringAnnouncerHired", announcer)
    
    return {
      cost: announcer.cost,
      brandPerception: announcer.brandPerception,
      crowdReaction: announcer.crowdReaction
    }
  }

  // Walkout Music System
  selectWalkoutMusic(track: string, artist: string, licensingType: string): WalkoutMusic {
    const music: WalkoutMusic = {
      track,
      artist,
      licensingCost: this.calculateLicensingCost(licensingType),
      fanExcitement: this.calculateFanExcitement(track, artist),
      brandAlignment: this.calculateBrandAlignment(track, artist),
      availability: licensingType as any,
      restrictions: this.generateMusicRestrictions(licensingType)
    }

    this.walkoutMusic.push(music)
    this.emit("walkoutMusicSelected", music)
    
    return music
  }

  private calculateLicensingCost(licensingType: string): number {
    const costs = {
      Free: 0,
      Licensed: 5000,
      Exclusive: 25000,
      Custom: 15000
    }
    return costs[licensingType as keyof typeof costs] || 0
  }

  private calculateFanExcitement(track: string, artist: string): number {
    // This would typically use a database of popular tracks
    const popularArtists = ["Drake", "DMX", "Eminem", "50 Cent", "Jay-Z"]
    const baseExcitement = 50
    
    if (popularArtists.includes(artist)) {
      return Math.min(100, baseExcitement + 30)
    }
    
    return baseExcitement
  }

  private calculateBrandAlignment(track: string, artist: string): number {
    // This would check brand guidelines and content
    return 75 // Default moderate alignment
  }

  private generateMusicRestrictions(licensingType: string): string[] {
    const restrictions: string[] = []
    
    if (licensingType === "Licensed") {
      restrictions.push("Limited usage rights", "Geographic restrictions")
    } else if (licensingType === "Exclusive") {
      restrictions.push("Exclusive rights", "No competitor usage")
    } else if (licensingType === "Custom") {
      restrictions.push("Original composition", "Full rights")
    }
    
    return restrictions
  }

  // Getters for UI integration
  getPressConferences(): PressConferenceEvent[] {
    return [...this.pressConferences]
  }

  getTabloidScandals(): TabloidScandal[] {
    return [...this.tabloidScandals]
  }

  getFakeNewsEvents(): FakeNewsEvent[] {
    return [...this.fakeNewsEvents]
  }

  getNationalPrideEvents(): NationalPrideEvent[] {
    return [...this.nationalPrideEvents]
  }

  getFanStalkerEvents(): FanStalkerEvent[] {
    return [...this.fanStalkerEvents]
  }

  getSocialMediaMetrics(fighterId: string): SocialMediaMetrics | undefined {
    return this.socialMediaMetrics.get(fighterId)
  }

  getPostFightInterviews(): PostFightInterview[] {
    return [...this.postFightInterviews]
  }

  getPressLeaks(): PressLeak[] {
    return [...this.pressLeaks]
  }

  getRingAnnouncers(): RingAnnouncer[] {
    return [...this.ringAnnouncers]
  }

  getWalkoutMusic(): WalkoutMusic[] {
    return [...this.walkoutMusic]
  }
}
