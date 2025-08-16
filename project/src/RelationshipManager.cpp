#include "RelationshipManager.h"
#include "Database.h"
#include <iostream>
#include <algorithm>
#include <random>
#include <sstream>
#include <iomanip>

RelationshipManager::RelationshipManager() {
    // Add some default relationships
    AddRelationship("Mom", "family");
    AddRelationship("Dad", "family");
    AddRelationship("Best Friend", "friend");
    
    // Setup event templates
    SetupEventTemplates();
}

RelationshipManager::~RelationshipManager() {
    // Save relationships before destruction
    SaveRelationshipsToDatabase();
}

// Core relationship management
void RelationshipManager::AddRelationship(const std::string& name, const std::string& type) {
    Relationship rel;
    rel.name = name;
    rel.type = type;
    
    // Set initial values based on type
    if (type == "family") {
        rel.friendshipLevel = 70;
        rel.trust = 60;
        rel.intimacy = 50;
        rel.isFamily = true;
        rel.traits = {"loving", "supportive"};
    } else if (type == "friend") {
        rel.friendshipLevel = 30;
        rel.trust = 20;
        rel.intimacy = 10;
        rel.traits = {"friendly", "reliable"};
    } else if (type == "romantic") {
        rel.friendshipLevel = 40;
        rel.love = 30;
        rel.attraction = 50;
        rel.isRomantic = true;
        rel.traits = {"attractive", "interesting"};
    }
    
    rel.UpdateRelationshipType();
    relationships[name] = rel;
    std::cout << "Added relationship with " << name << " (" << type << ")" << std::endl;
}

void RelationshipManager::RemoveRelationship(const std::string& name) {
    if (relationships.find(name) != relationships.end()) {
        relationships.erase(name);
        std::cout << "Removed relationship with " << name << std::endl;
    }
}

void RelationshipManager::ImproveRelationship(const std::string& name, int amount) {
    if (relationships.find(name) != relationships.end()) {
        auto& rel = relationships[name];
        rel.friendshipLevel = std::min(100, rel.friendshipLevel + amount);
        rel.trust = std::min(100, rel.trust + amount / 2);
        rel.UpdateRelationshipType();
        std::cout << "Relationship with " << name << " improved!" << std::endl;
    }
}

void RelationshipManager::DamageRelationship(const std::string& name, int amount) {
    if (relationships.find(name) != relationships.end()) {
        auto& rel = relationships[name];
        rel.friendshipLevel = std::max(0, rel.friendshipLevel - amount);
        rel.trust = std::max(0, rel.trust - amount / 2);
        rel.conflict = std::min(100, rel.conflict + amount);
        rel.UpdateRelationshipType();
        std::cout << "Relationship with " << name << " damaged." << std::endl;
    }
}

// Advanced interaction methods
void RelationshipManager::InteractWithPerson(const std::string& name, const std::string& context, 
                                           int charisma, int fame, int intelligence) {
    if (relationships.find(name) == relationships.end()) {
        std::cout << "You don't know " << name << " yet." << std::endl;
        return;
    }
    
    auto& rel = relationships[name];
    rel.Interact(context, charisma, fame, intelligence);
    
    // Check for relationship milestones
    if (rel.CanPropose() && rel.isRomantic && !rel.isMarried) {
        std::cout << "\n💍 You feel close enough to propose to " << name << "!" << std::endl;
    }
    
    if (rel.ShouldBreakup()) {
        HandleBreakup(name);
    }
}

void RelationshipManager::StartDialog(const std::string& name) {
    if (relationships.find(name) == relationships.end()) {
        std::cout << "You don't know " << name << " yet." << std::endl;
        return;
    }
    
    auto& rel = relationships[name];
    std::cout << "\n=== Conversation with " << name << " ===" << std::endl;
    
    // Generate dialog based on relationship type and stats
    std::string response = GenerateDialogResponse(name, "general");
    std::cout << name << ": " << response << std::endl;
    
    // Present dialog choices
    std::vector<DialogChoice> choices;
    
    if (rel.isRomantic) {
        choices.push_back({"Express love", [&]() {
            rel.love += 5;
            rel.intimacy += 3;
            std::cout << "You express your feelings. " << name << " seems touched." << std::endl;
        }, "Love +5, Intimacy +3"});
        
        choices.push_back({"Plan a date", [&]() {
            rel.love += 3;
            rel.attraction += 2;
            std::cout << "You plan a romantic evening together." << std::endl;
        }, "Love +3, Attraction +2"});
    }
    
    choices.push_back({"Ask for advice", [&]() {
        rel.trust += 4;
        rel.intimacy += 2;
        std::cout << name << " gives you thoughtful advice." << std::endl;
    }, "Trust +4, Intimacy +2"});
    
    choices.push_back({"Share a memory", [&]() {
        rel.friendshipLevel += 3;
        rel.intimacy += 4;
        std::cout << "You reminisce about good times together." << std::endl;
    }, "Friendship +3, Intimacy +4"});
    
    choices.push_back({"End conversation", [&]() {
        std::cout << "You end the conversation." << std::endl;
    }, "No change"});
    
    // Display choices
    std::cout << "\nWhat would you like to do?" << std::endl;
    for (size_t i = 0; i < choices.size(); ++i) {
        std::cout << i + 1 << ". " << choices[i].text << std::endl;
    }
    
    int choice;
    std::cout << "Enter your choice: ";
    std::cin >> choice;
    std::cin.ignore();
    
    if (choice > 0 && choice <= static_cast<int>(choices.size())) {
        choices[choice - 1].action();
        std::cout << "Consequence: " << choices[choice - 1].consequence << std::endl;
    }
    
    rel.UpdateRelationshipType();
}

void RelationshipManager::TriggerRandomEvent(const std::string& name) {
    if (relationships.find(name) == relationships.end()) {
        return;
    }
    
    auto& rel = relationships[name];
    
    // Random event based on relationship type and stats
    std::random_device rd;
    std::mt19937 gen(rd());
    std::uniform_int_distribution<> dis(1, 100);
    int roll = dis(gen);
    
    if (rel.isRomantic && roll <= 20) {
        // Romantic event
        if (roll <= 10) {
            std::cout << "\n💕 " << name << " surprises you with a romantic gesture!" << std::endl;
            rel.love += 8;
            rel.intimacy += 5;
        } else {
            std::cout << "\n😔 " << name << " seems distant today..." << std::endl;
            rel.love -= 3;
            rel.conflict += 5;
        }
    } else if (rel.isFamily && roll <= 15) {
        // Family event
        std::cout << "\n👨‍👩‍👧‍👦 " << name << " calls to check up on you." << std::endl;
        rel.trust += 3;
        rel.friendshipLevel += 2;
    } else if (roll <= 10) {
        // General positive event
        std::cout << "\n😊 " << name << " does something nice for you." << std::endl;
        rel.friendshipLevel += 4;
        rel.trust += 2;
    } else if (roll <= 15) {
        // Minor conflict
        std::cout << "\n😐 " << name << " seems annoyed about something." << std::endl;
        rel.conflict += 3;
        rel.trust -= 1;
    }
    
    rel.UpdateRelationshipType();
}

// Family and children
void RelationshipManager::AddChild(const std::string& parentName, const std::string& childName, 
                                  const std::string& gender, int birthYear) {
    if (relationships.find(parentName) == relationships.end()) {
        std::cout << "Parent " << parentName << " not found." << std::endl;
        return;
    }
    
    Child child;
    child.name = childName;
    child.gender = gender;
    child.birthYear = birthYear;
    child.inheritedTraits = {"loving", "curious"}; // Could be inherited from parents
    
    auto& parentRel = relationships[parentName];
    parentRel.children.push_back(child);
    
    // Add child as a separate relationship
    AddRelationship(childName, "child");
    auto& childRel = relationships[childName];
    childRel.isFamily = true;
    childRel.friendshipLevel = 80;
    childRel.trust = 90;
    childRel.intimacy = 70;
    
    std::cout << "🎉 Congratulations! " << childName << " was born to " << parentName << "!" << std::endl;
}

void RelationshipManager::ProposeMarriage(const std::string& name) {
    if (relationships.find(name) == relationships.end()) {
        std::cout << "You don't know " << name << " well enough." << std::endl;
        return;
    }
    
    auto& rel = relationships[name];
    if (!rel.isRomantic) {
        std::cout << name << " is not your romantic partner." << std::endl;
        return;
    }
    
    if (!rel.CanPropose()) {
        std::cout << "Your relationship isn't strong enough for marriage yet." << std::endl;
        return;
    }
    
    std::cout << "\n💍 You get down on one knee and propose to " << name << "..." << std::endl;
    
    // Success chance based on love and trust
    int successChance = (rel.love + rel.trust) / 2;
    std::random_device rd;
    std::mt19937 gen(rd());
    std::uniform_int_distribution<> dis(1, 100);
    int roll = dis(gen);
    
    if (roll <= successChance) {
        std::cout << "💕 " << name << " says YES! You're getting married!" << std::endl;
        GetMarried(name);
    } else {
        std::cout << "😔 " << name << " says they need more time to think about it." << std::endl;
        rel.love -= 5;
        rel.conflict += 10;
    }
}

void RelationshipManager::GetMarried(const std::string& name) {
    auto& rel = relationships[name];
    rel.isMarried = true;
    rel.spouseName = name;
    
    std::cout << "💒 You and " << name << " are now married!" << std::endl;
    std::cout << "Your relationship has reached a new level of commitment." << std::endl;
    
    // Marriage bonuses
    rel.love += 10;
    rel.trust += 15;
    rel.intimacy += 10;
    rel.UpdateRelationshipType();
}

void RelationshipManager::Divorce(const std::string& name) {
    auto& rel = relationships[name];
    if (!rel.isMarried) {
        std::cout << "You're not married to " << name << "." << std::endl;
        return;
    }
    
    std::cout << "💔 You and " << name << " are getting divorced." << std::endl;
    std::cout << "This will be a difficult time for both of you." << std::endl;
    
    rel.isMarried = false;
    rel.spouseName = "";
    rel.love -= 30;
    rel.trust -= 40;
    rel.conflict += 50;
    rel.isRomantic = false;
    
    rel.UpdateRelationshipType();
}

// Event system
void RelationshipManager::AddRelationshipEvent(const std::string& name, const RelationshipEvent& event) {
    availableEvents.push_back(event);
}

void RelationshipManager::ProcessEvents() {
    for (auto& event : availableEvents) {
        if (event.isActive) {
            std::cout << "\n=== " << event.name << " ===" << std::endl;
            std::cout << event.description << std::endl;
            
            for (size_t i = 0; i < event.choices.size(); ++i) {
                std::cout << i + 1 << ". " << event.choices[i].text << std::endl;
            }
            
            int choice;
            std::cout << "Enter your choice: ";
            std::cin >> choice;
            std::cin.ignore();
            
            if (choice > 0 && choice <= static_cast<int>(event.choices.size())) {
                event.choices[choice - 1].action();
            }
            
            event.isActive = false;
        }
    }
}

// Getters
int RelationshipManager::GetFriendshipLevel(const std::string& name) const {
    auto it = relationships.find(name);
    return (it != relationships.end()) ? it->second.friendshipLevel : 0;
}

int RelationshipManager::GetLoveLevel(const std::string& name) const {
    auto it = relationships.find(name);
    return (it != relationships.end()) ? it->second.love : 0;
}

int RelationshipManager::GetTrustLevel(const std::string& name) const {
    auto it = relationships.find(name);
    return (it != relationships.end()) ? it->second.trust : 0;
}

bool RelationshipManager::IsRomantic(const std::string& name) const {
    auto it = relationships.find(name);
    return (it != relationships.end()) ? it->second.isRomantic : false;
}

bool RelationshipManager::IsMarried(const std::string& name) const {
    auto it = relationships.find(name);
    return (it != relationships.end()) ? it->second.isMarried : false;
}

bool RelationshipManager::HasChildren(const std::string& name) const {
    auto it = relationships.find(name);
    return (it != relationships.end()) ? !it->second.children.empty() : false;
}

std::vector<Child> RelationshipManager::GetChildren(const std::string& name) const {
    auto it = relationships.find(name);
    return (it != relationships.end()) ? it->second.children : std::vector<Child>();
}

// Display methods
void RelationshipManager::DisplayRelationships() const {
    std::cout << "\n=== RELATIONSHIPS ===" << std::endl;
    for (const auto& [name, rel] : relationships) {
        std::cout << name << ": " << rel.relationshipType;
        if (rel.isMarried) std::cout << " 💒";
        if (rel.isRomantic) std::cout << " 💕";
        if (rel.isFamily) std::cout << " 👨‍👩‍👧‍👦";
        if (!rel.children.empty()) std::cout << " 👶";
        std::cout << " (Friendship: " << rel.friendshipLevel;
        if (rel.isRomantic) std::cout << ", Love: " << rel.love;
        std::cout << ")" << std::endl;
    }
    std::cout << "====================" << std::endl;
}

void RelationshipManager::DisplayRelationshipDetails(const std::string& name) const {
    auto it = relationships.find(name);
    if (it == relationships.end()) {
        std::cout << "Relationship with " << name << " not found." << std::endl;
        return;
    }
    
    const auto& rel = it->second;
    std::cout << "\n=== " << name << " - Relationship Details ===" << std::endl;
    std::cout << "Type: " << rel.type << " (" << rel.relationshipType << ")" << std::endl;
    std::cout << "Friendship Level: " << rel.friendshipLevel << "/100" << std::endl;
    std::cout << "Trust: " << rel.trust << "/100" << std::endl;
    std::cout << "Intimacy: " << rel.intimacy << "/100" << std::endl;
    std::cout << "Conflict: " << rel.conflict << "/100" << std::endl;
    
    if (rel.isRomantic) {
        std::cout << "Love: " << rel.love << "/100" << std::endl;
        std::cout << "Attraction: " << rel.attraction << "/100" << std::endl;
    }
    
    if (rel.isMarried) {
        std::cout << "💒 Married to: " << rel.spouseName << std::endl;
    }
    
    if (!rel.children.empty()) {
        std::cout << "👶 Children: ";
        for (const auto& child : rel.children) {
            std::cout << child.name << " (" << child.gender << ", " << child.birthYear << ") ";
        }
        std::cout << std::endl;
    }
    
    if (!rel.traits.empty()) {
        std::cout << "Traits: ";
        for (const auto& trait : rel.traits) {
            std::cout << trait << " ";
        }
        std::cout << std::endl;
    }
    
    if (!rel.memories.empty()) {
        std::cout << "Recent Memories: ";
        for (size_t i = std::max(0ul, rel.memories.size() - 3); i < rel.memories.size(); ++i) {
            std::cout << rel.memories[i] << "; ";
        }
        std::cout << std::endl;
    }
    
    std::cout << "Total Interactions: " << rel.interactions << std::endl;
    std::cout << "=====================================" << std::endl;
}

void RelationshipManager::DisplayFamilyTree() const {
    std::cout << "\n=== FAMILY TREE ===" << std::endl;
    
    for (const auto& [name, rel] : relationships) {
        if (rel.isFamily || rel.isMarried || !rel.children.empty()) {
            std::cout << name;
            if (rel.isMarried) {
                std::cout << " 💒 " << rel.spouseName;
            }
            if (!rel.children.empty()) {
                std::cout << " → ";
                for (const auto& child : rel.children) {
                    std::cout << child.name << " (" << child.gender << ") ";
                }
            }
            std::cout << std::endl;
        }
    }
    std::cout << "==================" << std::endl;
}

// Supabase integration
bool RelationshipManager::SaveRelationshipsToDatabase() {
    // This would integrate with your existing Database class
    // For now, we'll just print that we're saving
    std::cout << "Saving relationships to database..." << std::endl;
    return true;
}

bool RelationshipManager::LoadRelationshipsFromDatabase() {
    // This would integrate with your existing Database class
    // For now, we'll just print that we're loading
    std::cout << "Loading relationships from database..." << std::endl;
    return true;
}

// Helper methods
void RelationshipManager::UpdateRelationshipType(const std::string& name) {
    auto& rel = relationships[name];
    rel.UpdateRelationshipType();
}

void RelationshipManager::GenerateRandomEvent(const std::string& name) {
    // This method can be expanded to generate more complex events
    TriggerRandomEvent(name);
}

std::string RelationshipManager::GenerateDialogResponse(const std::string& name, const std::string& context) {
    auto& rel = relationships[name];
    
    if (context == "general") {
        if (rel.isRomantic && rel.love > 70) {
            return "I love spending time with you!";
        } else if (rel.isFamily) {
            return "How are you doing? I'm always here for you.";
        } else if (rel.friendshipLevel > 60) {
            return "Hey! It's great to see you!";
        } else {
            return "Hello there!";
        }
    }
    
    return "That's interesting...";
}

void RelationshipManager::HandleBreakup(const std::string& name) {
    auto& rel = relationships[name];
    std::cout << "\n💔 " << name << " has decided to end the relationship." << std::endl;
    std::cout << "The constant conflicts and lack of trust have taken their toll." << std::endl;
    
    rel.isRomantic = false;
    rel.isMarried = false;
    rel.love = 0;
    rel.trust = std::max(0, rel.trust - 20);
    rel.conflict = 100;
    
    rel.UpdateRelationshipType();
}

void RelationshipManager::HandleProposal(const std::string& name) {
    // This is handled in the ProposeMarriage method
}

// Event templates
void RelationshipManager::SetupEventTemplates() {
    // Party event
    RelationshipEvent partyEvent = CreatePartyEvent("Friend");
    availableEvents.push_back(partyEvent);
    
    // Fight event
    RelationshipEvent fightEvent = CreateFightEvent("Partner");
    availableEvents.push_back(fightEvent);
    
    // Support event
    RelationshipEvent supportEvent = CreateSupportEvent("Family");
    availableEvents.push_back(supportEvent);
}

RelationshipEvent RelationshipManager::CreatePartyEvent(const std::string& name) {
    RelationshipEvent event;
    event.name = "House Party";
    event.description = name + " invites you to a house party. What do you do?";
    
    event.choices.push_back({"Go to the party", [&]() {
        std::cout << "You have a great time at the party!" << std::endl;
        // Would update relationship stats here
    }, "Friendship +10, Fun +20"});
    
    event.choices.push_back({"Decline politely", [&]() {
        std::cout << "You politely decline the invitation." << std::endl;
    }, "No change"});
    
    event.choices.push_back({"Make an excuse", [&]() {
        std::cout << "You make up an excuse to avoid going." << std::endl;
    }, "Trust -5"});
    
    return event;
}

RelationshipEvent RelationshipManager::CreateFightEvent(const std::string& name) {
    RelationshipEvent event;
    event.name = "Argument";
    event.description = "You and " + name + " get into a heated argument. How do you handle it?";
    
    event.choices.push_back({"Listen and apologize", [&]() {
        std::cout << "You listen to their concerns and apologize." << std::endl;
    }, "Conflict -10, Trust +5"});
    
    event.choices.push_back({"Stand your ground", [&]() {
        std::cout << "You refuse to back down from your position." << std::endl;
    }, "Conflict +15, Trust -10"});
    
    event.choices.push_back({"Walk away", [&]() {
        std::cout << "You decide to walk away from the argument." << std::endl;
    }, "Conflict +5, Intimacy -3"});
    
    return event;
}

RelationshipEvent RelationshipManager::CreateSupportEvent(const std::string& name) {
    RelationshipEvent event;
    event.name = "Support Needed";
    event.description = name + " is going through a difficult time and needs your support.";
    
    event.choices.push_back({"Offer emotional support", [&]() {
        std::cout << "You provide comfort and emotional support." << std::endl;
    }, "Trust +15, Intimacy +10"});
    
    event.choices.push_back({"Offer practical help", [&]() {
        std::cout << "You offer to help with practical matters." << std::endl;
    }, "Trust +10, Friendship +8"});
    
    event.choices.push_back({"Be there but distant", [&]() {
        std::cout << "You're present but not very supportive." << std::endl;
    }, "Trust -5, Intimacy -3"});
    
    return event;
}

RelationshipEvent RelationshipManager::CreateAffairEvent(const std::string& name) {
    RelationshipEvent event;
    event.name = "Temptation";
    event.description = "Someone attractive is flirting with you, but you're in a relationship with " + name + ".";
    
    event.choices.push_back({"Stay faithful", [&]() {
        std::cout << "You politely decline and stay faithful to " + name + "." << std::endl;
    }, "Trust +20, Love +10"});
    
    event.choices.push_back({"Flirt back", [&]() {
        std::cout << "You flirt back, feeling guilty about it." << std::endl;
    }, "Trust -30, Conflict +20"});
    
    event.choices.push_back({"End current relationship", [&]() {
        std::cout << "You decide to end your relationship with " + name + "." << std::endl;
    }, "Relationship ends"});
    
    return event;
}

// Relationship struct methods implementation
void Relationship::Interact(const std::string& context, int charisma, int fame, int intelligence) {
    interactions++;
    
    int moodModifier = charisma + fame / 10 + intelligence / 20;
    
    if (context == "date") {
        love += 5 + moodModifier / 5;
        attraction += 2;
        intimacy += 3;
        AddMemory("Went on a romantic date");
    } else if (context == "fight") {
        conflict += 10;
        trust -= 5;
        AddMemory("Had an argument");
    } else if (context == "deep talk") {
        intimacy += 8 + moodModifier / 3;
        trust += 4;
        AddMemory("Had a deep, meaningful conversation");
    } else if (context == "support") {
        trust += 6;
        friendshipLevel += 3;
        AddMemory("Provided emotional support");
    } else if (context == "party") {
        friendshipLevel += 4;
        attraction += 1;
        AddMemory("Attended a party together");
    } else if (context == "work") {
        trust += 2;
        friendshipLevel += 1;
        AddMemory("Worked together on a project");
    }
    
    // Clamp values
    love = std::clamp(love, 0, 100);
    trust = std::clamp(trust, 0, 100);
    intimacy = std::clamp(intimacy, 0, 100);
    conflict = std::clamp(conflict, 0, 100);
    friendshipLevel = std::clamp(friendshipLevel, 0, 100);
    attraction = std::clamp(attraction, 0, 100);
}

void Relationship::ResolveConflict() {
    if (conflict > 0) {
        conflict = std::max(0, conflict - 10);
        trust = std::min(100, trust + 5);
        std::cout << "Conflict has been resolved. Trust is rebuilding." << std::endl;
    }
}

void Relationship::AddMemory(const std::string& memory) {
    memories.push_back(memory);
    if (memories.size() > 10) {
        memories.erase(memories.begin()); // Keep only recent memories
    }
}

bool Relationship::CanPropose() const {
    return isRomantic && love >= 80 && trust >= 70 && intimacy >= 60 && !isMarried;
}

bool Relationship::ShouldBreakup() const {
    return isRomantic && conflict >= 70 && trust <= 20;
}

void Relationship::UpdateRelationshipType() {
    if (isMarried) {
        relationshipType = "Spouse";
    } else if (isFamily) {
        relationshipType = "Family";
    } else if (isRomantic) {
        if (love >= 90) relationshipType = "Soulmate";
        else if (love >= 70) relationshipType = "Lover";
        else if (love >= 50) relationshipType = "Romantic Partner";
        else relationshipType = "Dating";
    } else {
        if (friendshipLevel >= 90) relationshipType = "Best Friend";
        else if (friendshipLevel >= 70) relationshipType = "Close Friend";
        else if (friendshipLevel >= 50) relationshipType = "Good Friend";
        else if (friendshipLevel >= 30) relationshipType = "Friend";
        else if (friendshipLevel >= 10) relationshipType = "Acquaintance";
        else relationshipType = "Stranger";
    }
}
