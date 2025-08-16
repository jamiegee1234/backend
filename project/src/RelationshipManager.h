#pragma once
#include <string>
#include <unordered_map>
#include <vector>
#include <functional>
#include <memory>

// Forward declarations
class Character;

// Dialog choice structure
struct DialogChoice {
    std::string text;
    std::function<void()> action;
    std::string consequence;
};

// Relationship event structure
struct RelationshipEvent {
    std::string name;
    std::string description;
    std::vector<DialogChoice> choices;
    bool isActive = false;
};

// Child structure for family formation
struct Child {
    std::string name;
    std::string gender;
    int birthYear;
    std::vector<std::string> inheritedTraits;
    int relationshipLevel = 50; // Starting relationship with parent
};

// Enhanced Relationship structure with deep stat tracking
struct Relationship {
    std::string name;
    std::string type; // friend, romantic, rival, family, child
    int love = 0;           // 0-100, romantic affection
    int trust = 0;          // 0-100, willingness to support
    int intimacy = 0;       // 0-100, emotional bond depth
    int attraction = 0;     // 0-100, physical/mental attraction
    int conflict = 0;       // 0-100, conflict level
    int friendshipLevel = 0; // 0-100, general friendship
    std::vector<std::string> traits; // Personality traits
    std::vector<std::string> memories; // Shared memories/experiences
    int interactions = 0;
    bool isRomantic = false;
    bool isMarried = false;
    bool isFamily = false;
    std::string relationshipType = "Acquaintance";
    
    // Family-specific fields
    std::vector<Child> children;
    std::string spouseName = "";
    
    // Methods
    void Interact(const std::string& context, int charisma, int fame, int intelligence);
    void ResolveConflict();
    void AddMemory(const std::string& memory);
    bool CanPropose() const;
    bool ShouldBreakup() const;
    void UpdateRelationshipType();
};

class RelationshipManager {
public:
    RelationshipManager();
    ~RelationshipManager();
    
    // Core relationship management
    void AddRelationship(const std::string& name, const std::string& type = "friend");
    void RemoveRelationship(const std::string& name);
    void ImproveRelationship(const std::string& name, int amount);
    void DamageRelationship(const std::string& name, int amount);
    
    // Advanced interaction methods
    void InteractWithPerson(const std::string& name, const std::string& context, 
                           int charisma, int fame, int intelligence);
    void StartDialog(const std::string& name);
    void TriggerRandomEvent(const std::string& name);
    
    // Family and children
    void AddChild(const std::string& parentName, const std::string& childName, 
                  const std::string& gender, int birthYear);
    void ProposeMarriage(const std::string& name);
    void GetMarried(const std::string& name);
    void Divorce(const std::string& name);
    
    // Event system
    void AddRelationshipEvent(const std::string& name, const RelationshipEvent& event);
    void ProcessEvents();
    
    // Getters
    int GetFriendshipLevel(const std::string& name) const;
    int GetLoveLevel(const std::string& name) const;
    int GetTrustLevel(const std::string& name) const;
    bool IsRomantic(const std::string& name) const;
    bool IsMarried(const std::string& name) const;
    bool HasChildren(const std::string& name) const;
    std::vector<Child> GetChildren(const std::string& name) const;
    
    // Display and information
    void DisplayRelationships() const;
    void DisplayRelationshipDetails(const std::string& name) const;
    void DisplayFamilyTree() const;
    
    // Supabase integration
    bool SaveRelationshipsToDatabase();
    bool LoadRelationshipsFromDatabase();
    
private:
    std::unordered_map<std::string, Relationship> relationships;
    std::vector<RelationshipEvent> availableEvents;
    
    // Helper methods
    void UpdateRelationshipType(const std::string& name);
    void GenerateRandomEvent(const std::string& name);
    std::string GenerateDialogResponse(const std::string& name, const std::string& context);
    void HandleBreakup(const std::string& name);
    void HandleProposal(const std::string& name);
    
    // Event templates
    void SetupEventTemplates();
    RelationshipEvent CreatePartyEvent(const std::string& name);
    RelationshipEvent CreateFightEvent(const std::string& name);
    RelationshipEvent CreateSupportEvent(const std::string& name);
    RelationshipEvent CreateAffairEvent(const std::string& name);
};
