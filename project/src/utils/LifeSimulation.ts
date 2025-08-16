import { Character, Hobby, Skill, Achievement, Health, Lifestyle } from '../types/Character';

export class LifeSimulation {
  static ageUpCharacter(character: Character): Character {
    const newCharacter = { ...character };
    newCharacter.age += 1;

    // Update life stage based on age
    if (newCharacter.age < 2) {
      newCharacter.lifeStage = 'Baby';
    } else if (newCharacter.age < 5) {
      newCharacter.lifeStage = 'Toddler';
    } else if (newCharacter.age < 12) {
      newCharacter.lifeStage = 'Child';
    } else if (newCharacter.age < 18) {
      newCharacter.lifeStage = 'Teen';
    } else if (newCharacter.age < 65) {
      newCharacter.lifeStage = 'Adult';
    } else {
      newCharacter.lifeStage = 'Elder';
    }

    // Update education based on age
    this.updateEducation(newCharacter);
    
    // Update career opportunities
    this.updateCareer(newCharacter);
    
    // Update finances
    this.updateFinances(newCharacter);
    
    // Update stats based on life experiences
    this.updateStats(newCharacter);
    
    // Update hobbies and skills
    this.updateHobbiesAndSkills(newCharacter);
    
    // Update health and lifestyle
    this.updateHealthAndLifestyle(newCharacter);
    
    // Check for achievements
    this.checkAchievements(newCharacter);
    
    // Random life events
    this.processLifeEvents(newCharacter);

    return newCharacter;
  }

  private static updateEducation(character: Character): void {
    if (character.age === 3 && character.education.currentLevel === 'None') {
      character.education.currentLevel = 'Nursery';
      character.education.currentSchool = character.parentalBackground.socialClass === 'Upper' ? 
        'Aberdeen Montessori Nursery' : 'Local Council Nursery';
      character.majorLifeEvents.push(`Started nursery at age ${character.age}`);
    } else if (character.age === 5 && character.education.currentLevel === 'Nursery') {
      character.education.currentLevel = 'Primary';
      character.education.currentSchool = character.parentalBackground.socialClass === 'Upper' ? 
        'Robert Gordon\'s College' : 'Aberdeen Primary School';
      character.majorLifeEvents.push(`Started primary school at age ${character.age}`);
    } else if (character.age === 12 && character.education.currentLevel === 'Primary') {
      character.education.currentLevel = 'Secondary';
      character.education.currentSchool = character.parentalBackground.socialClass === 'Upper' ? 
        'Robert Gordon\'s College' : 'Aberdeen Grammar School';
      character.majorLifeEvents.push(`Started secondary school at age ${character.age}`);
    } else if (character.age === 16 && character.education.currentLevel === 'Secondary') {
      // Graduation decision based on stats and family background
      if (character.stats.intelligence > 60 || character.parentalBackground.socialClass === 'Upper') {
        character.education.currentLevel = 'College';
        character.education.currentSchool = 'North East Scotland College';
        character.majorLifeEvents.push(`Started college at age ${character.age}`);
      } else {
        character.education.currentLevel = 'Graduated';
        character.majorLifeEvents.push(`Left school at age ${character.age}`);
      }
    } else if (character.age === 18 && character.education.currentLevel === 'College') {
      if (character.stats.intelligence > 70) {
        character.education.currentLevel = 'University';
        character.education.currentSchool = 'University of Aberdeen';
        character.majorLifeEvents.push(`Started university at age ${character.age}`);
      } else {
        character.education.currentLevel = 'Graduated';
        character.majorLifeEvents.push(`Graduated from college at age ${character.age}`);
      }
    } else if (character.age === 22 && character.education.currentLevel === 'University') {
      character.education.currentLevel = 'Graduated';
      character.majorLifeEvents.push(`Graduated from university at age ${character.age}`);
    }

    // Generate grades for current students
    if (['Primary', 'Secondary', 'College', 'University'].includes(character.education.currentLevel)) {
      const gradeBase = character.stats.intelligence + 
        (character.traits.coreTraits.includes('Studious') ? 10 : 0) +
        (character.traits.coreTraits.includes('Perfectionist') ? 5 : 0);
      
      const grade = Math.max(0, Math.min(100, gradeBase + Math.random() * 20 - 10));
      character.education.grades.push(grade);
      character.education.gpa = character.education.grades.reduce((a, b) => a + b, 0) / character.education.grades.length;
    }
  }

  private static updateCareer(character: Character): void {
    if (character.age >= 16 && character.career.unemployed) {
      // Job opportunities based on education and age
      const jobOpportunities = this.getJobOpportunities(character);
      
      if (jobOpportunities.length > 0 && Math.random() > 0.3) {
        const job = jobOpportunities[Math.floor(Math.random() * jobOpportunities.length)];
        character.career = {
          jobTitle: job.title,
          industry: job.industry,
          salary: job.salary,
          level: 1,
          performance: 50 + character.stats.charisma / 2,
          yearsInRole: 0,
          unemployed: false,
          achievements: [],
          skills: [],
          promotions: 0,
          awards: []
        };
        character.majorLifeEvents.push(`Got first job as ${job.title} at age ${character.age}`);
      }
    } else if (!character.career.unemployed) {
      character.career.yearsInRole += 1;
      
      // Chance for promotion based on performance
      if (character.career.performance > 70 && Math.random() > 0.7) {
        character.career.level += 1;
        character.career.promotions += 1;
        character.career.salary = Math.floor(character.career.salary * 1.2);
        character.career.performance = Math.max(0, character.career.performance - 10);
        character.majorLifeEvents.push(`Promoted to level ${character.career.level} at age ${character.age}`);
      }
      
      // Update performance based on traits and stats
      let performanceChange = 0;
      if (character.traits.coreTraits.includes('Workaholic')) performanceChange += 5;
      if (character.traits.coreTraits.includes('Ambitious')) performanceChange += 3;
      if (character.stats.mentalHealth < 50) performanceChange -= 5;
      
      character.career.performance = Math.max(0, Math.min(100, character.career.performance + performanceChange));
    }
  }

  private static getJobOpportunities(character: Character) {
    const jobs = [];
    
    if (character.age >= 16) {
      jobs.push(
        { title: 'Shop Assistant', industry: 'Retail', salary: 18000 },
        { title: 'Fast Food Worker', industry: 'Food Service', salary: 16000 }
      );
    }
    
    if (character.education.currentLevel === 'Graduated' || character.age >= 18) {
      if (character.education.gpa > 70) {
        jobs.push(
          { title: 'Office Assistant', industry: 'Administration', salary: 22000 },
          { title: 'Trainee Accountant', industry: 'Finance', salary: 25000 }
        );
      }
      
      jobs.push(
        { title: 'Offshore Trainee', industry: 'Oil & Gas', salary: 35000 },
        { title: 'Security Guard', industry: 'Security', salary: 20000 }
      );
    }
    
    if (character.education.currentLevel === 'University' || 
        (character.education.currentLevel === 'Graduated' && character.education.gpa > 80)) {
      jobs.push(
        { title: 'Graduate Engineer', industry: 'Oil & Gas', salary: 45000 },
        { title: 'Junior Developer', industry: 'Technology', salary: 35000 },
        { title: 'Trainee Teacher', industry: 'Education', salary: 28000 }
      );
    }
    
    return jobs;
  }

  private static updateFinances(character: Character): void {
    if (!character.career.unemployed) {
      character.finances.weeklyIncome = character.career.salary / 52;
      character.finances.bankBalance += character.finances.weeklyIncome;
    }
    
    // Base expenses based on age and lifestyle
    let weeklyExpenses = 0;
    if (character.age >= 18) {
      weeklyExpenses = 200 + (character.age * 5); // Rent, food, transport
      if (character.traits.coreTraits.includes('Sociable')) weeklyExpenses += 50;
      if (character.traits.coreTraits.includes('Luxurious')) weeklyExpenses += 100;
    }
    
    character.finances.weeklyExpenses = weeklyExpenses;
    character.finances.bankBalance -= weeklyExpenses;
    character.finances.bankBalance = Math.max(0, character.finances.bankBalance);
  }

  private static updateStats(character: Character): void {
    // Natural stat changes based on age and life experiences
    if (character.age < 18) {
      // Growing up - stats generally improve
      character.stats.intelligence = Math.min(100, character.stats.intelligence + Math.random() * 2);
      character.stats.fitness = Math.min(100, character.stats.fitness + Math.random() * 3);
      character.stats.creativity = Math.min(100, character.stats.creativity + Math.random() * 2);
    } else if (character.age < 40) {
      // Prime years - balanced changes
      character.stats.ambition = Math.min(100, character.stats.ambition + Math.random() * 1);
      if (character.career.performance > 80) {
        character.stats.charisma = Math.min(100, character.stats.charisma + Math.random() * 1);
      }
    } else if (character.age < 65) {
      // Middle age - some decline, some growth
      character.stats.fitness = Math.max(0, character.stats.fitness - Math.random() * 1);
      character.stats.health = Math.max(0, character.stats.health - Math.random() * 0.5);
      character.stats.mentalHealth = Math.max(0, character.stats.mentalHealth - Math.random() * 0.5);
    } else {
      // Elder years - more decline
      character.stats.fitness = Math.max(0, character.stats.fitness - Math.random() * 2);
      character.stats.health = Math.max(0, character.stats.health - Math.random() * 1);
      character.stats.mentalHealth = Math.max(0, character.stats.mentalHealth - Math.random() * 1);
    }

    // Health effects from lifestyle
    if (character.traits.coreTraits.includes('Athletic')) {
      character.stats.fitness = Math.min(100, character.stats.fitness + Math.random() * 1);
      character.stats.health = Math.min(100, character.stats.health + Math.random() * 0.5);
    }
    if (character.traits.coreTraits.includes('Workaholic')) {
      character.stats.mentalHealth = Math.max(0, character.stats.mentalHealth - Math.random() * 1);
    }
  }

  private static updateHobbiesAndSkills(character: Character): void {
    // Initialize hobbies if empty
    if (character.hobbies.length === 0 && character.age >= 8) {
      const availableHobbies = [
        'Reading', 'Gaming', 'Sports', 'Music', 'Art', 'Cooking', 'Gardening', 'Photography',
        'Writing', 'Dancing', 'Hiking', 'Swimming', 'Chess', 'Puzzles', 'Collecting', 'DIY'
      ];
      
      const numHobbies = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < numHobbies; i++) {
        const hobbyName = availableHobbies[Math.floor(Math.random() * availableHobbies.length)];
        if (!character.hobbies.find(h => h.name === hobbyName)) {
          character.hobbies.push({
            name: hobbyName,
            skillLevel: Math.floor(Math.random() * 30) + 10,
            enjoyment: Math.floor(Math.random() * 50) + 50,
            timeSpent: Math.floor(Math.random() * 5) + 1,
            achievements: []
          });
        }
      }
    }

    // Update hobby skill levels
    character.hobbies.forEach(hobby => {
      if (Math.random() > 0.7) {
        hobby.skillLevel = Math.min(100, hobby.skillLevel + Math.random() * 2);
        hobby.enjoyment = Math.max(0, Math.min(100, hobby.enjoyment + Math.random() * 5 - 2.5));
      }
    });

    // Initialize skills if empty
    if (character.skills.length === 0 && character.age >= 16) {
      const availableSkills = [
        { name: 'Communication', category: 'Social' },
        { name: 'Problem Solving', category: 'Technical' },
        { name: 'Creativity', category: 'Creative' },
        { name: 'Leadership', category: 'Social' },
        { name: 'Time Management', category: 'Academic' },
        { name: 'Physical Fitness', category: 'Physical' }
      ];
      
      const numSkills = Math.floor(Math.random() * 3) + 2;
      for (let i = 0; i < numSkills; i++) {
        const skill = availableSkills[Math.floor(Math.random() * availableSkills.length)];
        if (!character.skills.find(s => s.name === skill.name)) {
          character.skills.push({
            name: skill.name,
            level: Math.floor(Math.random() * 40) + 20,
            category: skill.category as any,
            experience: Math.floor(Math.random() * 100),
            certifications: []
          });
        }
      }
    }

    // Update skill levels
    character.skills.forEach(skill => {
      if (Math.random() > 0.8) {
        skill.level = Math.min(100, skill.level + Math.random() * 3);
        skill.experience += Math.random() * 10;
      }
    });
  }

  private static updateHealthAndLifestyle(character: Character): void {
    // Initialize health if not exists
    if (!character.health) {
      character.health = {
        physicalHealth: character.stats.health,
        mentalHealth: character.stats.mentalHealth,
        energy: 80,
        stress: 20,
        conditions: [],
        medications: [],
        lastCheckup: 0,
        exerciseRoutine: 'None',
        diet: 'Standard'
      };
    }

    // Initialize lifestyle if not exists
    if (!character.lifestyle) {
      character.lifestyle = {
        type: 'Active',
        dailyRoutine: ['Wake up', 'Work', 'Exercise', 'Social time', 'Sleep'],
        preferences: [],
        habits: [],
        goals: []
      };
    }

    // Update health based on age and lifestyle
    if (character.age < 30) {
      character.health.physicalHealth = Math.min(100, character.health.physicalHealth + Math.random() * 2);
      character.health.energy = Math.min(100, character.health.energy + Math.random() * 3);
    } else if (character.age < 50) {
      character.health.physicalHealth = Math.max(0, character.health.physicalHealth - Math.random() * 1);
      character.health.energy = Math.max(0, character.health.energy - Math.random() * 1);
    } else {
      character.health.physicalHealth = Math.max(0, character.health.physicalHealth - Math.random() * 2);
      character.health.energy = Math.max(0, character.health.energy - Math.random() * 2);
    }

    // Lifestyle effects on health
    if (character.traits.coreTraits.includes('Athletic')) {
      character.health.physicalHealth = Math.min(100, character.health.physicalHealth + Math.random() * 2);
      character.health.exerciseRoutine = 'Regular';
    }
    if (character.traits.coreTraits.includes('Workaholic')) {
      character.health.stress = Math.min(100, character.health.stress + Math.random() * 5);
      character.health.mentalHealth = Math.max(0, character.health.mentalHealth - Math.random() * 2);
    }
  }

  private static checkAchievements(character: Character): void {
    // Initialize achievements if empty
    if (character.achievements.length === 0) {
      character.achievements = [
        { id: 'first_job', name: 'First Job', description: 'Get your first job', category: 'Career', unlocked: false, points: 10 },
        { id: 'graduate', name: 'Graduate', description: 'Complete education', category: 'Academic', unlocked: false, points: 20 },
        { id: 'promotion', name: 'Promotion', description: 'Get promoted at work', category: 'Career', unlocked: false, points: 15 },
        { id: 'savings', name: 'Saver', description: 'Save £10,000', category: 'Financial', unlocked: false, points: 25 },
        { id: 'healthy', name: 'Healthy Living', description: 'Maintain high health for 10 years', category: 'Health', unlocked: false, points: 30 },
        { id: 'social', name: 'Social Butterfly', description: 'Have 5+ relationships', category: 'Social', unlocked: false, points: 20 },
        { id: 'creative', name: 'Creative Mind', description: 'Reach 80+ creativity', category: 'Creative', unlocked: false, points: 15 },
        { id: 'long_life', name: 'Long Life', description: 'Reach age 70', category: 'Health', unlocked: false, points: 50 }
      ];
    }

    // Check for achievements
    character.achievements.forEach(achievement => {
      if (!achievement.unlocked) {
        let unlocked = false;
        
        switch (achievement.id) {
          case 'first_job':
            unlocked = !character.career.unemployed;
            break;
          case 'graduate':
            unlocked = character.education.currentLevel === 'Graduated';
            break;
          case 'promotion':
            unlocked = character.career.promotions > 0;
            break;
          case 'savings':
            unlocked = character.finances.bankBalance >= 10000;
            break;
          case 'healthy':
            unlocked = character.stats.health >= 80 && character.age >= 10;
            break;
          case 'social':
            unlocked = character.relationships.length >= 5;
            break;
          case 'creative':
            unlocked = character.stats.creativity >= 80;
            break;
          case 'long_life':
            unlocked = character.age >= 70;
            break;
        }
        
        if (unlocked) {
          achievement.unlocked = true;
          achievement.unlockedAt = character.age;
          character.majorLifeEvents.push(`Achievement unlocked: ${achievement.name} at age ${character.age}`);
        }
      }
    });
  }

  private static processLifeEvents(character: Character): void {
    // Random life events based on age and circumstances
    const eventChance = Math.random();
    
    // Age-specific events
    if (character.age === 18 && eventChance > 0.3) {
      const events = [
        'Learned to drive and got first car',
        'Moved out of family home',
        'Started dating seriously',
        'Went on first holiday with friends'
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      character.majorLifeEvents.push(`${event} at age ${character.age}`);
    }
    
    if (character.age >= 25 && character.age <= 35 && eventChance > 0.95) {
      const events = [
        'Got married',
        'Had first child',
        'Bought first house',
        'Started own business',
        'Won a significant award'
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      character.majorLifeEvents.push(`${event} at age ${character.age}`);
    }
    
    if (character.age >= 40 && character.age <= 60 && eventChance > 0.97) {
      const events = [
        'Mid-life crisis - bought sports car',
        'Career change to follow passion',
        'Started mentoring younger colleagues',
        'Achieved major career milestone',
        'Became a grandparent'
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      character.majorLifeEvents.push(`${event} at age ${character.age}`);
    }
    
    if (character.age >= 65 && eventChance > 0.98) {
      const events = [
        'Retired from career',
        'Started volunteering',
        'Took up new hobby',
        'Moved to retirement community',
        'Published memoirs'
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      character.majorLifeEvents.push(`${event} at age ${character.age}`);
    }
    
    // Financial events
    if (character.age >= 18 && eventChance > 0.95) {
      const events = [
        'Won a small lottery prize of £500',
        'Had to pay unexpected medical bills',
        'Received a bonus at work',
        'Car broke down, expensive repairs needed',
        'Investment paid off well',
        'Lost money in bad investment'
      ];
      
      const event = events[Math.floor(Math.random() * events.length)];
      character.majorLifeEvents.push(`${event} at age ${character.age}`);
      
      // Apply financial impact
      if (event.includes('lottery') || event.includes('bonus') || event.includes('paid off')) {
        character.finances.bankBalance += 500;
      } else if (event.includes('medical') || event.includes('repairs') || event.includes('lost money')) {
        character.finances.bankBalance = Math.max(0, character.finances.bankBalance - 300);
      }
    }
    
    // Health events
    if (character.age >= 30 && eventChance > 0.99) {
      const events = [
        'Had a health scare but recovered',
        'Started regular exercise routine',
        'Developed minor health condition',
        'Won local sports competition',
        'Had surgery for minor issue'
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      character.majorLifeEvents.push(`${event} at age ${character.age}`);
      
      // Apply health impact
      if (event.includes('exercise') || event.includes('competition')) {
        character.stats.fitness = Math.min(100, character.stats.fitness + 5);
        character.stats.health = Math.min(100, character.stats.health + 3);
      } else if (event.includes('scare') || event.includes('condition') || event.includes('surgery')) {
        character.stats.health = Math.max(0, character.stats.health - 5);
        character.stats.mentalHealth = Math.max(0, character.stats.mentalHealth - 3);
      }
    }
    
    // Social events
    if (character.age >= 20 && eventChance > 0.96) {
      const events = [
        'Made new close friend',
        'Reconnected with old friend',
        'Joined a club or organization',
        'Attended a major social event',
        'Had falling out with friend'
      ];
      const event = events[Math.floor(Math.random() * events.length)];
      character.majorLifeEvents.push(`${event} at age ${character.age}`);
      
      // Apply social impact
      if (event.includes('friend') || event.includes('club') || event.includes('social')) {
        character.stats.charisma = Math.min(100, character.stats.charisma + 2);
        character.stats.mentalHealth = Math.min(100, character.stats.mentalHealth + 1);
      } else if (event.includes('falling out')) {
        character.stats.mentalHealth = Math.max(0, character.stats.mentalHealth - 3);
      }
    }
  }
}
