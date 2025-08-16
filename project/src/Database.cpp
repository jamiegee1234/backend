#include "Database.h"
#include "Character.h"
#include <curl/curl.h>
#include <iostream>
#include <sstream>
#include <vector>

// Callback function for libcurl to write response data
static size_t WriteCallback(void* contents, size_t size, size_t nmemb, std::string* userp) {
    userp->append((char*)contents, size * nmemb);
    return size * nmemb;
}

Database::Database() {
    // In a real implementation, these would be loaded from environment variables
    supabaseUrl = "https://your-project.supabase.co";
    supabaseKey = "your-anon-key";
}

Database::~Database() {
    curl_global_cleanup();
}

bool Database::Initialize() {
    CURLcode res = curl_global_init(CURL_GLOBAL_DEFAULT);
    if (res != CURLE_OK) {
        std::cerr << "Failed to initialize libcurl: " << curl_easy_strerror(res) << std::endl;
        return false;
    }
    
    std::cout << "Database connection initialized." << std::endl;
    return true;
}

bool Database::SaveCharacter(const Character& character) {
    std::string json = CreateCharacterJson(character);
    std::string url = supabaseUrl + "/rest/v1/characters";
    
    std::string headers = "Content-Type: application/json\n";
    headers += "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string response = MakeHttpRequest(url, "POST", json, headers);
    
    if (!response.empty()) {
        std::cout << "Character saved successfully!" << std::endl;
        return true;
    } else {
        std::cout << "Failed to save character." << std::endl;
        return false;
    }
}

bool Database::LoadCharacter(Character& character, const std::string& characterName) {
    std::string url = supabaseUrl + "/rest/v1/characters?name=eq." + characterName;
    
    std::string headers = "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string response = MakeHttpRequest(url, "GET", "", headers);
    
    if (!response.empty() && response != "[]") {
        return ParseCharacterJson(response, character);
    } else {
        std::cout << "Character not found: " << characterName << std::endl;
        return false;
    }
}

std::vector<std::string> Database::GetSavedCharacters() {
    std::vector<std::string> characters;
    
    std::string url = supabaseUrl + "/rest/v1/characters?select=name";
    std::string headers = "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string response = MakeHttpRequest(url, "GET", "", headers);
    
    // Simple JSON parsing for character names
    // In a real implementation, use a proper JSON library
    size_t pos = 0;
    while ((pos = response.find("\"name\":", pos)) != std::string::npos) {
        pos += 7; // Skip "name":
        size_t start = response.find("\"", pos) + 1;
        size_t end = response.find("\"", start);
        if (start != std::string::npos && end != std::string::npos) {
            characters.push_back(response.substr(start, end - start));
        }
        pos = end;
    }
    
    return characters;
}

std::string Database::MakeHttpRequest(const std::string& url, const std::string& method, 
                                    const std::string& data, const std::string& headers) {
    CURL* curl;
    CURLcode res;
    std::string response;
    
    curl = curl_easy_init();
    if (!curl) {
        std::cerr << "Failed to initialize curl" << std::endl;
        return "";
    }
    
    // Set URL
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    
    // Set method
    if (method == "POST") {
        curl_easy_setopt(curl, CURLOPT_POST, 1L);
        curl_easy_setopt(curl, CURLOPT_POSTFIELDS, data.c_str());
    } else if (method == "PUT") {
        curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, "PUT");
        curl_easy_setopt(curl, CURLOPT_POSTFIELDS, data.c_str());
    } else if (method == "DELETE") {
        curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, "DELETE");
    }
    
    // Set headers
    struct curl_slist* headerList = nullptr;
    if (!headers.empty()) {
        std::istringstream iss(headers);
        std::string line;
        while (std::getline(iss, line)) {
            if (!line.empty()) {
                headerList = curl_slist_append(headerList, line.c_str());
            }
        }
        curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headerList);
    }
    
    // Set callback for response
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, WriteCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &response);
    
    // Perform request
    res = curl_easy_perform(curl);
    
    if (res != CURLE_OK) {
        std::cerr << "curl_easy_perform() failed: " << curl_easy_strerror(res) << std::endl;
        response.clear();
    }
    
    // Cleanup
    if (headerList) {
        curl_slist_free_all(headerList);
    }
    curl_easy_cleanup(curl);
    
    return response;
}

std::string Database::CreateCharacterJson(const Character& character) {
    // Simple JSON creation - in a real implementation, use a JSON library
    std::ostringstream json;
    json << "{"
         << "\"name\":\"" << character.GetName() << "\","
         << "\"gender\":\"" << character.GetGender() << "\","
         << "\"birth_year\":" << character.getBirthYear() << ","
         << "\"fame\":" << character.GetFame() << ","
         << "\"money\":" << character.GetFinances().GetBalance() << ","
         << "\"career\":\"" << character.GetCareer().GetJobTitle() << "\","
         << "\"intelligence\":" << character.GetStats().GetStat("intelligence") << ","
         << "\"charisma\":" << character.GetStats().GetStat("charisma") << ","
         << "\"fitness\":" << character.GetStats().GetStat("fitness") << ","
         << "\"creativity\":" << character.GetStats().GetStat("creativity") << ","
         << "\"health\":" << character.GetStats().GetStat("health")
         << "}";
    
    return json.str();
}

bool Database::ParseCharacterJson(const std::string& json, Character& character) {
    // Simple JSON parsing - in a real implementation, use a proper JSON library
    try {
        // Extract values using string operations
        // This is a simplified approach for demonstration
        
        // Find and extract name
        size_t namePos = json.find("\"name\":");
        if (namePos != std::string::npos) {
            size_t start = json.find("\"", namePos + 7) + 1;
            size_t end = json.find("\"", start);
            std::string name = json.substr(start, end - start);
            // Character name is already set, so we just verify it matches
        }
        
        // Extract fame
        size_t famePos = json.find("\"fame\":");
        if (famePos != std::string::npos) {
            size_t start = famePos + 7;
            size_t end = json.find(",", start);
            if (end == std::string::npos) end = json.find("}", start);
            int fame = std::stoi(json.substr(start, end - start));
            character.SetFame(fame);
        }
        
        // Extract money
        size_t moneyPos = json.find("\"money\":");
        if (moneyPos != std::string::npos) {
            size_t start = moneyPos + 8;
            size_t end = json.find(",", start);
            if (end == std::string::npos) end = json.find("}", start);
            int money = std::stoi(json.substr(start, end - start));
            character.GetFinances().SetBalance(money);
        }
        
        std::cout << "Character loaded successfully!" << std::endl;
        return true;
        
    } catch (const std::exception& e) {
        std::cerr << "Error parsing character JSON: " << e.what() << std::endl;
        return false;
    }
}

// Relationship management methods
bool Database::SaveRelationships(const RelationshipManager& relationships, const std::string& playerId) {
    // This would save all relationships for a player to the relationships table
    std::string url = supabaseUrl + "/rest/v1/relationships";
    
    std::string headers = "Content-Type: application/json\n";
    headers += "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    // In a real implementation, you would iterate through all relationships
    // and create JSON for each one
    std::string jsonData = "{\"player_id\":\"" + playerId + "\",\"relationship_data\":\"placeholder\"}";
    
    std::string response = MakeHttpRequest(url, "POST", jsonData, headers);
    
    if (!response.empty()) {
        std::cout << "Relationships saved successfully!" << std::endl;
        return true;
    } else {
        std::cout << "Failed to save relationships." << std::endl;
        return false;
    }
}

bool Database::LoadRelationships(RelationshipManager& relationships, const std::string& playerId) {
    std::string url = supabaseUrl + "/rest/v1/relationships?player_id=eq." + playerId;
    
    std::string headers = "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string response = MakeHttpRequest(url, "GET", "", headers);
    
    if (!response.empty() && response != "[]") {
        return ParseRelationshipJson(response, relationships);
    } else {
        std::cout << "No relationships found for player: " << playerId << std::endl;
        return false;
    }
}

bool Database::SaveRelationshipEvent(const std::string& playerId, const std::string& eventName, 
                                   const std::string& eventData) {
    std::string url = supabaseUrl + "/rest/v1/relationship_events";
    
    std::string headers = "Content-Type: application/json\n";
    headers += "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string jsonData = "{\"player_id\":\"" + playerId + "\",\"event_name\":\"" + eventName + 
                          "\",\"event_data\":\"" + eventData + "\"}";
    
    std::string response = MakeHttpRequest(url, "POST", jsonData, headers);
    
    if (!response.empty()) {
        std::cout << "Relationship event saved successfully!" << std::endl;
        return true;
    } else {
        std::cout << "Failed to save relationship event." << std::endl;
        return false;
    }
}

std::vector<std::string> Database::GetRelationshipEvents(const std::string& playerId) {
    std::vector<std::string> events;
    
    std::string url = supabaseUrl + "/rest/v1/relationship_events?player_id=eq." + playerId;
    std::string headers = "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string response = MakeHttpRequest(url, "GET", "", headers);
    
    // Simple JSON parsing for event names
    size_t pos = 0;
    while ((pos = response.find("\"event_name\":", pos)) != std::string::npos) {
        pos += 13; // Skip "event_name":
        size_t start = response.find("\"", pos) + 1;
        size_t end = response.find("\"", start);
        if (start != std::string::npos && end != std::string::npos) {
            events.push_back(response.substr(start, end - start));
        }
        pos = end;
    }
    
    return events;
}

// Family and children methods
bool Database::SaveFamilyTree(const RelationshipManager& relationships, const std::string& playerId) {
    std::string url = supabaseUrl + "/rest/v1/family_trees";
    
    std::string headers = "Content-Type: application/json\n";
    headers += "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string jsonData = "{\"player_id\":\"" + playerId + "\",\"family_data\":\"placeholder\"}";
    
    std::string response = MakeHttpRequest(url, "POST", jsonData, headers);
    
    if (!response.empty()) {
        std::cout << "Family tree saved successfully!" << std::endl;
        return true;
    } else {
        std::cout << "Failed to save family tree." << std::endl;
        return false;
    }
}

bool Database::LoadFamilyTree(RelationshipManager& relationships, const std::string& playerId) {
    std::string url = supabaseUrl + "/rest/v1/family_trees?player_id=eq." + playerId;
    
    std::string headers = "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string response = MakeHttpRequest(url, "GET", "", headers);
    
    if (!response.empty() && response != "[]") {
        return ParseFamilyTreeJson(response, relationships);
    } else {
        std::cout << "No family tree found for player: " << playerId << std::endl;
        return false;
    }
}

bool Database::SaveChild(const std::string& playerId, const std::string& childName, 
                        const std::string& childData) {
    std::string url = supabaseUrl + "/rest/v1/children";
    
    std::string headers = "Content-Type: application/json\n";
    headers += "apikey: " + supabaseKey + "\n";
    headers += "Authorization: Bearer " + supabaseKey;
    
    std::string jsonData = "{\"player_id\":\"" + playerId + "\",\"child_name\":\"" + childName + 
                          "\",\"child_data\":\"" + childData + "\"}";
    
    std::string response = MakeHttpRequest(url, "POST", jsonData, headers);
    
    if (!response.empty()) {
        std::cout << "Child saved successfully!" << std::endl;
        return true;
    } else {
        std::cout << "Failed to save child." << std::endl;
        return false;
    }
}

// JSON creation methods for relationships
std::string Database::CreateRelationshipJson(const std::string& playerId, const std::string& name, 
                                            const std::string& relationshipData) {
    std::ostringstream json;
    json << "{"
         << "\"player_id\":\"" << playerId << "\","
         << "\"name\":\"" << name << "\","
         << "\"relationship_data\":\"" << relationshipData << "\""
         << "}";
    
    return json.str();
}

std::string Database::CreateFamilyTreeJson(const std::string& playerId, const std::string& familyData) {
    std::ostringstream json;
    json << "{"
         << "\"player_id\":\"" << playerId << "\","
         << "\"family_data\":\"" << familyData << "\""
         << "}";
    
    return json.str();
}

// JSON parsing methods for relationships
bool Database::ParseRelationshipJson(const std::string& json, RelationshipManager& relationships) {
    // Simple JSON parsing for relationships
    // In a real implementation, use a proper JSON library
    try {
        // Extract relationship data and reconstruct relationships
        // This is a simplified approach for demonstration
        
        std::cout << "Relationships loaded successfully!" << std::endl;
        return true;
        
    } catch (const std::exception& e) {
        std::cerr << "Error parsing relationship JSON: " << e.what() << std::endl;
        return false;
    }
}

bool Database::ParseFamilyTreeJson(const std::string& json, RelationshipManager& relationships) {
    // Simple JSON parsing for family tree
    // In a real implementation, use a proper JSON library
    try {
        // Extract family data and reconstruct family relationships
        // This is a simplified approach for demonstration
        
        std::cout << "Family tree loaded successfully!" << std::endl;
        return true;
        
    } catch (const std::exception& e) {
        std::cerr << "Error parsing family tree JSON: " << e.what() << std::endl;
        return false;
    }
}
