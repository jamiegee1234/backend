import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database table names
export const TABLES = {
  USERS: 'users',
  GAME_SAVES: 'game_saves',
  CHARACTERS: 'characters',
  INVENTORIES: 'inventories',
  QUESTS: 'quests',
  WORLD_STATES: 'world_states',
  ACTIVITY_LOGS: 'activity_logs',
  ACHIEVEMENTS: 'achievements'
} as const

// Game save types
export interface GameSave {
  id: string
  user_id: string
  save_name: string
  game_state: any
  metadata: {
    play_time: number
    save_count: number
    game_version: string
    player_name: string
    last_played: string
  }
  created_at: string
  updated_at: string
}

// User profile types
export interface UserProfile {
  id: string
  email: string
  username: string
  avatar_url?: string
  preferences: {
    theme: 'light' | 'dark' | 'system'
    language: string
    notifications: boolean
  }
  created_at: string
  updated_at: string
}
