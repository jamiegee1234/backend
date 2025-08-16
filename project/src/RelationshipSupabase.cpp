#include "RelationshipSupabase.h"
#include <iostream>
#include <sstream>
#include <algorithm>

// CURL callback function implementation
size_t RelationshipSupabase::WriteCallback(void* contents, size_t size, size_t nmemb, std::string* userp) {
    userp->append((char*)contents, size * nmemb);
    return size * nmemb;
}

// Constructor and destructor
RelationshipSupabase::RelationshipSupabase(const std::string& supabaseUrl, const std::string& supabaseKey)
    : supabaseUrl(supabaseUrl), supabaseKey(supabaseKey), lastError("") {
    
    // Initialize CURL globally if not already done
    static bool curlInitialized = false;
    if (!curlInitialized) {
        CURLcode res = curl_global_init(CURL_GLOBAL_DEFAULT);
        if (res != CURLE_OK) {
            SetError("Failed to initialize libcurl: " + std::string(curl_easy_strerror(res)));
        } else {
            curlInitialized = true;
        }
    }
}

RelationshipSupabase::~RelationshipSupabase() {
    // Note: We don't call curl_global_cleanup() here as other parts of the app might still need CURL
}

// Core upload/download operations
bool RelationshipSupabase::UploadRelationship(const Relationship& rel, const std::string& player_id) {
    try {
        std::string jsonData = SerializeRelationship(rel);
        std::string payload = CreateJsonPayload(player_id, "relationship", jsonData);
        
        std::string response = MakeHttpRequest("/rest/v1/relationships", "POST", payload);
        
        if (!response.empty() && response.find("error") == std::string::npos) {
            std::cout << "Relationship uploaded successfully: " << rel.name << std::endl;
            return true;
        } else {
            SetError("Failed to upload relationship: " + rel.name);
            return false;
        }
    } catch (const std::exception& e) {
        SetError("Exception uploading relationship: " + std::string(e.what()));
        return false;
    }
}

bool RelationshipSupabase::UploadChild(const Child& child, const std::string& player_id, const std::string& parent_name) {
    try {
        std::string jsonData = SerializeChild(child);
        std::string payload = CreateJsonPayload(player_id, "child", jsonData);
        
        // Add parent information to the payload
        size_t insertPos = payload.find_last_of("}");
        payload.insert(insertPos, ",\"parent_name\":\"" + parent_name + "\"");
        
        std::string response = MakeHttpRequest("/rest/v1/children", "POST", payload);
        
        if (!response.empty() && response.find("error") == std::string::npos) {
            std::cout << "Child uploaded successfully: " << child.name << std::endl;
            return true;
        } else {
            SetError("Failed to upload child: " + child.name);
            return false;
        }
    } catch (const std::exception& e) {
        SetError("Exception uploading child: " + std::string(e.what()));
        return false;
    }
}

bool RelationshipSupabase::UploadRelationshipEvent(const RelationshipEvent& event, const std::string& player_id) {
    try {
        std::string jsonData = SerializeRelationshipEvent(event);
        std::string payload = CreateJsonPayload(player_id, "event", jsonData);
        
        std::string response = MakeHttpRequest("/rest/v1/relationship_events", "POST", payload);
        
        if (!response.empty() && response.find("error") == std::string::npos) {
            std::cout << "Relationship event uploaded successfully: " << event.name << std::endl;
            return true;
        } else {
            SetError("Failed to upload relationship event: " + event.name);
            return false;
        }
    } catch (const std::exception& e) {
        SetError("Exception uploading relationship event: " + std::string(e.what()));
        return false;
    }
}

bool RelationshipSupabase::UploadFamilyTree(const std::vector<Child>& children, const std::string& player_id) {
    try {
        std::ostringstream jsonData;
        jsonData << "[";
        for (size_t i = 0; i < children.size(); ++i) {
            jsonData << SerializeChild(children[i]);
            if (i < children.size() - 1) jsonData << ",";
        }
        jsonData << "]";
        
        std::string payload = CreateJsonPayload(player_id, "family_tree", jsonData.str());
        
        std::string response = MakeHttpRequest("/rest/v1/family_trees", "POST", payload);
        
        if (!response.empty() && response.find("error") == std::string::npos) {
            std::cout << "Family tree uploaded successfully with " << children.size() << " children" << std::endl;
            return true;
        } else {
            SetError("Failed to upload family tree");
            return false;
        }
    } catch (const std::exception& e) {
        SetError("Exception uploading family tree: " + std::string(e.what()));
        return false;
    }
}

std::vector<Relationship> RelationshipSupabase::DownloadRelationships(const std::string& player_id) {
    std::vector<Relationship> relationships;
    
    try {
        std::string url = "/rest/v1/relationships?player_id=eq." + player_id;
        std::string response = MakeHttpRequest(url, "GET");
        
        if (!response.empty() && response != "[]") {
            // Parse the response as an array of relationships
            std::string jsonArray = ExtractJsonFromResponse(response);
            
            // Simple parsing of JSON array - in production, use a proper JSON library
            size_t pos = 0;
            while ((pos = jsonArray.find("{", pos)) != std::string::npos) {
                size_t end = jsonArray.find("}", pos);
                if (end != std::string::npos) {
                    std::string relationshipJson = jsonArray.substr(pos, end - pos + 1);
                    Relationship rel = DeserializeRelationship(relationshipJson);
                    relationships.push_back(rel);
                    pos = end + 1;
                } else {
                    break;
                }
            }
            
            std::cout << "Downloaded " << relationships.size() << " relationships" << std::endl;
        } else {
            std::cout << "No relationships found for player: " << player_id << std::endl;
        }
    } catch (const std::exception& e) {
        SetError("Exception downloading relationships: " + std::string(e.what()));
    }
    
    return relationships;
}

std::vector<Child> RelationshipSupabase::DownloadChildren(const std::string& player_id) {
    std::vector<Child> children;
    
    try {
        std::string url = "/rest/v1/children?player_id=eq." + player_id;
        std::string response = MakeHttpRequest(url, "GET");
        
        if (!response.empty() && response != "[]") {
            std::string jsonArray = ExtractJsonFromResponse(response);
            
            size_t pos = 0;
            while ((pos = jsonArray.find("{", pos)) != std::string::npos) {
                size_t end = jsonArray.find("}", pos);
                if (end != std::string::npos) {
                    std::string childJson = jsonArray.substr(pos, end - pos + 1);
                    Child child = DeserializeChild(childJson);
                    children.push_back(child);
                    pos = end + 1;
                } else {
                    break;
                }
            }
            
            std::cout << "Downloaded " << children.size() << " children" << std::endl;
        } else {
            std::cout << "No children found for player: " << player_id << std::endl;
        }
    } catch (const std::exception& e) {
        SetError("Exception downloading children: " + std::string(e.what()));
    }
    
    return children;
}

std::vector<RelationshipEvent> RelationshipSupabase::DownloadRelationshipEvents(const std::string& player_id) {
    std::vector<RelationshipEvent> events;
    
    try {
        std::string url = "/rest/v1/relationship_events?player_id=eq." + player_id;
        std::string response = MakeHttpRequest(url, "GET");
        
        if (!response.empty() && response != "[]") {
            std::string jsonArray = ExtractJsonFromResponse(response);
            
            size_t pos = 0;
            while ((pos = jsonArray.find("{", pos)) != std::string::npos) {
                size_t end = jsonArray.find("}", pos);
                if (end != std::string::npos) {
                    std::string eventJson = jsonArray.substr(pos, end - pos + 1);
                    RelationshipEvent event = DeserializeRelationshipEvent(eventJson);
                    events.push_back(event);
                    pos = end + 1;
                } else {
                    break;
                }
            }
            
            std::cout << "Downloaded " << events.size() << " relationship events" << std::endl;
        } else {
            std::cout << "No relationship events found for player: " << player_id << std::endl;
        }
    } catch (const std::exception& e) {
        SetError("Exception downloading relationship events: " + std::string(e.what()));
    }
    
    return events;
}

std::vector<Child> RelationshipSupabase::DownloadFamilyTree(const std::string& player_id) {
    std::vector<Child> familyTree;
    
    try {
        std::string url = "/rest/v1/family_trees?player_id=eq." + player_id;
        std::string response = MakeHttpRequest(url, "GET");
        
        if (!response.empty() && response != "[]") {
            std::string jsonArray = ExtractJsonFromResponse(response);
            
            // Parse family tree data
            size_t pos = 0;
            while ((pos = jsonArray.find("{", pos)) != std::string::npos) {
                size_t end = jsonArray.find("}", pos);
                if (end != std::string::npos) {
                    std::string childJson = jsonArray.substr(pos, end - pos + 1);
                    Child child = DeserializeChild(childJson);
                    familyTree.push_back(child);
                    pos = end + 1;
                } else {
                    break;
                }
            }
            
            std::cout << "Downloaded family tree with " << familyTree.size() << " members" << std::endl;
        } else {
            std::cout << "No family tree found for player: " << player_id << std::endl;
        }
    } catch (const std::exception& e) {
        SetError("Exception downloading family tree: " + std::string(e.what()));
    }
    
    return familyTree;
}

// Batch operations
bool RelationshipSupabase::UploadAllRelationships(const std::vector<Relationship>& relationships, const std::string& player_id) {
    bool allSuccess = true;
    
    for (const auto& rel : relationships) {
        if (!UploadRelationship(rel, player_id)) {
            allSuccess = false;
        }
    }
    
    if (allSuccess) {
        std::cout << "All relationships uploaded successfully" << std::endl;
    } else {
        std::cout << "Some relationships failed to upload" << std::endl;
    }
    
    return allSuccess;
}

bool RelationshipSupabase::DownloadAllRelationshipData(const std::string& player_id, RelationshipManager& relationshipManager) {
    try {
        // Download relationships
        std::vector<Relationship> relationships = DownloadRelationships(player_id);
        for (const auto& rel : relationships) {
            // Add relationships to the manager
            // Note: This would need to be implemented in RelationshipManager
            // relationshipManager.AddRelationshipFromData(rel);
        }
        
        // Download children
        std::vector<Child> children = DownloadChildren(player_id);
        for (const auto& child : children) {
            // Add children to the manager
            // relationshipManager.AddChildFromData(child);
        }
        
        // Download events
        std::vector<RelationshipEvent> events = DownloadRelationshipEvents(player_id);
        for (const auto& event : events) {
            // Add events to the manager
            // relationshipManager.AddEventFromData(event);
        }
        
        std::cout << "All relationship data downloaded successfully" << std::endl;
        return true;
        
    } catch (const std::exception& e) {
        SetError("Exception downloading all relationship data: " + std::string(e.what()));
        return false;
    }
}

// Utility methods
bool RelationshipSupabase::TestConnection() {
    try {
        std::string response = MakeHttpRequest("/rest/v1/relationships?limit=1", "GET");
        return !response.empty() && response.find("error") == std::string::npos;
    } catch (const std::exception& e) {
        SetError("Connection test failed: " + std::string(e.what()));
        return false;
    }
}

std::string RelationshipSupabase::GetLastError() const {
    return lastError;
}

void RelationshipSupabase::ClearError() {
    lastError = "";
}

// Private helper methods
std::string RelationshipSupabase::MakeHttpRequest(const std::string& endpoint, const std::string& method, 
                                                 const std::string& data) {
    CURL* curl;
    CURLcode res;
    std::string response;
    
    curl = curl_easy_init();
    if (!curl) {
        SetError("Failed to initialize curl");
        return "";
    }
    
    // Set URL
    std::string fullUrl = supabaseUrl + endpoint;
    curl_easy_setopt(curl, CURLOPT_URL, fullUrl.c_str());
    
    // Set method
    if (method == "POST") {
        curl_easy_setopt(curl, CURLOPT_POST, 1L);
        if (!data.empty()) {
            curl_easy_setopt(curl, CURLOPT_POSTFIELDS, data.c_str());
        }
    } else if (method == "PUT") {
        curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, "PUT");
        if (!data.empty()) {
            curl_easy_setopt(curl, CURLOPT_POSTFIELDS, data.c_str());
        }
    } else if (method == "DELETE") {
        curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, "DELETE");
    }
    
    // Set headers
    struct curl_slist* headerList = nullptr;
    headerList = curl_slist_append(headerList, "Content-Type: application/json");
    headerList = curl_slist_append(headerList, ("apikey: " + supabaseKey).c_str());
    headerList = curl_slist_append(headerList, ("Authorization: Bearer " + supabaseKey).c_str());
    curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headerList);
    
    // Set callback for response
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, WriteCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &response);
    
    // Perform request
    res = curl_easy_perform(curl);
    
    if (res != CURLE_OK) {
        SetError("curl_easy_perform() failed: " + std::string(curl_easy_strerror(res)));
        response.clear();
    }
    
    // Cleanup
    if (headerList) {
        curl_slist_free_all(headerList);
    }
    curl_easy_cleanup(curl);
    
    return response;
}

std::string RelationshipSupabase::CreateJsonPayload(const std::string& player_id, const std::string& data_type, 
                                                   const std::string& json_data) {
    std::ostringstream payload;
    payload << "{";
    payload << "\"player_id\":\"" << player_id << "\",";
    payload << "\"data_type\":\"" << data_type << "\",";
    payload << "\"data\":\"" << json_data << "\"";
    payload << "}";
    return payload.str();
}

std::string RelationshipSupabase::ExtractJsonFromResponse(const std::string& response) {
    // Simple extraction - in production, use proper JSON parsing
    size_t start = response.find("[");
    size_t end = response.find_last_of("]");
    
    if (start != std::string::npos && end != std::string::npos) {
        return response.substr(start, end - start + 1);
    }
    
    return response;
}

void RelationshipSupabase::SetError(const std::string& error) {
    lastError = error;
    std::cerr << "RelationshipSupabase Error: " << error << std::endl;
}
