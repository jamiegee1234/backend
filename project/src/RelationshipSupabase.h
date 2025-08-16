#pragma once

#include "RelationshipManager.h"
#include "Database.h"
#include <string>
#include <vector>
#include <memory>
#include <curl/curl.h>
#include <iostream>
#include <sstream>

// Forward declaration for JSON handling
namespace nlohmann {
    class json;
}

class RelationshipSupabase {
public:
    // Constructor with Supabase configuration
    RelationshipSupabase(const std::string& supabaseUrl, const std::string& supabaseKey);
    ~RelationshipSupabase();
    
    // Core serialization/deserialization methods
    static std::string SerializeRelationship(const Relationship& rel);
    static Relationship DeserializeRelationship(const std::string& jsonStr);
    static std::string SerializeChild(const Child& child);
    static Child DeserializeChild(const std::string& jsonStr);
    static std::string SerializeRelationshipEvent(const RelationshipEvent& event);
    static RelationshipEvent DeserializeRelationshipEvent(const std::string& jsonStr);
    
    // Supabase upload/download operations
    bool UploadRelationship(const Relationship& rel, const std::string& player_id);
    bool UploadChild(const Child& child, const std::string& player_id, const std::string& parent_name);
    bool UploadRelationshipEvent(const RelationshipEvent& event, const std::string& player_id);
    bool UploadFamilyTree(const std::vector<Child>& children, const std::string& player_id);
    
    std::vector<Relationship> DownloadRelationships(const std::string& player_id);
    std::vector<Child> DownloadChildren(const std::string& player_id);
    std::vector<RelationshipEvent> DownloadRelationshipEvents(const std::string& player_id);
    std::vector<Child> DownloadFamilyTree(const std::string& player_id);
    
    // Batch operations for efficiency
    bool UploadAllRelationships(const std::vector<Relationship>& relationships, const std::string& player_id);
    bool DownloadAllRelationshipData(const std::string& player_id, RelationshipManager& relationshipManager);
    
    // Utility methods
    bool TestConnection();
    std::string GetLastError() const;
    void ClearError();
    
private:
    std::string supabaseUrl;
    std::string supabaseKey;
    std::string lastError;
    
    // HTTP request helper
    std::string MakeHttpRequest(const std::string& endpoint, const std::string& method, 
                               const std::string& data = "");
    
    // JSON helper methods
    static std::string CreateJsonPayload(const std::string& player_id, const std::string& data_type, 
                                        const std::string& json_data);
    static std::string ExtractJsonFromResponse(const std::string& response);
    
    // Error handling
    void SetError(const std::string& error);
    
    // CURL callback function
    static size_t WriteCallback(void* contents, size_t size, size_t nmemb, std::string* userp);
};

// Implementation of core serialization methods
inline std::string RelationshipSupabase::SerializeRelationship(const Relationship& rel) {
    std::ostringstream json;
    json << "{";
    json << "\"name\":\"" << rel.name << "\",";
    json << "\"relation_type\":\"" << rel.type << "\",";
    json << "\"love\":" << rel.love << ",";
    json << "\"trust\":" << rel.trust << ",";
    json << "\"intimacy\":" << rel.intimacy << ",";
    json << "\"attraction\":" << rel.attraction << ",";
    json << "\"conflict\":" << rel.conflict << ",";
    json << "\"friendship_level\":" << rel.friendshipLevel << ",";
    json << "\"interactions\":" << rel.interactions << ",";
    json << "\"is_romantic\":" << (rel.isRomantic ? "true" : "false") << ",";
    json << "\"is_married\":" << (rel.isMarried ? "true" : "false") << ",";
    json << "\"is_family\":" << (rel.isFamily ? "true" : "false") << ",";
    json << "\"spouse_name\":\"" << rel.spouseName << "\",";
    
    // Serialize traits array
    json << "\"traits\":[";
    for (size_t i = 0; i < rel.traits.size(); ++i) {
        json << "\"" << rel.traits[i] << "\"";
        if (i < rel.traits.size() - 1) json << ",";
    }
    json << "],";
    
    // Serialize memories array
    json << "\"memories\":[";
    for (size_t i = 0; i < rel.memories.size(); ++i) {
        json << "\"" << rel.memories[i] << "\"";
        if (i < rel.memories.size() - 1) json << ",";
    }
    json << "],";
    
    // Serialize children array
    json << "\"children\":[";
    for (size_t i = 0; i < rel.children.size(); ++i) {
        json << SerializeChild(rel.children[i]);
        if (i < rel.children.size() - 1) json << ",";
    }
    json << "]";
    
    json << "}";
    return json.str();
}

inline Relationship RelationshipSupabase::DeserializeRelationship(const std::string& jsonStr) {
    Relationship rel;
    
    try {
        // Simple JSON parsing - in production, use a proper JSON library
        // Extract name
        size_t namePos = jsonStr.find("\"name\":");
        if (namePos != std::string::npos) {
            size_t start = jsonStr.find("\"", namePos + 7) + 1;
            size_t end = jsonStr.find("\"", start);
            rel.name = jsonStr.substr(start, end - start);
        }
        
        // Extract type
        size_t typePos = jsonStr.find("\"relation_type\":");
        if (typePos != std::string::npos) {
            size_t start = jsonStr.find("\"", typePos + 16) + 1;
            size_t end = jsonStr.find("\"", start);
            rel.type = jsonStr.substr(start, end - start);
        }
        
        // Extract numeric values
        size_t lovePos = jsonStr.find("\"love\":");
        if (lovePos != std::string::npos) {
            size_t start = lovePos + 7;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            rel.love = std::stoi(jsonStr.substr(start, end - start));
        }
        
        size_t trustPos = jsonStr.find("\"trust\":");
        if (trustPos != std::string::npos) {
            size_t start = trustPos + 8;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            rel.trust = std::stoi(jsonStr.substr(start, end - start));
        }
        
        size_t intimacyPos = jsonStr.find("\"intimacy\":");
        if (intimacyPos != std::string::npos) {
            size_t start = intimacyPos + 11;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            rel.intimacy = std::stoi(jsonStr.substr(start, end - start));
        }
        
        size_t attractionPos = jsonStr.find("\"attraction\":");
        if (attractionPos != std::string::npos) {
            size_t start = attractionPos + 13;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            rel.attraction = std::stoi(jsonStr.substr(start, end - start));
        }
        
        size_t conflictPos = jsonStr.find("\"conflict\":");
        if (conflictPos != std::string::npos) {
            size_t start = conflictPos + 11;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            rel.conflict = std::stoi(jsonStr.substr(start, end - start));
        }
        
        size_t friendshipPos = jsonStr.find("\"friendship_level\":");
        if (friendshipPos != std::string::npos) {
            size_t start = friendshipPos + 18;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            rel.friendshipLevel = std::stoi(jsonStr.substr(start, end - start));
        }
        
        size_t interactionsPos = jsonStr.find("\"interactions\":");
        if (interactionsPos != std::string::npos) {
            size_t start = interactionsPos + 14;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            rel.interactions = std::stoi(jsonStr.substr(start, end - start));
        }
        
        // Extract boolean values
        size_t romanticPos = jsonStr.find("\"is_romantic\":");
        if (romanticPos != std::string::npos) {
            size_t start = romanticPos + 14;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            std::string value = jsonStr.substr(start, end - start);
            rel.isRomantic = (value == "true");
        }
        
        size_t marriedPos = jsonStr.find("\"is_married\":");
        if (marriedPos != std::string::npos) {
            size_t start = marriedPos + 13;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            std::string value = jsonStr.substr(start, end - start);
            rel.isMarried = (value == "true");
        }
        
        size_t familyPos = jsonStr.find("\"is_family\":");
        if (familyPos != std::string::npos) {
            size_t start = familyPos + 12;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            std::string value = jsonStr.substr(start, end - start);
            rel.isFamily = (value == "true");
        }
        
        // Extract spouse name
        size_t spousePos = jsonStr.find("\"spouse_name\":");
        if (spousePos != std::string::npos) {
            size_t start = jsonStr.find("\"", spousePos + 14) + 1;
            size_t end = jsonStr.find("\"", start);
            rel.spouseName = jsonStr.substr(start, end - start);
        }
        
        // Parse traits array
        size_t traitsStart = jsonStr.find("\"traits\":[");
        if (traitsStart != std::string::npos) {
            traitsStart += 9; // Skip "traits":[
            size_t traitsEnd = jsonStr.find("]", traitsStart);
            std::string traitsStr = jsonStr.substr(traitsStart, traitsEnd - traitsStart);
            
            size_t pos = 0;
            while ((pos = traitsStr.find("\"", pos)) != std::string::npos) {
                pos += 1; // Skip opening quote
                size_t end = traitsStr.find("\"", pos);
                if (end != std::string::npos) {
                    rel.traits.push_back(traitsStr.substr(pos, end - pos));
                    pos = end + 1;
                }
            }
        }
        
        // Parse memories array
        size_t memoriesStart = jsonStr.find("\"memories\":[");
        if (memoriesStart != std::string::npos) {
            memoriesStart += 11; // Skip "memories":[
            size_t memoriesEnd = jsonStr.find("]", memoriesStart);
            std::string memoriesStr = jsonStr.substr(memoriesStart, memoriesEnd - memoriesStart);
            
            size_t pos = 0;
            while ((pos = memoriesStr.find("\"", pos)) != std::string::npos) {
                pos += 1; // Skip opening quote
                size_t end = memoriesStr.find("\"", pos);
                if (end != std::string::npos) {
                    rel.memories.push_back(memoriesStr.substr(pos, end - pos));
                    pos = end + 1;
                }
            }
        }
        
        // Update relationship type based on loaded data
        rel.UpdateRelationshipType();
        
    } catch (const std::exception& e) {
        std::cerr << "Error deserializing relationship: " << e.what() << std::endl;
    }
    
    return rel;
}

inline std::string RelationshipSupabase::SerializeChild(const Child& child) {
    std::ostringstream json;
    json << "{";
    json << "\"name\":\"" << child.name << "\",";
    json << "\"gender\":\"" << child.gender << "\",";
    json << "\"birth_year\":" << child.birthYear << ",";
    json << "\"relationship_level\":" << child.relationshipLevel << ",";
    
    // Serialize inherited traits
    json << "\"inherited_traits\":[";
    for (size_t i = 0; i < child.inheritedTraits.size(); ++i) {
        json << "\"" << child.inheritedTraits[i] << "\"";
        if (i < child.inheritedTraits.size() - 1) json << ",";
    }
    json << "]";
    
    json << "}";
    return json.str();
}

inline Child RelationshipSupabase::DeserializeChild(const std::string& jsonStr) {
    Child child;
    
    try {
        // Extract name
        size_t namePos = jsonStr.find("\"name\":");
        if (namePos != std::string::npos) {
            size_t start = jsonStr.find("\"", namePos + 7) + 1;
            size_t end = jsonStr.find("\"", start);
            child.name = jsonStr.substr(start, end - start);
        }
        
        // Extract gender
        size_t genderPos = jsonStr.find("\"gender\":");
        if (genderPos != std::string::npos) {
            size_t start = jsonStr.find("\"", genderPos + 9) + 1;
            size_t end = jsonStr.find("\"", start);
            child.gender = jsonStr.substr(start, end - start);
        }
        
        // Extract birth year
        size_t birthPos = jsonStr.find("\"birth_year\":");
        if (birthPos != std::string::npos) {
            size_t start = birthPos + 13;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            child.birthYear = std::stoi(jsonStr.substr(start, end - start));
        }
        
        // Extract relationship level
        size_t relPos = jsonStr.find("\"relationship_level\":");
        if (relPos != std::string::npos) {
            size_t start = relPos + 20;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            child.relationshipLevel = std::stoi(jsonStr.substr(start, end - start));
        }
        
        // Parse inherited traits
        size_t traitsStart = jsonStr.find("\"inherited_traits\":[");
        if (traitsStart != std::string::npos) {
            traitsStart += 18; // Skip "inherited_traits":[
            size_t traitsEnd = jsonStr.find("]", traitsStart);
            std::string traitsStr = jsonStr.substr(traitsStart, traitsEnd - traitsStart);
            
            size_t pos = 0;
            while ((pos = traitsStr.find("\"", pos)) != std::string::npos) {
                pos += 1; // Skip opening quote
                size_t end = traitsStr.find("\"", pos);
                if (end != std::string::npos) {
                    child.inheritedTraits.push_back(traitsStr.substr(pos, end - pos));
                    pos = end + 1;
                }
            }
        }
        
    } catch (const std::exception& e) {
        std::cerr << "Error deserializing child: " << e.what() << std::endl;
    }
    
    return child;
}

inline std::string RelationshipSupabase::SerializeRelationshipEvent(const RelationshipEvent& event) {
    std::ostringstream json;
    json << "{";
    json << "\"name\":\"" << event.name << "\",";
    json << "\"description\":\"" << event.description << "\",";
    json << "\"is_active\":" << (event.isActive ? "true" : "false") << ",";
    
    // Serialize choices
    json << "\"choices\":[";
    for (size_t i = 0; i < event.choices.size(); ++i) {
        json << "{";
        json << "\"text\":\"" << event.choices[i].text << "\",";
        json << "\"consequence\":\"" << event.choices[i].consequence << "\"";
        json << "}";
        if (i < event.choices.size() - 1) json << ",";
    }
    json << "]";
    
    json << "}";
    return json.str();
}

inline RelationshipEvent RelationshipSupabase::DeserializeRelationshipEvent(const std::string& jsonStr) {
    RelationshipEvent event;
    
    try {
        // Extract name
        size_t namePos = jsonStr.find("\"name\":");
        if (namePos != std::string::npos) {
            size_t start = jsonStr.find("\"", namePos + 7) + 1;
            size_t end = jsonStr.find("\"", start);
            event.name = jsonStr.substr(start, end - start);
        }
        
        // Extract description
        size_t descPos = jsonStr.find("\"description\":");
        if (descPos != std::string::npos) {
            size_t start = jsonStr.find("\"", descPos + 14) + 1;
            size_t end = jsonStr.find("\"", start);
            event.description = jsonStr.substr(start, end - start);
        }
        
        // Extract is_active
        size_t activePos = jsonStr.find("\"is_active\":");
        if (activePos != std::string::npos) {
            size_t start = activePos + 12;
            size_t end = jsonStr.find(",", start);
            if (end == std::string::npos) end = jsonStr.find("}", start);
            std::string value = jsonStr.substr(start, end - start);
            event.isActive = (value == "true");
        }
        
        // Note: Choices with lambda functions cannot be easily serialized
        // In a real implementation, you'd need to store choice identifiers
        // and reconstruct the lambda functions on load
        
    } catch (const std::exception& e) {
        std::cerr << "Error deserializing relationship event: " << e.what() << std::endl;
    }
    
    return event;
}
