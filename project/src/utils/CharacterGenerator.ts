import { Character, Stats, Traits, ParentalBackground, Hobby, Skill, Achievement, Health, Lifestyle } from '../types/Character';

const TRAIT_OPTIONS = [
  'Ambitious', 'Anxious', 'Sociable', 'Workaholic', 'Creative', 'Athletic',
  'Studious', 'Rebellious', 'Optimistic', 'Introverted', 'Leader', 'Perfectionist',
  'Pessimistic', 'Luxurious', 'Minimalist', 'Adventurous', 'Cautious', 'Empathetic',
  'Analytical', 'Spontaneous', 'Organized'
];

const OCCUPATIONS = [
  'Engineer', 'Teacher', 'Nurse', 'Police Officer', 'Shop Assistant', 'Manager',
  'Offshore Worker', 'Doctor', 'Accountant', 'Unemployed', 'Artist', 'Chef',
  'Scientist', 'Lawyer', 'Architect', 'Designer', 'Writer', 'Musician'
];

const NEIGHBORHOODS = [
  'City Centre', 'Old Aberdeen', 'Garthdee', 'Bridge of Don', 'Torry', 'Rosemount',
  'West End', 'Kincorth', 'Cove', 'Portlethen', 'Stonehaven', 'Banchory'
];

const AVAILABLE_HOBBIES = [
  'Reading', 'Gaming', 'Sports', 'Music', 'Art', 'Cooking', 'Gardening', 'Photography',
  'Writing', 'Dancing', 'Hiking', 'Swimming', 'Chess', 'Puzzles', 'Collecting', 'DIY',
  'Knitting', 'Painting', 'Sculpting', 'Bird Watching', 'Fishing', 'Cycling'
];

const AVAILABLE_SKILLS = [
  { name: 'Communication', category: 'Social' },
  { name: 'Problem Solving', category: 'Technical' },
  { name: 'Creativity', category: 'Creative' },
  { name: 'Leadership', category: 'Social' },
  { name: 'Time Management', category: 'Academic' },
  { name: 'Physical Fitness', category: 'Physical' },
  { name: 'Public Speaking', category: 'Social' },
  { name: 'Critical Thinking', category: 'Academic' },
  { name: 'Teamwork', category: 'Social' },
  { name: 'Adaptability', category: 'Social' }
];

const ACHIEVEMENTS = [
  { id: 'first_job', name: 'First Job', description: 'Get your first job', category: 'Career' as const, points: 10 },
  { id: 'graduate', name: 'Graduate', description: 'Complete education', category: 'Academic' as const, points: 20 },
  { id: 'promotion', name: 'Promotion', description: 'Get promoted at work', category: 'Career' as const, points: 15 },
  { id: 'savings', name: 'Saver', description: 'Save £10,000', category: 'Financial' as const, points: 25 },
  { id: 'healthy', name: 'Healthy Living', description: 'Maintain high health for 10 years', category: 'Health' as const, points: 30 },
  { id: 'social', name: 'Social Butterfly', description: 'Have 5+ relationships', category: 'Social' as const, points: 20 },
  { id: 'creative', name: 'Creative Mind', description: 'Reach 80+ creativity', category: 'Creative' as const, points: 15 },
  { id: 'long_life', name: 'Long Life', description: 'Reach age 70', category: 'Health' as const, points: 50 },
  { id: 'millionaire', name: 'Millionaire', description: 'Accumulate £1,000,000', category: 'Financial' as const, points: 100 },
  { id: 'famous', name: 'Famous', description: 'Achieve high career performance', category: 'Career' as const, points: 40 }
];

export class CharacterGenerator {
  static generateRandomStats(parentalInfluence: ParentalBackground, selectedTraits: string[] = []): Stats {
    const baseStats = {
      intelligence: this.randomBetween(30, 70),
      charisma: this.randomBetween(30, 70),
      fitness: this.randomBetween(30, 70),
      creativity: this.randomBetween(30, 70),
      health: this.randomBetween(80, 100),
      mentalHealth: this.randomBetween(70, 100),
      ambition: this.randomBetween(30, 70)
    };

    // Parental influence
    if (parentalInfluence.socialClass === 'Upper') {
      baseStats.intelligence += 10;
      baseStats.ambition += 15;
    } else if (parentalInfluence.socialClass === 'Working') {
      baseStats.fitness += 10;
      baseStats.mentalHealth -= 5;
    }

    // Trait influence on stats
    selectedTraits.forEach(trait => {
      switch (trait) {
        case 'Ambitious':
          baseStats.ambition += 15;
          baseStats.intelligence += 5;
          break;
        case 'Creative':
          baseStats.creativity += 15;
          baseStats.charisma += 5;
          break;
        case 'Athletic':
          baseStats.fitness += 15;
          baseStats.health += 10;
          break;
        case 'Studious':
          baseStats.intelligence += 15;
          baseStats.ambition += 5;
          break;
        case 'Sociable':
          baseStats.charisma += 15;
          baseStats.mentalHealth += 5;
          break;
        case 'Introverted':
          baseStats.intelligence += 5;
          baseStats.creativity += 5;
          baseStats.charisma -= 5;
          break;
        case 'Workaholic':
          baseStats.ambition += 10;
          baseStats.mentalHealth -= 5;
          break;
        case 'Perfectionist':
          baseStats.intelligence += 10;
          baseStats.mentalHealth -= 5;
          break;
        case 'Optimistic':
          baseStats.mentalHealth += 10;
          baseStats.charisma += 5;
          break;
        case 'Pessimistic':
          baseStats.mentalHealth -= 10;
          baseStats.intelligence += 5;
          break;
        case 'Luxurious':
          baseStats.charisma += 5;
          baseStats.ambition += 5;
          break;
        case 'Minimalist':
          baseStats.mentalHealth += 5;
          baseStats.creativity += 5;
          break;
        case 'Adventurous':
          baseStats.fitness += 10;
          baseStats.creativity += 5;
          break;
        case 'Cautious':
          baseStats.intelligence += 5;
          baseStats.mentalHealth += 5;
          break;
        case 'Empathetic':
          baseStats.charisma += 10;
          baseStats.mentalHealth += 5;
          break;
        case 'Analytical':
          baseStats.intelligence += 10;
          baseStats.creativity += 5;
          break;
        case 'Spontaneous':
          baseStats.creativity += 10;
          baseStats.charisma += 5;
          break;
        case 'Organized':
          baseStats.intelligence += 5;
          baseStats.mentalHealth += 5;
          break;
      }
    });

    // Ensure stats stay within bounds
    Object.keys(baseStats).forEach(key => {
      const statKey = key as keyof Stats;
      baseStats[statKey] = Math.max(0, Math.min(100, baseStats[statKey]));
    });

    return baseStats;
  }

  static generateRandomTraits(selectedTraits: string[] = []): Traits {
    let finalTraits = [...selectedTraits];
    
    // If no traits selected, generate random ones
    if (finalTraits.length === 0) {
      const numTraits = this.randomBetween(2, 4);
      
      for (let i = 0; i < numTraits; i++) {
        const trait = TRAIT_OPTIONS[Math.floor(Math.random() * TRAIT_OPTIONS.length)];
        if (!finalTraits.includes(trait)) {
          finalTraits.push(trait);
        }
      }
    }

    return { coreTraits: finalTraits };
  }

  static generateParentalBackground(): ParentalBackground {
    const fatherOccupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
    const motherOccupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
    
    const baseIncome = this.randomBetween(20000, 80000);
    let socialClass: 'Working' | 'Middle' | 'Upper' = 'Working';
    
    if (baseIncome > 60000) socialClass = 'Upper';
    else if (baseIncome > 35000) socialClass = 'Middle';

    return {
      fatherOccupation,
      motherOccupation,
      householdIncome: baseIncome,
      socialClass
    };
  }

  static generateHobbies(): Hobby[] {
    const hobbies: Hobby[] = [];
    const numHobbies = this.randomBetween(1, 3);
    
    for (let i = 0; i < numHobbies; i++) {
      const hobbyName = AVAILABLE_HOBBIES[Math.floor(Math.random() * AVAILABLE_HOBBIES.length)];
      if (!hobbies.find(h => h.name === hobbyName)) {
        hobbies.push({
          name: hobbyName,
          skillLevel: this.randomBetween(10, 40),
          enjoyment: this.randomBetween(50, 100),
          timeSpent: this.randomBetween(1, 6),
          achievements: []
        });
      }
    }
    
    return hobbies;
  }

  static generateSkills(): Skill[] {
    const skills: Skill[] = [];
    const numSkills = this.randomBetween(2, 4);
    
    for (let i = 0; i < numSkills; i++) {
      const skill = AVAILABLE_SKILLS[Math.floor(Math.random() * AVAILABLE_SKILLS.length)];
      if (!skills.find(s => s.name === skill.name)) {
        skills.push({
          name: skill.name,
          level: this.randomBetween(20, 60),
          category: skill.category as any,
          experience: this.randomBetween(0, 100),
          certifications: []
        });
      }
    }
    
    return skills;
  }

  static generateAchievements(): Achievement[] {
    return ACHIEVEMENTS.map(achievement => ({
      ...achievement,
      unlocked: false
    }));
  }

  static generateHealth(stats: Stats): Health {
    return {
      physicalHealth: stats.health,
      mentalHealth: stats.mentalHealth,
      energy: this.randomBetween(70, 100),
      stress: this.randomBetween(10, 30),
      conditions: [],
      medications: [],
      lastCheckup: 0,
      exerciseRoutine: 'None',
      diet: 'Standard'
    };
  }

  static generateLifestyle(traits: Traits): Lifestyle {
    const lifestyleTypes = ['Minimalist', 'Luxurious', 'Active', 'Social', 'Quiet', 'Adventurous'];
    let lifestyleType = 'Active';
    
    if (traits.coreTraits.includes('Athletic')) lifestyleType = 'Active';
    else if (traits.coreTraits.includes('Sociable')) lifestyleType = 'Social';
    else if (traits.coreTraits.includes('Luxurious')) lifestyleType = 'Luxurious';
    else if (traits.coreTraits.includes('Minimalist')) lifestyleType = 'Minimalist';
    else if (traits.coreTraits.includes('Adventurous')) lifestyleType = 'Adventurous';
    else if (traits.coreTraits.includes('Introverted')) lifestyleType = 'Quiet';
    
    return {
      type: lifestyleType as any,
      dailyRoutine: ['Wake up', 'Work', 'Exercise', 'Social time', 'Sleep'],
      preferences: [],
      habits: [],
      goals: []
    };
  }

  static generateNewCharacter(
    name: string, 
    gender: 'Male' | 'Female' | 'Non-binary', 
    selectedTraits: string[] = [],
    career: string = ''
  ): Character {
    const parentalBackground = this.generateParentalBackground();
    const stats = this.generateRandomStats(parentalBackground, selectedTraits);
    const traits = this.generateRandomTraits(selectedTraits);
    const currentYear = new Date().getFullYear();

    let careerObj = {
      jobTitle: '',
      industry: '',
      salary: 0,
      level: 0,
      performance: 50,
      yearsInRole: 0,
      unemployed: true,
      achievements: [],
      skills: [],
      promotions: 0,
      awards: []
    };
    if (career && career !== 'Unemployed') {
      careerObj.jobTitle = career;
      careerObj.industry = career === 'Sports Manager' ? 'Sports Management' : 'General';
      careerObj.salary = career === 'Sports Manager' ? 35000 : 25000;
      careerObj.unemployed = false;
    }

    return {
      id: Math.random().toString(36).substr(2, 9),
      name,
      gender,
      age: 0,
      birthYear: currentYear,
      lifeStage: 'Baby',
      alive: true,
      stats,
      traits,
      parentalBackground,
      education: {
        currentLevel: 'None',
        currentSchool: '',
        schoolType: 'Public',
        grades: [],
        gpa: 0,
        clubs: [],
        achievements: [],
        scholarships: [],
        subjects: [],
        extracurricularActivities: [],
        academicAwards: [],
        studyGroups: [],
        tutors: [],
        libraryUsage: { booksRead: 0, researchHours: 0, favoriteGenres: [], readingLevel: '', bookReviews: [] },
        technologySkills: { programming: [], software: [], hardware: [], digitalLiteracy: 0, onlineLearning: [] },
        internships: [],
        researchProjects: [],
        studyAbroad: [],
        mentorships: [],
        academicNetwork: { professors: [], classmates: [], alumni: [], industryContacts: [], conferences: [], publications: [] },
        learningStyle: { visual: 0, auditory: 0, kinesthetic: 0, reading: 0, preferredMethods: [], studyTechniques: [], environment: '' },
        academicGoals: { shortTerm: [], longTerm: [], careerAspirations: [], skillTargets: [], timeline: '' },
        attendance: 0,
        punctuality: 0,
        homeworkCompletion: 0,
        examPreparation: 0,
        noteTaking: 0,
        timeManagement: 0,
        criticalThinking: 0,
        creativity: 0,
        collaboration: 0,
        communication: 0,
        problemSolving: 0,
        researchSkills: 0,
        presentationSkills: 0,
        leadership: 0,
        adaptability: 0,
        resilience: 0,
        curiosity: 0,
        motivation: 0,
        focus: 0,
        organization: 0,
        studyHabits: [],
        learningChallenges: [],
        accommodations: [],
        specialTalents: [],
        academicInterests: [],
        careerExploration: [],
        collegeApplications: [],
        admissionTests: [],
        financialAid: [],
        studentLoans: [],
        partTimeJobs: [],
        academicCalendar: [],
        examSchedule: [],
        projectDeadlines: [],
        studyBreaks: [],
        academicEvents: [],
        schoolTrips: [],
        guestLectures: [],
        workshops: [],
        seminars: [],
        conferences: [],
        competitions: [],
        exhibitions: [],
        performances: [],
        publications: [],
        patents: [],
        innovations: [],
        discoveries: [],
        contributions: [],
        legacy: []
      },
      career: careerObj,
      finances: {
        bankBalance: 0,
        weeklyIncome: 0,
        weeklyExpenses: 0,
        assets: [],
        debts: 0,
        investments: [],
        properties: [],
        insurance: []
      },
      relationships: [],
      hobbies: [],
      skills: [],
      achievements: this.generateAchievements(),
      health: this.generateHealth(stats),
      lifestyle: this.generateLifestyle(traits),
      livingLocation: NEIGHBORHOODS[Math.floor(Math.random() * NEIGHBORHOODS.length)],
      majorLifeEvents: [`Born in ${NEIGHBORHOODS[Math.floor(Math.random() * NEIGHBORHOODS.length)]}, Aberdeen`],
      goals: [],
      fears: [],
      dreams: [],
      regrets: [],
      wisdom: []
    };
  }

  private static randomBetween(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
