export type FameLevel = "unknown" | "local" | "regional" | "national" | "international"

export interface CareerOpportunity {
  id: string
  title: string
  description: string
  type: "performance" | "recording" | "collaboration" | "media" | "business"
  requirements: {
    minFame?: number
    skills?: Record<string, number>
    gold?: number
    items?: string[]
    relationships?: Record<string, number>
  }
  rewards: {
    fame?: number
    gold?: number
    experience?: number
    items?: string[]
    relationships?: Record<string, number>
  }
  deadline?: number
  difficulty: "easy" | "medium" | "hard" | "expert"
  available: boolean
  consequences?: {
    success?: CareerConsequence[]
    failure?: CareerConsequence[]
  }
}

export interface CareerConsequence {
  type: "reputation" | "relationship" | "opportunity" | "item" | "scandal"
  target?: string
  value: number
  description: string
}

export interface CareerEvent {
  id: string
  type: "success" | "failure" | "scandal" | "opportunity" | "milestone" | "random"
  title: string
  description: string
  timestamp: number
  effects?: Record<string, number>
  choices?: CareerChoice[]
}

export interface CareerChoice {
  id: string
  text: string
  consequences: CareerConsequence[]
  requirements?: Record<string, number>
}

export interface SocialMediaPost {
  id: string
  type: string
  content: string
  timestamp: number
  engagement: number // likes, shares, comments
  sentiment: number // 0-1, how positive the response is
  comments?: SocialMediaComment[]
}

export interface SocialMediaComment {
  id: string
  author: string
  content: string
  sentiment: number
  timestamp: number
}

export interface FameMetrics {
  totalFame: number
  fameLevel: FameLevel
  followers: number
  monthlyListeners: number
  chartPosition?: number
  awards: Award[]
  scandals: Scandal[]
}

export interface Award {
  id: string
  name: string
  category: string
  year: number
  prestige: number
}

export interface Scandal {
  id: string
  title: string
  description: string
  severity: number // 1-10
  timestamp: number
  resolved: boolean
  fameImpact: number
}

export interface MediaCoverage {
  id: string
  outlet: string
  type: "interview" | "review" | "news" | "gossip"
  title: string
  content: string
  sentiment: number
  reach: number
  timestamp: number
}

export interface Contract {
  id: string
  type: "record_deal" | "management" | "booking" | "endorsement"
  company: string
  terms: ContractTerms
  startDate: number
  endDate: number
  status: "active" | "expired" | "breached" | "terminated"
}

export interface ContractTerms {
  advance?: number
  royaltyRate?: number
  albumCommitment?: number
  tourCommitment?: number
  exclusivity?: string[]
  penalties?: Record<string, number>
  bonuses?: Record<string, number>
}
