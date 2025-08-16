export interface Stats {
  intelligence: number;
  charisma: number;
  fitness: number;
  creativity: number;
  health: number;
  mentalHealth: number;
  ambition: number;
}

export interface Traits {
  coreTraits: string[];
}

export interface ParentalBackground {
  fatherOccupation: string;
  motherOccupation: string;
  householdIncome: number;
  socialClass: 'Working' | 'Middle' | 'Upper';
}

export interface Subject {
  name: string;
  grade: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  interest: number;
  teacherRating: number;
  attendance: number;
  homeworkCompletion: number;
  examResults: number[];
  projects: Project[];
  skills: string[];
}

export interface Project {
  name: string;
  subject: string;
  grade: number;
  type: 'Essay' | 'Presentation' | 'Lab' | 'Art' | 'Research' | 'Group';
  completion: number;
  feedback: string;
}

export interface ExtracurricularActivity {
  name: string;
  type: 'Sports' | 'Arts' | 'Academic' | 'Leadership' | 'Community' | 'Technology';
  role: string;
  commitment: number; // hours per week
  achievements: string[];
  skills: string[];
  leadership: boolean;
  competitions: Competition[];
}

export interface Competition {
  name: string;
  type: 'Academic' | 'Sports' | 'Arts' | 'Science' | 'Debate' | 'Robotics';
  result: 'Winner' | 'Runner-up' | 'Participant' | 'Finalist';
  year: number;
  team: boolean;
  individual: boolean;
}

export interface Scholarship {
  name: string;
  amount: number;
  type: 'Academic' | 'Sports' | 'Arts' | 'Need-based' | 'Merit' | 'Subject-specific';
  requirements: string[];
  applicationStatus: 'Not Applied' | 'Applied' | 'Accepted' | 'Rejected';
  deadline: string;
}

export interface AcademicAward {
  name: string;
  type: 'Honor Roll' | 'Subject Award' | 'Leadership' | 'Service' | 'Excellence' | 'Innovation';
  year: number;
  description: string;
  certificate: boolean;
}

export interface StudyGroup {
  name: string;
  subjects: string[];
  members: number;
  effectiveness: number;
  meetingFrequency: string;
  location: string;
}

export interface Tutor {
  name: string;
  subject: string;
  hourlyRate: number;
  effectiveness: number;
  sessions: number;
  improvement: number;
}

export interface LibraryUsage {
  booksRead: number;
  researchHours: number;
  favoriteGenres: string[];
  readingLevel: string;
  bookReviews: BookReview[];
}

export interface BookReview {
  title: string;
  author: string;
  rating: number;
  review: string;
  date: string;
}

export interface TechnologySkills {
  programming: string[];
  software: string[];
  hardware: string[];
  digitalLiteracy: number;
  onlineLearning: OnlineCourse[];
}

export interface OnlineCourse {
  platform: string;
  courseName: string;
  subject: string;
  completion: number;
  certificate: boolean;
  rating: number;
}

export interface Internship {
  company: string;
  position: string;
  industry: string;
  duration: number; // weeks
  paid: boolean;
  salary: number;
  skills: string[];
  mentor: string;
  projects: string[];
  reference: boolean;
}

export interface ResearchProject {
  title: string;
  field: string;
  supervisor: string;
  duration: number; // months
  funding: number;
  publications: string[];
  conferences: string[];
  awards: string[];
}

export interface StudyAbroad {
  country: string;
  university: string;
  program: string;
  duration: number; // months
  courses: string[];
  culturalExperiences: string[];
  languageSkills: string[];
  cost: number;
}

export interface Mentorship {
  mentorName: string;
  field: string;
  relationship: string;
  meetings: number;
  advice: string[];
  networking: string[];
  careerGuidance: boolean;
}

export interface AcademicNetwork {
  professors: string[];
  classmates: string[];
  alumni: string[];
  industryContacts: string[];
  conferences: string[];
  publications: string[];
}

export interface LearningStyle {
  visual: number;
  auditory: number;
  kinesthetic: number;
  reading: number;
  preferredMethods: string[];
  studyTechniques: string[];
  environment: string;
}

export interface AcademicGoals {
  shortTerm: string[];
  longTerm: string[];
  careerAspirations: string[];
  skillTargets: string[];
  timeline: string;
}

export interface Education {
  currentLevel: 'None' | 'Nursery' | 'Primary' | 'Secondary' | 'College' | 'University' | 'Graduated' | 'Postgraduate';
  currentSchool: string;
  schoolType: 'Public' | 'Private' | 'Trade' | 'International' | 'Online' | 'Homeschool';
  grades: number[];
  gpa: number;
  clubs: string[];
  achievements: string[];
  scholarships: string[];
  subjects: Subject[];
  extracurricularActivities: ExtracurricularActivity[];
  academicAwards: AcademicAward[];
  studyGroups: StudyGroup[];
  tutors: Tutor[];
  libraryUsage: LibraryUsage;
  technologySkills: TechnologySkills;
  internships: Internship[];
  researchProjects: ResearchProject[];
  studyAbroad: StudyAbroad[];
  mentorships: Mentorship[];
  academicNetwork: AcademicNetwork;
  learningStyle: LearningStyle;
  academicGoals: AcademicGoals;
  attendance: number;
  punctuality: number;
  homeworkCompletion: number;
  examPreparation: number;
  noteTaking: number;
  timeManagement: number;
  criticalThinking: number;
  creativity: number;
  collaboration: number;
  communication: number;
  problemSolving: number;
  researchSkills: number;
  presentationSkills: number;
  leadership: number;
  adaptability: number;
  resilience: number;
  curiosity: number;
  motivation: number;
  focus: number;
  organization: number;
  studyHabits: string[];
  learningChallenges: string[];
  accommodations: string[];
  specialTalents: string[];
  academicInterests: string[];
  careerExploration: string[];
  collegeApplications: string[];
  admissionTests: string[];
  financialAid: string[];
  studentLoans: string[];
  partTimeJobs: string[];
  academicCalendar: string[];
  examSchedule: string[];
  projectDeadlines: string[];
  studyBreaks: string[];
  academicEvents: string[];
  schoolTrips: string[];
  guestLectures: string[];
  workshops: string[];
  seminars: string[];
  conferences: string[];
  competitions: string[];
  exhibitions: string[];
  performances: string[];
  publications: string[];
  patents: string[];
  innovations: string[];
  discoveries: string[];
  contributions: string[];
  legacy: string[];
}

export interface Career {
  jobTitle: string;
  industry: string;
  salary: number;
  level: number;
  performance: number;
  yearsInRole: number;
  unemployed: boolean;
  achievements: string[];
  skills: string[];
  promotions: number;
  awards: string[];
}

export interface Finance {
  bankBalance: number;
  weeklyIncome: number;
  weeklyExpenses: number;
  assets: string[];
  debts: number;
  investments: Investment[];
  properties: Property[];
  insurance: Insurance[];
}

export interface Investment {
  type: 'Stocks' | 'Bonds' | 'Crypto' | 'Real Estate' | 'Business';
  amount: number;
  return: number;
  risk: 'Low' | 'Medium' | 'High';
}

export interface Property {
  type: 'House' | 'Apartment' | 'Condo' | 'Commercial';
  value: number;
  mortgage: number;
  location: string;
}

export interface Insurance {
  type: 'Health' | 'Life' | 'Car' | 'Home';
  premium: number;
  coverage: number;
}

export interface Relationship {
  name: string;
  type: 'Friend' | 'Family' | 'Romantic' | 'Spouse' | 'Child' | 'Parent';
  level: number;
  isAlive: boolean;
  age: number;
  occupation: string;
  lastContact: number; // days ago
}

export interface Hobby {
  name: string;
  skillLevel: number;
  enjoyment: number;
  timeSpent: number; // hours per week
  achievements: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'Technical' | 'Creative' | 'Physical' | 'Social' | 'Academic';
  experience: number;
  certifications: string[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: 'Academic' | 'Career' | 'Social' | 'Financial' | 'Health' | 'Creative';
  unlocked: boolean;
  unlockedAt?: number; // age when unlocked
  points: number;
}

export interface Health {
  physicalHealth: number;
  mentalHealth: number;
  energy: number;
  stress: number;
  conditions: string[];
  medications: string[];
  lastCheckup: number; // days ago
  exerciseRoutine: string;
  diet: string;
}

export interface Lifestyle {
  type: 'Minimalist' | 'Luxurious' | 'Active' | 'Social' | 'Quiet' | 'Adventurous';
  dailyRoutine: string[];
  preferences: string[];
  habits: string[];
  goals: string[];
}

export interface Character {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Non-binary';
  age: number;
  birthYear: number;
  lifeStage: 'Baby' | 'Toddler' | 'Child' | 'Teen' | 'Adult' | 'Elder';
  alive: boolean;
  stats: Stats;
  traits: Traits;
  parentalBackground: ParentalBackground;
  education: Education;
  career: Career;
  finances: Finance;
  relationships: Relationship[];
  hobbies: Hobby[];
  skills: Skill[];
  achievements: Achievement[];
  health: Health;
  lifestyle: Lifestyle;
  livingLocation: string;
  majorLifeEvents: string[];
  goals: string[];
  fears: string[];
  dreams: string[];
  regrets: string[];
  wisdom: string[];
}
