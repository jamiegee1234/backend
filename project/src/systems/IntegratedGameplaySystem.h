#pragma once
#include "LiveCalendarSystem.h"
#include "MoneySpendingSystem.h"
#include "SpecialCareersSystem.h"
#include "HomeLifeSystem.h"
#include "SocialInteractionSystem.h"
#include "HobbySkillSystem.h"
#include "CityExplorationSystem.h"
#include "../types/Character.h"

// Master integration class that coordinates all expanded systems
class IntegratedGameplaySystem {
public:
    IntegratedGameplaySystem();
    
    // System initialization
    void InitializeAllSystems();
    void InitializeCharacter(Character& character);
    
    // Time-driven gameplay loop
    void ProcessMinute(Character& character);
    void ProcessHour(Character& character);
    void ProcessDay(Character& character);
    void ProcessWeek(Character& character);
    void ProcessMonth(Character& character);
    void ProcessYear(Character& character);
    
    // Decision framework with time and money constraints
    struct GameDecision {
        std::string id;
        std::string title;
        std::string description;
        std::string category; // "career", "social", "financial", "health", "education"
        
        // Requirements
        int timeRequired = 0; // minutes
        int moneyRequired = 0;
        int energyRequired = 0;
        std::vector<std::string> prerequisites;
        
        // Consequences
        std::unordered_map<std::string, int> immediateEffects;
        std::unordered_map<std::string, int> longTermEffects;
        std::vector<std::string> unlockedOpportunities;
        std::vector<std::string> blockedOpportunities;
        
        // Timing
        bool timesensitive = false;
        int deadlineHours = -1; // -1 for no deadline
        Priority urgency = Priority::MEDIUM;
        
        // Success probability
        float successChance = 1.0f;
        std::unordered_map<std::string, int> successEffects;
        std::unordered_map<std::string, int> failureEffects;
        
        bool CanExecute(const Character& character, const IntegratedGameplaySystem& system) const;
        void Execute(Character& character, IntegratedGameplaySystem& system);
    };
    
    // Dynamic decision generation
    std::vector<GameDecision> GenerateAvailableDecisions(const Character& character) const;
    void ExecuteDecision(Character& character, const std::string& decisionId);
    void ProcessDecisionConsequences(Character& character, const GameDecision& decision, bool success);
    
    // Life crisis and opportunity system
    struct LifeCrisis {
        std::string name;
        std::string description;
        std::string triggerCondition; // "low_money", "career_failure", "relationship_breakdown"
        int severityLevel = 5; // 1-10
        std::vector<GameDecision> responseOptions;
        int timeToResolve = 168; // hours (1 week default)
        
        bool ShouldTrigger(const Character& character) const;
        void Trigger(Character& character, IntegratedGameplaySystem& system);
    };
    
    void ProcessLifeCrises(Character& character);
    void TriggerCrisis(Character& character, const std::string& crisisType);
    void ResolveCrisis(Character& character, const std::string& crisisId, const std::string& resolution);
    
    // Opportunity windows
    struct OpportunityWindow {
        std::string name;
        std::string description;
        std::string sourceSystem; // "career", "social", "random"
        int durationHours = 24; // How long opportunity lasts
        float probability = 0.1f;
        std::vector<std::string> requirements;
        GameDecision opportunityDecision;
        
        bool IsAvailable(const Character& character) const;
        void Present(Character& character, IntegratedGameplaySystem& system);
    };
    
    void ProcessOpportunityWindows(Character& character);
    void CreateOpportunity(Character& character, const OpportunityWindow& opportunity);
    
    // Cross-system interactions
    void ProcessCareerTimeConflicts(Character& character);
    void ProcessFinancialPressure(Character& character);
    void ProcessSocialObligations(Character& character);
    void ProcessHealthAndWellbeing(Character& character);
    
    // Life balance and stress management
    struct LifeBalance {
        float workLifeBalance = 50.0f; // 0-100
        float financialStress = 0.0f;  // 0-100
        float socialSatisfaction = 50.0f; // 0-100
        float healthStatus = 80.0f; // 0-100
        float overallHappiness = 50.0f; // 0-100
        
        void UpdateBalance(const Character& character);
        std::vector<std::string> GetStressFactors() const;
        std::vector<std::string> GetImprovementSuggestions() const;
    };
    
    void UpdateLifeBalance(Character& character);
    LifeBalance GetLifeBalance(const Character& character) const;
    void ProcessStressEffects(Character& character);
    
    // Achievement and milestone system
    struct Milestone {
        std::string id;
        std::string name;
        std::string description;
        std::string category;
        std::vector<std::string> requirements;
        std::unordered_map<std::string, int> rewards;
        bool achieved = false;
        std::string achievementDate;
        
        bool CheckRequirements(const Character& character) const;
        void Achieve(Character& character);
    };
    
    void CheckMilestones(Character& character);
    std::vector<Milestone> GetAchievedMilestones(const Character& character) const;
    void CreateCustomMilestone(Character& character, const Milestone& milestone);
    
    // Save/Load with all systems
    void SaveGameState(const Character& character, const std::string& filename);
    void LoadGameState(Character& character, const std::string& filename);
    
    // System accessors
    LiveCalendarSystem& GetCalendarSystem() { return calendarSystem; }
    MoneySpendingSystem& GetSpendingSystem() { return spendingSystem; }
    SpecialCareersSystem& GetCareersSystem() { return careersSystem; }
    HomeLifeSystem& GetHomeSystem() { return homeSystem; }
    SocialInteractionSystem& GetSocialSystem() { return socialSystem; }
    HobbySkillSystem& GetHobbySystem() { return hobbySystem; }
    CityExplorationSystem& GetCitySystem() { return citySystem; }
    
    // Analytics and reporting
    void GenerateLifeReport(const Character& character);
    void GenerateFinancialReport(const Character& character);
    void GenerateCareerReport(const Character& character);
    void GenerateRelationshipReport(const Character& character);
    
private:
    // All integrated systems
    LiveCalendarSystem calendarSystem;
    MoneySpendingSystem spendingSystem;
    SpecialCareersSystem careersSystem;
    HomeLifeSystem homeSystem;
    SocialInteractionSystem socialSystem;
    HobbySkillSystem hobbySystem;
    CityExplorationSystem citySystem;
    
    // Integration data
    std::unordered_map<std::string, std::vector<GameDecision>> characterDecisions;
    std::unordered_map<std::string, std::vector<LifeCrisis>> activeLifeCrises;
    std::unordered_map<std::string, std::vector<OpportunityWindow>> activeOpportunities;
    std::unordered_map<std::string, LifeBalance> characterLifeBalance;
    std::unordered_map<std::string, std::vector<Milestone>> characterMilestones;
    
    // System state
    std::vector<LifeCrisis> possibleCrises;
    std::vector<OpportunityWindow> possibleOpportunities;
    std::vector<Milestone> allMilestones;
    
    void InitializeLifeCrises();
    void InitializeOpportunities();
    void InitializeMilestones();
    void ProcessSystemInteractions(Character& character);
    void UpdateCharacterFromAllSystems(Character& character);
    void ProcessTimeBasedEvents(Character& character);
    void ProcessFinancialEvents(Character& character);
    void ProcessCareerEvents(Character& character);
    void ProcessSocialEvents(Character& character);
    
    // Cross-system effect processors
    void ProcessCareerOnFinances(Character& character);
    void ProcessFinancesOnSocial(Character& character);
    void ProcessSocialOnCareer(Character& character);
    void ProcessTimeOnAllSystems(Character& character);
    void ProcessStressOnPerformance(Character& character);
};

// Example usage and integration patterns
namespace IntegrationExamples {
    // Example: Actor's day with time and money management
    void SimulateActorDay(Character& character, IntegratedGameplaySystem& system);
    
    // Example: Financial crisis affecting all life areas
    void SimulateFinancialCrisis(Character& character, IntegratedGameplaySystem& system);
    
    // Example: Career opportunity with social and financial implications
    void SimulateCareerOpportunity(Character& character, IntegratedGameplaySystem& system);
    
    // Example: Balancing multiple life priorities
    void SimulateLifeBalanceChallenge(Character& character, IntegratedGameplaySystem& system);
}
