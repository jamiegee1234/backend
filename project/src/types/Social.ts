export interface Relationship {
  id: string;
  name: string;
  type: 'Friend' | 'Family' | 'Romantic' | 'Spouse' | 'Child' | 'Parent' | 'Sibling' | 'Colleague' | 'Mentor' | 'Acquaintance';
  age: number;
  gender: 'Male' | 'Female' | 'Non-binary';
  occupation: string;
  location: string;
  relationshipLevel: number; // 0-100
  trustLevel: number; // 0-100
  communicationFrequency: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Yearly' | 'Rarely';
  lastContact: number; // days ago
  isAlive: boolean;
  personality: string[];
  interests: string[];
  values: string[];
  goals: string[];
  challenges: string[];
  support: string[];
  conflicts: Conflict[];
  memories: Memory[];
  gifts: Gift[];
  activities: Activity[];
  conversations: Conversation[];
  advice: Advice[];
  celebrations: Celebration[];
  crises: Crisis[];
  reconciliations: Reconciliation[];
  distance: Distance;
  influence: Influence;
  reciprocity: Reciprocity;
  boundaries: Boundary[];
  expectations: Expectation[];
  commitments: Commitment[];
  betrayals: Betrayal[];
  forgiveness: Forgiveness[];
  growth: Growth[];
  legacy: Legacy[];
}

export interface Conflict {
  date: string;
  topic: string;
  severity: 'Minor' | 'Moderate' | 'Major' | 'Severe';
  resolution: 'Resolved' | 'Compromise' | 'Ongoing' | 'Unresolved';
  impact: string[];
  learnings: string[];
  reconciliation: string[];
}

export interface Memory {
  date: string;
  description: string;
  type: 'Happy' | 'Sad' | 'Funny' | 'Important' | 'Embarrassing' | 'Inspiring';
  location: string;
  emotions: string[];
  significance: number;
  shared: boolean;
  photos: string[];
  mementos: string[];
}

export interface Gift {
  date: string;
  item: string;
  occasion: string;
  value: number;
  appreciation: number;
  reciprocated: boolean;
  sentiment: string;
  usage: string;
}

export interface Activity {
  date: string;
  type: 'Social' | 'Recreational' | 'Professional' | 'Cultural' | 'Sports' | 'Travel';
  description: string;
  duration: number;
  enjoyment: number;
  cost: number;
  location: string;
  participants: string[];
  photos: string[];
  memories: string[];
}

export interface Conversation {
  date: string;
  topic: string;
  duration: number;
  depth: 'Surface' | 'Casual' | 'Deep' | 'Intimate';
  mood: string;
  insights: string[];
  advice: string[];
  decisions: string[];
  followUp: string[];
}

export interface Advice {
  date: string;
  topic: string;
  advice: string;
  helpfulness: number;
  application: string[];
  outcomes: string[];
  gratitude: string;
}

export interface Celebration {
  date: string;
  type: 'Birthday' | 'Anniversary' | 'Achievement' | 'Holiday' | 'Graduation' | 'Wedding';
  description: string;
  attendees: string[];
  activities: string[];
  gifts: string[];
  memories: string[];
  photos: string[];
}

export interface Crisis {
  date: string;
  type: 'Health' | 'Financial' | 'Relationship' | 'Career' | 'Family' | 'Personal';
  description: string;
  severity: number;
  support: string[];
  outcomes: string[];
  learnings: string[];
  recovery: string[];
}

export interface Reconciliation {
  date: string;
  reason: string;
  process: string[];
  outcomes: string[];
  changes: string[];
  forgiveness: string[];
  rebuilding: string[];
}

export interface Distance {
  physical: number; // miles
  emotional: number; // 0-100
  communication: number; // 0-100
  frequency: string;
  barriers: string[];
  solutions: string[];
  visits: Visit[];
  technology: string[];
}

export interface Visit {
  date: string;
  duration: number;
  activities: string[];
  quality: number;
  memories: string[];
  photos: string[];
  nextPlanned: string;
}

export interface Influence {
  positive: string[];
  negative: string[];
  decisions: string[];
  behaviors: string[];
  values: string[];
  goals: string[];
  confidence: number;
  motivation: number;
  perspective: string[];
}

export interface Reciprocity {
  giving: string[];
  receiving: string[];
  balance: number;
  appreciation: number;
  gratitude: string[];
  generosity: number;
  fairness: number;
  expectations: string[];
}

export interface Boundary {
  type: 'Emotional' | 'Physical' | 'Time' | 'Financial' | 'Information' | 'Social';
  description: string;
  importance: number;
  respect: number;
  violations: string[];
  enforcement: string[];
  communication: string[];
}

export interface Expectation {
  type: 'Communication' | 'Support' | 'Time' | 'Loyalty' | 'Honesty' | 'Respect';
  description: string;
  importance: number;
  fulfillment: number;
  discussions: string[];
  adjustments: string[];
  satisfaction: number;
}

export interface Commitment {
  type: 'Time' | 'Emotional' | 'Financial' | 'Support' | 'Loyalty' | 'Growth';
  description: string;
  level: number;
  fulfillment: number;
  challenges: string[];
  rewards: string[];
  sustainability: number;
}

export interface Betrayal {
  date: string;
  type: 'Trust' | 'Loyalty' | 'Honesty' | 'Confidentiality' | 'Support' | 'Commitment';
  description: string;
  severity: number;
  impact: string[];
  response: string[];
  healing: string[];
  lessons: string[];
}

export interface Forgiveness {
  date: string;
  process: string[];
  time: number;
  conditions: string[];
  outcomes: string[];
  healing: string[];
  growth: string[];
  relationship: string[];
}

export interface Growth {
  area: string;
  support: string[];
  challenges: string[];
  progress: number;
  milestones: string[];
  celebrations: string[];
  gratitude: string[];
  future: string[];
}

export interface Legacy {
  impact: string[];
  memories: string[];
  values: string[];
  wisdom: string[];
  influence: string[];
  continuation: string[];
  remembrance: string[];
}

export interface SocialNetwork {
  family: FamilyMember[];
  friends: Friend[];
  romantic: RomanticPartner[];
  colleagues: Colleague[];
  mentors: Mentor[];
  community: CommunityMember[];
  online: OnlineConnection[];
  groups: SocialGroup[];
  events: SocialEvent[];
  traditions: Tradition[];
  support: SupportSystem[];
  conflicts: SocialConflict[];
  resolutions: Resolution[];
  growth: SocialGrowth[];
  legacy: SocialLegacy[];
}

export interface FamilyMember extends Omit<Relationship, 'memories' | 'celebrations'> {
  relationship: 'Parent' | 'Child' | 'Sibling' | 'Grandparent' | 'Aunt' | 'Uncle' | 'Cousin' | 'In-law';
  familyRole: string;
  responsibilities: string[];
  traditions: string[];
  history: string[];
  dynamics: string[];
  support: string[];
  challenges: string[];
  familyCelebrations: string[];
  familyMemories: string[];
  future: string[];
}

export interface Friend extends Omit<Relationship, 'memories'> {
  friendshipType: 'Best Friend' | 'Close Friend' | 'Good Friend' | 'Acquaintance' | 'Childhood Friend' | 'Work Friend';
  sharedInterests: string[];
  activities: string[];
  support: string[];
  adventures: string[];
  insideJokes: string[];
  traditions: string[];
  growth: string[];
  challenges: string[];
  celebrations: string[];
  friendMemories: string[];
}

export interface RomanticPartner extends Omit<Relationship, 'memories' | 'challenges' | 'growth'> {
  relationshipStatus: 'Dating' | 'Engaged' | 'Married' | 'Separated' | 'Divorced' | 'Widowed';
  anniversary: string;
  commitment: number;
  compatibility: number;
  love: number;
  trust: number;
  communication: number;
  intimacy: number;
  sharedGoals: string[];
  sharedValues: string[];
  sharedInterests: string[];
  activities: string[];
  dates: Date[];
  gifts: Gift[];
  celebrations: Celebration[];
  relationshipChallenges: string[];
  relationshipGrowth: string[];
  future: string[];
  romanticMemories: string[];
}

export interface Date {
  date: string;
  type: 'Dinner' | 'Movie' | 'Adventure' | 'Staycation' | 'Travel' | 'Activity';
  location: string;
  cost: number;
  enjoyment: number;
  activities: string[];
  memories: string[];
  photos: string[];
  nextPlanned: string;
}

export interface Colleague extends Relationship {
  workplace: string;
  department: string;
  role: string;
  collaboration: string[];
  projects: string[];
  support: string[];
  mentorship: string[];
  networking: string[];
  social: string[];
  professional: string[];
  personal: string[];
  boundaries: string[];
  growth: string[];
}

export interface Mentor extends Relationship {
  expertise: string[];
  guidance: string[];
  advice: string[];
  support: string[];
  challenges: string[];
  growth: string[];
  gratitude: string[];
  legacy: string[];
  reciprocity: string[];
  future: string[];
}

export interface CommunityMember extends Relationship {
  community: string;
  role: string;
  involvement: string[];
  contributions: string[];
  support: string[];
  events: string[];
  connections: string[];
  impact: string[];
  growth: string[];
  legacy: string[];
}

export interface OnlineConnection extends Relationship {
  platform: string;
  connectionType: string;
  interactions: string[];
  content: string[];
  support: string[];
  influence: string[];
  boundaries: string[];
  authenticity: number;
  depth: number;
  future: string[];
}

export interface SocialGroup {
  name: string;
  type: 'Hobby' | 'Professional' | 'Religious' | 'Cultural' | 'Support' | 'Social';
  purpose: string;
  members: number;
  role: string;
  involvement: string[];
  activities: string[];
  events: string[];
  contributions: string[];
  benefits: string[];
  challenges: string[];
  growth: string[];
  future: string[];
}

export interface SocialEvent {
  name: string;
  type: 'Party' | 'Gathering' | 'Celebration' | 'Meeting' | 'Conference' | 'Workshop';
  date: string;
  location: string;
  attendees: string[];
  activities: string[];
  memories: string[];
  photos: string[];
  impact: string[];
  future: string[];
}

export interface Tradition {
  name: string;
  type: 'Family' | 'Cultural' | 'Religious' | 'Personal' | 'Social' | 'Seasonal';
  description: string;
  frequency: string;
  participants: string[];
  activities: string[];
  significance: string[];
  memories: string[];
  future: string[];
  evolution: string[];
}

export interface SupportSystem {
  type: 'Emotional' | 'Practical' | 'Financial' | 'Professional' | 'Health' | 'Social';
  members: string[];
  availability: number;
  effectiveness: number;
  reciprocity: number;
  boundaries: string[];
  communication: string[];
  growth: string[];
  gratitude: string[];
}

export interface SocialConflict {
  parties: string[];
  issue: string;
  date: string;
  severity: number;
  impact: string[];
  resolution: string[];
  learnings: string[];
  growth: string[];
  prevention: string[];
}

export interface Resolution {
  conflict: string;
  process: string[];
  outcomes: string[];
  learnings: string[];
  growth: string[];
  prevention: string[];
  relationship: string[];
}

export interface SocialGrowth {
  area: string;
  support: string[];
  challenges: string[];
  progress: number;
  milestones: string[];
  celebrations: string[];
  gratitude: string[];
  future: string[];
}

export interface SocialLegacy {
  impact: string[];
  relationships: string[];
  community: string[];
  values: string[];
  wisdom: string[];
  influence: string[];
  continuation: string[];
  remembrance: string[];
}

export interface Communication {
  style: 'Direct' | 'Indirect' | 'Emotional' | 'Logical' | 'Supportive' | 'Confrontational';
  frequency: number;
  quality: number;
  channels: string[];
  preferences: string[];
  barriers: string[];
  improvements: string[];
  effectiveness: number;
  satisfaction: number;
}

export interface Trust {
  level: number;
  foundation: string[];
  building: string[];
  breaking: string[];
  rebuilding: string[];
  maintenance: string[];
  challenges: string[];
  growth: string[];
}

export interface Intimacy {
  emotional: number;
  physical: number;
  intellectual: number;
  spiritual: number;
  social: number;
  development: string[];
  challenges: string[];
  growth: string[];
  maintenance: string[];
}

export interface Loyalty {
  level: number;
  demonstrations: string[];
  tests: string[];
  challenges: string[];
  rewards: string[];
  maintenance: string[];
  growth: string[];
}

export interface Respect {
  level: number;
  demonstrations: string[];
  violations: string[];
  rebuilding: string[];
  maintenance: string[];
  growth: string[];
  boundaries: string[];
}

export interface Empathy {
  level: number;
  demonstrations: string[];
  challenges: string[];
  growth: string[];
  impact: string[];
  reciprocity: number;
  development: string[];
}

export interface Compassion {
  level: number;
  demonstrations: string[];
  recipients: string[];
  impact: string[];
  growth: string[];
  sustainability: number;
  boundaries: string[];
}

export interface Generosity {
  type: 'Time' | 'Money' | 'Resources' | 'Support' | 'Knowledge' | 'Love';
  level: number;
  demonstrations: string[];
  recipients: string[];
  impact: string[];
  sustainability: number;
  boundaries: string[];
  growth: string[];
}

export interface Gratitude {
  level: number;
  expressions: string[];
  recipients: string[];
  impact: string[];
  development: string[];
  maintenance: string[];
  growth: string[];
}

export interface Humor {
  type: 'Witty' | 'Sarcastic' | 'Playful' | 'Self-deprecating' | 'Observational' | 'Physical';
  level: number;
  appropriateness: number;
  impact: string[];
  development: string[];
  boundaries: string[];
  growth: string[];
}

export interface Vulnerability {
  level: number;
  areas: string[];
  recipients: string[];
  impact: string[];
  challenges: string[];
  growth: string[];
  boundaries: string[];
  safety: string[];
}

export interface Authenticity {
  level: number;
  demonstrations: string[];
  challenges: string[];
  growth: string[];
  impact: string[];
  maintenance: string[];
  development: string[];
}

export interface SocialSkills {
  communication: number;
  empathy: number;
  conflict: number;
  leadership: number;
  teamwork: number;
  networking: number;
  influence: number;
  persuasion: number;
  negotiation: number;
  mediation: number;
  development: string[];
  challenges: string[];
  growth: string[];
  application: string[];
}

export interface SocialIntelligence {
  awareness: number;
  understanding: number;
  adaptation: number;
  influence: number;
  relationship: number;
  development: string[];
  challenges: string[];
  growth: string[];
  application: string[];
}

export interface EmotionalIntelligence {
  selfAwareness: number;
  selfRegulation: number;
  motivation: number;
  empathy: number;
  socialSkills: number;
  development: string[];
  challenges: string[];
  growth: string[];
  application: string[];
}

export interface SocialCapital {
  networks: string[];
  connections: string[];
  influence: string[];
  resources: string[];
  reciprocity: string[];
  trust: string[];
  reputation: string[];
  value: number;
  development: string[];
  maintenance: string[];
  growth: string[];
}

export interface SocialWellbeing {
  connections: number;
  support: number;
  belonging: number;
  purpose: number;
  contribution: number;
  satisfaction: number;
  balance: number;
  growth: number;
  development: string[];
  challenges: string[];
  strategies: string[];
  maintenance: string[];
}
