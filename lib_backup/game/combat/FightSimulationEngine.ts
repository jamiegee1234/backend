import { EventEmitter } from "events"
import type { 
  Fighter, 
  FightSimulation, 
  RoundResult, 
  FighterAction, 
  Exchange, 
  PunchStats, 
  Knockdown,
  CornerAdvice,
  StrategyChange,
  FightStatistics,
  FightResult,
  FightSettings,
  RoundSimulation
} from "./FightSimulationTypes"

export class FightSimulationEngine extends EventEmitter {
  private currentFight: FightSimulation | null = null
  private roundTime: number = 180 // 3 minutes per round
  private timeStep: number = 100 // milliseconds per simulation step

  constructor() {
    super()
  }

  // Main fight simulation method
  async simulateFight(fighterA: Fighter, fighterB: Fighter, settings: FightSettings): Promise<FightSimulation> {
    console.log("🥊 Starting fight simulation...")
    
    this.currentFight = {
      id: this.generateFightId(),
      fighterA: this.cloneFighter(fighterA),
      fighterB: this.cloneFighter(fighterB),
      settings,
      currentRound: 0,
      roundTime: 0,
      status: "pre-fight",
      roundResults: [],
      statistics: this.initializeFightStatistics(fighterA.id, fighterB.id),
      crowdExcitement: 50,
      commentary: []
    }

    this.emit("fightStarted", this.currentFight)
    
    // Simulate each round
    for (let round = 1; round <= settings.rounds; round++) {
      if (this.currentFight.status === "finished") break
      
      const roundResult = await this.simulateRound(round)
      this.currentFight.roundResults.push(roundResult)
      
      // Check for early finish conditions
      if (this.checkEarlyFinish(roundResult)) {
        this.currentFight.status = "finished"
        break
      }
      
      // Between rounds
      if (round < settings.rounds) {
        await this.simulateBetweenRounds(round)
      }
    }
    
    // Determine final result
    this.determineFightResult()
    
    this.emit("fightFinished", this.currentFight)
    return this.currentFight
  }

  // Simulate a single round
  async simulateRound(roundNumber: number): Promise<RoundResult> {
    if (!this.currentFight) throw new Error("No active fight")
    
    console.log(`🥊 Round ${roundNumber} starting...`)
    
    this.currentFight.currentRound = roundNumber
    this.currentFight.status = "in-progress"
    this.currentFight.roundTime = 0
    
    const roundSimulation = this.initializeRoundSimulation(roundNumber)
    const roundResult = this.initializeRoundResult(roundNumber)
    
    // Simulate round in time steps
    while (this.currentFight.roundTime < this.roundTime && !this.isRoundFinished(roundResult)) {
      await this.simulateTimeStep(roundSimulation, roundResult)
      this.currentFight.roundTime += this.timeStep / 1000
      
      // Emit progress updates
      this.emit("roundProgress", {
        round: roundNumber,
        time: this.currentFight.roundTime,
        progress: (this.currentFight.roundTime / this.roundTime) * 100
      })
      
      // Small delay for realistic simulation
      await this.delay(10)
    }
    
    // Finalize round
    this.finalizeRound(roundResult)
    
    this.emit("roundFinished", roundResult)
    return roundResult
  }

  // Simulate a single time step within a round
  private simulateTimeStep(roundSimulation: RoundSimulation, roundResult: RoundResult): void {
    if (!this.currentFight) return
    
    const { fighterA, fighterB } = this.currentFight
    
    // AI selects actions for both fighters
    const fighterAAction = this.selectFighterAction(fighterA, fighterB, roundResult)
    const fighterBAction = this.selectFighterAction(fighterB, fighterA, roundResult)
    
    // Resolve actions and create exchange
    const exchange = this.resolveExchange(fighterAAction, fighterBAction, roundResult)
    
    // Update round simulation
    roundSimulation.fighterAActions.push(fighterAAction)
    roundSimulation.fighterBActions.push(fighterBAction)
    roundSimulation.exchanges.push(exchange)
    
    // Update round result
    this.updateRoundResult(roundResult, fighterAAction, fighterBAction, exchange)
    
    // Update fighter conditions
    this.updateFighterConditions(fighterA, fighterAAction, fighterBAction)
    this.updateFighterConditions(fighterB, fighterBAction, fighterAAction)
    
    // Check for knockdowns
    this.checkForKnockdowns(roundResult, fighterA, fighterB)
  }

  // AI fighter action selection
  private selectFighterAction(fighter: Fighter, opponent: Fighter, roundResult: RoundResult): FighterAction {
    const baseAccuracy = fighter.attributes.technique + fighter.attributes.speed
    const basePower = fighter.attributes.power + fighter.attributes.aggression
    
    // Consider current condition
    const conditionMultiplier = fighter.currentCondition.stamina / 100
    const moraleMultiplier = fighter.currentCondition.morale / 100
    
    // Determine action type based on fighting style and personality
    const actionType = this.determineActionType(fighter, opponent, roundResult)
    
    // Calculate accuracy and power
    const accuracy = Math.min(100, baseAccuracy * conditionMultiplier * moraleMultiplier)
    const power = Math.min(100, basePower * conditionMultiplier)
    
    // Determine target
    const target = this.selectTarget(fighter, opponent, actionType)
    
    // Calculate success chance
    const success = Math.random() * 100 < accuracy
    
    return {
      type: actionType,
      target,
      power,
      accuracy,
      timing: this.currentFight?.roundTime || 0,
      success,
      damage: success ? this.calculateDamage(power, target, opponent) : 0
    }
  }

  // Determine action type based on fighter style and situation
  private determineActionType(fighter: Fighter, opponent: Fighter, roundResult: RoundResult): "punch" | "defend" | "move" | "counter" | "rest" {
    const { fightingStyle, aiPersonality, currentCondition } = fighter
    
    // Consider current condition
    if (currentCondition.stamina < 30) return "rest"
    if (currentCondition.health < 50) return "defend"
    
    // Style-based decisions
    switch (fightingStyle) {
      case "Brawler":
        return Math.random() < 0.8 ? "punch" : "defend"
      case "Counter-Puncher":
        return Math.random() < 0.6 ? "counter" : "defend"
      case "Slick":
        return Math.random() < 0.7 ? "move" : "punch"
      case "Power":
        return Math.random() < 0.9 ? "punch" : "defend"
      case "Technical":
        return Math.random() < 0.5 ? "punch" : "defend"
      default:
        return Math.random() < 0.7 ? "punch" : "defend"
    }
  }

  // Select target for attack
  private selectTarget(fighter: Fighter, opponent: Fighter, actionType: string): "head" | "body" | "miss" {
    if (actionType === "defend" || actionType === "move") return "miss"
    
    // Consider opponent's defense and current condition
    const headDefense = opponent.attributes.defense + opponent.attributes.headMovement
    const bodyDefense = opponent.attributes.defense
    
    // Higher chance to target body if opponent has good head movement
    if (opponent.attributes.headMovement > 70) {
      return Math.random() < 0.7 ? "body" : "head"
    }
    
    // Consider damage potential
    if (fighter.attributes.power > 80) {
      return Math.random() < 0.6 ? "head" : "body"
    }
    
    return Math.random() < 0.5 ? "head" : "body"
  }

  // Calculate damage based on power, target, and opponent
  private calculateDamage(power: number, target: "head" | "body", opponent: Fighter): number {
    const baseDamage = power * 0.5
    
    // Target multipliers
    const targetMultiplier = target === "head" ? 1.5 : 1.0
    
    // Opponent defense reduction
    const defenseReduction = opponent.attributes.defense * 0.3
    
    // Chin factor for head shots
    const chinFactor = target === "head" ? (100 - opponent.attributes.chin) / 100 : 1
    
    return Math.max(0, Math.floor((baseDamage * targetMultiplier - defenseReduction) * chinFactor))
  }

  // Resolve exchange between two fighters
  private resolveExchange(actionA: FighterAction, actionB: FighterAction, roundResult: RoundResult): Exchange {
    let winner: string | undefined
    let highlight = ""
    
    // Determine exchange winner based on action types and timing
    if (actionA.type === "counter" && actionB.type === "punch") {
      winner = this.currentFight?.fighterA.id
      highlight = `${this.currentFight?.fighterA.name} counters ${this.currentFight?.fighterB.name}'s attack!`
    } else if (actionB.type === "counter" && actionA.type === "punch") {
      winner = this.currentFight?.fighterB.id
      highlight = `${this.currentFight?.fighterB.name} counters ${this.currentFight?.fighterA.name}'s attack!`
    } else if (actionA.success && !actionB.success) {
      winner = this.currentFight?.fighterA.id
      highlight = `${this.currentFight?.fighterA.name} lands a clean shot!`
    } else if (actionB.success && !actionA.success) {
      winner = this.currentFight?.fighterB.id
      highlight = `${this.currentFight?.fighterB.name} lands a clean shot!`
    } else if (actionA.success && actionB.success) {
      // Both landed - determine by power and timing
      if (actionA.power > actionB.power) {
        winner = this.currentFight?.fighterA.id
        highlight = `${this.currentFight?.fighterA.name} wins the exchange with superior power!`
      } else if (actionB.power > actionA.power) {
        winner = this.currentFight?.fighterB.id
        highlight = `${this.currentFight?.fighterB.name} wins the exchange with superior power!`
      }
    }
    
    return {
      time: this.currentFight?.roundTime || 0,
      fighterAAction: actionA,
      fighterBAction: actionB,
      winner,
      highlight: highlight || "Exchange ends in a stalemate"
    }
  }

  // Update round result with new actions
  private updateRoundResult(
    roundResult: RoundResult, 
    actionA: FighterAction, 
    actionB: FighterAction, 
    exchange: Exchange
  ): void {
    if (!this.currentFight) return
    
    const { fighterA, fighterB } = this.currentFight
    
    // Update punch statistics
    if (actionA.type === "punch" && actionA.success) {
      this.updatePunchStats(roundResult.fighterAPunches, actionA)
      roundResult.fighterAScore += actionA.damage || 0
    }
    
    if (actionB.type === "punch" && actionB.success) {
      this.updatePunchStats(roundResult.fighterBPunches, actionB)
      roundResult.fighterBScore += actionB.damage || 0
    }
    
    // Add highlights
    if (exchange.highlight) {
      roundResult.highlights.push(exchange.highlight)
    }
    
    // Update crowd reaction
    if (actionA.success || actionB.success) {
      roundResult.crowdReaction = Math.min(100, roundResult.crowdReaction + 5)
    }
  }

  // Update punch statistics
  private updatePunchStats(punchStats: PunchStats, action: FighterAction): void {
    if (action.type !== "punch" || !action.success) return
    
    const damage = action.damage || 0
    
    // Determine punch type based on power and target
    let punchType: keyof Omit<PunchStats, 'total' | 'accuracy'>
    
    if (action.power > 80) {
      punchType = "powerShots"
    } else if (action.target === "body") {
      punchType = "bodyShots"
    } else if (action.power < 40) {
      punchType = "jabs"
    } else if (action.power < 60) {
      punchType = "hooks"
    } else {
      punchType = "uppercuts"
    }
    
    // Update specific punch type stats
    punchStats[punchType].thrown++
    punchStats[punchType].landed++
    punchStats[punchType].damage += damage
    
    // Update total stats
    punchStats.total.thrown++
    punchStats.total.landed++
    punchStats.total.damage += damage
    
    // Update accuracy
    punchStats.total.accuracy = (punchStats.total.landed / punchStats.total.thrown) * 100
  }

  // Update fighter conditions after actions
  private updateFighterConditions(fighter: Fighter, ownAction: FighterAction, opponentAction: FighterAction): void {
    // Stamina loss from actions
    if (ownAction.type === "punch") {
      fighter.currentCondition.stamina -= 2
    } else if (ownAction.type === "move") {
      fighter.currentCondition.stamina -= 1
    }
    
    // Health loss from opponent's successful attacks
    if (opponentAction.success && opponentAction.damage) {
      fighter.currentCondition.health -= opponentAction.damage
      
      // Check for cuts or swelling
      if (opponentAction.target === "head" && Math.random() < 0.1) {
        fighter.currentCondition.cuts = Math.min(100, fighter.currentCondition.cuts + 10)
      }
      
      if (opponentAction.power > 70 && Math.random() < 0.15) {
        fighter.currentCondition.swelling = Math.min(100, fighter.currentCondition.swelling + 15)
      }
    }
    
    // Morale and confidence adjustments
    if (ownAction.success) {
      fighter.currentCondition.morale = Math.min(100, fighter.currentCondition.morale + 5)
      fighter.currentCondition.confidence = Math.min(100, fighter.currentCondition.confidence + 3)
    } else {
      fighter.currentCondition.morale = Math.max(0, fighter.currentCondition.morale - 2)
    }
    
    // Ensure values stay within bounds
    fighter.currentCondition.stamina = Math.max(0, Math.min(100, fighter.currentCondition.stamina))
    fighter.currentCondition.health = Math.max(0, Math.min(100, fighter.currentCondition.health))
    fighter.currentCondition.morale = Math.max(0, Math.min(100, fighter.currentCondition.morale))
    fighter.currentCondition.confidence = Math.max(0, Math.min(100, fighter.currentCondition.confidence))
  }

  // Check for knockdowns
  private checkForKnockdowns(roundResult: RoundResult, fighterA: Fighter, fighterB: Fighter): void {
    // Check fighter A for knockdown
    if (fighterA.currentCondition.health < 30 && Math.random() < 0.05) {
      const knockdown: Knockdown = {
        fighterId: fighterA.id,
        round: roundResult.round,
        time: this.currentFight?.roundTime || 0,
        severity: this.determineKnockdownSeverity(fighterA),
        recoveryTime: this.calculateRecoveryTime(fighterA),
        wasStanding8Count: Math.random() < 0.3
      }
      roundResult.knockdowns.push(knockdown)
      roundResult.highlights.push(`${fighterA.name} goes down!`)
    }
    
    // Check fighter B for knockdown
    if (fighterB.currentCondition.health < 30 && Math.random() < 0.05) {
      const knockdown: Knockdown = {
        fighterId: fighterB.id,
        round: roundResult.round,
        time: this.currentFight?.roundTime || 0,
        severity: this.determineKnockdownSeverity(fighterB),
        recoveryTime: this.calculateRecoveryTime(fighterB),
        wasStanding8Count: Math.random() < 0.3
      }
      roundResult.knockdowns.push(knockdown)
      roundResult.highlights.push(`${fighterB.name} goes down!`)
    }
  }

  // Determine knockdown severity
  private determineKnockdownSeverity(fighter: Fighter): "flash" | "light" | "heavy" {
    const health = fighter.currentCondition.health
    const chin = fighter.attributes.chin
    
    if (health < 20 || chin < 30) return "heavy"
    if (health < 40 || chin < 50) return "light"
    return "flash"
  }

  // Calculate recovery time
  private calculateRecoveryTime(fighter: Fighter): number {
    const determination = fighter.attributes.determination
    const health = fighter.currentCondition.health
    
    // Base recovery time
    let recoveryTime = 10
    
    // Adjust based on determination
    recoveryTime -= determination * 0.05
    
    // Adjust based on health
    recoveryTime += (100 - health) * 0.1
    
    return Math.max(3, Math.min(20, Math.floor(recoveryTime)))
  }

  // Check if round should finish early
  private isRoundFinished(roundResult: RoundResult): boolean {
    // Check for multiple knockdowns
    const knockdowns = roundResult.knockdowns.length
    if (knockdowns >= 3) return true
    
    // Check for heavy knockdowns
    const heavyKnockdowns = roundResult.knockdowns.filter(k => k.severity === "heavy").length
    if (heavyKnockdowns >= 2) return true
    
    return false
  }

  // Check for early fight finish
  private checkEarlyFinish(roundResult: RoundResult): boolean {
    if (!this.currentFight) return false
    
    const { fighterA, fighterB } = this.currentFight
    
    // KO conditions
    if (fighterA.currentCondition.health <= 0) {
      this.currentFight.winner = fighterB.id
      this.currentFight.result = "KO"
      return true
    }
    
    if (fighterB.currentCondition.health <= 0) {
      this.currentFight.winner = fighterA.id
      this.currentFight.result = "KO"
      return true
    }
    
    // TKO conditions
    if (fighterA.currentCondition.health < 15 || fighterA.currentCondition.cuts > 80) {
      this.currentFight.winner = fighterB.id
      this.currentFight.result = "TKO"
      return true
    }
    
    if (fighterB.currentCondition.health < 15 || fighterB.currentCondition.cuts > 80) {
      this.currentFight.winner = fighterA.id
      this.currentFight.result = "KO"
      return true
    }
    
    return false
  }

  // Simulate between rounds
  private async simulateBetweenRounds(roundNumber: number): Promise<void> {
    if (!this.currentFight) return
    
    this.currentFight.status = "between-rounds"
    
    // Corner advice
    const cornerAdviceA = this.generateCornerAdvice(this.currentFight.fighterA, this.currentFight.fighterB, roundNumber)
    const cornerAdviceB = this.generateCornerAdvice(this.currentFight.fighterB, this.currentFight.fighterA, roundNumber)
    
    // Strategy changes
    const strategyChangeA = this.adaptStrategy(this.currentFight.fighterA, roundNumber)
    const strategyChangeB = this.adaptStrategy(this.currentFight.fighterB, roundNumber)
    
    // Update last round result with corner advice
    const lastRound = this.currentFight.roundResults[roundNumber - 1]
    if (lastRound) {
      lastRound.cornerAdvice.fighterA = cornerAdviceA
      lastRound.cornerAdvice.fighterB = cornerAdviceB
      lastRound.strategyChanges.push(strategyChangeA, strategyChangeB)
    }
    
    // Recovery between rounds
    this.recoverBetweenRounds(this.currentFight.fighterA)
    this.recoverBetweenRounds(this.currentFight.fighterB)
    
    this.emit("betweenRounds", {
      round: roundNumber,
      cornerAdviceA,
      cornerAdviceB,
      strategyChangeA,
      strategyChangeB
    })
    
    // Delay for realistic timing
    await this.delay(1000)
  }

  // Generate corner advice
  private generateCornerAdvice(fighter: Fighter, opponent: Fighter, roundNumber: number): CornerAdvice {
    const lastRound = this.currentFight?.roundResults[roundNumber - 1]
    
    let strategy = "Keep up the pressure"
    let focus = "Maintain your rhythm"
    const adjustments: string[] = []
    
    if (lastRound) {
      const fighterScore = fighter.id === this.currentFight?.fighterA.id 
        ? lastRound.fighterAScore 
        : lastRound.fighterBScore
      const opponentScore = fighter.id === this.currentFight?.fighterA.id 
        ? lastRound.fighterBScore 
        : lastRound.fighterAScore
      
      if (fighterScore < opponentScore) {
        strategy = "You need to be more aggressive"
        focus = "Land more power shots"
        adjustments.push("Increase punch output", "Target the body more")
      } else if (fighterScore > opponentScore * 1.5) {
        strategy = "Control the pace"
        focus = "Don't get careless"
        adjustments.push("Stay composed", "Pick your shots")
      }
    }
    
    // Style-specific advice
    switch (fighter.fightingStyle) {
      case "Brawler":
        if (fighter.currentCondition.stamina < 50) {
          adjustments.push("Conserve energy", "Focus on power shots")
        }
        break
      case "Counter-Puncher":
        adjustments.push("Wait for openings", "Use footwork to create angles")
        break
      case "Slick":
        adjustments.push("Keep moving", "Use your speed advantage")
        break
    }
    
    return {
      strategy,
      focus,
      adjustments,
      morale: Math.min(100, fighter.currentCondition.morale + 10),
      confidence: Math.min(100, fighter.currentCondition.confidence + 5)
    }
  }

  // Adapt fighter strategy
  private adaptStrategy(fighter: Fighter, roundNumber: number): StrategyChange {
    const lastRound = this.currentFight?.roundResults[roundNumber - 1]
    const oldStrategy = fighter.fightingStyle
    
    let newStrategy = oldStrategy
    let reason = "Maintaining current approach"
    let effectiveness = 70
    
    if (lastRound) {
      const fighterScore = fighter.id === this.currentFight?.fighterA.id 
        ? lastRound.fighterAScore 
        : lastRound.fighterBScore
      const opponentScore = fighter.id === this.currentFight?.fighterA.id 
        ? lastRound.fighterBScore 
        : lastRound.fighterAScore
      
      if (fighterScore < opponentScore * 0.7) {
        // Getting dominated - need to change
        if (fighter.fightingStyle === "Brawler") {
          newStrategy = "Counter-Puncher"
          reason = "Need to be more defensive and counter-punch"
          effectiveness = 85
        } else if (fighter.fightingStyle === "Counter-Puncher") {
          newStrategy = "Slick"
          reason = "Need to use movement to avoid damage"
          effectiveness = 80
        }
      } else if (fighterScore > opponentScore * 1.3) {
        // Dominating - can be more aggressive
        if (fighter.fightingStyle === "Counter-Puncher") {
          newStrategy = "Boxer-Puncher"
          reason = "Can afford to be more aggressive"
          effectiveness = 90
        }
      }
    }
    
    return {
      fighterId: fighter.id,
      round: roundNumber,
      oldStrategy,
      newStrategy,
      reason,
      effectiveness
    }
  }

  // Recovery between rounds
  private recoverBetweenRounds(fighter: Fighter): void {
    // Stamina recovery
    fighter.currentCondition.stamina = Math.min(100, fighter.currentCondition.stamina + 20)
    
    // Minor health recovery
    fighter.currentCondition.health = Math.min(100, fighter.currentCondition.health + 5)
    
    // Reduce cuts and swelling slightly
    fighter.currentCondition.cuts = Math.max(0, fighter.currentCondition.cuts - 5)
    fighter.currentCondition.swelling = Math.max(0, fighter.currentCondition.swelling - 3)
    
    // Morale boost from corner
    fighter.currentCondition.morale = Math.min(100, fighter.currentCondition.morale + 15)
  }

  // Determine final fight result
  private determineFightResult(): void {
    if (!this.currentFight) return
    
    if (this.currentFight.result) return // Already determined
    
    const { fighterA, fighterB, roundResults } = this.currentFight
    
    // Count rounds won
    let roundsWonA = 0
    let roundsWonB = 0
    
    roundResults.forEach(round => {
      if (round.fighterAScore > round.fighterBScore) {
        roundsWonA++
      } else if (round.fighterBScore > round.fighterAScore) {
        roundsWonB++
      }
    })
    
    // Determine winner
    if (roundsWonA > roundsWonB) {
      this.currentFight.winner = fighterA.id
      this.currentFight.result = "UD"
    } else if (roundsWonB > roundsWonA) {
      this.currentFight.winner = fighterB.id
      this.currentFight.result = "UD"
    } else {
      this.currentFight.result = "Draw"
    }
    
    // Update final statistics
    this.updateFinalStatistics()
  }

  // Update final fight statistics
  private updateFinalStatistics(): void {
    if (!this.currentFight) return
    
    const { fighterA, fighterB, roundResults, statistics } = this.currentFight
    
    // Calculate total damage and stamina loss
    statistics.totalDamage[fighterA.id] = roundResults.reduce((total, round) => 
      total + round.fighterAScore, 0)
    statistics.totalDamage[fighterB.id] = roundResults.reduce((total, round) => 
      total + round.fighterBScore, 0)
    
    statistics.staminaLoss[fighterA.id] = 100 - fighterA.currentCondition.stamina
    statistics.staminaLoss[fighterB.id] = 100 - fighterB.currentCondition.stamina
    
    // Calculate accuracy
    statistics.accuracy[fighterA.id] = this.calculateTotalAccuracy(fighterA.id)
    statistics.accuracy[fighterB.id] = this.calculateTotalAccuracy(fighterB.id)
    
    // Calculate power and defense ratings
    statistics.powerRating[fighterA.id] = this.calculatePowerRating(fighterA.id)
    statistics.powerRating[fighterB.id] = this.calculatePowerRating(fighterB.id)
    
    statistics.defenseRating[fighterA.id] = this.calculateDefenseRating(fighterA.id)
    statistics.defenseRating[fighterB.id] = this.calculateDefenseRating(fighterB.id)
    
    // Final crowd excitement
    statistics.crowdExcitement = this.calculateCrowdExcitement()
  }

  // Calculate total accuracy for a fighter
  private calculateTotalAccuracy(fighterId: string): number {
    if (!this.currentFight) return 0
    
    const fighter = fighterId === this.currentFight.fighterA.id 
      ? this.currentFight.fighterA 
      : this.currentFight.fighterB
    
    const totalPunches = this.currentFight.roundResults.reduce((total, round) => {
      const roundPunches = fighterId === this.currentFight?.fighterA.id 
        ? round.fighterAPunches.total 
        : round.fighterBPunches.total
      return total + roundPunches.thrown
    }, 0)
    
    const totalLanded = this.currentFight.roundResults.reduce((total, round) => {
      const roundPunches = fighterId === this.currentFight?.fighterA.id 
        ? round.fighterAPunches.total 
        : round.fighterBPunches.total
      return total + roundPunches.landed
    }, 0)
    
    return totalPunches > 0 ? (totalLanded / totalPunches) * 100 : 0
  }

  // Calculate power rating for a fighter
  private calculatePowerRating(fighterId: string): number {
    if (!this.currentFight) return 0
    
    const fighter = fighterId === this.currentFight.fighterA.id 
      ? this.currentFight.fighterA 
      : this.currentFight.fighterB
    
    const totalDamage = this.currentFight.roundResults.reduce((total, round) => {
      const roundScore = fighterId === this.currentFight?.fighterA.id 
        ? round.fighterAScore 
        : round.fighterBScore
      return total + roundScore
    }, 0)
    
    const totalPunches = this.currentFight.roundResults.reduce((total, round) => {
      const roundPunches = fighterId === this.currentFight?.fighterA.id 
        ? round.fighterAPunches.total 
        : round.fighterBPunches.total
      return total + roundPunches.landed
    }, 0)
    
    return totalPunches > 0 ? totalDamage / totalPunches : 0
  }

  // Calculate defense rating for a fighter
  private calculateDefenseRating(fighterId: string): number {
    if (!this.currentFight) return 0
    
    const fighter = fighterId === this.currentFight.fighterA.id 
      ? this.currentFight.fighterA 
      : this.currentFight.fighterB
    
    const opponentId = fighterId === this.currentFight.fighterA.id 
      ? this.currentFight.fighterB.id 
      : this.currentFight.fighterA.id
    
    const damageTaken = this.currentFight.roundResults.reduce((total, round) => {
      const roundScore = fighterId === this.currentFight?.fighterA.id 
        ? round.fighterBScore 
        : round.fighterAScore
      return total + roundScore
    }, 0)
    
    // Lower damage taken = higher defense rating
    return Math.max(0, 100 - damageTaken)
  }

  // Calculate crowd excitement
  private calculateCrowdExcitement(): number {
    if (!this.currentFight) return 50
    
    let excitement = 50
    
    // Factor in knockdowns
    const totalKnockdowns = this.currentFight.roundResults.reduce((total, round) => 
      total + round.knockdowns.length, 0)
    excitement += totalKnockdowns * 10
    
    // Factor in action
    const totalPunches = this.currentFight.roundResults.reduce((total, round) => 
      total + round.fighterAPunches.total.thrown + round.fighterBPunches.total.thrown, 0)
    excitement += Math.min(30, totalPunches * 0.1)
    
    // Factor in close rounds
    const closeRounds = this.currentFight.roundResults.filter(round => 
      Math.abs(round.fighterAScore - round.fighterBScore) < 10).length
    excitement += closeRounds * 5
    
    return Math.min(100, Math.max(0, excitement))
  }

  // Initialize round simulation
  private initializeRoundSimulation(roundNumber: number): RoundSimulation {
    return {
      roundNumber,
      fighterAActions: [],
      fighterBActions: [],
      exchanges: [],
      roundResult: this.initializeRoundResult(roundNumber)
    }
  }

  // Initialize round result
  private initializeRoundResult(roundNumber: number): RoundResult {
    return {
      round: roundNumber,
      fighterAScore: 0,
      fighterBScore: 0,
      fighterAPunches: this.initializePunchStats(),
      fighterBPunches: this.initializePunchStats(),
      knockdowns: [],
      highlights: [],
      cornerAdvice: {
        fighterA: { strategy: "", focus: "", adjustments: [], morale: 50, confidence: 50 },
        fighterB: { strategy: "", focus: "", adjustments: [], morale: 50, confidence: 50 }
      },
      strategyChanges: [],
      crowdReaction: 50,
      roundCommentary: []
    }
  }

  // Initialize punch stats
  private initializePunchStats(): PunchStats {
    return {
      jabs: { thrown: 0, landed: 0, damage: 0 },
      hooks: { thrown: 0, landed: 0, damage: 0 },
      uppercuts: { thrown: 0, landed: 0, damage: 0 },
      bodyShots: { thrown: 0, landed: 0, damage: 0 },
      powerShots: { thrown: 0, landed: 0, damage: 0 },
      total: { thrown: 0, landed: 0, damage: 0 },
      accuracy: 0
    }
  }

  // Initialize fight statistics
  private initializeFightStatistics(fighterAId: string, fighterBId: string): FightStatistics {
    return {
      totalPunches: {
        [fighterAId]: this.initializePunchStats(),
        [fighterBId]: this.initializePunchStats()
      },
      roundsWon: { [fighterAId]: 0, [fighterBId]: 0 },
      totalDamage: { [fighterAId]: 0, [fighterBId]: 0 },
      staminaLoss: { [fighterAId]: 0, [fighterBId]: 0 },
      accuracy: { [fighterAId]: 0, [fighterBId]: 0 },
      powerRating: { [fighterAId]: 0, [fighterBId]: 0 },
      defenseRating: { [fighterAId]: 0, [fighterBId]: 0 },
      crowdExcitement: 50
    }
  }

  // Finalize round
  private finalizeRound(roundResult: RoundResult): void {
    // Update accuracy percentages
    roundResult.fighterAPunches.accuracy = roundResult.fighterAPunches.total.thrown > 0 
      ? (roundResult.fighterAPunches.total.landed / roundResult.fighterAPunches.total.thrown) * 100 
      : 0
    
    roundResult.fighterBPunches.accuracy = roundResult.fighterBPunches.total.thrown > 0 
      ? (roundResult.fighterBPunches.total.landed / roundResult.fighterBPunches.total.thrown) * 100 
      : 0
    
    // Add round commentary
    roundResult.roundCommentary.push(
      `Round ${roundResult.round} ends with ${this.currentFight?.fighterA.name} scoring ${roundResult.fighterAScore} and ${this.currentFight?.fighterB.name} scoring ${roundResult.fighterBScore}`
    )
    
    if (roundResult.knockdowns.length > 0) {
      roundResult.roundCommentary.push(
        `${roundResult.knockdowns.length} knockdown(s) in this round!`
      )
    }
  }

  // Clone fighter to avoid modifying original
  private cloneFighter(fighter: Fighter): Fighter {
    return JSON.parse(JSON.stringify(fighter))
  }

  // Generate unique fight ID
  private generateFightId(): string {
    return `fight_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  // Utility delay function
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  // Get current fight
  getCurrentFight(): FightSimulation | null {
    return this.currentFight
  }

  // Get fight statistics
  getFightStatistics(): FightStatistics | null {
    return this.currentFight?.statistics || null
  }

  // Get round-by-round results
  getRoundResults(): RoundResult[] {
    return this.currentFight?.roundResults || []
  }

  // Get current fighter conditions
  getFighterConditions(): { fighterA: Fighter['currentCondition']; fighterB: Fighter['currentCondition'] } | null {
    if (!this.currentFight) return null
    
    return {
      fighterA: this.currentFight.fighterA.currentCondition,
      fighterB: this.currentFight.fighterB.currentCondition
    }
  }
}