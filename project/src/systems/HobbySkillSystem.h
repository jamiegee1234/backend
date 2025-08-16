#pragma once
#include <string>
#include <vector>
#include <unordered_map>
#include <functional>
#include "../types/Character.h"

enum class HobbyType {
    MUSIC_GUITAR,
    MUSIC_PIANO,
    MUSIC_SINGING,
    ART_PAINTING,
    ART_SCULPTURE,
    ART_PHOTOGRAPHY,
    SPORTS_FOOTBALL,
    SPORTS_BOXING,
    SPORTS_SWIMMING,
    CODING_WEB_DEV,
    CODING_GAME_DEV,
    CODING_DATA_SCIENCE,
    COOKING,
    WRITING,
    READING,
    GARDENING,
    CHESS,
    DANCING
};

enum class SkillLevel {
    NOVICE = 0,      // 0-20
    BEGINNER = 1,    // 21-40
    INTERMEDIATE = 2, // 41-60
    ADVANCED = 3,    // 61-80
    EXPERT = 4,      // 81-95
    MASTER = 5       // 96-100
};

struct Equipment {
    std::string name;
    HobbyType requiredFor;
    int cost;
    float qualityMultiplier = 1.0f; // Affects skill gain rate
    float condition = 100.0f;
    bool owned = false;
    
    void Degrade(float usage);
    float GetEffectiveness() const;
};

struct SkillNode {
    std::string name;
    std::string description;
    HobbyType hobby;
    int requiredLevel;
    std::vector<std::string> prerequisites;
    std::unordered_map<std::string, float> statBonuses;
    std::vector<std::string> unlockedOpportunities;
    bool unlocked = false;
    
    bool CanUnlock(const std::unordered_map<std::string, int>& skillLevels) const;
};

struct MiniGameResult {
    float score = 0.0f; // 0-100
    float skillGain = 0.0f;
    float funGain = 0.0f;
    float stressChange = 0.0f;
    std::vector<std::string> achievements;
    bool perfectPerformance = false;
    
    void CalculateRewards(SkillLevel currentLevel, float equipmentQuality);
};

// Mini-game interfaces
class MiniGame {
public:
    virtual ~MiniGame() = default;
    virtual MiniGameResult Play(const Character& character, float duration) = 0;
    virtual std::string GetInstructions() const = 0;
    virtual float GetDifficulty() const = 0;
};

class MusicMiniGame : public MiniGame {
public:
    MusicMiniGame(HobbyType instrument);
    MiniGameResult Play(const Character& character, float duration) override;
    std::string GetInstructions() const override;
    float GetDifficulty() const override;
    
private:
    HobbyType instrument;
    std::vector<std::string> songLibrary;
    
    MiniGameResult PlayRhythmGame(const Character& character, const std::string& song);
    MiniGameResult PlayCompositionGame(const Character& character);
};

class CodingMiniGame : public MiniGame {
public:
    CodingMiniGame(HobbyType codingType);
    MiniGameResult Play(const Character& character, float duration) override;
    std::string GetInstructions() const override;
    float GetDifficulty() const override;
    
private:
    HobbyType codingType;
    std::vector<std::string> projectTypes;
    
    MiniGameResult SolveAlgorithmPuzzle(const Character& character);
    MiniGameResult BuildProject(const Character& character, const std::string& projectType);
};

class ArtMiniGame : public MiniGame {
public:
    ArtMiniGame(HobbyType artType);
    MiniGameResult Play(const Character& character, float duration) override;
    std::string GetInstructions() const override;
    float GetDifficulty() const override;
    
private:
    HobbyType artType;
    std::vector<std::string> subjects;
    
    MiniGameResult CreateArtwork(const Character& character, const std::string& subject);
    MiniGameResult StudyTechnique(const Character& character);
};

class SportsTrainingGame : public MiniGame {
public:
    SportsTrainingGame(HobbyType sport);
    MiniGameResult Play(const Character& character, float duration) override;
    std::string GetInstructions() const override;
    float GetDifficulty() const override;
    
private:
    HobbyType sport;
    
    MiniGameResult TrainingDrill(const Character& character);
    MiniGameResult CompetitiveMatch(const Character& character);
};

struct HobbySession {
    HobbyType hobby;
    float duration; // in hours
    std::string location;
    std::vector<std::string> participants; // For group activities
    Equipment* equipmentUsed = nullptr;
    MiniGameResult result;
    
    float CalculateSkillGain() const;
    float CalculateEnjoyment() const;
};

class HobbySkillSystem {
public:
    HobbySkillSystem();
    
    // Core hobby mechanics
    bool StartHobbySession(Character& character, HobbyType hobby, float duration);
    void EndHobbySession(Character& character, const std::string& sessionId);
    MiniGameResult PlayMiniGame(Character& character, HobbyType hobby, float duration);
    
    // Skill progression
    void GainSkillExperience(Character& character, HobbyType hobby, float experience);
    SkillLevel GetSkillLevel(const Character& character, HobbyType hobby) const;
    int GetSkillPoints(const Character& character, HobbyType hobby) const;
    void UnlockSkillNode(Character& character, const std::string& nodeId);
    
    // Equipment management
    bool PurchaseEquipment(Character& character, const std::string& equipmentName);
    void UseEquipment(Character& character, const std::string& equipmentName, float duration);
    void RepairEquipment(Character& character, const std::string& equipmentName);
    std::vector<Equipment> GetAvailableEquipment(HobbyType hobby) const;
    
    // Performance and competitions
    void EnterCompetition(Character& character, HobbyType hobby, const std::string& competitionName);
    void ProcessCompetitionResults(Character& character, const std::string& competitionId);
    float GetPerformanceRating(const Character& character, HobbyType hobby) const;
    
    // Career integration
    std::vector<std::string> GetUnlockedCareerPaths(const Character& character) const;
    bool CheckCareerRequirement(const Character& character, const std::string& careerPath) const;
    void ProcessHobbyToCareerTransition(Character& character, const std::string& careerPath);
    
    // Social aspects
    void JoinHobbyGroup(Character& character, HobbyType hobby, const std::string& groupName);
    void OrganizeHobbyEvent(Character& character, HobbyType hobby, const std::string& eventType);
    std::vector<std::string> FindHobbyPartners(const Character& character, HobbyType hobby) const;
    
    // Daily processing
    void ProcessDailyPractice(Character& character);
    void UpdateEquipmentCondition(Character& character);
    void CheckSkillDecay(Character& character);
    
private:
    std::unordered_map<std::string, std::unordered_map<HobbyType, int>> characterSkills;
    std::unordered_map<std::string, std::vector<Equipment>> characterEquipment;
    std::unordered_map<std::string, std::vector<SkillNode>> characterSkillTrees;
    std::unordered_map<std::string, HobbySession> activeSessions;
    std::unordered_map<HobbyType, std::unique_ptr<MiniGame>> miniGames;
    
    void InitializeSkillTrees();
    void InitializeMiniGames();
    void InitializeEquipmentCatalog();
    float CalculateSkillDecay(HobbyType hobby, int daysSinceLastPractice) const;
    void ProcessSkillBonuses(Character& character, const SkillNode& node);
};
