import { EventEmitter } from "events"
import type { MarketEconomics } from "../analytics/AnalyticsTypes"

export class MarketEconomicsEngine extends EventEmitter {
  private marketData: Map<string, MarketEconomics> = new Map()
  private economicCycles: Map<string, any> = new Map()
  private marketHistory: Map<string, any[]> = new Map()
  private priceHistory: Map<string, any[]> = new Map()
  private volumeHistory: Map<string, any[]> = new Map()
  private sentimentHistory: Map<string, any[]> = new Map()
  private globalEconomicState: any = {
    phase: 'expansion',
    duration: 0,
    strength: 1.0,
    impact: 1.0
  }

  constructor() {
    super()
    this.initializeMarkets()
    this.initializeEconomicCycles()
  }

  // ============================================================================
  // MARKET INITIALIZATION
  // ============================================================================

  private initializeMarkets(): void {
    // Player Transfer Market
    this.initializeMarket('player_transfers', {
      supply: 1000,
      demand: 1200,
      basePrice: 5000000,
      volatility: 0.15,
      seasonality: 'high'
    })

    // Sponsorship Market
    this.initializeMarket('sponsorships', {
      supply: 500,
      demand: 800,
      basePrice: 2000000,
      volatility: 0.10,
      seasonality: 'medium'
    })

    // Broadcasting Rights
    this.initializeMarket('broadcasting_rights', {
      supply: 100,
      demand: 150,
      basePrice: 50000000,
      volatility: 0.20,
      seasonality: 'low'
    })

    // Merchandise Market
    this.initializeMarket('merchandise', {
      supply: 2000,
      demand: 2500,
      basePrice: 500000,
      volatility: 0.08,
      seasonality: 'high'
    })

    // Stadium Revenue
    this.initializeMarket('stadium_revenue', {
      supply: 300,
      demand: 400,
      basePrice: 1000000,
      volatility: 0.05,
      seasonality: 'medium'
    })
  }

  private initializeMarket(marketId: string, config: any): void {
    const market: MarketEconomics = {
      supplyDemand: {
        supply: config.supply,
        demand: config.demand,
        equilibrium: (config.supply + config.demand) / 2,
        shortage: Math.max(0, config.demand - config.supply),
        surplus: Math.max(0, config.supply - config.demand),
        elasticity: this.calculateElasticity(config.supply, config.demand)
      },
      priceDynamics: {
        currentPrice: config.basePrice,
        basePrice: config.basePrice,
        volatility: config.volatility,
        trend: 'stable',
        momentum: 0,
        support: config.basePrice * 0.8,
        resistance: config.basePrice * 1.2
      },
      marketSentiment: {
        confidence: 0.5,
        optimism: 0.5,
        pessimism: 0.5,
        fear: 0.5,
        greed: 0.5,
        overall: 'neutral'
      },
      economicCycle: {
        phase: 'expansion',
        duration: 0,
        strength: 1.0,
        impact: 1.0,
        nextPhase: 'peak',
        estimatedDuration: 24 // months
      }
    }

    this.marketData.set(marketId, market)
    this.marketHistory.set(marketId, [])
    this.priceHistory.set(marketId, [])
    this.volumeHistory.set(marketId, [])
    this.sentimentHistory.set(marketId, [])
  }

  private initializeEconomicCycles(): void {
    // Global economic cycles
    this.economicCycles.set('global', {
      currentPhase: 'expansion',
      phaseDuration: 0,
      phaseStrength: 1.0,
      nextPhase: 'peak',
      estimatedDuration: 36,
      lastPhaseChange: Date.now()
    })

    // Regional economic cycles
    this.economicCycles.set('europe', {
      currentPhase: 'expansion',
      phaseDuration: 0,
      phaseStrength: 1.1,
      nextPhase: 'peak',
      estimatedDuration: 30,
      lastPhaseChange: Date.now()
    })

    this.economicCycles.set('asia', {
      currentPhase: 'expansion',
      phaseDuration: 0,
      phaseStrength: 1.2,
      nextPhase: 'peak',
      estimatedDuration: 42,
      lastPhaseChange: Date.now()
    })

    this.economicCycles.set('americas', {
      currentPhase: 'expansion',
      phaseDuration: 0,
      phaseStrength: 0.9,
      nextPhase: 'peak',
      estimatedDuration: 28,
      lastPhaseChange: Date.now()
    })
  }

  // ============================================================================
  // MARKET SIMULATION
  // ============================================================================

  async simulateMarketTick(tickNumber: number): Promise<void> {
    const currentTime = Date.now()
    
    // Update global economic state
    this.updateGlobalEconomicState(currentTime)
    
    // Simulate each market
    for (const [marketId, market] of this.marketData) {
      await this.simulateMarketTick(marketId, market, tickNumber, currentTime)
    }
    
    // Emit market update event
    this.emit('marketTickCompleted', { tickNumber, timestamp: currentTime })
  }

  private async simulateMarketTick(marketId: string, market: MarketEconomics, tickNumber: number, currentTime: number): Promise<void> {
    // Update supply and demand
    this.updateSupplyDemand(marketId, market, tickNumber)
    
    // Update price dynamics
    this.updatePriceDynamics(marketId, market, tickNumber)
    
    // Update market sentiment
    this.updateMarketSentiment(marketId, market, tickNumber)
    
    // Update economic cycle
    this.updateEconomicCycle(marketId, market, tickNumber)
    
    // Record market data
    this.recordMarketData(marketId, market, tickNumber, currentTime)
    
    // Emit market update
    this.emit('marketUpdated', { marketId, market, tickNumber })
  }

  private updateSupplyDemand(marketId: string, market: MarketEconomics, tickNumber: number): void {
    // Simulate supply changes
    const supplyChange = this.calculateSupplyChange(marketId, tickNumber)
    market.supplyDemand.supply = Math.max(0, market.supplyDemand.supply + supplyChange)
    
    // Simulate demand changes
    const demandChange = this.calculateDemandChange(marketId, tickNumber)
    market.supplyDemand.demand = Math.max(0, market.supplyDemand.demand + demandChange)
    
    // Update derived metrics
    market.supplyDemand.equilibrium = (market.supplyDemand.supply + market.supplyDemand.demand) / 2
    market.supplyDemand.shortage = Math.max(0, market.supplyDemand.demand - market.supplyDemand.supply)
    market.supplyDemand.surplus = Math.max(0, market.supplyDemand.supply - market.supplyDemand.demand)
    market.supplyDemand.elasticity = this.calculateElasticity(market.supplyDemand.supply, market.supplyDemand.demand)
  }

  private updatePriceDynamics(marketId: string, market: MarketEconomics, tickNumber: number): void {
    // Calculate price change based on supply/demand imbalance
    const supplyDemandRatio = market.supplyDemand.demand / Math.max(1, market.supplyDemand.supply)
    const priceChange = this.calculatePriceChange(supplyDemandRatio, market.priceDynamics.volatility)
    
    // Apply price change
    market.priceDynamics.currentPrice = Math.max(
      market.priceDynamics.support,
      Math.min(market.priceDynamics.resistance,
        market.priceDynamics.currentPrice * (1 + priceChange)
      )
    )
    
    // Update trend
    market.priceDynamics.trend = this.determinePriceTrend(priceChange)
    
    // Update momentum
    market.priceDynamics.momentum = this.calculateMomentum(market.priceDynamics.momentum, priceChange)
    
    // Update support and resistance levels
    this.updateSupportResistance(market.priceDynamics)
  }

  private updateMarketSentiment(marketId: string, market: MarketEconomics, tickNumber: number): void {
    // Update confidence based on price stability
    const priceStability = 1 - Math.abs(market.priceDynamics.momentum)
    market.marketSentiment.confidence = Math.max(0, Math.min(1, 
      market.marketSentiment.confidence * 0.9 + priceStability * 0.1
    ))
    
    // Update optimism/pessimism based on price trend
    if (market.priceDynamics.trend === 'rising') {
      market.marketSentiment.optimism = Math.min(1, market.marketSentiment.optimism + 0.02)
      market.marketSentiment.pessimism = Math.max(0, market.marketSentiment.pessimism - 0.01)
    } else if (market.priceDynamics.trend === 'falling') {
      market.marketSentiment.optimism = Math.max(0, market.marketSentiment.optimism - 0.01)
      market.marketSentiment.pessimism = Math.min(1, market.marketSentiment.pessimism + 0.02)
    }
    
    // Update fear/greed based on volatility
    const volatilityFactor = market.priceDynamics.volatility
    market.marketSentiment.fear = Math.min(1, market.marketSentiment.fear + volatilityFactor * 0.01)
    market.marketSentiment.greed = Math.max(0, market.marketSentiment.greed - volatilityFactor * 0.01)
    
    // Determine overall sentiment
    market.marketSentiment.overall = this.determineOverallSentiment(market.marketSentiment)
  }

  private updateEconomicCycle(marketId: string, market: MarketEconomics, tickNumber: number): void {
    // Update cycle duration
    market.economicCycle.duration += 1
    
    // Check for phase change
    if (this.shouldChangePhase(market.economicCycle)) {
      this.changeEconomicPhase(market.economicCycle)
    }
    
    // Update cycle strength and impact
    market.economicCycle.strength = this.calculateCycleStrength(market.economicCycle)
    market.economicCycle.impact = this.calculateCycleImpact(market.economicCycle)
  }

  // ============================================================================
  // SUPPLY AND DEMAND CALCULATIONS
  // ============================================================================

  private calculateSupplyChange(marketId: string, tickNumber: number): number {
    const baseChange = Math.random() * 0.02 - 0.01 // -1% to +1% base change
    
    // Apply seasonal factors
    const seasonalFactor = this.getSeasonalFactor(marketId, tickNumber)
    
    // Apply economic cycle impact
    const cycleImpact = this.getEconomicCycleImpact(marketId)
    
    // Apply random events
    const eventImpact = this.getRandomEventImpact(marketId)
    
    return baseChange * seasonalFactor * cycleImpact * eventImpact
  }

  private calculateDemandChange(marketId: string, tickNumber: number): number {
    const baseChange = Math.random() * 0.03 - 0.015 // -1.5% to +1.5% base change
    
    // Apply seasonal factors
    const seasonalFactor = this.getSeasonalFactor(marketId, tickNumber)
    
    // Apply economic cycle impact
    const cycleImpact = this.getEconomicCycleImpact(marketId)
    
    // Apply market sentiment impact
    const sentimentImpact = this.getSentimentImpact(marketId)
    
    // Apply random events
    const eventImpact = this.getRandomEventImpact(marketId)
    
    return baseChange * seasonalFactor * cycleImpact * sentimentImpact * eventImpact
  }

  private calculateElasticity(supply: number, demand: number): number {
    if (supply === 0 || demand === 0) return 1.0
    
    const ratio = demand / supply
    return Math.min(2.0, Math.max(0.1, ratio))
  }

  // ============================================================================
  // PRICE DYNAMICS CALCULATIONS
  // ============================================================================

  private calculatePriceChange(supplyDemandRatio: number, volatility: number): number {
    // Base price change based on supply/demand ratio
    const baseChange = (supplyDemandRatio - 1) * 0.1
    
    // Add volatility component
    const volatilityComponent = (Math.random() - 0.5) * volatility * 0.2
    
    // Add momentum component
    const momentumComponent = this.getMomentumComponent()
    
    return baseChange + volatilityComponent + momentumComponent
  }

  private determinePriceTrend(priceChange: number): 'rising' | 'falling' | 'stable' {
    const threshold = 0.001 // 0.1% threshold
    
    if (priceChange > threshold) return 'rising'
    if (priceChange < -threshold) return 'falling'
    return 'stable'
  }

  private calculateMomentum(currentMomentum: number, priceChange: number): number {
    const momentumDecay = 0.95
    const momentumAcceleration = 0.1
    
    return currentMomentum * momentumDecay + priceChange * momentumAcceleration
  }

  private updateSupportResistance(priceDynamics: any): void {
    // Update support level (price floor)
    if (priceDynamics.currentPrice < priceDynamics.support) {
      priceDynamics.support = priceDynamics.currentPrice * 0.95
    }
    
    // Update resistance level (price ceiling)
    if (priceDynamics.currentPrice > priceDynamics.resistance) {
      priceDynamics.resistance = priceDynamics.currentPrice * 1.05
    }
    
    // Gradually adjust support and resistance
    priceDynamics.support = priceDynamics.support * 0.999 + priceDynamics.currentPrice * 0.001
    priceDynamics.resistance = priceDynamics.resistance * 0.999 + priceDynamics.currentPrice * 0.001
  }

  // ============================================================================
  // MARKET SENTIMENT CALCULATIONS
  // ============================================================================

  private determineOverallSentiment(sentiment: any): 'bullish' | 'bearish' | 'neutral' {
    const bullishScore = sentiment.optimism + sentiment.greed + sentiment.confidence
    const bearishScore = sentiment.pessimism + sentiment.fear + (1 - sentiment.confidence)
    
    const threshold = 0.1
    
    if (bullishScore - bearishScore > threshold) return 'bullish'
    if (bearishScore - bullishScore > threshold) return 'bearish'
    return 'neutral'
  }

  // ============================================================================
  // ECONOMIC CYCLE MANAGEMENT
  // ============================================================================

  private shouldChangePhase(cycle: any): boolean {
    // Check if enough time has passed for a phase change
    const phaseDurations: Record<string, number> = {
      'expansion': 24,
      'peak': 6,
      'contraction': 18,
      'trough': 6
    }
    
    const expectedDuration = phaseDurations[cycle.phase] || 24
    return cycle.duration >= expectedDuration
  }

  private changeEconomicPhase(cycle: any): void {
    const phaseSequence = ['expansion', 'peak', 'contraction', 'trough']
    const currentIndex = phaseSequence.indexOf(cycle.phase)
    const nextIndex = (currentIndex + 1) % phaseSequence.length
    
    cycle.phase = phaseSequence[nextIndex]
    cycle.duration = 0
    cycle.lastPhaseChange = Date.now()
    
    // Emit phase change event
    this.emit('economicPhaseChanged', { 
      oldPhase: phaseSequence[currentIndex], 
      newPhase: cycle.phase,
      timestamp: Date.now()
    })
  }

  private calculateCycleStrength(cycle: any): number {
    const baseStrength = 1.0
    
    // Phase-specific strength modifiers
    const phaseModifiers: Record<string, number> = {
      'expansion': 1.2,
      'peak': 1.0,
      'contraction': 0.8,
      'trough': 0.6
    }
    
    return baseStrength * (phaseModifiers[cycle.phase] || 1.0)
  }

  private calculateCycleImpact(cycle: any): number {
    // Calculate impact based on cycle strength and duration
    const normalizedDuration = Math.min(1.0, cycle.duration / 24)
    return cycle.strength * (0.5 + normalizedDuration * 0.5)
  }

  // ============================================================================
  // HELPER METHODS
  // ============================================================================

  private getSeasonalFactor(marketId: string, tickNumber: number): number {
    const seasonalPatterns: Record<string, number[]> = {
      'player_transfers': [0.8, 0.9, 1.0, 1.1, 1.2, 1.1, 1.0, 0.9, 0.8, 0.7, 0.6, 0.7], // Monthly pattern
      'sponsorships': [0.9, 0.95, 1.0, 1.05, 1.1, 1.05, 1.0, 0.95, 0.9, 0.85, 0.8, 0.85],
      'broadcasting_rights': [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0], // No seasonality
      'merchandise': [0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.1, 1.0, 0.9, 0.8, 0.7, 0.8],
      'stadium_revenue': [0.8, 0.9, 1.0, 1.1, 1.2, 1.1, 1.0, 0.9, 0.8, 0.7, 0.6, 0.7]
    }
    
    const pattern = seasonalPatterns[marketId] || [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0]
    const month = Math.floor((tickNumber / 30) % 12)
    return pattern[month]
  }

  private getEconomicCycleImpact(marketId: string): number {
    const globalCycle = this.economicCycles.get('global')
    if (!globalCycle) return 1.0
    
    return globalCycle.phaseStrength
  }

  private getSentimentImpact(marketId: string): number {
    const market = this.marketData.get(marketId)
    if (!market) return 1.0
    
    const sentiment = market.marketSentiment
    return (sentiment.confidence + sentiment.optimism - sentiment.pessimism) / 2
  }

  private getRandomEventImpact(marketId: string): number {
    // Simulate random market events
    const eventProbability = 0.001 // 0.1% chance per tick
    
    if (Math.random() < eventProbability) {
      const eventTypes = ['positive', 'negative', 'neutral']
      const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)]
      
      switch (eventType) {
        case 'positive':
          return 1.1 // 10% boost
        case 'negative':
          return 0.9 // 10% reduction
        default:
          return 1.0 // No change
      }
    }
    
    return 1.0
  }

  private getMomentumComponent(): number {
    // Small random component for price momentum
    return (Math.random() - 0.5) * 0.002
  }

  // ============================================================================
  // DATA RECORDING AND HISTORY
  // ============================================================================

  private recordMarketData(marketId: string, market: MarketEconomics, tickNumber: number, timestamp: number): void {
    // Record market snapshot
    const marketSnapshot = {
      tickNumber,
      timestamp,
      supply: market.supplyDemand.supply,
      demand: market.supplyDemand.demand,
      price: market.priceDynamics.currentPrice,
      sentiment: market.marketSentiment.overall,
      phase: market.economicCycle.phase
    }
    
    this.marketHistory.get(marketId)!.push(marketSnapshot)
    
    // Record price history
    this.priceHistory.get(marketId)!.push({
      tickNumber,
      timestamp,
      price: market.priceDynamics.currentPrice,
      trend: market.priceDynamics.trend
    })
    
    // Record volume history (simplified)
    this.volumeHistory.get(marketId)!.push({
      tickNumber,
      timestamp,
      volume: Math.min(market.supplyDemand.supply, market.supplyDemand.demand)
    })
    
    // Record sentiment history
    this.sentimentHistory.get(marketId)!.push({
      tickNumber,
      timestamp,
      confidence: market.marketSentiment.confidence,
      overall: market.marketSentiment.overall
    })
    
    // Keep only recent history (last 1000 ticks)
    const maxHistory = 1000
    if (this.marketHistory.get(marketId)!.length > maxHistory) {
      this.marketHistory.get(marketId)!.splice(0, this.marketHistory.get(marketId)!.length - maxHistory)
    }
    if (this.priceHistory.get(marketId)!.length > maxHistory) {
      this.priceHistory.get(marketId)!.splice(0, this.priceHistory.get(marketId)!.length - maxHistory)
    }
    if (this.volumeHistory.get(marketId)!.length > maxHistory) {
      this.volumeHistory.get(marketId)!.splice(0, this.volumeHistory.get(marketId)!.length - maxHistory)
    }
    if (this.sentimentHistory.get(marketId)!.length > maxHistory) {
      this.sentimentHistory.get(marketId)!.splice(0, this.sentimentHistory.get(marketId)!.length - maxHistory)
    }
  }

  private updateGlobalEconomicState(timestamp: number): void {
    const globalCycle = this.economicCycles.get('global')
    if (!globalCycle) return
    
    // Update global economic state based on cycle
    this.globalEconomicState.phase = globalCycle.currentPhase
    this.globalEconomicState.duration = globalCycle.phaseDuration
    this.globalEconomicState.strength = globalCycle.phaseStrength
    this.globalEconomicState.impact = this.calculateGlobalImpact(globalCycle)
  }

  private calculateGlobalImpact(globalCycle: any): number {
    const phaseImpacts: Record<string, number> = {
      'expansion': 1.2,
      'peak': 1.0,
      'contraction': 0.8,
      'trough': 0.6
    }
    
    return phaseImpacts[globalCycle.currentPhase] || 1.0
  }

  // ============================================================================
  // PUBLIC API METHODS
  // ============================================================================

  getMarketData(marketId: string): MarketEconomics | undefined {
    return this.marketData.get(marketId)
  }

  getAllMarkets(): Map<string, MarketEconomics> {
    return this.marketData
  }

  getMarketHistory(marketId: string): any[] {
    return this.marketHistory.get(marketId) || []
  }

  getPriceHistory(marketId: string): any[] {
    return this.priceHistory.get(marketId) || []
  }

  getVolumeHistory(marketId: string): any[] {
    return this.volumeHistory.get(marketId) || []
  }

  getSentimentHistory(marketId: string): any[] {
    return this.sentimentHistory.get(marketId) || []
  }

  getGlobalEconomicState(): any {
    return this.globalEconomicState
  }

  getEconomicCycles(): Map<string, any> {
    return this.economicCycles
  }

  // ============================================================================
  // MARKET ANALYSIS METHODS
  // ============================================================================

  getMarketTrend(marketId: string, period: number = 30): 'bullish' | 'bearish' | 'neutral' {
    const priceHistory = this.getPriceHistory(marketId)
    if (priceHistory.length < period) return 'neutral'
    
    const recentPrices = priceHistory.slice(-period)
    const firstPrice = recentPrices[0].price
    const lastPrice = recentPrices[recentPrices.length - 1].price
    
    const change = (lastPrice - firstPrice) / firstPrice
    const threshold = 0.05 // 5% threshold
    
    if (change > threshold) return 'bullish'
    if (change < -threshold) return 'bearish'
    return 'neutral'
  }

  getMarketVolatility(marketId: string, period: number = 30): number {
    const priceHistory = this.getPriceHistory(marketId)
    if (priceHistory.length < period) return 0
    
    const recentPrices = priceHistory.slice(-period)
    const returns = recentPrices.slice(1).map((entry, i) => 
      (entry.price - recentPrices[i].price) / recentPrices[i].price
    )
    
    const mean = returns.reduce((sum, ret) => sum + ret, 0) / returns.length
    const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - mean, 2), 0) / returns.length
    
    return Math.sqrt(variance)
  }

  getMarketForecast(marketId: string, periods: number = 10): any {
    const market = this.getMarketData(marketId)
    if (!market) return null
    
    const trend = this.getMarketTrend(marketId)
    const volatility = this.getMarketVolatility(marketId)
    const sentiment = market.marketSentiment.overall
    
    // Simple forecasting based on current trends
    let forecastPrice = market.priceDynamics.currentPrice
    const forecasts = []
    
    for (let i = 1; i <= periods; i++) {
      let change = 0
      
      // Trend-based change
      if (trend === 'bullish') change += 0.01
      else if (trend === 'bearish') change -= 0.01
      
      // Sentiment-based change
      if (sentiment === 'bullish') change += 0.005
      else if (sentiment === 'bearish') change -= 0.005
      
      // Volatility component
      change += (Math.random() - 0.5) * volatility * 0.5
      
      forecastPrice *= (1 + change)
      forecasts.push({
        period: i,
        price: forecastPrice,
        change: change
      })
    }
    
    return {
      currentPrice: market.priceDynamics.currentPrice,
      forecasts,
      confidence: market.marketSentiment.confidence,
      trend,
      volatility
    }
  }

  // ============================================================================
  // MARKET MANIPULATION METHODS (for testing/debugging)
  // ============================================================================

  setMarketSupply(marketId: string, supply: number): void {
    const market = this.marketData.get(marketId)
    if (market) {
      market.supplyDemand.supply = Math.max(0, supply)
      this.updateSupplyDemandMetrics(market)
    }
  }

  setMarketDemand(marketId: string, demand: number): void {
    const market = this.marketData.get(marketId)
    if (market) {
      market.supplyDemand.demand = Math.max(0, demand)
      this.updateSupplyDemandMetrics(market)
    }
  }

  setMarketPrice(marketId: string, price: number): void {
    const market = this.marketData.get(marketId)
    if (market) {
      market.priceDynamics.currentPrice = Math.max(0, price)
    }
  }

  private updateSupplyDemandMetrics(market: MarketEconomics): void {
    market.supplyDemand.equilibrium = (market.supplyDemand.supply + market.supplyDemand.demand) / 2
    market.supplyDemand.shortage = Math.max(0, market.supplyDemand.demand - market.supplyDemand.supply)
    market.supplyDemand.surplus = Math.max(0, market.supplyDemand.supply - market.supplyDemand.demand)
    market.supplyDemand.elasticity = this.calculateElasticity(market.supplyDemand.supply, market.supplyDemand.demand)
  }

  // ============================================================================
  // EXPORT/IMPORT METHODS
  // ============================================================================

  exportMarketData(): any {
    return {
      markets: Object.fromEntries(this.marketData),
      economicCycles: Object.fromEntries(this.economicCycles),
      globalEconomicState: this.globalEconomicState,
      marketHistory: Object.fromEntries(this.marketHistory),
      priceHistory: Object.fromEntries(this.priceHistory),
      volumeHistory: Object.fromEntries(this.volumeHistory),
      sentimentHistory: Object.fromEntries(this.sentimentHistory)
    }
  }

  importMarketData(data: any): void {
    if (data.markets) {
      this.marketData = new Map(Object.entries(data.markets))
    }
    if (data.economicCycles) {
      this.economicCycles = new Map(Object.entries(data.economicCycles))
    }
    if (data.globalEconomicState) {
      this.globalEconomicState = data.globalEconomicState
    }
    if (data.marketHistory) {
      this.marketHistory = new Map(Object.entries(data.marketHistory))
    }
    if (data.priceHistory) {
      this.priceHistory = new Map(Object.entries(data.priceHistory))
    }
    if (data.volumeHistory) {
      this.volumeHistory = new Map(Object.entries(data.volumeHistory))
    }
    if (data.sentimentHistory) {
      this.sentimentHistory = new Map(Object.entries(data.sentimentHistory))
    }
  }

  resetMarkets(): void {
    this.initializeMarkets()
    this.initializeEconomicCycles()
    
    // Clear history
    for (const key of this.marketHistory.keys()) {
      this.marketHistory.set(key, [])
    }
    for (const key of this.priceHistory.keys()) {
      this.priceHistory.set(key, [])
    }
    for (const key of this.volumeHistory.keys()) {
      this.volumeHistory.set(key, [])
    }
    for (const key of this.sentimentHistory.keys()) {
      this.sentimentHistory.set(key, [])
    }
    
    this.emit('marketsReset')
  }
}
