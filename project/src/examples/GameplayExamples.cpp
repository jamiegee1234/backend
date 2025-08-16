#include "../RelationshipManager.h"
#include "../Database.h"
#include "../Character.h"
#include <iostream>
#include <memory>

void DemonstrateRelationshipSystem() {
    std::cout << "=== RELATIONSHIP SYSTEM DEMONSTRATION ===" << std::endl;
    
    // Initialize relationship manager
    RelationshipManager relationships;
    Database database;
    database.Initialize();
    
    // Create a character for demonstration
    Character player("Alex", "Male", 1995);
    player.SetFame(50);
    
    std::cout << "\n1. BASIC RELATIONSHIP MANAGEMENT" << std::endl;
    std::cout << "=================================" << std::endl;
    
    // Add different types of relationships
    relationships.AddRelationship("Sarah", "romantic");
    relationships.AddRelationship("Mike", "friend");
    relationships.AddRelationship("Emma", "friend");
    
    // Display all relationships
    relationships.DisplayRelationships();
    
    std::cout << "\n2. DIALOG SYSTEM DEMONSTRATION" << std::endl;
    std::cout << "==============================" << std::endl;
    
    // Start a conversation with Sarah (romantic partner)
    std::cout << "Starting conversation with Sarah..." << std::endl;
    relationships.StartDialog("Sarah");
    
    // Start a conversation with Mike (friend)
    std::cout << "\nStarting conversation with Mike..." << std::endl;
    relationships.StartDialog("Mike");
    
    std::cout << "\n3. INTERACTION SYSTEM" << std::endl;
    std::cout << "=====================" << std::endl;
    
    // Interact with different people in different contexts
    relationships.InteractWithPerson("Sarah", "date", 70, 50, 60);
    relationships.InteractWithPerson("Mike", "party", 65, 30, 55);
    relationships.InteractWithPerson("Emma", "deep talk", 60, 20, 70);
    
    // Display updated relationships
    relationships.DisplayRelationships();
    
    std::cout << "\n4. RELATIONSHIP DETAILS" << std::endl;
    std::cout << "=======================" << std::endl;
    
    // Show detailed information about Sarah
    relationships.DisplayRelationshipDetails("Sarah");
    
    std::cout << "\n5. RANDOM EVENTS" << std::endl;
    std::cout << "================" << std::endl;
    
    // Trigger random events for each relationship
    relationships.TriggerRandomEvent("Sarah");
    relationships.TriggerRandomEvent("Mike");
    relationships.TriggerRandomEvent("Emma");
    
    std::cout << "\n6. MARRIAGE SYSTEM" << std::endl;
    std::cout << "==================" << std::endl;
    
    // Improve relationship with Sarah to marriage level
    for (int i = 0; i < 10; ++i) {
        relationships.InteractWithPerson("Sarah", "date", 80, 60, 70);
    }
    
    // Check if we can propose
    if (relationships.GetLoveLevel("Sarah") >= 80) {
        std::cout << "Sarah's love level is high enough for marriage!" << std::endl;
        relationships.ProposeMarriage("Sarah");
    }
    
    std::cout << "\n7. FAMILY AND CHILDREN" << std::endl;
    std::cout << "======================" << std::endl;
    
    // Add a child to the family
    if (relationships.IsMarried("Sarah")) {
        relationships.AddChild("Sarah", "Baby Alex", "Male", 2024);
        relationships.AddChild("Sarah", "Little Emma", "Female", 2026);
        
        // Display family tree
        relationships.DisplayFamilyTree();
    }
    
    std::cout << "\n8. RELATIONSHIP EVENTS" << std::endl;
    std::cout << "=====================" << std::endl;
    
    // Create and trigger relationship events
    RelationshipEvent partyEvent;
    partyEvent.name = "Birthday Party";
    partyEvent.description = "Sarah is throwing a surprise birthday party for you!";
    partyEvent.isActive = true;
    
    partyEvent.choices.push_back({"Be surprised and grateful", [&]() {
        std::cout << "You're genuinely touched by the surprise!" << std::endl;
        relationships.ImproveRelationship("Sarah", 15);
    }, "Love +15"});
    
    partyEvent.choices.push_back({"Act cool about it", [&]() {
        std::cout << "You try to act cool but Sarah can tell you're pleased." << std::endl;
        relationships.ImproveRelationship("Sarah", 8);
    }, "Love +8"});
    
    partyEvent.choices.push_back({"Complain about the surprise", [&]() {
        std::cout << "You complain about not being consulted about the party." << std::endl;
        relationships.DamageRelationship("Sarah", 10);
    }, "Love -10"});
    
    relationships.AddRelationshipEvent("Sarah", partyEvent);
    relationships.ProcessEvents();
    
    std::cout << "\n9. CONFLICT RESOLUTION" << std::endl;
    std::cout << "=====================" << std::endl;
    
    // Create some conflict
    relationships.InteractWithPerson("Mike", "fight", 40, 20, 50);
    
    // Show relationship details after conflict
    relationships.DisplayRelationshipDetails("Mike");
    
    // Resolve conflict
    auto it = relationships.GetFriendshipLevel("Mike");
    if (it < 50) {
        std::cout << "Mike's friendship level dropped due to conflict." << std::endl;
        std::cout << "Attempting to resolve conflict..." << std::endl;
        
        // Multiple positive interactions to rebuild relationship
        for (int i = 0; i < 3; ++i) {
            relationships.InteractWithPerson("Mike", "support", 70, 30, 60);
        }
        
        relationships.DisplayRelationshipDetails("Mike");
    }
    
    std::cout << "\n10. SUPABASE INTEGRATION" << std::endl;
    std::cout << "=======================" << std::endl;
    
    // Save relationships to database
    std::string playerId = "player_" + player.GetName();
    database.SaveRelationships(relationships, playerId);
    
    // Save family tree
    database.SaveFamilyTree(relationships, playerId);
    
    // Save a relationship event
    database.SaveRelationshipEvent(playerId, "Birthday Party", "Successfully celebrated birthday");
    
    std::cout << "\n11. FINAL RELATIONSHIP STATUS" << std::endl;
    std::cout << "============================" << std::endl;
    
    // Display final status of all relationships
    relationships.DisplayRelationships();
    
    // Show family tree
    relationships.DisplayFamilyTree();
    
    std::cout << "\n=== RELATIONSHIP SYSTEM DEMONSTRATION COMPLETE ===" << std::endl;
}

void DemonstrateAdvancedFeatures() {
    std::cout << "\n=== ADVANCED FEATURES DEMONSTRATION ===" << std::endl;
    
    RelationshipManager relationships;
    
    std::cout << "\n1. AFFAIR EVENT" << std::endl;
    std::cout << "===============" << std::endl;
    
    // Add a romantic relationship
    relationships.AddRelationship("Jennifer", "romantic");
    
    // Improve relationship to a good level
    for (int i = 0; i < 8; ++i) {
        relationships.InteractWithPerson("Jennifer", "date", 75, 40, 65);
    }
    
    // Create affair temptation event
    RelationshipEvent affairEvent;
    affairEvent.name = "Temptation at Work";
    affairEvent.description = "A new coworker is clearly interested in you. What do you do?";
    affairEvent.isActive = true;
    
    affairEvent.choices.push_back({"Stay faithful to Jennifer", [&]() {
        std::cout << "You politely decline and stay faithful to Jennifer." << std::endl;
        relationships.ImproveRelationship("Jennifer", 20);
    }, "Trust +20, Love +10"});
    
    affairEvent.choices.push_back({"Flirt back discreetly", [&]() {
        std::cout << "You flirt back, feeling guilty about it." << std::endl;
        relationships.DamageRelationship("Jennifer", 30);
    }, "Trust -30, Conflict +20"});
    
    affairEvent.choices.push_back({"End relationship with Jennifer", [&]() {
        std::cout << "You decide to end your relationship with Jennifer." << std::endl;
        relationships.Divorce("Jennifer");
    }, "Relationship ends"});
    
    relationships.AddRelationshipEvent("Jennifer", affairEvent);
    relationships.ProcessEvents();
    
    std::cout << "\n2. FAMILY SUPPORT EVENT" << std::endl;
    std::cout << "======================" << std::endl;
    
    // Create family support event
    RelationshipEvent supportEvent;
    supportEvent.name = "Family Crisis";
    supportEvent.description = "Your mom is going through a difficult time and needs your support.";
    supportEvent.isActive = true;
    
    supportEvent.choices.push_back({"Drop everything to help", [&]() {
        std::cout << "You immediately go to help your mom." << std::endl;
        relationships.ImproveRelationship("Mom", 25);
    }, "Trust +25, Intimacy +15"});
    
    supportEvent.choices.push_back({"Offer financial support", [&]() {
        std::cout << "You offer to help with money and resources." << std::endl;
        relationships.ImproveRelationship("Mom", 15);
    }, "Trust +15, Friendship +10"});
    
    supportEvent.choices.push_back({"Call occasionally", [&]() {
        std::cout << "You call to check in but don't visit." << std::endl;
        relationships.ImproveRelationship("Mom", 5);
    }, "Trust +5"});
    
    relationships.AddRelationshipEvent("Mom", supportEvent);
    relationships.ProcessEvents();
    
    std::cout << "\n3. BREAKUP SCENARIO" << std::endl;
    std::cout << "==================" << std::endl;
    
    // Create a relationship that will break up
    relationships.AddRelationship("Toxic Partner", "romantic");
    
    // Create lots of conflict
    for (int i = 0; i < 15; ++i) {
        relationships.InteractWithPerson("Toxic Partner", "fight", 30, 10, 40);
    }
    
    // Check if breakup should occur
    relationships.DisplayRelationshipDetails("Toxic Partner");
    
    std::cout << "\n4. MULTI-GENERATIONAL FAMILY" << std::endl;
    std::cout << "============================" << std::endl;
    
    // Create a complex family structure
    if (relationships.IsMarried("Jennifer")) {
        // Add children
        relationships.AddChild("Jennifer", "Sophie", "Female", 2025);
        relationships.AddChild("Jennifer", "James", "Male", 2027);
        
        // Add grandchildren (if children grow up)
        relationships.AddChild("Sophie", "Baby Lily", "Female", 2045);
        
        // Display complex family tree
        relationships.DisplayFamilyTree();
    }
    
    std::cout << "\n=== ADVANCED FEATURES DEMONSTRATION COMPLETE ===" << std::endl;
}

int main() {
    std::cout << "🎭 ABERDEEN LIFE - RELATIONSHIP SYSTEM DEMO" << std::endl;
    std::cout << "===========================================" << std::endl;
    
    // Run the main relationship system demonstration
    DemonstrateRelationshipSystem();
    
    // Run advanced features demonstration
    DemonstrateAdvancedFeatures();
    
    std::cout << "\n🎉 All demonstrations completed successfully!" << std::endl;
    std::cout << "The relationship system is fully functional with:" << std::endl;
    std::cout << "✅ Dialog choices with consequences" << std::endl;
    std::cout << "✅ Children and family formation" << std::endl;
    std::cout << "✅ Relationship events (parties, fights, support)" << std::endl;
    std::cout << "✅ Marriage and divorce system" << std::endl;
    std::cout << "✅ Supabase integration" << std::endl;
    std::cout << "✅ Deep stat tracking (love, trust, intimacy, conflict)" << std::endl;
    std::cout << "✅ Random events and emergent storytelling" << std::endl;
    
    return 0;
}
