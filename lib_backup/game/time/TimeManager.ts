import { EventEmitter } from "events"
import type { GameEngine } from "../GameEngine"

export interface GameTime {
  year: number
  month: number // 1-12
  day: number // 1-31
  hour: number // 0-23
  minute: number // 0-59
  dayOfWeek: number // 0-6 (Sunday-Saturday)
  season: "spring" | "summer" | "fall" | "winter"
  timeOfDay: "dawn" | "morning" | "afternoon" | "evening" | "night" | "late_night"
}

export interface WeatherCondition {
  type: "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "foggy"
  temperature: number // Celsius
  humidity: number // 0-100
  windSpeed: number // km/h
  description: string
}

export class TimeManager extends EventEmitter {
  private gameEngine: GameEngine
  private currentTime: GameTime
  private timeSpeed = 1 // 1 = real time, 60 = 1 minute = 1 hour
  private weather: WeatherCondition
  private lastUpdate = 0
  private paused = false

  constructor(gameEngine: GameEngine) {
    super()
    this.gameEngine = gameEngine

    // Start at a reasonable time
    this.currentTime = {
      year: 2024,
      month: 6,
      day: 15,
      hour: 9,
      minute: 0,
      dayOfWeek: 1, // Monday
      season: "summer",
      timeOfDay: "morning",
    }

    this.weather = this.generateWeather()
  }

  async initialize(): Promise<void> {
    console.log("⏰ Initializing Time Manager...")
    this.startTimeLoop()
  }

  private startTimeLoop(): void {
    setInterval(() => {
      if (!this.paused) {
        this.updateTime()
      }
    }, 1000) // Update every second
  }

  private updateTime(): void {
    const now = Date.now()
    const deltaTime = now - this.lastUpdate
    this.lastUpdate = now

    // Calculate time progression based on speed
    const minutesToAdd = (deltaTime / 1000) * (this.timeSpeed / 60)

    this.addMinutes(minutesToAdd)
    this.updateTimeOfDay()
    this.updateSeason()

    // Update weather occasionally
    if (Math.random() < 0.01) {
      // 1% chance per update
      this.updateWeather()
    }

    this.emit("timeUpdate", this.currentTime)
  }

  private addMinutes(minutes: number): void {
    this.currentTime.minute += minutes

    while (this.currentTime.minute >= 60) {
      this.currentTime.minute -= 60
      this.currentTime.hour += 1

      if (this.currentTime.hour >= 24) {
        this.currentTime.hour = 0
        this.currentTime.day += 1
        this.currentTime.dayOfWeek = (this.currentTime.dayOfWeek + 1) % 7

        this.emit("newDay", this.currentTime)

        const daysInMonth = this.getDaysInMonth(this.currentTime.month, this.currentTime.year)
        if (this.currentTime.day > daysInMonth) {
          this.currentTime.day = 1
          this.currentTime.month += 1

          this.emit("newMonth", this.currentTime)

          if (this.currentTime.month > 12) {
            this.currentTime.month = 1
            this.currentTime.year += 1
            this.emit("newYear", this.currentTime)
          }
        }
      }
    }
  }

  private updateTimeOfDay(): void {
    const hour = this.currentTime.hour
    let newTimeOfDay: GameTime["timeOfDay"]

    if (hour >= 5 && hour < 7) {
      newTimeOfDay = "dawn"
    } else if (hour >= 7 && hour < 12) {
      newTimeOfDay = "morning"
    } else if (hour >= 12 && hour < 17) {
      newTimeOfDay = "afternoon"
    } else if (hour >= 17 && hour < 20) {
      newTimeOfDay = "evening"
    } else if (hour >= 20 && hour < 23) {
      newTimeOfDay = "night"
    } else {
      newTimeOfDay = "late_night"
    }

    if (newTimeOfDay !== this.currentTime.timeOfDay) {
      this.currentTime.timeOfDay = newTimeOfDay
      this.emit("timeOfDayChanged", newTimeOfDay)
    }
  }

  private updateSeason(): void {
    const month = this.currentTime.month
    let newSeason: GameTime["season"]

    if (month >= 3 && month <= 5) {
      newSeason = "spring"
    } else if (month >= 6 && month <= 8) {
      newSeason = "summer"
    } else if (month >= 9 && month <= 11) {
      newSeason = "fall"
    } else {
      newSeason = "winter"
    }

    if (newSeason !== this.currentTime.season) {
      this.currentTime.season = newSeason
      this.emit("seasonChanged", newSeason)
    }
  }

  private generateWeather(): WeatherCondition {
    const weatherTypes = ["sunny", "cloudy", "rainy", "stormy", "foggy"] as const
    const type = weatherTypes[Math.floor(Math.random() * weatherTypes.length)]

    let baseTemp = 20 // Base temperature

    // Adjust for season
    switch (this.currentTime.season) {
      case "winter":
        baseTemp -= 15
        break
      case "spring":
        baseTemp += 5
        break
      case "summer":
        baseTemp += 15
        break
      case "fall":
        baseTemp += 0
        break
    }

    // Adjust for weather type
    switch (type) {
      case "sunny":
        baseTemp += 5
        break
      case "rainy":
        baseTemp -= 5
        break
      case "stormy":
        baseTemp -= 8
        break
      case "foggy":
        baseTemp -= 3
        break
    }

    return {
      type,
      temperature: baseTemp + (Math.random() - 0.5) * 10,
      humidity: Math.floor(Math.random() * 100),
      windSpeed: Math.floor(Math.random() * 30),
      description: this.getWeatherDescription(type),
    }
  }

  private updateWeather(): void {
    const oldWeather = this.weather
    this.weather = this.generateWeather()

    if (oldWeather.type !== this.weather.type) {
      this.emit("weatherChanged", this.weather)
    }
  }

  private getWeatherDescription(type: WeatherCondition["type"]): string {
    const descriptions = {
      sunny: "Clear skies and bright sunshine",
      cloudy: "Overcast with gray clouds",
      rainy: "Light to moderate rainfall",
      stormy: "Heavy rain with thunder and lightning",
      snowy: "Snow falling steadily",
      foggy: "Dense fog reducing visibility",
    }
    return descriptions[type]
  }

  private getDaysInMonth(month: number, year: number): number {
    return new Date(year, month, 0).getDate()
  }

  // Public API
  getCurrentTime(): GameTime {
    return { ...this.currentTime }
  }

  getGameTime(): number {
    // Calculate total game time in minutes since game start
    const now = Date.now()
    const totalMilliseconds = now - this.lastUpdate
    const totalMinutes = Math.floor(totalMilliseconds / (1000 * 60))
    return totalMinutes
  }

  getCurrentWeather(): WeatherCondition {
    return { ...this.weather }
  }

  getTimeString(): string {
    const hour12 = this.currentTime.hour % 12 || 12
    const ampm = this.currentTime.hour < 12 ? "AM" : "PM"
    const minute = this.currentTime.minute.toString().padStart(2, "0")
    return `${hour12}:${minute} ${ampm}`
  }

  getDateString(): string {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ]
    return `${months[this.currentTime.month - 1]} ${this.currentTime.day}, ${this.currentTime.year}`
  }

  setTimeSpeed(speed: number): void {
    this.timeSpeed = Math.max(0.1, Math.min(3600, speed)) // Limit between 0.1x and 3600x
    this.emit("timeSpeedChanged", this.timeSpeed)
  }

  getTimeSpeed(): number {
    return this.timeSpeed
  }

  pause(): void {
    this.paused = true
    this.emit("timePaused")
  }

  resume(): void {
    this.paused = false
    this.lastUpdate = Date.now()
    this.emit("timeResumed")
  }

  isPaused(): boolean {
    return this.paused
  }

  // Skip time forward
  skipTime(hours: number): void {
    this.addMinutes(hours * 60)
    this.updateTimeOfDay()
    this.updateSeason()
    this.emit("timeSkipped", { hours, newTime: this.currentTime })
  }

  // Check if it's a specific time period
  isTimeOfDay(timeOfDay: GameTime["timeOfDay"]): boolean {
    return this.currentTime.timeOfDay === timeOfDay
  }

  isSeason(season: GameTime["season"]): boolean {
    return this.currentTime.season === season
  }

  isWeekend(): boolean {
    return this.currentTime.dayOfWeek === 0 || this.currentTime.dayOfWeek === 6
  }

  isBusinessHours(): boolean {
    return this.currentTime.hour >= 9 && this.currentTime.hour < 17 && !this.isWeekend()
  }

  // Get time until next event
  getTimeUntil(targetHour: number, targetMinute = 0): number {
    let hoursUntil = targetHour - this.currentTime.hour
    let minutesUntil = targetMinute - this.currentTime.minute

    if (hoursUntil < 0 || (hoursUntil === 0 && minutesUntil <= 0)) {
      hoursUntil += 24 // Next day
    }

    if (minutesUntil < 0) {
      minutesUntil += 60
      hoursUntil -= 1
    }

    return hoursUntil * 60 + minutesUntil
  }
}
