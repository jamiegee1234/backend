#pragma once
#include <string>
#include <vector>

// Forward declarations
class Character;
class RelationshipManager;

class Database {
public:
    Database();
    ~Database();
    
    bool Initialize();
    
    // Character management
    bool SaveCharacter(const Character& character);
    bool LoadCharacter(Character& character, const std::string& characterName);
    std::vector<std::string> GetSavedCharacters();
    
    // Relationship management
    bool SaveRelationships(const RelationshipManager& relationships, const std::string& playerId);
    bool LoadRelationships(RelationshipManager& relationships, const std::string& playerId);
    bool SaveRelationshipEvent(const std::string& playerId, const std::string& eventName, 
                             const std::string& eventData);
    std::vector<std::string> GetRelationshipEvents(const std::string& playerId);
    
    // Family and children
    bool SaveFamilyTree(const RelationshipManager& relationships, const std::string& playerId);
    bool LoadFamilyTree(RelationshipManager& relationships, const std::string& playerId);
    bool SaveChild(const std::string& playerId, const std::string& childName, 
                  const std::string& childData);
    
private:
    std::string supabaseUrl;
    std::string supabaseKey;
    
    std::string MakeHttpRequest(const std::string& url, const std::string& method, 
                               const std::string& data, const std::string& headers);
    
    // JSON creation methods
    std::string CreateCharacterJson(const Character& character);
    std::string CreateRelationshipJson(const std::string& playerId, const std::string& name, 
                                      const std::string& relationshipData);
    std::string CreateFamilyTreeJson(const std::string& playerId, const std::string& familyData);
    
    // JSON parsing methods
    bool ParseCharacterJson(const std::string& json, Character& character);
    bool ParseRelationshipJson(const std::string& json, RelationshipManager& relationships);
    bool ParseFamilyTreeJson(const std::string& json, RelationshipManager& relationships);
};
