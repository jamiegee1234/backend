export interface NPCPersonality {
  openness: number // 0-100: Creative, open to new experiences
  conscientiousness: number // 0-100: Organized, reliable
  extraversion: number // 0-100: Outgoing, social
  agreeableness: number // 0-100: Cooperative, trusting
  neuroticism: number // 0-100: Anxious, emotional
}

export interface NPCGoal {
  id: string
  type: "career" | "relationship" | "personal" | "financial"
  description: string
  priority: number // 1-10
  deadline?: number // game time
  progress: number // 0-100
}

export interface NPCMemory {
  id: string
  type: "interaction" | "event" | "gossip" | "favor"
  description: string
  timestamp: number
  emotionalWeight: number // -10 to +10
  participants: string[]
  tags: string[]
}

export interface NPCRelationship {
  targetId: string
  relationship: number // -100 to +100
  trust: number // 0-100
  respect: number // 0-100
  attraction: number // 0-100
  history: NPCMemory[]
  lastInteraction: number
}

export interface NPCSchedule {
  [hour: number]: {
    activity: string
    location: string
    mood_modifier: number
    availability: number // 0-100 chance they'll talk to player
  }
}

export interface GameNPC {
  id: string
  name: string
  age: number
  profession: string
  personality: NPCPersonality
  goals: NPCGoal[]
  relationships: Map<string, NPCRelationship>
  memories: NPCMemory[]
  schedule: NPCSchedule
  currentMood: number // -10 to +10
  reputation: number // 0-100
  wealth: number
  influence: number // 0-100
  secrets: string[]
  gossipKnowledge: Map<string, number> // what they know about others
}

export const NPC_TEMPLATES: Partial<GameNPC>[] = [
  {
    id: "record_exec_sarah",
    name: "Sarah Chen",
    age: 42,
    profession: "Record Label Executive",
    personality: {
      openness: 70,
      conscientiousness: 85,
      extraversion: 60,
      agreeableness: 40,
      neuroticism: 30,
    },
    goals: [
      {
        id: "find_next_star",
        type: "career",
        description: "Discover and sign the next big music star",
        priority: 9,
        progress: 20,
      },
      {
        id: "quarterly_profits",
        type: "financial",
        description: "Meet quarterly profit targets",
        priority: 8,
        progress: 65,
      },
    ],
    reputation: 85,
    wealth: 95,
    influence: 90,
    secrets: ["label_financial_troubles", "affair_with_married_producer"],
  },
  {
    id: "producer_mike",
    name: "Mike Rodriguez",
    age: 35,
    profession: "Music Producer",
    personality: {
      openness: 90,
      conscientiousness: 60,
      extraversion: 75,
      agreeableness: 70,
      neuroticism: 45,
    },
    goals: [
      {
        id: "win_grammy",
        type: "career",
        description: "Produce a Grammy-winning album",
        priority: 10,
        progress: 30,
      },
      {
        id: "open_studio",
        type: "career",
        description: "Open own recording studio",
        priority: 7,
        progress: 45,
      },
    ],
    reputation: 70,
    wealth: 60,
    influence: 65,
    secrets: ["drug_problem", "owes_money_to_loan_shark"],
  },
  {
    id: "rival_artist_zoe",
    name: "Zoe Blackwell",
    age: 24,
    profession: "Pop Artist",
    personality: {
      openness: 60,
      conscientiousness: 50,
      extraversion: 85,
      agreeableness: 30,
      neuroticism: 70,
    },
    goals: [
      {
        id: "stay_relevant",
        type: "career",
        description: "Maintain position as top pop star",
        priority: 10,
        progress: 70,
      },
      {
        id: "destroy_competition",
        type: "personal",
        description: "Eliminate rising competitors",
        priority: 8,
        progress: 40,
      },
    ],
    reputation: 80,
    wealth: 85,
    influence: 75,
    secrets: ["ghost_writers", "fake_relationship_for_publicity", "eating_disorder"],
  },
  {
    id: "venue_owner_frank",
    name: "Frank Morrison",
    age: 58,
    profession: "Venue Owner",
    personality: {
      openness: 40,
      conscientiousness: 80,
      extraversion: 55,
      agreeableness: 60,
      neuroticism: 25,
    },
    goals: [
      {
        id: "save_venue",
        type: "financial",
        description: "Keep the venue from going bankrupt",
        priority: 10,
        progress: 25,
      },
      {
        id: "book_big_acts",
        type: "career",
        description: "Book major touring acts",
        priority: 7,
        progress: 35,
      },
    ],
    reputation: 75,
    wealth: 30,
    influence: 50,
    secrets: ["venue_safety_violations", "tax_evasion"],
  },
]

export const NPC_SCHEDULES: Record<string, NPCSchedule> = {
  record_exec_sarah: {
    9: { activity: "morning_meetings", location: "office", mood_modifier: -1, availability: 20 },
    10: { activity: "listening_sessions", location: "office", mood_modifier: 0, availability: 40 },
    11: { activity: "phone_calls", location: "office", mood_modifier: -2, availability: 10 },
    12: { activity: "lunch_meeting", location: "restaurant", mood_modifier: 1, availability: 60 },
    14: { activity: "contract_review", location: "office", mood_modifier: -1, availability: 30 },
    16: { activity: "talent_scouting", location: "venues", mood_modifier: 2, availability: 80 },
    18: { activity: "networking_event", location: "bar", mood_modifier: 1, availability: 70 },
    20: { activity: "personal_time", location: "home", mood_modifier: 0, availability: 5 },
  },
  producer_mike: {
    10: { activity: "studio_setup", location: "studio", mood_modifier: 1, availability: 50 },
    11: { activity: "recording_session", location: "studio", mood_modifier: 2, availability: 30 },
    14: { activity: "mixing", location: "studio", mood_modifier: 0, availability: 20 },
    16: { activity: "client_meeting", location: "studio", mood_modifier: -1, availability: 60 },
    18: { activity: "equipment_shopping", location: "music_store", mood_modifier: 1, availability: 70 },
    20: { activity: "bar_hanging_out", location: "bar", mood_modifier: 2, availability: 90 },
    22: { activity: "late_night_session", location: "studio", mood_modifier: 1, availability: 40 },
  },
}
