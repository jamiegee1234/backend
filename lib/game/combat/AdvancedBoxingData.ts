import type {
  Cutman,
  Referee,
  SanctioningBody,
  Trainer,
  DrugTesting,
  TravelFatigue,
  RingWalkTheatrics
} from "./FightSimulationTypes"

export class AdvancedBoxingData {
  
  // Generate realistic cutmen data
  static generateCutmen(): Cutman[] {
    return [
      {
        id: "cutman_001",
        name: "Jacob 'Stitch' Duran",
        quality: 95,
        reputation: "Legendary",
        specialties: ["Eye Cuts", "Brow Cuts", "Quick Recovery", "Prevention"],
        experience: 25,
        cost: 5000,
        availability: true
      },
      {
        id: "cutman_002",
        name: "Rafael Garcia",
        quality: 88,
        reputation: "Elite",
        specialties: ["Lip Cuts", "Nose Bleeds", "Swelling Reduction"],
        experience: 18,
        cost: 3500,
        availability: true
      },
      {
        id: "cutman_003",
        name: "Mike Rodriguez",
        quality: 75,
        reputation: "Respected",
        specialties: ["Eye Cuts", "Swelling Reduction"],
        experience: 12,
        cost: 2000,
        availability: true
      },
      {
        id: "cutman_004",
        name: "Tony 'Ice' Martinez",
        quality: 65,
        reputation: "Unknown",
        specialties: ["Quick Recovery"],
        experience: 5,
        cost: 1000,
        availability: true
      }
    ]
  }

  // Generate realistic referees data
  static generateReferees(): Referee[] {
    return [
      {
        id: "ref_001",
        name: "Kenny Bayless",
        riskTolerance: "Neutral",
        foulTolerance: "Moderate",
        stoppageTendency: 65,
        experience: 20,
        reputation: "Elite",
        homeRegion: "Nevada"
      },
      {
        id: "ref_002",
        name: "Tony Weeks",
        riskTolerance: "Cautious",
        foulTolerance: "Strict",
        stoppageTendency: 80,
        experience: 18,
        reputation: "Respected",
        homeRegion: "Nevada"
      },
      {
        id: "ref_003",
        name: "Robert Byrd",
        riskTolerance: "Warrior-Friendly",
        foulTolerance: "Lenient",
        stoppageTendency: 45,
        experience: 22,
        reputation: "Controversial",
        homeRegion: "California"
      },
      {
        id: "ref_004",
        name: "Jack Reiss",
        riskTolerance: "Neutral",
        foulTolerance: "Moderate",
        stoppageTendency: 60,
        experience: 15,
        reputation: "Respected",
        homeRegion: "California"
      },
      {
        id: "ref_005",
        name: "Russell Mora",
        riskTolerance: "Cautious",
        foulTolerance: "Strict",
        stoppageTendency: 75,
        experience: 12,
        reputation: "Respected",
        homeRegion: "Nevada"
      }
    ]
  }

  // Generate realistic sanctioning bodies data
  static generateSanctioningBodies(): SanctioningBody[] {
    return [
      {
        id: "org_001",
        name: "WBA",
        politics: {
          corruptionLevel: 75,
          favoritism: ["fighter_001", "fighter_002"],
          titleInflation: true,
          multipleBelts: true,
          silverTitles: false,
          interimBelts: true
        },
        titleRules: {
          mandatoryDefenseFrequency: 9,
          voluntaryDefenseLimit: 2,
          unificationRequirements: ["Mandatory defense first"],
          strippingConditions: ["Failed drug test", "Injury > 6 months"]
        },
        mandatoryChallengerRules: {
          strictness: "Moderate",
          enforcementRate: 60,
          exceptions: ["Unification fights", "Super fights"]
        },
        unificationPolicies: {
          allowUnifications: true,
          requirements: ["Both champions available", "Mandatory obligations met"],
          restrictions: ["WBA champion must defend first"],
          mandatoryDefense: true
        },
        reputation: 65
      },
      {
        id: "org_002",
        name: "WBC",
        politics: {
          corruptionLevel: 70,
          favoritism: ["fighter_003", "fighter_004"],
          titleInflation: true,
          multipleBelts: false,
          silverTitles: true,
          interimBelts: true
        },
        titleRules: {
          mandatoryDefenseFrequency: 12,
          voluntaryDefenseLimit: 3,
          unificationRequirements: ["WBC champion priority"],
          strippingConditions: ["Failed drug test", "Injury > 12 months"]
        },
        mandatoryChallengerRules: {
          strictness: "Lenient",
          enforcementRate: 40,
          exceptions: ["Franchise champions", "Super fights"]
        },
        unificationPolicies: {
          allowUnifications: true,
          requirements: ["WBC champion priority"],
          restrictions: ["Silver title holders"],
          mandatoryDefense: false
        },
        reputation: 70
      },
      {
        id: "org_003",
        name: "IBF",
        politics: {
          corruptionLevel: 45,
          favoritism: [],
          titleInflation: false,
          multipleBelts: false,
          silverTitles: false,
          interimBelts: false
        },
        titleRules: {
          mandatoryDefenseFrequency: 6,
          voluntaryDefenseLimit: 1,
          unificationRequirements: ["Mandatory defense first"],
          strippingConditions: ["Failed drug test", "Injury > 3 months"]
        },
        mandatoryChallengerRules: {
          strictness: "Very Strict",
          enforcementRate: 90,
          exceptions: ["Unification fights only"]
        },
        unificationPolicies: {
          allowUnifications: true,
          requirements: ["All mandatory obligations met"],
          restrictions: ["No exceptions"],
          mandatoryDefense: true
        },
        reputation: 85
      },
      {
        id: "org_004",
        name: "WBO",
        politics: {
          corruptionLevel: 60,
          favoritism: ["fighter_005"],
          titleInflation: true,
          multipleBelts: false,
          silverTitles: false,
          interimBelts: true
        },
        titleRules: {
          mandatoryDefenseFrequency: 9,
          voluntaryDefenseLimit: 2,
          unificationRequirements: ["WBO champion priority"],
          strippingConditions: ["Failed drug test", "Injury > 6 months"]
        },
        mandatoryChallengerRules: {
          strictness: "Moderate",
          enforcementRate: 70,
          exceptions: ["Super fights", "Unification fights"]
        },
        unificationPolicies: {
          allowUnifications: true,
          requirements: ["WBO champion priority"],
          restrictions: ["Interim champions"],
          mandatoryDefense: true
        },
        reputation: 75
      }
    ]
  }

  // Generate realistic trainers data
  static generateTrainers(): Trainer[] {
    return [
      {
        id: "trainer_001",
        name: "Freddie Roach",
        personality: "Analytical",
        experience: 30,
        relationshipWithFighter: "Long-term",
        reputation: "Elite"
      },
      {
        id: "trainer_002",
        name: "Eddie Reynoso",
        personality: "Loyalist",
        experience: 20,
        relationshipWithFighter: "Family",
        reputation: "Elite"
      },
      {
        id: "trainer_003",
        name: "Virgil Hunter",
        personality: "Cautious",
        experience: 25,
        relationshipWithFighter: "Long-term",
        reputation: "Respected"
      },
      {
        id: "trainer_004",
        name: "Robert Garcia",
        personality: "Warrior Mentality",
        experience: 18,
        relationshipWithFighter: "Established",
        reputation: "Respected"
      },
      {
        id: "trainer_005",
        name: "Manny Pacquiao",
        personality: "Stubborn",
        experience: 15,
        relationshipWithFighter: "New",
        reputation: "Controversial"
      },
      {
        id: "trainer_006",
        name: "Abel Sanchez",
        personality: "Emotional",
        experience: 22,
        relationshipWithFighter: "Established",
        reputation: "Balanced"
      }
    ]
  }

  // Generate drug testing scenarios
  static generateDrugTesting(): DrugTesting[] {
    return [
      {
        organization: "VADA",
        frequency: "Random",
        testingWindow: 30,
        consequences: {
          purseFine: 25,
          titleStripping: true,
          suspension: 12,
          reputationDamage: 80,
          legalAction: true
        },
        fighterProfile: {
          isClean: true,
          riskLevel: "Low",
          previousViolations: 0,
          suspicionLevel: 10,
          hiddenTraits: []
        }
      },
      {
        organization: "UKAD",
        frequency: "Continuous",
        testingWindow: 90,
        consequences: {
          purseFine: 30,
          titleStripping: true,
          suspension: 18,
          reputationDamage: 90,
          legalAction: true
        },
        fighterProfile: {
          isClean: false,
          riskLevel: "Medium",
          previousViolations: 1,
          suspicionLevel: 60,
          hiddenTraits: ["Previous violation", "Suspicious patterns"]
        }
      },
      {
        organization: "USADA",
        frequency: "Pre-Fight Only",
        testingWindow: 14,
        consequences: {
          purseFine: 20,
          titleStripping: false,
          suspension: 6,
          reputationDamage: 50,
          legalAction: false
        },
        fighterProfile: {
          isClean: false,
          riskLevel: "High",
          previousViolations: 2,
          suspicionLevel: 85,
          hiddenTraits: ["Multiple violations", "Performance patterns", "Associations"]
        }
      }
    ]
  }

  // Generate travel fatigue scenarios
  static generateTravelFatigue(): TravelFatigue[] {
    return [
      {
        timezoneDifference: 8,
        daysInLocation: 3,
        acclimationTime: 7,
        statDebuffs: {
          endurance: 0,
          focus: 0,
          reactionTime: 0,
          morale: 0
        },
        recoveryRate: 15
      },
      {
        timezoneDifference: 12,
        daysInLocation: 2,
        acclimationTime: 10,
        statDebuffs: {
          endurance: 0,
          focus: 0,
          reactionTime: 0,
          morale: 0
        },
        recoveryRate: 12
      },
      {
        timezoneDifference: 3,
        daysInLocation: 5,
        acclimationTime: 5,
        statDebuffs: {
          endurance: 0,
          focus: 0,
          reactionTime: 0,
          morale: 0
        },
        recoveryRate: 20
      }
    ]
  }

  // Generate ring walk theatrics
  static generateRingWalkTheatrics(): RingWalkTheatrics[] {
    return [
      {
        fighterA: {
          fighterId: "fighter_001",
          hometown: "Las Vegas, NV",
          introMusic: "Eye of the Tiger",
          walkoutStyle: "Dramatic",
          crowdReaction: 85,
          confidenceBoost: 15
        },
        fighterB: {
          fighterId: "fighter_002",
          hometown: "Los Angeles, CA",
          introMusic: "California Love",
          walkoutStyle: "Simple",
          crowdReaction: 70,
          confidenceBoost: 5
        },
        crowdHype: 0,
        hometownAdvantage: 0,
        introMusic: "",
        walkoutStunts: [],
        firstRoundPerformance: 0
      },
      {
        fighterA: {
          fighterId: "fighter_003",
          hometown: "New York, NY",
          introMusic: "Empire State of Mind",
          walkoutStyle: "Controversial",
          crowdReaction: 95,
          confidenceBoost: 25
        },
        fighterB: {
          fighterId: "fighter_004",
          hometown: "Miami, FL",
          introMusic: "Miami",
          walkoutStyle: "Inspirational",
          crowdReaction: 80,
          confidenceBoost: 10
        },
        crowdHype: 0,
        hometownAdvantage: 0,
        introMusic: "",
        walkoutStunts: [],
        firstRoundPerformance: 0
      }
    ]
  }

  // Get random cutman
  static getRandomCutman(): Cutman {
    const cutmen = this.generateCutmen()
    return cutmen[Math.floor(Math.random() * cutmen.length)]
  }

  // Get random referee
  static getRandomReferee(): Referee {
    const referees = this.generateReferees()
    return referees[Math.floor(Math.random() * referees.length)]
  }

  // Get random sanctioning body
  static getRandomSanctioningBody(): SanctioningBody {
    const bodies = this.generateSanctioningBodies()
    return bodies[Math.floor(Math.random() * bodies.length)]
  }

  // Get random trainer
  static getRandomTrainer(): Trainer {
    const trainers = this.generateTrainers()
    return trainers[Math.floor(Math.random() * trainers.length)]
  }

  // Get random drug testing
  static getRandomDrugTesting(): DrugTesting {
    const testing = this.generateDrugTesting()
    return testing[Math.floor(Math.random() * testing.length)]
  }

  // Get random travel fatigue
  static getRandomTravelFatigue(): TravelFatigue {
    const fatigue = this.generateTravelFatigue()
    return fatigue[Math.floor(Math.random() * fatigue.length)]
  }

  // Get random ring walk theatrics
  static getRandomRingWalkTheatrics(): RingWalkTheatrics {
    const theatrics = this.generateRingWalkTheatrics()
    return theatrics[Math.floor(Math.random() * theatrics.length)]
  }
}
