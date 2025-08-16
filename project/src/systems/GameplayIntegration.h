#pragma once
#include "HomeLifeSystem.h"
#include "SocialInteractionSystem.h"
#include "HobbySkillSystem.h"
#include "CityExplorationSystem.h"
#include "../types/Character.h"

// Integration class that coordinates all gameplay systems
class GameplayIntegration {
public:
    GameplayIntegration();
    
    // System initialization
    void InitializeAllSystems();
    void InitializeCharacterInSystems(Character& character);
    
    // Cross-system interactions
    void ProcessDailyUpdate(Character& character);
    void ProcessWeeklyUpdate(Character& character);
    void ProcessMonthlyUpdate(Character& character);
    
    // Decision making framework
    struct GameChoice {
        std::string id;
        std::string description;
        std::string category; // "social", "career", "hobby", "home", "travel"
        std::unordered_map<std::string, float> consequences; // stat changes
        std::vector<std::string> requirements; // what's needed to make this choice
        float timeRequired = 1.0f; // hours
        float costRequired = 0.0f; // money
        int priority = 5; // 1-10
        
        bool CanChoose(const Character& character) const;
        void Execute(Character& character, GameplayIntegration& integration);
    };
    
    // Choice generation and processing
    std::vector<GameChoice> GenerateAvailableChoices(const Character& character) const;
    void ExecuteChoice(Character& character, const std::string& choiceId);
    void ProcessChoiceConsequences(Character& character, const GameChoice& choice);
    
    // Life event system
    struct LifeEvent {
        std::string name;
        std::string description;
        float probability = 0.1f;
        std::vector<std::string> triggers; // conditions that increase probability
        std::unordered_map<std::string, float> effects; // immediate effects
        std::vector<GameChoice> followUpChoices; // choices this event creates
        bool isPositive = true;
        
        bool ShouldTrigger(const Character& character) const;
        void Execute(Character& character, GameplayIntegration& integration);
    };
    
    void ProcessRandomLifeEvents(Character& character);
    void TriggerSpecificEvent(Character& character, const std::string& eventName);
    
    // Achievement system
    struct Achievement {
        std::string id;
        std::string name;
        std::string description;
        std::vector<std::string> requirements;
        std::unordered_map<std::string, float> rewards;
        bool hidden = false;
        bool unlocked = false;
        
        bool CheckRequirements(const Character& character) const;
        void Unlock(Character& character);
    };
    
    void CheckAchievements(Character& character);
    std::vector<Achievement> GetUnlockedAchievements(const Character& character) const;
    
    // Goal system
    struct Goal {
        std::string id;
        std::string name;
        std::string description;
        std::string category;
        std::vector<std::string> milestones;
        std::unordered_map<std::string, bool> milestoneProgress;
        float progress = 0.0f; // 0-100%
        bool completed = false;
        int timeLimit = -1; // days, -1 for no limit
        
        void UpdateProgress(const Character& character);
        bool IsCompleted() const;
    };
    
    void SetGoal(Character& character, const Goal& goal);
    void UpdateGoalProgress(Character& character);
    std::vector<Goal> GetActiveGoals(const Character& character) const;
    
    // System accessors
    HomeLifeSystem& GetHomeSystem() { return homeSystem; }
    SocialInteractionSystem& GetSocialSystem() { return socialSystem; }
    HobbySkillSystem& GetHobbySystem() { return hobbySystem; }
    CityExplorationSystem& GetCitySystem() { return citySystem; }
    
    // Save/Load integration
    void SaveCharacterState(const Character& character, const std::string& filename);
    void LoadCharacterState(Character& character, const std::string& filename);
    
private:
    HomeLifeSystem homeSystem;
    SocialInteractionSystem socialSystem;
    HobbySkillSystem hobbySystem;
    CityExplorationSystem citySystem;
    
    std::unordered_map<std::string, std::vector<Achievement>> characterAchievements;
    std::unordered_map<std::string, std::vector<Goal>> characterGoals;
    std::unordered_map<std::string, std::vector<LifeEvent>> characterEventHistory;
    std::vector<LifeEvent> possibleLifeEvents;
    std::vector<Achievement> allAchievements;
    
    void InitializeLifeEvents();
    void InitializeAchievements();
    void ProcessSystemInteractions(Character& character);
    void UpdateCharacterFromSystems(Character& character);
    float CalculateLifeSatisfaction(const Character& character) const;
};
