#pragma once
#include <string>
#include <vector>
#include <unordered_map>
#include <queue>
#include <memory>
#include "../types/Character.h"

enum class ConversationTopic {
    WEATHER,
    WORK,
    FAMILY,
    HOBBIES,
    GOSSIP,
    ROMANCE,
    POLITICS,
    SPORTS,
    ENTERTAINMENT,
    PERSONAL_PROBLEMS,
    FUTURE_PLANS,
    MEMORIES
};

enum class SocialAction {
    COMPLIMENT,
    JOKE,
    FLIRT,
    ARGUE,
    GOSSIP,
    CONFIDE,
    ASK_OUT,
    PROPOSE,
    BREAK_UP,
    APOLOGIZE,
    IGNORE,
    INSULT
};

enum class Mood {
    HAPPY,
    SAD,
    ANGRY,
    EXCITED,
    NERVOUS,
    CONFIDENT,
    DEPRESSED,
    ROMANTIC,
    PLAYFUL,
    SERIOUS
};

enum class SocialEventType {
    HOUSE_PARTY,
    WEDDING,
    FUNERAL,
    BIRTHDAY,
    WORK_FUNCTION,
    CLUB_NIGHT,
    DINNER_DATE,
    GROUP_OUTING,
    FAMILY_GATHERING,
    NETWORKING_EVENT
};

struct ConversationMemory {
    std::string participantId;
    ConversationTopic topic;
    SocialAction action;
    float emotionalImpact; // -10 to +10
    int daysAgo;
    bool wasPositive;
    
    float GetRelevanceScore() const;
};

struct SocialReputation {
    float overall = 50.0f; // 0-100 scale
    std::unordered_map<std::string, float> categoryScores; // "funny", "trustworthy", "attractive", etc.
    std::vector<std::string> rumors; // Active rumors about the character
    int socialCircleSize = 0;
    
    void UpdateReputation(const std::string& category, float change);
    void AddRumor(const std::string& rumor, int daysToLive);
    void ProcessRumorDecay();
};

struct Conversation {
    std::vector<std::string> participants;
    std::vector<ConversationTopic> topicsDiscussed;
    std::vector<SocialAction> actionsPerformed;
    float overallMood = 0.0f; // -10 to +10
    int duration = 0; // in minutes
    bool wasSuccessful = false;
    
    void AddTopic(ConversationTopic topic);
    void AddAction(SocialAction action, float impact);
    float CalculateSuccess() const;
};

struct SocialEvent {
    SocialEventType type;
    std::string hostId;
    std::vector<std::string> attendees;
    std::string location;
    int duration; // in hours
    float formalityLevel = 5.0f; // 1-10 scale
    std::unordered_map<std::string, float> attendeeEnjoyment;
    
    bool IsAppropriateAttire(const std::string& outfit) const;
    float CalculateNetworkingValue() const;
};

class SocialInteractionSystem {
public:
    SocialInteractionSystem();
    
    // Conversation mechanics
    bool StartConversation(Character& initiator, const std::string& targetId);
    void AddConversationTopic(const std::string& conversationId, ConversationTopic topic);
    void PerformSocialAction(const std::string& conversationId, const std::string& actorId, SocialAction action);
    void EndConversation(const std::string& conversationId);
    
    // Relationship dynamics
    void UpdateRelationshipFromConversation(Character& character, const std::string& otherId, const Conversation& conv);
    void ProcessGossip(Character& character, const std::string& targetId, const std::string& gossipContent);
    void HandleRomanticAction(Character& character, const std::string& targetId, SocialAction action);
    
    // Social events
    std::string CreateSocialEvent(SocialEventType type, const std::string& hostId, const std::string& location);
    void InviteToEvent(const std::string& eventId, const std::string& characterId);
    void AttendEvent(Character& character, const std::string& eventId);
    void ProcessEventOutcomes(const std::string& eventId);
    
    // Reputation system
    void UpdateReputation(Character& character, const std::string& category, float change);
    void SpreadRumor(const std::string& sourceId, const std::string& targetId, const std::string& rumor);
    float GetReputationScore(const Character& character, const std::string& category) const;
    
    // Mood and memory
    void SetMood(Character& character, Mood mood, int duration);
    void AddMemory(Character& character, const ConversationMemory& memory);
    std::vector<ConversationMemory> GetRelevantMemories(const Character& character, const std::string& otherId) const;
    
    // Social AI
    SocialAction SuggestBestAction(const Character& character, const std::string& targetId, ConversationTopic topic);
    ConversationTopic SuggestBestTopic(const Character& character, const std::string& targetId);
    float PredictConversationOutcome(const Character& character, const std::string& targetId, SocialAction action);
    
    // Daily processing
    void ProcessDailySocialDecay(Character& character);
    void ProcessSocialEvents(Character& character);
    void UpdateSocialCircle(Character& character);
    
private:
    std::unordered_map<std::string, std::vector<ConversationMemory>> characterMemories;
    std::unordered_map<std::string, SocialReputation> characterReputations;
    std::unordered_map<std::string, Mood> characterMoods;
    std::unordered_map<std::string, int> moodDurations;
    std::unordered_map<std::string, Conversation> activeConversations;
    std::unordered_map<std::string, SocialEvent> socialEvents;
    
    float CalculateCompatibility(const Character& char1, const Character& char2) const;
    float GetTopicInterest(const Character& character, ConversationTopic topic) const;
    void ProcessEmotionalImpact(Character& character, float impact);
    bool CheckSocialConstraints(const Character& character, SocialAction action) const;
};
