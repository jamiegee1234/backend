import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"

export interface NewsStory {
  id: string
  headline: string
  content: string
  type: "positive" | "negative" | "neutral" | "scandal"
  outlet: string
  timestamp: number
  impact: {
    fame: number
    reputation: number
    fanGain: number
    fanLoss: number
  }
  trending: boolean
}

export interface Interview {
  id: string
  outlet: string
  interviewer: string
  questions: InterviewQuestion[]
  scheduled_time: number
  completed: boolean
  reputation_impact: number
}

export interface InterviewQuestion {
  id: string
  question: string
  options: InterviewOption[]
  topic: "career" | "personal" | "controversy" | "future"
}

export interface InterviewOption {
  text: string
  consequences: {
    reputation: number
    fame: number
    relationship_changes?: Record<string, number>
  }
  personality_requirement?: string
}

export interface Scandal {
  id: string
  title: string
  description: string
  severity: number // 1-10
  type: "addiction" | "relationship" | "legal" | "financial" | "behavior"
  evidence_strength: number // 0-100
  public_awareness: number // 0-100
  timestamp: number
  resolved: boolean
  resolution_method?: string
}

export class MediaManager extends EventEmitter {
  private gameEngine: GameEngine
  private newsStories: NewsStory[] = []
  private activeScandals: Scandal[] = []
  private scheduledInterviews: Interview[] = []
  private mediaRelationships: Map<string, number> = new Map() // outlet -> relationship score
  private lastNewsCheck = 0

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine
    this.initializeMediaOutlets()
  }

  async initialize(): Promise<void> {
    console.log("📰 Initializing Media Manager...")
    this.setupEventListeners()
    this.scheduleRandomNews()
  }

  private initializeMediaOutlets(): void {
    const outlets = [
      "Rolling Stone",
      "Billboard",
      "TMZ",
      "Entertainment Weekly",
      "Variety",
      "The Hollywood Reporter",
      "Pitchfork",
      "Complex",
      "XXL Magazine",
      "Spin",
    ]

    outlets.forEach((outlet) => {
      this.mediaRelationships.set(outlet, 50) // Neutral starting relationship
    })
  }

  private setupEventListeners(): void {
    const careerManager = this.gameEngine.getCareerManager()
    const mentalHealthManager = this.gameEngine.getMentalHealthManager()

    // Career events generate news
    careerManager.on("opportunityCompleted", (opportunity: any) => {
      if (opportunity.difficulty === "hard" || opportunity.difficulty === "expert") {
        this.generateNewsStory("positive", `Rising Star Delivers Stunning Performance`, opportunity.title)
      }
    })

    careerManager.on("fameLevelUp", (data: any) => {
      this.generateNewsStory(
        "positive",
        `Artist Reaches ${data.newLevel} Status`,
        `The music world is buzzing about this rising talent.`,
      )
    })

    // Mental health events can become scandals
    mentalHealthManager.on("breakdown", (breakdown: any) => {
      if (Math.random() < 0.7) {
        // 70% chance breakdown becomes public
        this.createScandal("behavior", breakdown.description, 6)
      }
    })

    mentalHealthManager.on("addictionScandal", (data: any) => {
      this.createScandal("addiction", data.scandal.description, 8)
    })
  }

  update(deltaTime: number): void {
    const now = Date.now()

    if (now - this.lastNewsCheck > 120000) {
      // Check every 2 minutes
      this.checkForRandomNews()
      this.updateScandalProgression()
      this.lastNewsCheck = now
    }
  }

  private checkForRandomNews(): void {
    const character = this.gameEngine.getCharacterManager().getCharacter()
    const fame = this.gameEngine.getCareerManager().getFame()

    // Higher fame = more likely to be in news
    const newsChance = Math.min(0.3, fame / 1000)

    if (Math.random() < newsChance) {
      this.generateRandomNews()
    }

    // Interview opportunities
    if (fame > 200 && Math.random() < 0.1) {
      this.generateInterviewOpportunity()
    }
  }

  private generateRandomNews(): void {
    const newsTemplates = [
      {
        type: "positive" as const,
        headlines: [
          "Artist's Latest Track Climbing the Charts",
          "Rising Star Spotted at Charity Event",
          "Music Industry Insiders Praise New Talent",
          "Fans Rally Behind Emerging Artist",
        ],
        impact: { fame: 20, reputation: 10, fanGain: 500, fanLoss: 0 },
      },
      {
        type: "negative" as const,
        headlines: [
          "Artist Criticized for Recent Comments",
          "Disappointing Performance Leaves Fans Wanting More",
          "Industry Veterans Question Artist's Authenticity",
          "Social Media Backlash Grows",
        ],
        impact: { fame: 10, reputation: -15, fanGain: 0, fanLoss: 300 },
      },
      {
        type: "neutral" as const,
        headlines: [
          "Artist Spotted at Local Coffee Shop",
          "Behind the Scenes: A Day in the Studio",
          "What's Next for This Rising Talent?",
          "Artist Collaborates with Local Musicians",
        ],
        impact: { fame: 5, reputation: 0, fanGain: 100, fanLoss: 0 },
      },
    ]

    const template = newsTemplates[Math.floor(Math.random() * newsTemplates.length)]
    const headline = template.headlines[Math.floor(Math.random() * template.headlines.length)]

    this.generateNewsStory(template.type, headline, this.generateNewsContent(template.type), template.impact)
  }

  private generateNewsContent(type: string): string {
    const contentTemplates = {
      positive: [
        "Sources close to the artist report exceptional dedication to their craft.",
        "Industry professionals are taking notice of this emerging talent.",
        "The artist's authentic approach is resonating with audiences.",
      ],
      negative: [
        "Critics are questioning recent decisions and public statements.",
        "Some fans express disappointment with the artist's recent direction.",
        "Industry insiders suggest the artist may need better guidance.",
      ],
      neutral: [
        "The artist continues to work on new material and build their fanbase.",
        "Recent activities suggest exciting developments on the horizon.",
        "The music community watches with interest as this career unfolds.",
      ],
    }

    const templates = contentTemplates[type as keyof typeof contentTemplates] || contentTemplates.neutral
    return templates[Math.floor(Math.random() * templates.length)]
  }

  private generateNewsStory(
    type: NewsStory["type"],
    headline: string,
    content: string,
    impact?: NewsStory["impact"],
  ): void {
    const outlets = Array.from(this.mediaRelationships.keys())
    const outlet = outlets[Math.floor(Math.random() * outlets.length)]

    const story: NewsStory = {
      id: `news_${Date.now()}`,
      headline,
      content,
      type,
      outlet,
      timestamp: Date.now(),
      impact: impact || { fame: 0, reputation: 0, fanGain: 0, fanLoss: 0 },
      trending: Math.random() < 0.3, // 30% chance to trend
    }

    this.newsStories.unshift(story)

    // Keep only last 50 stories
    if (this.newsStories.length > 50) {
      this.newsStories = this.newsStories.slice(0, 50)
    }

    // Apply impact
    this.applyNewsImpact(story)

    this.emit("newsStory", story)
  }

  private applyNewsImpact(story: NewsStory): void {
    const careerManager = this.gameEngine.getCareerManager()
    const characterManager = this.gameEngine.getCharacterManager()

    // Apply fame and reputation changes
    if (story.impact.fame !== 0) {
      careerManager.addFame(story.impact.fame)
    }

    // Update media relationship based on story type
    const currentRelationship = this.mediaRelationships.get(story.outlet) || 50
    let relationshipChange = 0

    switch (story.type) {
      case "positive":
        relationshipChange = 2
        break
      case "negative":
        relationshipChange = -3
        break
      case "scandal":
        relationshipChange = -5
        break
    }

    this.mediaRelationships.set(story.outlet, Math.max(0, Math.min(100, currentRelationship + relationshipChange)))
  }

  private createScandal(type: Scandal["type"], description: string, severity: number): void {
    const scandal: Scandal = {
      id: `scandal_${Date.now()}`,
      title: this.generateScandalTitle(type),
      description,
      severity,
      type,
      evidence_strength: Math.floor(Math.random() * 100),
      public_awareness: Math.floor(Math.random() * 50) + 20,
      timestamp: Date.now(),
      resolved: false,
    }

    this.activeScandals.push(scandal)

    // Generate news story about scandal
    this.generateNewsStory("scandal", scandal.title, scandal.description, {
      fame: severity * 10, // Scandals increase fame but hurt reputation
      reputation: -severity * 5,
      fanGain: severity * 50,
      fanLoss: severity * 100,
    })

    this.emit("scandalCreated", scandal)
  }

  private generateScandalTitle(type: Scandal["type"]): string {
    const titles = {
      addiction: ["Substance Abuse Allegations Surface", "Addiction Struggles Revealed", "Rehab Rumors Swirl"],
      relationship: ["Secret Romance Exposed", "Cheating Scandal Breaks", "Love Triangle Drama Unfolds"],
      legal: ["Legal Troubles Mount", "Lawsuit Filed Against Artist", "Court Date Set"],
      financial: ["Financial Irregularities Discovered", "Tax Issues Surface", "Money Management Questions"],
      behavior: [
        "Public Meltdown Caught on Camera",
        "Erratic Behavior Concerns Fans",
        "Controversial Statements Spark Outrage",
      ],
    }

    const typeTitle = titles[type] || titles.behavior
    return typeTitle[Math.floor(Math.random() * typeTitle.length)]
  }

  private updateScandalProgression(): void {
    this.activeScandals.forEach((scandal) => {
      if (!scandal.resolved) {
        // Scandals naturally lose public attention over time
        scandal.public_awareness = Math.max(0, scandal.public_awareness - 2)

        // If awareness drops to 0, scandal is effectively resolved
        if (scandal.public_awareness === 0) {
          scandal.resolved = true
          this.emit("scandalResolved", scandal)
        }
      }
    })
  }

  private generateInterviewOpportunity(): void {
    const outlets = Array.from(this.mediaRelationships.keys())
    const outlet = outlets[Math.floor(Math.random() * outlets.length)]

    const interview: Interview = {
      id: `interview_${Date.now()}`,
      outlet,
      interviewer: this.generateInterviewerName(),
      questions: this.generateInterviewQuestions(),
      scheduled_time: Date.now() + Math.floor(Math.random() * 7) * 24 * 60 * 60 * 1000, // Within a week
      completed: false,
      reputation_impact: 0,
    }

    this.scheduledInterviews.push(interview)
    this.emit("interviewOpportunity", interview)
  }

  private generateInterviewerName(): string {
    const names = [
      "Sarah Johnson",
      "Mike Chen",
      "Jessica Rodriguez",
      "David Kim",
      "Amanda Thompson",
      "Chris Martinez",
      "Lisa Wang",
      "Ryan O'Connor",
    ]
    return names[Math.floor(Math.random() * names.length)]
  }

  private generateInterviewQuestions(): InterviewQuestion[] {
    const questionPool = [
      {
        id: "career_start",
        question: "How did you get started in the music industry?",
        topic: "career" as const,
        options: [
          {
            text: "I've been passionate about music since childhood and worked hard to get here.",
            consequences: { reputation: 5, fame: 2 },
          },
          {
            text: "It was mostly luck and being in the right place at the right time.",
            consequences: { reputation: -2, fame: 1 },
          },
          {
            text: "I had connections in the industry that helped me get my foot in the door.",
            consequences: { reputation: -3, fame: 3 },
          },
        ],
      },
      {
        id: "inspiration",
        question: "What inspires your music?",
        topic: "career" as const,
        options: [
          {
            text: "My personal experiences and the struggles I've overcome.",
            consequences: { reputation: 8, fame: 3 },
          },
          {
            text: "I draw inspiration from other successful artists in the industry.",
            consequences: { reputation: 2, fame: 1 },
          },
          {
            text: "Whatever sells and connects with my audience.",
            consequences: { reputation: -5, fame: 5 },
          },
        ],
      },
      {
        id: "controversy",
        question: "How do you handle criticism and controversy?",
        topic: "controversy" as const,
        options: [
          {
            text: "I try to learn from valid criticism and ignore the rest.",
            consequences: { reputation: 6, fame: 1 },
          },
          {
            text: "I don't let it bother me - haters gonna hate.",
            consequences: { reputation: -2, fame: 3 },
          },
          {
            text: "I address it head-on and defend my position.",
            consequences: { reputation: 3, fame: 4 },
          },
        ],
      },
    ]

    // Return 2-4 random questions
    const numQuestions = Math.floor(Math.random() * 3) + 2
    const shuffled = [...questionPool].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, numQuestions)
  }

  // Public API
  getRecentNews(limit = 10): NewsStory[] {
    return this.newsStories.slice(0, limit)
  }

  getActiveScandals(): Scandal[] {
    return this.activeScandals.filter((s) => !s.resolved)
  }

  getScheduledInterviews(): Interview[] {
    return this.scheduledInterviews.filter((i) => !i.completed)
  }

  acceptInterview(interviewId: string): boolean {
    const interview = this.scheduledInterviews.find((i) => i.id === interviewId)
    if (!interview || interview.completed) {
      return false
    }

    // Mark as completed and generate positive news
    interview.completed = true
    interview.reputation_impact = 10

    this.generateNewsStory(
      "positive",
      `Exclusive Interview: Rising Star Opens Up`,
      `In a candid conversation with ${interview.outlet}, the artist discusses their journey and future plans.`,
      { fame: 15, reputation: 10, fanGain: 300, fanLoss: 0 },
    )

    this.emit("interviewCompleted", interview)
    return true
  }

  hirePRManager(): boolean {
    const character = this.gameEngine.getCharacterManager().getCharacter()
    const cost = 2000

    if (character.gold < cost) {
      return false
    }

    this.gameEngine.getCharacterManager().addGold(-cost)

    // PR Manager helps with scandal management
    this.activeScandals.forEach((scandal) => {
      if (!scandal.resolved) {
        scandal.public_awareness = Math.max(0, scandal.public_awareness - 20)
        if (scandal.public_awareness === 0) {
          scandal.resolved = true
        }
      }
    })

    // Improve media relationships
    this.mediaRelationships.forEach((relationship, outlet) => {
      this.mediaRelationships.set(outlet, Math.min(100, relationship + 10))
    })

    this.generateNewsStory(
      "positive",
      "Artist Hires Professional PR Team",
      "Strategic move shows commitment to professional growth and media relations.",
      { fame: 5, reputation: 15, fanGain: 200, fanLoss: 0 },
    )

    this.emit("prManagerHired")
    return true
  }

  getMediaRelationship(outlet: string): number {
    return this.mediaRelationships.get(outlet) || 50
  }

  getAllMediaRelationships(): Map<string, number> {
    return new Map(this.mediaRelationships)
  }

  private scheduleRandomNews(): void {
    setInterval(() => {
      if (Math.random() < 0.2) {
        // 20% chance every interval
        this.checkForRandomNews()
      }
    }, 180000) // Every 3 minutes
  }
}
