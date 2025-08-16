export type SeasonMilestone = 'pre-season' | 'mid-season' | 'playoffs' | 'championship' | 'off-season';

export interface GameState {
  careerProgress: number; // 0-100
  seasonMilestone: SeasonMilestone;
  storyProgression: number; // 0-100 (KPI)
  playerImmersion: number; // 0-100 (KPI)
  branchingCompletion: number; // 0-100 (KPI)
  lastPlayerChoice: string | null;
}

export interface Choice {
  text: string;
  consequence: string;
}

export type EventType = 'STORY_BEAT' | 'DREAM_SEQUENCE' | 'CHOICE_POINT' | 'HIDDEN_CHALLENGE';

export interface DreamData {
  type: 'flashback' | 'lucid_path' | 'nightmare' | 'dream_fight' | 'time_travel';
  mood: string;
  symbolism: string;
}

export interface StoryEvent {
  eventType: EventType;
  title: string;
  description: string;
  choices?: Choice[];
  dreamData?: DreamData;
}

export interface LogEntry {
  id: number;
  type: 'event' | 'choice' | 'dream';
  title: string;
  description: string;
}