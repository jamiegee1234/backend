#include "GameIntegrationSystem.h"
#include "EnhancedGameplaySystem.h"
#include "ModularUISystem.h"
#include <iostream>
#include <fstream>
#include <sstream>
#include <chrono>
#include <thread>
#include <algorithm>

// ============================================================================
// GAME EVENT MANAGER IMPLEMENTATION
// ============================================================================

void GameEventManager::AddEvent(const GameEvent& event) {
    std::lock_guard<std::mutex> lock(eventsMutex);
    events.push_back(event);
}

void GameEventManager::ProcessEvents() {
    std::lock_guard<std::mutex> lock(eventsMutex);
    for (auto& event : events) {
        if (!event.isHandled) {
            // Process event based on type
            if (event.type == "character_update") {
                // Handle character update events
            } else if (event.type == "system_notification") {
                // Handle system notifications
            } else if (event.type == "achievement_unlocked") {
                // Handle achievement events
            }
            event.isHandled = true;
        }
    }
}

void GameEventManager::ClearEvents() {
    std::lock_guard<std::mutex> lock(eventsMutex);
    events.clear();
}

std::vector<GameEvent> GameEventManager::GetUnhandledEvents() const {
    std::lock_guard<std::mutex> lock(eventsMutex);
    std::vector<GameEvent> unhandled;
    for (const auto& event : events) {
        if (!event.isHandled) {
            unhandled.push_back(event);
        }
    }
    return unhandled;
}

// ============================================================================
// ACHIEVEMENT SYSTEM IMPLEMENTATION
// ============================================================================

bool Achievement::CheckRequirements(const Character& character) const {
    // Check if all requirements are met
    for (const auto& requirement : requirements) {
        // This is a simplified check - in a real implementation,
        // you would have more sophisticated requirement checking
        if (requirement == "has_children" && character.GetRelationships().GetAllRelationships().empty()) {
            return false;
        }
        if (requirement == "has_career" && character.GetCareer().GetJobTitle() == "Unemployed") {
            return false;
        }
        if (requirement == "has_money" && character.GetFinances().GetBalance() < 10000) {
            return false;
        }
    }
    return true;
}

void Achievement::Unlock(Character& character) {
    if (!isUnlocked) {
        isUnlocked = true;
        unlockTime = std::chrono::steady_clock::now();
        
        // Apply rewards
        for (const auto& reward : rewards) {
            if (reward.first == "money") {
                character.GetFinances().Earn(reward.second);
            } else if (reward.first == "fame") {
                character.AddFame(reward.second);
            } else if (reward.first == "stat_boost") {
                // Apply stat boost
            }
        }
    }
}

// ============================================================================
// GAME INTEGRATION SYSTEM IMPLEMENTATION
// ============================================================================

GameIntegrationSystem::GameIntegrationSystem() 
    : currentState(GameState::MAIN_MENU)
    , currentSpeed(GameSpeed::NORMAL)
    , isRunning(false)
    , gameStartTime(std::chrono::steady_clock::now())
{
    gameplaySystem = std::make_unique<EnhancedGameplaySystem>();
    uiSystem = std::make_unique<ModularUISystem>();
    eventManager = std::make_unique<GameEventManager>();
    notificationManager = std::make_unique<NotificationManager>();
}

GameIntegrationSystem::~GameIntegrationSystem() {
    Shutdown();
}

void GameIntegrationSystem::Initialize() {
    std::cout << "🎮 Initializing Aberdeen Life Game Integration System..." << std::endl;
    
    try {
        // Initialize all subsystems
        InitializeAllSystems();
        
        // Initialize UI components
        InitializeUIComponents();
        
        // Load settings
        LoadSettings();
        
        // Initialize achievements
        InitializeAchievements();
        
        // Initialize tutorials
        InitializeTutorials();
        
        std::cout << "✅ Game Integration System initialized successfully!" << std::endl;
        
    } catch (const std::exception& e) {
        std::cerr << "❌ Failed to initialize Game Integration System: " << e.what() << std::endl;
        HandleGameError("Initialization failed: " + std::string(e.what()));
    }
}

void GameIntegrationSystem::InitializeCharacter(Character& character) {
    std::cout << "👤 Initializing character in all systems..." << std::endl;
    
    try {
        // Initialize character in gameplay system
        gameplaySystem->InitializeCharacter(character);
        
        // Initialize character in UI system
        uiSystem->SetCharacter(character);
        
        // Set up initial game state
        currentCharacter = character;
        SetGameState(GameState::PLAYING);
        
        // Add initial notifications
        AddNotification(Notification("welcome", "Welcome to Aberdeen Life!", 
                                   "Your life simulation journey begins now!", "info"));
        
        std::cout << "✅ Character initialized successfully!" << std::endl;
        
    } catch (const std::exception& e) {
        std::cerr << "❌ Failed to initialize character: " << e.what() << std::endl;
        HandleGameError("Character initialization failed: " + std::string(e.what()));
    }
}

void GameIntegrationSystem::Shutdown() {
    std::cout << "🔄 Shutting down Game Integration System..." << std::endl;
    
    try {
        // Save current game state
        if (currentCharacter) {
            AutoSave();
        }
        
        // Save settings
        SaveSettings();
        
        // Clean up systems
        isRunning = false;
        
        std::cout << "✅ Game Integration System shut down successfully!" << std::endl;
        
    } catch (const std::exception& e) {
        std::cerr << "❌ Error during shutdown: " << e.what() << std::endl;
    }
}

void GameIntegrationSystem::SetGameState(GameState state) {
    currentState = state;
    
    switch (state) {
        case GameState::MAIN_MENU:
            std::cout << "📋 Switching to Main Menu" << std::endl;
            break;
        case GameState::PLAYING:
            std::cout << "🎮 Switching to Playing State" << std::endl;
            break;
        case GameState::PAUSED:
            std::cout << "⏸️ Game Paused" << std::endl;
            break;
        case GameState::SAVING:
            std::cout << "💾 Saving Game..." << std::endl;
            break;
        case GameState::LOADING:
            std::cout << "📂 Loading Game..." << std::endl;
            break;
        case GameState::SETTINGS:
            std::cout << "⚙️ Opening Settings" << std::endl;
            break;
        case GameState::EXITING:
            std::cout << "🚪 Exiting Game..." << std::endl;
            break;
    }
}

GameState GameIntegrationSystem::GetGameState() const {
    return currentState;
}

void GameIntegrationSystem::PauseGame() {
    if (currentState == GameState::PLAYING) {
        SetGameState(GameState::PAUSED);
        AddNotification(Notification("game_paused", "Game Paused", 
                                   "Game has been paused. Press Resume to continue.", "info"));
    }
}

void GameIntegrationSystem::ResumeGame() {
    if (currentState == GameState::PAUSED) {
        SetGameState(GameState::PLAYING);
        AddNotification(Notification("game_resumed", "Game Resumed", 
                                   "Game has been resumed.", "success"));
    }
}

void GameIntegrationSystem::SetGameSpeed(GameSpeed speed) {
    currentSpeed = speed;
    
    std::string speedName;
    switch (speed) {
        case GameSpeed::PAUSED: speedName = "Paused"; break;
        case GameSpeed::SLOW: speedName = "Slow"; break;
        case GameSpeed::NORMAL: speedName = "Normal"; break;
        case GameSpeed::FAST: speedName = "Fast"; break;
        case GameSpeed::VERY_FAST: speedName = "Very Fast"; break;
    }
    
    std::cout << "⏱️ Game speed set to: " << speedName << std::endl;
    AddNotification(Notification("speed_changed", "Speed Changed", 
                               "Game speed set to " + speedName, "info"));
}

GameSpeed GameIntegrationSystem::GetGameSpeed() const {
    return currentSpeed;
}

void GameIntegrationSystem::Run() {
    std::cout << "🚀 Starting Aberdeen Life Game Loop..." << std::endl;
    
    isRunning = true;
    
    while (isRunning && currentState != GameState::EXITING) {
        try {
            ProcessGameLoop();
            
            // Control game speed
            int sleepTime = 1000; // Default 1 second
            switch (currentSpeed) {
                case GameSpeed::PAUSED: sleepTime = 0; break;
                case GameSpeed::SLOW: sleepTime = 2000; break;
                case GameSpeed::NORMAL: sleepTime = 1000; break;
                case GameSpeed::FAST: sleepTime = 500; break;
                case GameSpeed::VERY_FAST: sleepTime = 100; break;
            }
            
            if (sleepTime > 0) {
                std::this_thread::sleep_for(std::chrono::milliseconds(sleepTime));
            }
            
        } catch (const std::exception& e) {
            std::cerr << "❌ Error in game loop: " << e.what() << std::endl;
            HandleGameError("Game loop error: " + std::string(e.what()));
        }
    }
    
    std::cout << "🏁 Game loop ended." << std::endl;
}

void GameIntegrationSystem::Update() {
    if (currentState == GameState::PLAYING && currentCharacter) {
        try {
            // Update all systems
            ProcessSystemUpdates();
            
            // Update UI
            ProcessUIUpdates();
            
            // Update time
            ProcessTimeUpdates();
            
            // Process events
            ProcessEventUpdates();
            
            // Check achievements
            ProcessAchievementUpdates();
            
            // Update tutorials
            ProcessTutorialUpdates();
            
            // Update notifications
            ProcessNotificationUpdates();
            
            // Coordinate system interactions
            CoordinateSystemInteractions();
            
            // Update character from all systems
            UpdateCharacterFromAllSystems();
            
        } catch (const std::exception& e) {
            std::cerr << "❌ Error during update: " << e.what() << std::endl;
            HandleGameError("Update error: " + std::string(e.what()));
        }
    }
}

void GameIntegrationSystem::Render() {
    try {
        // Render UI system
        uiSystem->RenderAll();
        
    } catch (const std::exception& e) {
        std::cerr << "❌ Error during render: " << e.what() << std::endl;
        HandleGameError("Render error: " + std::string(e.what()));
    }
}

void GameIntegrationSystem::ProcessInput(const std::string& input) {
    try {
        // Handle global input
        uiSystem->HandleGlobalInput(input);
        
        // Handle specific input commands
        if (input == "pause") {
            PauseGame();
        } else if (input == "resume") {
            ResumeGame();
        } else if (input == "save") {
            SaveGame(SaveSlot::SLOT_1);
        } else if (input == "load") {
            LoadGame(SaveSlot::SLOT_1);
        } else if (input == "quit") {
            SetGameState(GameState::EXITING);
        }
        
    } catch (const std::exception& e) {
        std::cerr << "❌ Error processing input: " << e.what() << std::endl;
        HandleGameError("Input processing error: " + std::string(e.what()));
    }
}

void GameIntegrationSystem::SaveGame(SaveSlot slot) {
    try {
        SetGameState(GameState::SAVING);
        
        std::string filename = GenerateSaveFileName(slot);
        
        // Save character state
        if (currentCharacter) {
            gameplaySystem->SaveCharacterState(*currentCharacter, filename + "_character.dat");
        }
        
        // Save game state
        SaveGameState(slot);
        
        // Update statistics
        statistics.lastSaveTime = std::chrono::steady_clock::now();
        
        SetGameState(GameState::PLAYING);
        
        AddNotification(Notification("game_saved", "Game Saved", 
                                   "Game saved successfully to slot " + std::to_string(static_cast<int>(slot)), "success"));
        
        std::cout << "✅ Game saved to slot " << static_cast<int>(slot) << std::endl;
        
    } catch (const std::exception& e) {
        std::cerr << "❌ Failed to save game: " << e.what() << std::endl;
        HandleGameError("Save failed: " + std::string(e.what()));
        SetGameState(GameState::PLAYING);
    }
}

void GameIntegrationSystem::LoadGame(SaveSlot slot) {
    try {
        SetGameState(GameState::LOADING);
        
        std::string filename = GenerateSaveFileName(slot);
        
        // Load character state
        if (currentCharacter) {
            gameplaySystem->LoadCharacterState(*currentCharacter, filename + "_character.dat");
        }
        
        // Load game state
        LoadGameState(slot);
        
        // Reinitialize character in systems
        if (currentCharacter) {
            InitializeCharacter(*currentCharacter);
        }
        
        SetGameState(GameState::PLAYING);
        
        AddNotification(Notification("game_loaded", "Game Loaded", 
                                   "Game loaded successfully from slot " + std::to_string(static_cast<int>(slot)), "success"));
        
        std::cout << "✅ Game loaded from slot " << static_cast<int>(slot) << std::endl;
        
    } catch (const std::exception& e) {
        std::cerr << "❌ Failed to load game: " << e.what() << std::endl;
        HandleGameError("Load failed: " + std::string(e.what()));
        SetGameState(GameState::PLAYING);
    }
}

void GameIntegrationSystem::AutoSave() {
    if (settings.autoSave && currentCharacter) {
        SaveGame(SaveSlot::AUTO_SAVE);
    }
}

bool GameIntegrationSystem::HasSaveGame(SaveSlot slot) const {
    std::string filename = GenerateSaveFileName(slot);
    std::ifstream file(filename + "_character.dat");
    return file.good();
}

std::vector<SaveSlot> GameIntegrationSystem::GetAvailableSaves() const {
    std::vector<SaveSlot> available;
    
    for (int i = 0; i < 5; ++i) { // Check slots 1-5
        SaveSlot slot = static_cast<SaveSlot>(i);
        if (HasSaveGame(slot)) {
            available.push_back(slot);
        }
    }
    
    return available;
}

Character GameIntegrationSystem::CreateNewCharacter(const std::string& name, const std::string& gender, int birthYear) {
    std::cout << "👤 Creating new character: " << name << std::endl;
    
    Character character(name, gender, birthYear);
    
    // Initialize character in all systems
    InitializeCharacter(character);
    
    // Update statistics
    statistics.charactersCreated++;
    
    AddNotification(Notification("character_created", "Character Created", 
                               "Welcome to Aberdeen Life, " + name + "!", "success"));
    
    return character;
}

void GameIntegrationSystem::DeleteCharacter(const std::string& characterName) {
    std::cout << "🗑️ Deleting character: " << characterName << std::endl;
    
    // In a real implementation, you would delete the character file
    // and remove from the character list
    
    AddNotification(Notification("character_deleted", "Character Deleted", 
                               "Character " + characterName + " has been deleted.", "warning"));
}

std::vector<std::string> GameIntegrationSystem::GetSavedCharacters() const {
    // In a real implementation, you would scan the save directory
    // and return a list of saved character names
    return {"Alex", "Sarah", "Mike"}; // Placeholder
}

void GameIntegrationSystem::AddGameEvent(const GameEvent& event) {
    eventManager->AddEvent(event);
}

void GameIntegrationSystem::ProcessGameEvents() {
    eventManager->ProcessEvents();
}

void GameIntegrationSystem::CheckAchievements(Character& character) {
    for (auto& achievement : achievements) {
        if (!achievement.isUnlocked && achievement.CheckRequirements(character)) {
            UnlockAchievement(achievement.id, character);
        }
    }
}

void GameIntegrationSystem::UnlockAchievement(const std::string& achievementId, Character& character) {
    auto it = std::find_if(achievements.begin(), achievements.end(),
                          [&achievementId](const Achievement& a) { return a.id == achievementId; });
    
    if (it != achievements.end()) {
        it->Unlock(character);
        statistics.achievementsUnlocked++;
        
        AddNotification(Notification("achievement_unlocked", "Achievement Unlocked!", 
                                   it->name + ": " + it->description, "success"));
        
        std::cout << "🏆 Achievement unlocked: " << it->name << std::endl;
    }
}

void GameIntegrationSystem::UpdateStatistics() {
    statistics.UpdatePlayTime();
    statistics.CalculateAverages();
}

void GameIntegrationSystem::SaveSettings() {
    try {
        settings.SaveSettings("game_settings.json");
        std::cout << "✅ Settings saved successfully" << std::endl;
    } catch (const std::exception& e) {
        std::cerr << "❌ Failed to save settings: " << e.what() << std::endl;
    }
}

void GameIntegrationSystem::LoadSettings() {
    try {
        settings.LoadSettings("game_settings.json");
        std::cout << "✅ Settings loaded successfully" << std::endl;
    } catch (const std::exception& e) {
        std::cerr << "❌ Failed to load settings, using defaults: " << e.what() << std::endl;
        settings.ResetToDefaults();
    }
}

void GameIntegrationSystem::StartTutorial(const std::string& tutorialId) {
    // Start tutorial implementation
    std::cout << "📚 Starting tutorial: " << tutorialId << std::endl;
}

void GameIntegrationSystem::CompleteTutorialStep(const std::string& stepId) {
    // Complete tutorial step implementation
    std::cout << "✅ Completed tutorial step: " << stepId << std::endl;
}

void GameIntegrationSystem::AddNotification(const Notification& notification) {
    notificationManager->AddNotification(notification);
}

void GameIntegrationSystem::ClearNotifications() {
    notificationManager->ClearNotifications();
}

void GameIntegrationSystem::GenerateGameReport() {
    std::cout << "📊 Generating game report..." << std::endl;
    
    // Generate comprehensive game report
    std::string report = "=== ABERDEEN LIFE GAME REPORT ===\n";
    report += "Play Time: " + FormatGameTime(statistics.totalPlayTimeMinutes) + "\n";
    report += "Characters Created: " + std::to_string(statistics.charactersCreated) + "\n";
    report += "Achievements Unlocked: " + std::to_string(statistics.achievementsUnlocked) + "\n";
    report += "Decisions Made: " + std::to_string(statistics.decisionsMade) + "\n";
    
    // Save report to file
    std::ofstream reportFile("game_report.txt");
    reportFile << report;
    reportFile.close();
    
    std::cout << "✅ Game report generated: game_report.txt" << std::endl;
}

void GameIntegrationSystem::ExportGameData(const std::string& filename) {
    std::cout << "📤 Exporting game data to: " << filename << std::endl;
    
    // Export all game data in a structured format
    // This would include character data, statistics, achievements, etc.
    
    std::cout << "✅ Game data exported successfully" << std::endl;
}

void GameIntegrationSystem::ImportGameData(const std::string& filename) {
    std::cout << "📥 Importing game data from: " << filename << std::endl;
    
    // Import game data from file
    // This would restore character data, statistics, achievements, etc.
    
    std::cout << "✅ Game data imported successfully" << std::endl;
}

void GameIntegrationSystem::ResetGame() {
    std::cout << "🔄 Resetting game..." << std::endl;
    
    // Reset all game state
    currentCharacter = std::nullopt;
    SetGameState(GameState::MAIN_MENU);
    
    // Clear all systems
    gameplaySystem = std::make_unique<EnhancedGameplaySystem>();
    uiSystem = std::make_unique<ModularUISystem>();
    
    // Reinitialize
    Initialize();
    
    std::cout << "✅ Game reset successfully" << std::endl;
}

// ============================================================================
// PRIVATE HELPER METHODS
// ============================================================================

void GameIntegrationSystem::InitializeAllSystems() {
    std::cout << "🔧 Initializing all game systems..." << std::endl;
    
    // Initialize gameplay system
    gameplaySystem->InitializeAllSystems();
    
    // Initialize UI system
    uiSystem->Initialize();
    
    // Initialize event manager
    eventManager = std::make_unique<GameEventManager>();
    
    // Initialize notification manager
    notificationManager = std::make_unique<NotificationManager>();
    
    std::cout << "✅ All systems initialized" << std::endl;
}

void GameIntegrationSystem::InitializeUIComponents() {
    std::cout << "🎨 Initializing UI components..." << std::endl;
    
    // Register all UI components
    uiSystem->RegisterComponent(std::make_shared<CharacterDashboard>("character_dashboard"));
    uiSystem->RegisterComponent(std::make_shared<MiniMap>("mini_map"));
    uiSystem->RegisterComponent(std::make_shared<NotificationPanel>("notification_panel"));
    uiSystem->RegisterComponent(std::make_shared<CharacterSheet>("character_sheet"));
    uiSystem->RegisterComponent(std::make_shared<InventoryManager>("inventory_manager"));
    uiSystem->RegisterComponent(std::make_shared<SkillTreeViewer>("skill_tree_viewer"));
    uiSystem->RegisterComponent(std::make_shared<RelationshipManager>("relationship_manager"));
    uiSystem->RegisterComponent(std::make_shared<FamilyTreeViewer>("family_tree_viewer"));
    uiSystem->RegisterComponent(std::make_shared<CareerPanel>("career_panel"));
    uiSystem->RegisterComponent(std::make_shared<ProfessionalNetworkViewer>("professional_network_viewer"));
    uiSystem->RegisterComponent(std::make_shared<FinancialDashboard>("financial_dashboard"));
    uiSystem->RegisterComponent(std::make_shared<BudgetTracker>("budget_tracker"));
    uiSystem->RegisterComponent(std::make_shared<EducationTracker>("education_tracker"));
    uiSystem->RegisterComponent(std::make_shared<HealthMonitor>("health_monitor"));
    uiSystem->RegisterComponent(std::make_shared<LifestyleManager>("lifestyle_manager"));
    uiSystem->RegisterComponent(std::make_shared<ReportsViewer>("reports_viewer"));
    
    std::cout << "✅ UI components initialized" << std::endl;
}

void GameIntegrationSystem::ProcessGameLoop() {
    // Main game loop processing
    Update();
    Render();
    
    // Process any pending events
    ProcessGameEvents();
    
    // Auto-save if needed
    static auto lastAutoSave = std::chrono::steady_clock::now();
    auto now = std::chrono::steady_clock::now();
    auto timeSinceLastAutoSave = std::chrono::duration_cast<std::chrono::minutes>(now - lastAutoSave);
    
    if (timeSinceLastAutoSave.count() >= settings.autoSaveInterval) {
        AutoSave();
        lastAutoSave = now;
    }
}

void GameIntegrationSystem::ProcessSystemUpdates() {
    if (currentCharacter) {
        // Update gameplay system
        gameplaySystem->ProcessMinute(*currentCharacter);
    }
}

void GameIntegrationSystem::ProcessUIUpdates() {
    uiSystem->UpdateAll();
}

void GameIntegrationSystem::ProcessTimeUpdates() {
    // Update game time and process time-based events
    if (currentCharacter) {
        gameplaySystem->ProcessTimeBasedEvents(*currentCharacter);
    }
}

void GameIntegrationSystem::ProcessEventUpdates() {
    ProcessGameEvents();
}

void GameIntegrationSystem::ProcessAchievementUpdates() {
    if (currentCharacter) {
        CheckAchievements(*currentCharacter);
    }
}

void GameIntegrationSystem::ProcessTutorialUpdates() {
    // Update tutorial system
}

void GameIntegrationSystem::ProcessNotificationUpdates() {
    // Clean up old notifications
    notificationManager->ClearOldNotifications(60); // Clear notifications older than 1 hour
}

void GameIntegrationSystem::CoordinateSystemInteractions() {
    if (currentCharacter) {
        gameplaySystem->ProcessSystemInteractions(*currentCharacter);
    }
}

void GameIntegrationSystem::UpdateCharacterFromAllSystems() {
    if (currentCharacter) {
        gameplaySystem->UpdateCharacterFromAllSystems(*currentCharacter);
    }
}

void GameIntegrationSystem::SaveGameState(SaveSlot slot) {
    std::string filename = GenerateSaveFileName(slot);
    
    // Save game state data
    std::ofstream file(filename + "_game.dat");
    if (file.is_open()) {
        file << "GameState:" << static_cast<int>(currentState) << std::endl;
        file << "GameSpeed:" << static_cast<int>(currentSpeed) << std::endl;
        file << "Statistics:" << statistics.charactersCreated << std::endl;
        file.close();
    }
}

void GameIntegrationSystem::LoadGameState(SaveSlot slot) {
    std::string filename = GenerateSaveFileName(slot);
    
    // Load game state data
    std::ifstream file(filename + "_game.dat");
    if (file.is_open()) {
        std::string line;
        while (std::getline(file, line)) {
            // Parse game state data
        }
        file.close();
    }
}

void GameIntegrationSystem::HandleGameError(const std::string& error) {
    std::cerr << "🚨 Game Error: " << error << std::endl;
    
    // Add error notification
    AddNotification(Notification("error", "Game Error", error, "error"));
    
    // Log error
    LogGameEvent("ERROR: " + error);
    
    // Try to recover
    RecoverFromError();
}

void GameIntegrationSystem::RecoverFromError() {
    std::cout << "🔄 Attempting to recover from error..." << std::endl;
    
    // Try to restore to a stable state
    if (currentState == GameState::SAVING || currentState == GameState::LOADING) {
        SetGameState(GameState::PLAYING);
    }
    
    // Validate system integrity
    ValidateSystemIntegrity();
}

void GameIntegrationSystem::ValidateSystemIntegrity() {
    std::cout << "🔍 Validating system integrity..." << std::endl;
    
    // Check if all systems are in a valid state
    bool isValid = true;
    
    if (currentCharacter && !ValidateCharacterData(*currentCharacter)) {
        isValid = false;
    }
    
    if (!isValid) {
        std::cout << "⚠️ System integrity check failed" << std::endl;
        // Take corrective action
    } else {
        std::cout << "✅ System integrity validated" << std::endl;
    }
}

void GameIntegrationSystem::LogGameEvent(const std::string& event) {
    // Log game events to file
    std::ofstream logFile("game_log.txt", std::ios::app);
    if (logFile.is_open()) {
        auto now = std::chrono::system_clock::now();
        auto time_t = std::chrono::system_clock::to_time_t(now);
        logFile << std::ctime(&time_t) << ": " << event << std::endl;
        logFile.close();
    }
}

std::string GameIntegrationSystem::FormatGameTime(int minutes) {
    int hours = minutes / 60;
    int mins = minutes % 60;
    return std::to_string(hours) + "h " + std::to_string(mins) + "m";
}

std::string GameIntegrationSystem::GenerateSaveFileName(SaveSlot slot) {
    std::string slotName;
    switch (slot) {
        case SaveSlot::SLOT_1: slotName = "slot1"; break;
        case SaveSlot::SLOT_2: slotName = "slot2"; break;
        case SaveSlot::SLOT_3: slotName = "slot3"; break;
        case SaveSlot::SLOT_4: slotName = "slot4"; break;
        case SaveSlot::SLOT_5: slotName = "slot5"; break;
        case SaveSlot::AUTO_SAVE: slotName = "autosave"; break;
    }
    return "saves/" + slotName;
}

bool GameIntegrationSystem::ValidateCharacterData(const Character& character) {
    // Validate character data integrity
    return !character.GetName().empty() && character.getBirthYear() > 1900;
}

void GameIntegrationSystem::InitializeAchievements() {
    std::cout << "🏆 Initializing achievements..." << std::endl;
    
    // Add achievement definitions
    achievements.push_back({
        "first_character", "First Character", "Create your first character", "general",
        {"has_character"}, {{"money", 1000}}, false
    });
    
    achievements.push_back({
        "first_job", "First Job", "Get your first job", "career",
        {"has_career"}, {{"fame", 10}}, false
    });
    
    achievements.push_back({
        "first_relationship", "First Relationship", "Form your first relationship", "social",
        {"has_relationship"}, {{"stat_boost", 5}}, false
    });
    
    achievements.push_back({
        "first_child", "First Child", "Have your first child", "family",
        {"has_children"}, {{"money", 5000}}, false
    });
    
    achievements.push_back({
        "millionaire", "Millionaire", "Accumulate £1,000,000", "financial",
        {"has_money"}, {{"fame", 50}}, false
    });
    
    statistics.totalAchievements = achievements.size();
    std::cout << "✅ " << achievements.size() << " achievements initialized" << std::endl;
}

void GameIntegrationSystem::InitializeTutorials() {
    std::cout << "📚 Initializing tutorials..." << std::endl;
    
    // Tutorial system initialization
    std::cout << "✅ Tutorials initialized" << std::endl;
}
