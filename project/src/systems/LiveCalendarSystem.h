#pragma once
#include <string>
#include <vector>
#include <unordered_map>
#include <functional>
#include <memory>
#include "../types/Character.h"

enum class ActivityType {
    WORK,
    EDUCATION,
    HOBBY,
    SOCIAL,
    HEALTH,
    ENTERTAINMENT,
    TRAVEL,
    SLEEP,
    MEAL,
    SPECIAL_CAREER
};

enum class Priority {
    CRITICAL = 1,    // Must do (work, sleep)
    HIGH = 2,        // Important (education, health)
    MEDIUM = 3,      // Beneficial (hobbies, social)
    LOW = 4,         // Optional (entertainment)
    FLEXIBLE = 5     // Can be moved/cancelled
};

enum class WeatherType {
    SUNNY,
    RAINY,
    CLOUDY,
    SNOWY,
    STORMY
};

enum class Season {
    SPRING,
    SUMMER,
    AUTUMN,
    WINTER
};

struct TimeSlot {
    int hour;
    int minute;
    int durationMinutes;
    
    bool ConflictsWith(const TimeSlot& other) const;
    bool Contains(int checkHour, int checkMinute) const;
};

struct ScheduledActivity {
    std::string id;
    std::string name;
    std::string description;
    ActivityType type;
    Priority priority;
    TimeSlot timeSlot;
    
    // Requirements and effects
    int energyCost = 0;
    int moneyCost = 0;
    std::unordered_map<std::string, int> statEffects;
    std::vector<std::string> requirements; // "have_car", "gym_membership", etc.
    
    // Execution
    std::function<void(Character&)> onStart;
    std::function<void(Character&)> onComplete;
    std::function<bool(const Character&)> canExecute;
    
    // Recurrence
    bool recurring = false;
    std::vector<int> recurDays; // 0=Sunday, 1=Monday, etc.
    
    bool CanExecute(const Character& character) const;
    void Execute(Character& character) const;
};

struct LifeEvent {
    std::string name;
    std::string description;
    int triggerDay;
    int triggerMonth;
    int triggerYear = -1; // -1 for any year
    bool triggered = false;
    std::function<void(Character&)> onTrigger;
    
    bool ShouldTrigger(int day, int month, int year) const;
};

struct WeatherEffect {
    WeatherType weather;
    std::unordered_map<ActivityType, float> activityModifiers; // 0.5 = 50% effectiveness
    std::unordered_map<std::string, int> moodEffects;
    std::vector<std::string> blockedActivities;
};

class LiveCalendarSystem {
public:
    LiveCalendarSystem();
    
    // Time management
    void AdvanceTime(Character& character, int minutes);
    void SetTime(int hour, int minute, int day, int month, int year);
    std::string GetCurrentTimeString() const;
    std::string GetCurrentDateString() const;
    int GetDayOfWeek() const; // 0=Sunday
    Season GetCurrentSeason() const;
    
    // Activity scheduling
    bool ScheduleActivity(Character& character, const ScheduledActivity& activity);
    void CancelActivity(Character& character, const std::string& activityId);
    void RescheduleActivity(Character& character, const std::string& activityId, const TimeSlot& newTime);
    std::vector<ScheduledActivity> GetDaySchedule(const Character& character) const;
    std::vector<ScheduledActivity> GetWeekSchedule(const Character& character) const;
    
    // Automatic scheduling
    void GenerateWorkSchedule(Character& character);
    void GenerateSchoolSchedule(Character& character);
    void SuggestOptimalSchedule(Character& character);
    void AutoScheduleBasicNeeds(Character& character); // sleep, meals
    
    // Time conflicts and optimization
    std::vector<std::string> CheckScheduleConflicts(const Character& character) const;
    void ResolveConflicts(Character& character, Priority minPriority);
    int GetFreeTimeMinutes(const Character& character) const;
    std::vector<TimeSlot> GetFreeTimeSlots(const Character& character) const;
    
    // Life events and holidays
    void AddLifeEvent(const LifeEvent& event);
    void ProcessLifeEvents(Character& character);
    void TriggerHoliday(Character& character, const std::string& holidayName);
    std::vector<std::string> GetUpcomingEvents() const;
    
    // Weather and seasonal effects
    void SetWeather(WeatherType weather);
    WeatherType GetCurrentWeather() const;
    void ProcessWeatherEffects(Character& character);
    void ProcessSeasonalEffects(Character& character);
    
    // Energy and fatigue management
    void ProcessEnergyDecay(Character& character);
    void ProcessSleepSchedule(Character& character);
    bool IsCharacterTired(const Character& character) const;
    void SuggestRestTime(Character& character);
    
    // Social calendar integration
    void ScheduleSocialEvent(Character& character, const std::string& eventName, 
                           const std::vector<std::string>& participants, const TimeSlot& time);
    void ProcessSocialCommitments(Character& character);
    void HandleSocialConflicts(Character& character);
    
    // Career integration
    void ProcessWorkSchedule(Character& character);
    void HandleOvertimeRequests(Character& character);
    void ProcessSpecialCareerEvents(Character& character);
    
    // Daily routines
    void EstablishDailyRoutine(Character& character, const std::vector<ScheduledActivity>& routine);
    void ModifyRoutine(Character& character, const std::string& activityId, const ScheduledActivity& newActivity);
    void ProcessRoutineAdaptation(Character& character); // Learn from player choices
    
private:
    // Current time
    int currentHour = 6;
    int currentMinute = 0;
    int currentDay = 1;
    int currentMonth = 1;
    int currentYear = 2024;
    
    // Weather and environment
    WeatherType currentWeather = WeatherType::CLOUDY;
    std::unordered_map<WeatherType, WeatherEffect> weatherEffects;
    
    // Character schedules
    std::unordered_map<std::string, std::vector<ScheduledActivity>> characterSchedules;
    std::unordered_map<std::string, std::vector<ScheduledActivity>> characterRoutines;
    
    // Life events
    std::vector<LifeEvent> lifeEvents;
    std::unordered_map<std::string, std::vector<std::string>> holidayCalendar;
    
    void InitializeWeatherEffects();
    void InitializeHolidays();
    void ProcessTimeBasedEffects(Character& character);
    void UpdateCharacterFromTimeEffects(Character& character);
    bool HasTimeForActivity(const Character& character, const ScheduledActivity& activity) const;
};

// Predefined activity templates
namespace ActivityTemplates {
    ScheduledActivity CreateWorkDay(int startHour, int durationHours);
    ScheduledActivity CreateSchoolDay(int startHour, int durationHours);
    ScheduledActivity CreateMeal(const std::string& mealType, int hour);
    ScheduledActivity CreateSleep(int startHour, int durationHours);
    ScheduledActivity CreateGymSession(int hour, int duration);
    ScheduledActivity CreateSocialEvent(const std::string& eventName, int hour, int duration);
    ScheduledActivity CreateHobbyTime(const std::string& hobby, int hour, int duration);
    ScheduledActivity CreateSpecialCareerActivity(const std::string& careerType, const std::string& activityName, int hour, int duration);
}
