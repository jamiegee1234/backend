import type { CharacterStats } from "./CharacterStats" // Assuming CharacterStats is declared in another file

export interface CharacterBackground {
  id: string
  name: string
  description: string
  startingStats: Partial<CharacterStats>
  startingSkills: Record<string, number>
  startingGold: number
  startingItems: string[]
  uniqueTraits: string[]
}

export interface CharacterStyle {
  id: string
  name: string
  description: string
  clothingItems: string[]
  personalityModifiers: Record<string, number>
}

export interface CharacterTrait {
  id: string
  name: string
  description: string
  effects: TraitEffect[]
  rarity: "common" | "uncommon" | "rare"
}

export interface TraitEffect {
  type: "stat_modifier" | "skill_modifier" | "event_modifier" | "relationship_modifier"
  target: string
  value: number
  condition?: string
}

export const CHARACTER_BACKGROUNDS: CharacterBackground[] = [
  {
    id: "street_performer",
    name: "Street Performer",
    description: "You started performing on street corners, learning to read crowds and hustle for tips.",
    startingStats: {
      charisma: 15,
      luck: 12,
      strength: 8,
    },
    startingSkills: {
      music_performance: 25,
      crowd_reading: 20,
      improvisation: 15,
    },
    startingGold: 50,
    startingItems: ["old_guitar", "tip_jar", "worn_clothes"],
    uniqueTraits: ["street_smart", "crowd_pleaser"],
  },
  {
    id: "music_student",
    name: "Music Student",
    description:
      "You studied music theory and composition, giving you technical knowledge but little real-world experience.",
    startingStats: {
      intelligence: 16,
      charisma: 10,
      luck: 8,
    },
    startingSkills: {
      music_theory: 30,
      composition: 25,
      instrument_mastery: 20,
    },
    startingGold: 200,
    startingItems: ["sheet_music", "metronome", "student_guitar"],
    uniqueTraits: ["perfectionist", "theory_focused"],
  },
  {
    id: "social_media_star",
    name: "Social Media Influencer",
    description:
      "You built a following online with covers and original content, but now want to break into the real music industry.",
    startingStats: {
      charisma: 14,
      intelligence: 12,
      luck: 10,
    },
    startingSkills: {
      social_media: 35,
      video_editing: 25,
      marketing: 20,
    },
    startingGold: 300,
    startingItems: ["smartphone", "ring_light", "editing_software"],
    uniqueTraits: ["viral_potential", "tech_savvy"],
  },
  {
    id: "band_dropout",
    name: "Former Band Member",
    description: "Your old band broke up due to creative differences. Now you're starting fresh as a solo artist.",
    startingStats: {
      charisma: 12,
      intelligence: 10,
      luck: 6,
    },
    startingSkills: {
      collaboration: 20,
      stage_presence: 25,
      networking: 15,
    },
    startingGold: 150,
    startingItems: ["band_contacts", "stage_clothes", "amp"],
    uniqueTraits: ["experienced", "trust_issues"],
  },
]

export const CHARACTER_STYLES: CharacterStyle[] = [
  {
    id: "indie_hipster",
    name: "Indie Hipster",
    description: "Vintage clothes, thick-rimmed glasses, and an air of artistic superiority.",
    clothingItems: ["vintage_jacket", "skinny_jeans", "thick_glasses", "beanie"],
    personalityModifiers: {
      pretentiousness: 3,
      creativity: 2,
      social_awkwardness: 1,
    },
  },
  {
    id: "pop_star",
    name: "Pop Star",
    description: "Flashy, colorful, and always camera-ready.",
    clothingItems: ["sequin_top", "designer_jeans", "statement_jewelry", "branded_sneakers"],
    personalityModifiers: {
      confidence: 3,
      vanity: 2,
      media_savvy: 2,
    },
  },
  {
    id: "rock_rebel",
    name: "Rock Rebel",
    description: "Leather, studs, and an attitude that says you don't care (but you totally do).",
    clothingItems: ["leather_jacket", "ripped_jeans", "band_tshirt", "combat_boots"],
    personalityModifiers: {
      rebelliousness: 3,
      authenticity: 2,
      aggression: 1,
    },
  },
  {
    id: "country_charm",
    name: "Country Charmer",
    description: "Down-to-earth style with a touch of rural authenticity.",
    clothingItems: ["flannel_shirt", "cowboy_boots", "denim_jacket", "cowboy_hat"],
    personalityModifiers: {
      authenticity: 3,
      relatability: 2,
      traditionalism: 1,
    },
  },
]

export const CHARACTER_TRAITS: CharacterTrait[] = [
  {
    id: "perfectionist",
    name: "Perfectionist",
    description: "You obsess over every detail, leading to higher quality but slower progress.",
    effects: [
      { type: "skill_modifier", target: "composition", value: 10 },
      { type: "stat_modifier", target: "stress", value: 5 },
      { type: "event_modifier", target: "recording_time", value: 1.5 },
    ],
    rarity: "common",
  },
  {
    id: "natural_performer",
    name: "Natural Performer",
    description: "You come alive on stage and connect easily with audiences.",
    effects: [
      { type: "skill_modifier", target: "stage_presence", value: 15 },
      { type: "stat_modifier", target: "charisma", value: 3 },
      { type: "event_modifier", target: "concert_success", value: 1.2 },
    ],
    rarity: "uncommon",
  },
  {
    id: "viral_potential",
    name: "Viral Potential",
    description: "Your content has a mysterious quality that makes it spread like wildfire.",
    effects: [
      { type: "skill_modifier", target: "social_media", value: 20 },
      { type: "event_modifier", target: "viral_chance", value: 2.0 },
      { type: "stat_modifier", target: "luck", value: 5 },
    ],
    rarity: "rare",
  },
  {
    id: "industry_connections",
    name: "Industry Connections",
    description: "You know people who know people. Doors open easier for you.",
    effects: [
      { type: "skill_modifier", target: "networking", value: 25 },
      { type: "event_modifier", target: "meeting_chance", value: 1.5 },
      { type: "relationship_modifier", target: "industry_npcs", value: 10 },
    ],
    rarity: "rare",
  },
  {
    id: "stage_fright",
    name: "Stage Fright",
    description: "Large crowds make you nervous, but intimate settings bring out your best.",
    effects: [
      { type: "event_modifier", target: "large_venue_penalty", value: -0.3 },
      { type: "event_modifier", target: "small_venue_bonus", value: 1.4 },
      { type: "stat_modifier", target: "stress", value: 3 },
    ],
    rarity: "common",
  },
]
