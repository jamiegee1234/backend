export interface JobPosition {
  title: string;
  company: string;
  industry: string;
  department: string;
  location: string;
  salary: number;
  benefits: string[];
  startDate: string;
  endDate?: string;
  reasonForLeaving?: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
  performance: number;
  satisfaction: number;
  workLifeBalance: number;
  growthOpportunities: number;
  teamSize: number;
  reportingTo: string;
  directReports: string[];
  projects: Project[];
  training: Training[];
  certifications: Certification[];
  awards: Award[];
  feedback: Feedback[];
  promotions: Promotion[];
  transfers: Transfer[];
  layoffs: Layoff[];
  resignations: Resignation[];
  retirements: Retirement[];
}

export interface Project {
  name: string;
  description: string;
  role: string;
  teamSize: number;
  duration: number; // months
  budget: number;
  outcome: 'Success' | 'Partial' | 'Failure';
  skills: string[];
  technologies: string[];
  challenges: string[];
  learnings: string[];
  impact: string;
  recognition: string[];
}

export interface Training {
  name: string;
  type: 'Technical' | 'Soft Skills' | 'Leadership' | 'Industry' | 'Compliance';
  provider: string;
  duration: number; // hours
  cost: number;
  completionDate: string;
  certificate: boolean;
  skills: string[];
  effectiveness: number;
  application: string[];
}

export interface Certification {
  name: string;
  issuingBody: string;
  category: 'Technical' | 'Professional' | 'Industry' | 'Academic';
  dateObtained: string;
  expiryDate?: string;
  cost: number;
  studyHours: number;
  renewalRequired: boolean;
  continuingEducation: number;
  marketValue: number;
  recognition: string[];
}

export interface Award {
  name: string;
  category: 'Performance' | 'Innovation' | 'Leadership' | 'Service' | 'Sales' | 'Quality';
  year: number;
  organization: string;
  description: string;
  criteria: string[];
  benefits: string[];
  recognition: string[];
}

export interface Feedback {
  type: 'Performance Review' | '360 Degree' | 'Peer' | 'Manager' | 'Client' | 'Self';
  date: string;
  reviewer: string;
  strengths: string[];
  areasForImprovement: string[];
  goals: string[];
  rating: number;
  comments: string;
  actionPlan: string[];
  followUp: string;
}

export interface Promotion {
  fromPosition: string;
  toPosition: string;
  date: string;
  salaryIncrease: number;
  percentageIncrease: number;
  newResponsibilities: string[];
  reasons: string[];
  preparation: string[];
  challenges: string[];
  support: string[];
}

export interface Transfer {
  fromDepartment: string;
  toDepartment: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  reason: string;
  benefits: string[];
  challenges: string[];
  adaptation: string[];
}

export interface Layoff {
  date: string;
  reason: string;
  severance: number;
  benefits: string[];
  support: string[];
  transition: string[];
  lessons: string[];
}

export interface Resignation {
  date: string;
  reason: string;
  noticePeriod: number;
  exitInterview: boolean;
  feedback: string;
  transition: string[];
  lessons: string[];
}

export interface Retirement {
  date: string;
  type: 'Full' | 'Partial' | 'Early' | 'Mandatory';
  pension: number;
  benefits: string[];
  plans: string[];
  legacy: string[];
}

export interface Networking {
  contacts: Contact[];
  events: Event[];
  conferences: Conference[];
  associations: Association[];
  mentors: Mentor[];
  mentees: Mentee[];
  referrals: Referral[];
  introductions: Introduction[];
  collaborations: Collaboration[];
  partnerships: Partnership[];
}

export interface Contact {
  name: string;
  title: string;
  company: string;
  industry: string;
  relationship: string;
  strength: number;
  lastContact: string;
  notes: string[];
  opportunities: string[];
  value: string[];
}

export interface Event {
  name: string;
  type: 'Networking' | 'Conference' | 'Workshop' | 'Seminar' | 'Meetup' | 'Trade Show';
  date: string;
  location: string;
  attendees: number;
  contacts: string[];
  learnings: string[];
  opportunities: string[];
  followUp: string[];
}

export interface Conference {
  name: string;
  industry: string;
  date: string;
  location: string;
  role: 'Attendee' | 'Speaker' | 'Organizer' | 'Sponsor';
  sessions: string[];
  contacts: string[];
  learnings: string[];
  opportunities: string[];
  expenses: number;
  reimbursement: number;
}

export interface Association {
  name: string;
  type: 'Professional' | 'Industry' | 'Trade' | 'Academic';
  membershipLevel: string;
  joinDate: string;
  benefits: string[];
  involvement: string[];
  leadership: string[];
  networking: string[];
  value: number;
}

export interface Mentor {
  name: string;
  title: string;
  company: string;
  expertise: string[];
  relationship: string;
  meetings: number;
  advice: string[];
  guidance: string[];
  support: string[];
  impact: string[];
}

export interface Mentee {
  name: string;
  title: string;
  company: string;
  goals: string[];
  progress: string[];
  challenges: string[];
  support: string[];
  growth: string[];
  satisfaction: number;
}

export interface Referral {
  from: string;
  to: string;
  position: string;
  company: string;
  date: string;
  status: 'Pending' | 'Interviewed' | 'Hired' | 'Rejected';
  outcome: string;
  relationship: string;
  value: number;
}

export interface Introduction {
  from: string;
  to: string;
  purpose: string;
  date: string;
  outcome: string;
  followUp: string[];
  value: number;
}

export interface Collaboration {
  partner: string;
  project: string;
  duration: number;
  role: string;
  outcome: string;
  skills: string[];
  learnings: string[];
  value: number;
}

export interface Partnership {
  partner: string;
  type: 'Business' | 'Strategic' | 'Joint Venture' | 'Alliance';
  duration: number;
  goals: string[];
  outcomes: string[];
  value: number;
  challenges: string[];
  success: string[];
}

export interface SkillDevelopment {
  technicalSkills: TechnicalSkill[];
  softSkills: SoftSkill[];
  leadershipSkills: LeadershipSkill[];
  industrySkills: IndustrySkill[];
  certifications: Certification[];
  training: Training[];
  mentoring: Mentoring[];
  coaching: Coaching[];
  selfLearning: SelfLearning[];
  practice: Practice[];
}

export interface TechnicalSkill {
  name: string;
  category: 'Programming' | 'Design' | 'Analysis' | 'Tools' | 'Platforms' | 'Languages';
  level: number;
  experience: number;
  projects: string[];
  certifications: string[];
  marketValue: number;
  demand: number;
  growth: number;
}

export interface SoftSkill {
  name: string;
  category: 'Communication' | 'Leadership' | 'Teamwork' | 'Problem Solving' | 'Adaptability' | 'Emotional Intelligence';
  level: number;
  experience: number;
  situations: string[];
  feedback: string[];
  improvement: string[];
  impact: string[];
}

export interface LeadershipSkill {
  name: string;
  category: 'Management' | 'Strategy' | 'Decision Making' | 'Influence' | 'Vision' | 'Execution';
  level: number;
  experience: number;
  teams: string[];
  projects: string[];
  outcomes: string[];
  development: string[];
}

export interface IndustrySkill {
  name: string;
  category: 'Domain' | 'Regulations' | 'Standards' | 'Trends' | 'Best Practices' | 'Innovation';
  level: number;
  experience: number;
  applications: string[];
  knowledge: string[];
  expertise: string[];
  value: number;
}

export interface Mentoring {
  mentee: string;
  focus: string[];
  sessions: number;
  progress: string[];
  challenges: string[];
  solutions: string[];
  satisfaction: number;
  impact: string[];
}

export interface Coaching {
  coach: string;
  focus: string[];
  sessions: number;
  goals: string[];
  progress: string[];
  insights: string[];
  actions: string[];
  results: string[];
}

export interface SelfLearning {
  topic: string;
  resources: string[];
  timeSpent: number;
  progress: number;
  learnings: string[];
  applications: string[];
  outcomes: string[];
}

export interface Practice {
  skill: string;
  method: string;
  frequency: string;
  duration: number;
  progress: number;
  challenges: string[];
  improvements: string[];
  results: string[];
}

export interface CareerGoals {
  shortTerm: Goal[];
  mediumTerm: Goal[];
  longTerm: Goal[];
  vision: string;
  mission: string;
  values: string[];
  priorities: string[];
  timeline: string;
  milestones: Milestone[];
  strategies: Strategy[];
  actions: Action[];
  progress: Progress[];
  adjustments: Adjustment[];
}

export interface Goal {
  description: string;
  category: 'Position' | 'Salary' | 'Skills' | 'Industry' | 'Location' | 'Impact';
  target: string;
  deadline: string;
  priority: number;
  progress: number;
  challenges: string[];
  support: string[];
  actions: string[];
}

export interface Milestone {
  description: string;
  date: string;
  status: 'Planned' | 'In Progress' | 'Completed' | 'Delayed';
  progress: number;
  challenges: string[];
  learnings: string[];
  nextSteps: string[];
}

export interface Strategy {
  name: string;
  description: string;
  approach: string[];
  resources: string[];
  timeline: string;
  success: string[];
  risks: string[];
  mitigation: string[];
}

export interface Action {
  description: string;
  type: 'Skill Development' | 'Networking' | 'Application' | 'Interview' | 'Negotiation' | 'Transition';
  deadline: string;
  status: 'Planned' | 'In Progress' | 'Completed' | 'Cancelled';
  progress: number;
  outcomes: string[];
  learnings: string[];
}

export interface Progress {
  date: string;
  achievements: string[];
  challenges: string[];
  learnings: string[];
  nextSteps: string[];
  adjustments: string[];
}

export interface Adjustment {
  date: string;
  reason: string;
  changes: string[];
  impact: string[];
  learnings: string[];
  newPlan: string[];
}

export interface Career {
  currentPosition: JobPosition;
  history: JobPosition[];
  networking: Networking;
  skillDevelopment: SkillDevelopment;
  goals: CareerGoals;
  achievements: string[];
  skills: string[];
  promotions: number;
  awards: string[];
  unemployed: boolean;
  jobSearch: JobSearch;
  entrepreneurship: Entrepreneurship;
  consulting: Consulting;
  freelancing: Freelancing;
  volunteering: Volunteering;
  boardPositions: BoardPosition[];
  speaking: Speaking[];
  writing: Writing[];
  teaching: Teaching[];
  research: Research[];
  innovation: Innovation[];
  patents: Patent[];
  publications: Publication[];
  media: Media[];
  recognition: Recognition[];
  legacy: Legacy[];
}

export interface JobSearch {
  active: boolean;
  targetPositions: string[];
  targetCompanies: string[];
  targetIndustries: string[];
  targetLocations: string[];
  applications: Application[];
  interviews: Interview[];
  offers: Offer[];
  rejections: Rejection[];
  strategies: string[];
  resources: string[];
  timeline: string;
  progress: number;
}

export interface Application {
  position: string;
  company: string;
  date: string;
  method: string;
  status: 'Applied' | 'Under Review' | 'Interview' | 'Offer' | 'Rejected' | 'Withdrawn';
  followUp: string[];
  feedback: string;
  learnings: string[];
}

export interface Interview {
  company: string;
  position: string;
  date: string;
  type: 'Phone' | 'Video' | 'In-Person' | 'Panel' | 'Technical' | 'Behavioral';
  interviewer: string;
  questions: string[];
  answers: string[];
  performance: number;
  feedback: string;
  outcome: string;
  learnings: string[];
}

export interface Offer {
  company: string;
  position: string;
  salary: number;
  benefits: string[];
  startDate: string;
  negotiation: string[];
  decision: 'Accepted' | 'Rejected' | 'Countered';
  reasons: string[];
}

export interface Rejection {
  company: string;
  position: string;
  date: string;
  reason: string;
  feedback: string;
  learnings: string[];
  nextSteps: string[];
}

export interface Entrepreneurship {
  ventures: Venture[];
  ideas: Idea[];
  opportunities: Opportunity[];
  challenges: Challenge[];
  learnings: Learning[];
  successes: Success[];
  failures: Failure[];
  pivots: Pivot[];
  exits: Exit[];
}

export interface Venture {
  name: string;
  type: 'Startup' | 'Small Business' | 'Side Hustle' | 'Consulting' | 'E-commerce' | 'Service';
  industry: string;
  startDate: string;
  endDate?: string;
  status: 'Planning' | 'Launch' | 'Growth' | 'Mature' | 'Decline' | 'Closed';
  funding: number;
  revenue: number;
  profit: number;
  team: string[];
  customers: number;
  challenges: string[];
  successes: string[];
  learnings: string[];
}

export interface Idea {
  description: string;
  market: string;
  potential: number;
  feasibility: number;
  resources: string[];
  timeline: string;
  status: 'Concept' | 'Research' | 'Development' | 'Launch' | 'Abandoned';
  feedback: string[];
  iterations: string[];
}

export interface Opportunity {
  description: string;
  market: string;
  timing: string;
  resources: string[];
  risks: string[];
  rewards: string[];
  action: string[];
  status: 'Identified' | 'Evaluating' | 'Pursuing' | 'Captured' | 'Missed';
}

export interface Challenge {
  description: string;
  category: 'Financial' | 'Operational' | 'Market' | 'Team' | 'Legal' | 'Technical';
  impact: number;
  solutions: string[];
  outcomes: string[];
  learnings: string[];
}

export interface Learning {
  topic: string;
  source: string;
  application: string[];
  outcomes: string[];
  value: number;
}

export interface Success {
  description: string;
  impact: string[];
  factors: string[];
  replication: string[];
  celebration: string[];
}

export interface Failure {
  description: string;
  reasons: string[];
  learnings: string[];
  recovery: string[];
  prevention: string[];
}

export interface Pivot {
  from: string;
  to: string;
  reason: string;
  process: string[];
  outcomes: string[];
  learnings: string[];
}

export interface Exit {
  type: 'Sale' | 'IPO' | 'Merger' | 'Closure' | 'Acquisition';
  value: number;
  process: string[];
  outcomes: string[];
  learnings: string[];
}

export interface Consulting {
  clients: Client[];
  projects: ConsultingProject[];
  expertise: string[];
  rates: number;
  reputation: number;
  referrals: number;
  satisfaction: number;
}

export interface Client {
  name: string;
  industry: string;
  relationship: string;
  projects: string[];
  value: number;
  satisfaction: number;
  referrals: number;
}

export interface ConsultingProject {
  client: string;
  scope: string;
  duration: number;
  value: number;
  outcomes: string[];
  satisfaction: number;
  referrals: number;
}

export interface Freelancing {
  platforms: string[];
  projects: FreelanceProject[];
  skills: string[];
  rates: number;
  reputation: number;
  clients: number;
  income: number;
}

export interface FreelanceProject {
  platform: string;
  client: string;
  scope: string;
  duration: number;
  value: number;
  satisfaction: number;
  feedback: string;
}

export interface Volunteering {
  organizations: string[];
  roles: string[];
  hours: number;
  impact: string[];
  skills: string[];
  networking: string[];
  satisfaction: number;
}

export interface BoardPosition {
  organization: string;
  role: string;
  startDate: string;
  endDate?: string;
  responsibilities: string[];
  impact: string[];
  networking: string[];
  value: number;
}

export interface Speaking {
  event: string;
  topic: string;
  audience: number;
  feedback: string[];
  opportunities: string[];
  value: number;
}

export interface Writing {
  type: 'Article' | 'Book' | 'Blog' | 'Paper' | 'Report' | 'Guide';
  title: string;
  publication: string;
  date: string;
  audience: number;
  impact: string[];
  recognition: string[];
}

export interface Teaching {
  institution: string;
  subject: string;
  students: number;
  satisfaction: number;
  impact: string[];
  learnings: string[];
}

export interface Research {
  topic: string;
  institution: string;
  funding: number;
  publications: string[];
  impact: string[];
  recognition: string[];
}

export interface Innovation {
  description: string;
  category: 'Product' | 'Process' | 'Service' | 'Technology' | 'Business Model';
  impact: string[];
  recognition: string[];
  value: number;
}

export interface Patent {
  title: string;
  number: string;
  category: string;
  date: string;
  value: number;
  licensing: string[];
}

export interface Publication {
  title: string;
  journal: string;
  date: string;
  citations: number;
  impact: string[];
  recognition: string[];
}

export interface Media {
  type: 'Interview' | 'Article' | 'Podcast' | 'Video' | 'Social Media';
  outlet: string;
  topic: string;
  date: string;
  reach: number;
  impact: string[];
  opportunities: string[];
}

export interface Recognition {
  type: 'Award' | 'Honor' | 'Ranking' | 'List' | 'Hall of Fame';
  name: string;
  organization: string;
  year: number;
  criteria: string[];
  impact: string[];
  value: number;
}

export interface Legacy {
  description: string;
  impact: string[];
  beneficiaries: string[];
  continuation: string[];
  remembrance: string[];
}
