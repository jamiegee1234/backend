#pragma once
#include <string>
#include <vector>
#include <unordered_map>
#include <memory>
#include <functional>
#include "../types/Character.h"

enum class SpecialCareerType {
    ACTOR,
    ATHLETE,
    SINGER,
    WRITER,
    INFLUENCER,
    ARTIST,
    CHEF,
    ENTREPRENEUR
};

enum class CareerStage {
    AMATEUR,        // Starting out, local level
    SEMI_PRO,       // Some recognition, small income
    PROFESSIONAL,   // Making a living, regional fame
    ESTABLISHED,    // Well-known, good income
    CELEBRITY,      // Famous, high income
    LEGEND         // Iconic status, legacy income
};

enum class FameLevel {
    UNKNOWN = 0,
    LOCAL_KNOWN = 1,
    REGIONAL_FAME = 2,
    NATIONAL_STAR = 3,
    INTERNATIONAL = 4,
    GLOBAL_ICON = 5
};

struct PerformanceMetrics {
    float skill = 0.0f;           // 0-100 technical ability
    float creativity = 0.0f;      // 0-100 artistic vision
    float charisma = 0.0f;        // 0-100 public appeal
    float professionalism = 0.0f; // 0-100 work ethic
    float marketability = 0.0f;   // 0-100 commercial appeal
    
    float GetOverallRating() const;
    void UpdateFromPerformance(float performanceScore);
};

struct CareerOpportunity {
    std::string name;
    std::string description;
    SpecialCareerType careerType;
    CareerStage requiredStage;
    int paymentAmount;
    int fameReward;
    float difficultyLevel; // 0-10
    std::vector<std::string> requirements; // "acting_skill_60", "has_agent"
    std::unordered_map<std::string, int> skillRequirements;
    
    // Consequences
    std::unordered_map<std::string, int> successEffects;
    std::unordered_map<std::string, int> failureEffects;
    std::vector<std::string> unlockedOpportunities;
    
    bool CanAccept(const Character& character) const;
    float CalculateSuccessChance(const Character& character) const;
};

struct FanBase {
    int totalFans = 0;
    std::unordered_map<std::string, int> demographicBreakdown; // "teens", "adults", "seniors"
    std::unordered_map<std::string, int> geographicBreakdown;  // "local", "national", "international"
    float loyaltyRating = 50.0f; // 0-100, affects fan retention
    float engagementRate = 0.0f; // How active fans are
    
    void GainFans(int amount, const std::string& demographic = "general");
    void LoseFans(int amount, const std::string& reason = "general");
    void UpdateLoyalty(float change);
    int GetActiveFans() const;
};

struct MediaPresence {
    int socialMediaFollowers = 0;
    float publicOpinion = 50.0f; // 0-100
    std::vector<std::string> recentNews; // Recent media coverage
    int controversyLevel = 0; // 0-100, higher = more controversial
    std::vector<std::string> endorsements;
    
    void AddNewsStory(const std::string& story, bool positive);
    void ProcessControversy(const std::string& controversy, int severity);
    void GainEndorsement(const std::string& brand, int value);
};

// Career-specific mini-games and mechanics
class CareerMiniGame {
public:
    virtual ~CareerMiniGame() = default;
    virtual float Play(const Character& character) = 0; // Returns performance score 0-100
    virtual std::string GetInstructions() const = 0;
    virtual void UpdateSkills(Character& character, float score) = 0;
};

class ActingMiniGame : public CareerMiniGame {
public:
    float Play(const Character& character) override;
    std::string GetInstructions() const override;
    void UpdateSkills(Character& character, float score) override;
    
private:
    struct Scene {
        std::string dialogue;
        std::string emotion;
        std::string action;
        float difficulty;
    };
    
    std::vector<Scene> scenes;
    float PerformScene(const Character& character, const Scene& scene);
    void InitializeScenes();
};

class AthleticMiniGame : public CareerMiniGame {
public:
    AthleticMiniGame(const std::string& sport);
    float Play(const Character& character) override;
    std::string GetInstructions() const override;
    void UpdateSkills(Character& character, float score) override;
    
private:
    std::string sportType;
    struct TrainingDrill {
        std::string name;
        std::string description;
        float difficultyMultiplier;
        std::string primaryStat; // "fitness", "coordination", "mental"
    };
    
    std::vector<TrainingDrill> drills;
    float ExecuteDrill(const Character& character, const TrainingDrill& drill);
};

class MusicMiniGame : public CareerMiniGame {
public:
    float Play(const Character& character) override;
    std::string GetInstructions() const override;
    void UpdateSkills(Character& character, float score) override;
    
private:
    struct Song {
        std::string title;
        std::string genre;
        float complexity;
        std::vector<std::string> notes; // Rhythm game sequence
    };
    
    std::vector<Song> songLibrary;
    float PerformSong(const Character& character, const Song& song);
    float ComposeMusic(const Character& character);
};

class WritingMiniGame : public CareerMiniGame {
public:
    float Play(const Character& character) override;
    std::string GetInstructions() const override;
    void UpdateSkills(Character& character, float score) override;
    
private:
    struct WritingPrompt {
        std::string genre;
        std::string prompt;
        std::vector<std::string> keyWords;
        float difficulty;
    };
    
    std::vector<WritingPrompt> prompts;
    float WriteStory(const Character& character, const WritingPrompt& prompt);
    float EditWork(const Character& character);
};

class SpecialCareersSystem {
public:
    SpecialCareersSystem();
    
    // Career management
    void StartCareer(Character& character, SpecialCareerType careerType);
    void AdvanceCareerStage(Character& character);
    CareerStage GetCurrentStage(const Character& character) const;
    void ProcessCareerDecline(Character& character); // Handle career setbacks
    
    // Training and skill development
    void TrainSkill(Character& character, const std::string& skillName, int hours);
    void HireCoach(Character& character, const std::string& coachType, int cost);
    void AttendWorkshop(Character& character, const std::string& workshopName);
    
    // Performance and opportunities
    std::vector<CareerOpportunity> GetAvailableOpportunities(const Character& character) const;
    void AcceptOpportunity(Character& character, const std::string& opportunityId);
    float ExecutePerformance(Character& character, const CareerOpportunity& opportunity);
    void ProcessPerformanceResults(Character& character, float score, const CareerOpportunity& opportunity);
    
    // Fame and public relations
    void GainFame(Character& character, int amount, const std::string& reason);
    void LoseFame(Character& character, int amount, const std::string& reason);
    void ProcessPublicityEvent(Character& character, const std::string& eventType);
    void HirePublicist(Character& character, int monthlyCost);
    
    // Fan management
    void InteractWithFans(Character& character, const std::string& interactionType);
    void ProcessFanEvent(Character& character, const std::string& eventType);
    void UpdateFanLoyalty(Character& character, float change);
    
    // Media and social presence
    void PostSocialMedia(Character& character, const std::string& content);
    void GiveInterview(Character& character, const std::string& mediaOutlet);
    void HandleControversy(Character& character, const std::string& controversy);
    void ManagePublicImage(Character& character);
    
    // Business and financial aspects
    void NegotiateContract(Character& character, const std::string& contractType, int baseAmount);
    void HireAgent(Character& character, float commissionRate);
    void StartOwnBusiness(Character& character, const std::string& businessType);
    void ProcessRoyalties(Character& character);
    
    // Collaboration and networking
    void CollaborateWith(Character& character, const std::string& collaboratorId);
    void AttendIndustryEvent(Character& character, const std::string& eventName);
    void JoinProfessionalOrganization(Character& character, const std::string& orgName);
    
    // Career-specific mechanics
    void ProcessActingCareer(Character& character);
    void ProcessAthleteCareer(Character& character);
    void ProcessSingerCareer(Character& character);
    void ProcessWriterCareer(Character& character);
    
    // Awards and recognition
    void NominateForAward(Character& character, const std::string& awardName);
    void ProcessAwardCeremony(Character& character);
    void ReceiveHonor(Character& character, const std::string& honorType);
    
    // Retirement and legacy
    void ProcessRetirement(Character& character);
    void EstablishLegacy(Character& character);
    void ProcessHallOfFame(Character& character);
    
    // Mini-games
    float PlayCareerMiniGame(Character& character, const std::string& gameType);
    void UpdateMiniGameDifficulty(Character& character);
    
    // Analytics and progression
    void GenerateCareerReport(Character& character);
    std::vector<std::string> GetCareerMilestones(const Character& character) const;
    void TrackCareerStatistics(Character& character);
    
private:
    std::unordered_map<std::string, SpecialCareerType> characterCareers;
    std::unordered_map<std::string, CareerStage> characterStages;
    std::unordered_map<std::string, PerformanceMetrics> characterMetrics;
    std::unordered_map<std::string, FanBase> characterFans;
    std::unordered_map<std::string, MediaPresence> characterMedia;
    std::unordered_map<std::string, std::vector<CareerOpportunity>> availableOpportunities;
    std::unordered_map<SpecialCareerType, std::unique_ptr<CareerMiniGame>> miniGames;
    
    void InitializeCareerOpportunities();
    void InitializeMiniGames();
    void ProcessCareerProgression(Character& character);
    void UpdateMarketConditions(); // Industry trends affect opportunities
    void ProcessCompetition(Character& character); // Other NPCs in same career
    float CalculateCareerSuccess(const Character& character) const;
    void ProcessCareerBurnout(Character& character);
    void HandleCareerCrisis(Character& character, const std::string& crisisType);
};

// Career-specific data structures
namespace CareerData {
    struct ActorData {
        std::vector<std::string> filmography;
        std::string currentAgent;
        int awardNominations = 0;
        int awardWins = 0;
        std::string typecastingRisk; // "action", "comedy", "drama"
        
        void AddRole(const std::string& role, const std::string& production);
        void UpdateTypecasting(const std::string& genre);
    };
    
    struct AthleteData {
        std::string sport;
        std::string team;
        std::vector<std::string> achievements;
        int injuryHistory = 0;
        float peakPerformanceAge = 25.0f;
        
        void AddAchievement(const std::string& achievement);
        void ProcessInjury(const std::string& injuryType, int severity);
        bool IsInPeakCondition(int currentAge) const;
    };
    
    struct SingerData {
        std::vector<std::string> discography;
        std::string recordLabel;
        std::string musicalStyle;
        int concertsToured = 0;
        
        void ReleaseAlbum(const std::string& albumName, const std::string& genre);
        void GoOnTour(const std::string& tourName, int venues);
    };
    
    struct WriterData {
        std::vector<std::string> publications;
        std::string publisher;
        std::string writingGenre;
        int booksPublished = 0;
        
        void PublishWork(const std::string& title, const std::string& type);
        void SignWithPublisher(const std::string& publisherName);
    };
}
