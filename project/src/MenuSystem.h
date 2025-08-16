#pragma once
#include <string>
#include <vector>
#include <functional>
#include <memory>

class Character;
class Database;

class MenuSystem {
public:
    MenuSystem();
    ~MenuSystem() = default;
    
    void Run();
    
private:
    std::unique_ptr<Database> database;
    std::unique_ptr<Character> currentCharacter;
    
    // Menu functions
    void ShowMainMenu();
    void ShowCharacterCreationMenu();
    void ShowGameplayMenu();
    void ShowDailyPlannerMenu();
    void ShowCareerMenu();
    void ShowLoadGameMenu();
    void ShowSaveGameMenu();
    
    // Utility functions
    int GetUserChoice(int minChoice, int maxChoice);
    std::string GetUserInput(const std::string& prompt);
    void PauseForUser();
    void ClearScreen();
    
    // Character creation
    std::unique_ptr<Character> CreateNewCharacter();
    
    // Game simulation
    void SimulateDay();
    void RunDailyPlanner();
    
    // Career-specific menus
    void ShowActorCareerMenu();
    void ShowSingerCareerMenu();
    void ShowSportsCareerMenu();
    void ShowWriterCareerMenu();
};
