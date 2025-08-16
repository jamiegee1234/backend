import type {
  Cutman,
  Referee,
  SanctioningBody,
  DrugTesting,
  LateReplacement,
  UndercardEconomics,
  TravelFatigue,
  WeighInDrama,
  RingWalkTheatrics,
  CornerTowelLogic,
  Trainer,
  Fighter,
  FighterCondition,
  FightContext,
  RefereeDecision,
  SanctioningBodyInfluence,
  DrugTestResult,
  LateReplacementImpact,
  TravelFatigueImpact,
  WeighInDramaImpact,
  RingWalkImpact,
  CornerTowelDecision
} from "./FightSimulationTypes"

export class AdvancedBoxingMechanics {
  
  // Cutman Quality Modifier System
  static calculateCutmanEffectiveness(
    cutman: Cutman,
    cutLocation: "eye" | "brow" | "lip" | "nose",
    cutSeverity: number,
    roundDuration: number
  ): number {
    let effectiveness = cutman.quality
    
    // Specialty bonus
    const specialty = cutman.specialties.find(s => 
      s.toLowerCase().includes(cutLocation) || 
      s === "Quick Recovery" || 
      s === "Prevention"
    )
    if (specialty) effectiveness += 15
    
    // Experience bonus
    effectiveness += Math.min(20, cutman.experience * 2)
    
    // Reputation bonus
    switch (cutman.reputation) {
      case "Legendary": effectiveness += 20; break
      case "Elite": effectiveness += 15; break
      case "Respected": effectiveness += 10; break
    }
    
    // Severity and duration factors
    effectiveness -= cutSeverity * 0.3
    effectiveness -= roundDuration * 0.1
    
    // Legacy reputation morale boost
    if (cutman.reputation === "Legendary") {
      effectiveness += 5 // inspires confidence
    }
    
    return Math.max(0, Math.min(100, effectiveness))
  }

  // Referee Tendencies System
  static simulateRefereeDecision(
    referee: Referee,
    fighterCondition: FighterCondition,
    roundNumber: number,
    fightContext: FightContext
  ): RefereeDecision | null {
    const decisionChance = Math.random() * 100
    
    // Early stoppage logic
    if (fighterCondition.riskLevel === "Critical" && 
        referee.riskTolerance === "Cautious") {
      return {
        round: roundNumber,
        time: Date.now(),
        decision: "Fight Stoppage",
        reason: "Fighter safety concern",
        fighterAffected: "unknown",
        impact: 100
      }
    }
    
    // Warrior-friendly refs let brutal wars continue
    if (referee.riskTolerance === "Warrior-Friendly" && 
        fighterCondition.riskLevel === "High") {
      return {
        round: roundNumber,
        time: Date.now(),
        decision: "No Action",
        reason: "Referee allowing fight to continue",
        impact: 20
      }
    }
    
    // Foul tolerance based on referee personality
    if (referee.foulTolerance === "Strict" && decisionChance < 30) {
      return {
        round: roundNumber,
        time: Date.now(),
        decision: "Warning",
        reason: "Referee enforcing strict rules",
        impact: 40
      }
    }
    
    return null
  }

  // Sanctioning Body Politics System
  static calculateSanctioningBodyInfluence(
    sanctioningBody: SanctioningBody,
    fighterA: Fighter,
    fighterB: Fighter,
    isTitleFight: boolean
  ): SanctioningBodyInfluence {
    const influence: SanctioningBodyInfluence = {
      titleImplications: [],
      mandatoryChallenger: [],
      unificationPossibility: false,
      politicalPressure: 0,
      mediaScrutiny: 0
    }
    
    // WBA multiple belts logic
    if (sanctioningBody.name === "WBA" && sanctioningBody.politics.multipleBelts) {
      influence.titleImplications.push("Multiple champions in division")
      influence.politicalPressure += 30
    }
    
    // WBC silver titles
    if (sanctioningBody.name === "WBC" && sanctioningBody.politics.silverTitles) {
      influence.titleImplications.push("Silver title implications")
      influence.mediaScrutiny += 25
    }
    
    // IBF strict mandatories
    if (sanctioningBody.name === "IBF" && 
        sanctioningBody.mandatoryChallengerRules.strictness === "Very Strict") {
      influence.mandatoryChallenger.push("Strict mandatory challenger rules")
      influence.unificationPossibility = false
    }
    
    // Corruption effects
    if (sanctioningBody.politics.corruptionLevel > 70) {
      influence.politicalPressure += 50
      influence.mediaScrutiny += 40
    }
    
    return influence
  }

  // Drug Testing Scandals System
  static simulateDrugTest(
    drugTesting: DrugTesting,
    fighter: Fighter
  ): DrugTestResult | null {
    const testChance = Math.random() * 100
    const testFrequency = drugTesting.frequency
    
    // Determine if test happens
    let shouldTest = false
    switch (testFrequency) {
      case "Pre-Fight Only":
        shouldTest = testChance < 80
        break
      case "Random":
        shouldTest = testChance < 40
        break
      case "Continuous":
        shouldTest = testChance < 60
        break
    }
    
    if (!shouldTest) return null
    
    // Determine test result based on fighter profile
    const fighterProfile = drugTesting.fighterProfile
    let result: "Clean" | "Failed" | "Suspicious" = "Clean"
    
    if (!fighterProfile.isClean) {
      if (fighterProfile.riskLevel === "High") {
        result = Math.random() < 0.8 ? "Failed" : "Suspicious"
      } else if (fighterProfile.riskLevel === "Medium") {
        result = Math.random() < 0.6 ? "Failed" : "Suspicious"
      }
    }
    
    if (result === "Clean") return null
    
    return {
      fighterId: fighter.id,
      testDate: new Date(),
      result,
      substance: result === "Failed" ? "Performance enhancing substance" : undefined,
      consequences: drugTesting.consequences,
      mediaReaction: this.generateDrugTestMediaReaction(result, fighter.name)
    }
  }

  private static generateDrugTestMediaReaction(
    result: "Failed" | "Suspicious",
    fighterName: string
  ): string[] {
    if (result === "Failed") {
      return [
        `${fighterName} fails drug test, fight cancelled`,
        "Commission suspends fighter indefinitely",
        "Promoter demands refunds from fans"
      ]
    } else {
      return [
        `${fighterName} under investigation for suspicious test results`,
        "Commission orders additional testing",
        "Fight proceeds with increased scrutiny"
      ]
    }
  }

  // Late Replacement Fights System
  static calculateLateReplacementImpact(
    lateReplacement: LateReplacement
  ): LateReplacementImpact {
    const impact: LateReplacementImpact = {
      skillGapEffect: 0,
      preparationTimeEffect: 0,
      underdogMorale: 0,
      mismatchRisk: "Low",
      fightQuality: 0
    }
    
    // Skill gap effects
    impact.skillGapEffect = (100 - lateReplacement.skillGap) * 0.8
    
    // Preparation time effects
    if (lateReplacement.preparationTime < 7) {
      impact.preparationTimeEffect = -50
    } else if (lateReplacement.preparationTime < 14) {
      impact.preparationTimeEffect = -25
    }
    
    // Underdog morale boost
    impact.underdogMorale = Math.min(100, lateReplacement.underdogBonus + 20)
    
    // Mismatch risk assessment
    if (lateReplacement.skillGap > 70) {
      impact.mismatchRisk = "High"
    } else if (lateReplacement.skillGap > 40) {
      impact.mismatchRisk = "Medium"
    }
    
    // Fight quality calculation
    impact.fightQuality = Math.max(0, 100 - Math.abs(impact.skillGapEffect) - Math.abs(impact.preparationTimeEffect))
    
    return impact
  }

  // Undercard vs Main Event Economics System
  static calculateUndercardEconomics(
    isUndercard: boolean,
    fighterStarPower: number,
    regionalAppeal: number
  ): UndercardEconomics {
    const economics: UndercardEconomics = {
      isUndercard,
      expectedLoss: 0,
      starBuildingPotential: 0,
      regionalImpact: 0,
      broadcastTime: 0,
      promoterDilemma: "Balanced"
    }
    
    if (isUndercard) {
      // Undercards usually run at loss
      economics.expectedLoss = Math.random() * 50000 + 10000
      
      // Star building potential
      economics.starBuildingPotential = Math.min(100, fighterStarPower * 1.5)
      
      // Regional impact
      economics.regionalImpact = regionalAppeal
      
      // Broadcast time allocation
      economics.broadcastTime = Math.random() * 30 + 15
      
      // Promoter dilemma
      if (economics.starBuildingPotential > 70) {
        economics.promoterDilemma = "Pad Card"
      } else if (economics.expectedLoss > 40000) {
        economics.promoterDilemma = "Cut Costs"
      }
    }
    
    return economics
  }

  // Travel Fatigue Modifier System
  static calculateTravelFatigue(
    travelFatigue: TravelFatigue
  ): TravelFatigueImpact {
    const impact: TravelFatigueImpact = {
      statReductions: {
        endurance: 0,
        focus: 0,
        reactionTime: 0,
        morale: 0
      },
      acclimationProgress: 0,
      recoveryRate: travelFatigue.recoveryRate
    }
    
    // Timezone difference effects
    const timezoneEffect = Math.min(30, travelFatigue.timezoneDifference * 2)
    impact.statReductions.endurance += timezoneEffect
    impact.statReductions.focus += timezoneEffect
    impact.statReductions.reactionTime += timezoneEffect
    
    // Days in location effects
    if (travelFatigue.daysInLocation < travelFatigue.acclimationTime) {
      const acclimationDeficit = travelFatigue.acclimationTime - travelFatigue.daysInLocation
      impact.statReductions.morale += acclimationDeficit * 5
      impact.acclimationProgress = (travelFatigue.daysInLocation / travelFatigue.acclimationTime) * 100
    } else {
      impact.acclimationProgress = 100
      // Full acclimation - reduce debuffs
      Object.keys(impact.statReductions).forEach(key => {
        impact.statReductions[key as keyof typeof impact.statReductions] *= 0.3
      })
    }
    
    return impact
  }

  // Weigh-in Drama System
  static simulateWeighInDrama(
    fighterAWeight: number,
    fighterBWeight: number,
    weightLimit: number,
    weightClass: string
  ): WeighInDrama {
    const drama: WeighInDrama = {
      fighterAWeight,
      fighterBWeight,
      weightLimit,
      weightClass: weightClass as any,
      consequences: {
        pursePenalty: 0,
        titleStripping: false,
        moraleImpact: 0,
        opponentTension: 0,
        mediaBlowback: 0
      },
      mediaReaction: [],
      fightStatus: "Proceeds"
    }
    
    // Check for weight violations
    const fighterAOver = Math.max(0, fighterAWeight - weightLimit)
    const fighterBOver = Math.max(0, fighterBWeight - weightLimit)
    
    if (fighterAOver > 0 || fighterBOver > 0) {
      // Purse penalties
      if (fighterAOver > 0) {
        drama.consequences.pursePenalty = Math.min(50, fighterAOver * 10)
        drama.consequences.moraleImpact = -20
        drama.consequences.opponentTension = 30
      }
      
      if (fighterBOver > 0) {
        drama.consequences.pursePenalty = Math.min(50, fighterBOver * 10)
        drama.consequences.moraleImpact = -20
        drama.consequences.opponentTension = 30
      }
      
      // Title stripping for significant violations
      if (Math.max(fighterAOver, fighterBOver) > 5) {
        drama.consequences.titleStripping = true
        drama.fightStatus = "Modified"
      }
      
      // Media reaction
      drama.mediaReaction = [
        "Fighter fails to make weight",
        "Commission considers fight cancellation",
        "Fans demand refunds"
      ]
      
      drama.consequences.mediaBlowback = Math.min(100, Math.max(fighterAOver, fighterBOver) * 15)
    }
    
    return drama
  }

  // Ring Walk Theatrics System
  static calculateRingWalkImpact(
    ringWalkTheatrics: RingWalkTheatrics,
    fighterA: Fighter,
    fighterB: Fighter
  ): RingWalkImpact {
    const impact: RingWalkImpact = {
      crowdHype: 0,
      firstRoundPerformance: { fighterA: 0, fighterB: 0 },
      hometownAdvantage: 0,
      confidenceEffects: { fighterA: 0, fighterB: 0 }
    }
    
    // Crowd hype calculation
    impact.crowdHype = (ringWalkTheatrics.fighterA.crowdReaction + 
                        ringWalkTheatrics.fighterB.crowdReaction) / 2
    
    // Hometown advantage
    impact.hometownAdvantage = ringWalkTheatrics.hometownAdvantage
    
    // First round performance modifiers
    impact.firstRoundPerformance.fighterA = ringWalkTheatrics.fighterA.confidenceBoost
    impact.firstRoundPerformance.fighterB = ringWalkTheatrics.fighterB.confidenceBoost
    
    // Confidence effects
    impact.confidenceEffects.fighterA = ringWalkTheatrics.fighterA.confidenceBoost
    impact.confidenceEffects.fighterB = ringWalkTheatrics.fighterB.confidenceBoost
    
    // Ring entrance drama effects
    if (ringWalkTheatrics.fighterA.walkoutStyle === "Controversial") {
      impact.confidenceEffects.fighterA += 15
      impact.crowdHype += 20
    }
    
    if (ringWalkTheatrics.fighterB.walkoutStyle === "Controversial") {
      impact.confidenceEffects.fighterB += 15
      impact.crowdHype += 20
    }
    
    return impact
  }

  // Corner Towel Throw Logic System
  static simulateCornerTowelDecision(
    trainer: Trainer,
    fighterCondition: FighterCondition,
    fightContext: FightContext
  ): CornerTowelDecision {
    const decision: CornerTowelDecision = {
      round: fightContext.roundNumber,
      time: Date.now(),
      trainerId: trainer.id,
      decision: "Continue",
      reasoning: [],
      fighterCondition,
      fightContext
    }
    
    // Base decision logic
    if (fighterCondition.riskLevel === "Critical") {
      decision.decision = "Throw Towel"
      decision.reasoning.push("Fighter safety at critical risk")
    } else if (fighterCondition.riskLevel === "High") {
      decision.decision = "Consider Stopping"
      decision.reasoning.push("Fighter taking significant damage")
    }
    
    // Trainer personality adjustments
    switch (trainer.personality) {
      case "Cautious":
        if (fighterCondition.riskLevel === "Medium") {
          decision.decision = "Consider Stopping"
          decision.reasoning.push("Cautious trainer concerned about damage")
        }
        break
        
      case "Warrior Mentality":
        if (fighterCondition.riskLevel === "High") {
          decision.decision = "Continue"
          decision.reasoning.push("Warrior mentality - let fighter continue")
        }
        break
        
      case "Stubborn":
        if (fighterCondition.riskLevel === "High") {
          decision.decision = "Continue"
          decision.reasoning.push("Stubborn trainer refuses to stop")
        }
        break
        
      case "Loyalist":
        if (fighterCondition.riskLevel === "Critical") {
          decision.decision = "Throw Towel"
          decision.reasoning.push("Loyal trainer protecting fighter's future")
        }
        break
    }
    
    // Fight context considerations
    if (fightContext.titleFight && fighterCondition.riskLevel === "High") {
      decision.reasoning.push("Title fight - higher stakes considered")
    }
    
    if (fightContext.personalGrudge && fighterCondition.riskLevel === "High") {
      decision.reasoning.push("Personal grudge - emotional factors")
    }
    
    return decision
  }

  // Apply all advanced mechanics to fighter stats
  static applyAdvancedMechanicsToFighter(
    fighter: Fighter,
    travelFatigue?: TravelFatigueImpact,
    ringWalkImpact?: RingWalkImpact,
    weighInImpact?: WeighInDramaImpact
  ): void {
    // Apply travel fatigue
    if (travelFatigue) {
      fighter.currentCondition.stamina = Math.max(0, 
        fighter.currentCondition.stamina - travelFatigue.statReductions.endurance)
      fighter.currentCondition.morale = Math.max(0, 
        fighter.currentCondition.morale - travelFatigue.statReductions.morale)
    }
    
    // Apply ring walk effects
    if (ringWalkImpact) {
      const fighterId = fighter.id
      const confidenceBoost = fighterId === "fighterA" ? 
        ringWalkImpact.confidenceEffects.fighterA : 
        ringWalkImpact.confidenceEffects.fighterB
      
      fighter.currentCondition.confidence = Math.max(0, Math.min(100,
        fighter.currentCondition.confidence + confidenceBoost))
    }
    
    // Apply weigh-in consequences
    if (weighInImpact) {
      const fighterId = fighter.id
      const moraleEffect = fighterId === "fighterA" ? 
        weighInImpact.moraleEffects.fighterA : 
        weighInImpact.moraleEffects.fighterB
      
      fighter.currentCondition.morale = Math.max(0, Math.min(100,
        fighter.currentCondition.morale + moraleEffect))
    }
  }
}
