#include "MenuSystem.h"
#include "Character.h"
#include "Database.h"
#include "careers/ActorCareer.h"
#include "careers/SingerCareer.h"
#include "careers/SportsCareer.h"
#include "careers/WriterCareer.h"
#include <iostream>
#include <limits>
#include <memory>

MenuSystem::MenuSystem() {
    database = std::make_unique<Database>();
    database->Initialize();
}

void MenuSystem::Run() {
    ClearScreen();
    std::cout << "=== WELCOME TO ABERDEEN LIFE ===" << std::endl;
    std::cout << "A Life Simulation Game" << std::endl;
    std::cout << "===============================" << std::endl;
    
    bool running = true;
    while (running) {
        ShowMainMenu();
        int choice = GetUserChoice(1, 4);
        
        switch (choice) {
            case 1: // New Game
                currentCharacter = CreateNewCharacter();
                if (currentCharacter) {
                    ShowGameplayMenu();
                }
                break;
                
            case 2: // Load Game
                ShowLoadGameMenu();
                if (currentCharacter) {
                    ShowGameplayMenu();
                }
                break;
                
            case 3: // Settings
                std::cout << "Settings menu not implemented yet." << std::endl;
                PauseForUser();
                break;
                
            case 4: // Exit
                running = false;
                break;
        }
    }
    
    std::cout << "Thanks for playing Aberdeen Life!" << std::endl;
}

void MenuSystem::ShowMainMenu() {
    ClearScreen();
    std::cout << "\n=== MAIN MENU ===" << std::endl;
    std::cout << "1. New Game" << std::endl;
    std::cout << "2. Load Game" << std::endl;
    std::cout << "3. Settings" << std::endl;
    std::cout << "4. Exit" << std::endl;
    std::cout << "=================" << std::endl;
    std::cout << "Choose an option: ";
}

void MenuSystem::ShowCharacterCreationMenu() {
    ClearScreen();
    std::cout << "\n=== CHARACTER CREATION ===" << std::endl;
}

void MenuSystem::ShowGameplayMenu() {
    if (!currentCharacter) return;
    
    bool inGame = true;
    while (inGame) {
        ClearScreen();
        currentCharacter->DisplayStatus();
        
        std::cout << "\n=== GAME MENU ===" << std::endl;
        std::cout << "1. Daily Planner" << std::endl;
        std::cout << "2. Career Activities" << std::endl;
        std::cout << "3. Simulate Day" << std::endl;
        std::cout << "4. View Stats" << std::endl;
        std::cout << "5. Save Game" << std::endl;
        std::cout << "6. Return to Main Menu" << std::endl;
        std::cout << "=================" << std::endl;
        
        int choice = GetUserChoice(1, 6);
        
        switch (choice) {
            case 1:
                ShowDailyPlannerMenu();
                break;
            case 2:
                ShowCareerMenu();
                break;
            case 3:
                SimulateDay();
                break;
            case 4:
                currentCharacter->DisplayStatus();
                PauseForUser();
                break;
            case 5:
                ShowSaveGameMenu();
                break;
            case 6:
                inGame = false;
                break;
        }
    }
}

void MenuSystem::ShowDailyPlannerMenu() {
    if (!currentCharacter) return;
    
    bool inPlanner = true;
    while (inPlanner) {
        ClearScreen();
        std::cout << "Current Time: " << currentCharacter->GetCalendar().GetTimeString() 
                  << " | Date: " << currentCharacter->GetCalendar().GetDateString() << std::endl;
        
        currentCharacter->GetPlanner().DisplaySchedule();
        
        std::cout << "\n=== DAILY PLANNER ===" << std::endl;
        std::cout << "1. Add Activity" << std::endl;
        std::cout << "2. Remove Activity" << std::endl;
        std::cout << "3. View Free Time" << std::endl;
        std::cout << "4. Clear Schedule" << std::endl;
        std::cout << "5. Back to Game Menu" << std::endl;
        std::cout << "====================" << std::endl;
        
        int choice = GetUserChoice(1, 5);
        
        switch (choice) {
            case 1: {
                std::cout << "\nSelect activity type:" << std::endl;
                std::cout << "1. Work/Study (2 hours)" << std::endl;
                std::cout << "2. Exercise (1 hour)" << std::endl;
                std::cout << "3. Social Activity (2 hours)" << std::endl;
                std::cout << "4. Rest/Sleep (8 hours)" << std::endl;
                std::cout << "5. Career Training (3 hours)" << std::endl;
                
                int activityType = GetUserChoice(1, 5);
                std::cout << "Enter start hour (6-22): ";
                int startHour = GetUserChoice(6, 22);
                
                std::shared_ptr<Activity> activity;
                
                switch (activityType) {
                    case 1:
                        activity = std::make_shared<Activity>("Work/Study", "Productive work time", startHour, 120,
                            [this]() {
                                currentCharacter->GetStats().ModifyStat("intelligence", 5);
                                currentCharacter->GetStats().ModifyStat("energy", -20);
                                std::cout << "Completed work/study session!" << std::endl;
                            });
                        break;
                    case 2:
                        activity = std::make_shared<Activity>("Exercise", "Physical fitness training", startHour, 60,
                            [this]() {
                                currentCharacter->GetStats().ModifyStat("fitness", 10);
                                currentCharacter->GetStats().ModifyStat("energy", -15);
                                currentCharacter->GetStats().ModifyStat("health", 5);
                                std::cout << "Completed exercise session!" << std::endl;
                            });
                        break;
                    case 3:
                        activity = std::make_shared<Activity>("Social Activity", "Spending time with friends", startHour, 120,
                            [this]() {
                                currentCharacter->GetStats().ModifyStat("charisma", 5);
                                currentCharacter->GetStats().ModifyStat("happiness", 10);
                                std::cout << "Had a great time socializing!" << std::endl;
                            });
                        break;
                    case 4:
                        activity = std::make_shared<Activity>("Rest/Sleep", "Restoring energy", startHour, 480,
                            [this]() {
                                currentCharacter->GetStats().ModifyStat("energy", 80);
                                currentCharacter->GetStats().ModifyStat("health", 10);
                                std::cout << "Feeling refreshed after rest!" << std::endl;
                            });
                        break;
                    case 5:
                        activity = std::make_shared<Activity>("Career Training", "Improving career skills", startHour, 180,
                            [this]() {
                                currentCharacter->GetStats().ModifyStat("creativity", 8);
                                currentCharacter->GetStats().ModifyStat("charisma", 5);
                                currentCharacter->AddFame(2);
                                std::cout << "Career training completed!" << std::endl;
                            });
                        break;
                }
                
                if (activity) {
                    currentCharacter->GetPlanner().AddActivity(activity);
                }
                break;
            }
            case 2: {
                currentCharacter->GetPlanner().DisplaySchedule();
                std::cout << "Enter activity index to remove: ";
                int index = GetUserChoice(0, static_cast<int>(currentCharacter->GetPlanner().GetAllActivities().size()) - 1);
                currentCharacter->GetPlanner().RemoveActivity(index);
                break;
            }
            case 3:
                currentCharacter->GetPlanner().DisplayFreeTime();
                PauseForUser();
                break;
            case 4:
                currentCharacter->GetPlanner().ClearSchedule();
                PauseForUser();
                break;
            case 5:
                inPlanner = false;
                break;
        }
    }
}

void MenuSystem::ShowCareerMenu() {
    if (!currentCharacter) return;
    
    std::cout << "\n=== CAREER MENU ===" << std::endl;
    std::cout << "Current Career: " << currentCharacter->GetCareer().GetJobTitle() << std::endl;
    std::cout << "1. Actor Career" << std::endl;
    std::cout << "2. Singer Career" << std::endl;
    std::cout << "3. Sports Career" << std::endl;
    std::cout << "4. Writer Career" << std::endl;
    std::cout << "5. Back to Game Menu" << std::endl;
    std::cout << "==================" << std::endl;
    
    int choice = GetUserChoice(1, 5);
    
    switch (choice) {
        case 1:
            ShowActorCareerMenu();
            break;
        case 2:
            ShowSingerCareerMenu();
            break;
        case 3:
            ShowSportsCareerMenu();
            break;
        case 4:
            ShowWriterCareerMenu();
            break;
        case 5:
            break;
    }
}

void MenuSystem::ShowActorCareerMenu() {
    ActorCareer actor;
    
    std::cout << "\n=== ACTOR CAREER ===" << std::endl;
    std::cout << "1. Take Acting Class (£100)" << std::endl;
    std::cout << "2. Audition for Role" << std::endl;
    std::cout << "3. Perform Current Role" << std::endl;
    std::cout << "4. Random Career Event" << std::endl;
    std::cout << "5. Back to Career Menu" << std::endl;
    std::cout << "====================" << std::endl;
    
    int choice = GetUserChoice(1, 5);
    
    switch (choice) {
        case 1:
            if (currentCharacter->GetFinances().GetBalance() >= 100) {
                currentCharacter->GetFinances().Spend(100);
                actor.Train();
                currentCharacter->GetStats().ModifyStat("charisma", 5);
                currentCharacter->GetStats().ModifyStat("creativity", 3);
            } else {
                std::cout << "Not enough money for acting class!" << std::endl;
            }
            PauseForUser();
            break;
        case 2: {
            Role role = {"Indie Film", 50, 5000, 30};
            if (actor.Audition(role)) {
                currentCharacter->AddFame(role.fameReward);
                currentCharacter->GetFinances().Earn(role.pay);
            }
            PauseForUser();
            break;
        }
        case 3:
            actor.Perform();
            PauseForUser();
            break;
        case 4:
            actor.TriggerEvent();
            PauseForUser();
            break;
        case 5:
            break;
    }
}

void MenuSystem::ShowSingerCareerMenu() {
    SingerCareer singer;
    
    std::cout << "\n=== SINGER CAREER ===" << std::endl;
    std::cout << "1. Voice Training (£80)" << std::endl;
    std::cout << "2. Write Song" << std::endl;
    std::cout << "3. Perform at Venue" << std::endl;
    std::cout << "4. Record Album" << std::endl;
    std::cout << "5. Back to Career Menu" << std::endl;
    std::cout << "=====================" << std::endl;
    
    int choice = GetUserChoice(1, 5);
    
    switch (choice) {
        case 1:
            if (currentCharacter->GetFinances().GetBalance() >= 80) {
                currentCharacter->GetFinances().Spend(80);
                singer.Train();
                currentCharacter->GetStats().ModifyStat("creativity", 7);
                currentCharacter->GetStats().ModifyStat("charisma", 4);
            } else {
                std::cout << "Not enough money for voice training!" << std::endl;
            }
            PauseForUser();
            break;
        case 2:
            singer.WriteSong();
            currentCharacter->GetStats().ModifyStat("creativity", 10);
            PauseForUser();
            break;
        case 3:
            singer.Perform();
            currentCharacter->AddFame(5);
            currentCharacter->GetFinances().Earn(200);
            PauseForUser();
            break;
        case 4:
            singer.RecordAlbum();
            currentCharacter->AddFame(20);
            currentCharacter->GetFinances().Earn(2000);
            PauseForUser();
            break;
        case 5:
            break;
    }
}

void MenuSystem::ShowSportsCareerMenu() {
    SportsCareer sports;
    
    std::cout << "\n=== SPORTS CAREER ===" << std::endl;
    std::cout << "1. Physical Training" << std::endl;
    std::cout << "2. Practice Skills" << std::endl;
    std::cout << "3. Compete in Match" << std::endl;
    std::cout << "4. Sign Sponsorship Deal" << std::endl;
    std::cout << "5. Back to Career Menu" << std::endl;
    std::cout << "=====================" << std::endl;
    
    int choice = GetUserChoice(1, 5);
    
    switch (choice) {
        case 1:
            sports.Train();
            currentCharacter->GetStats().ModifyStat("fitness", 15);
            currentCharacter->GetStats().ModifyStat("health", 5);
            PauseForUser();
            break;
        case 2:
            sports.PracticeSkills();
            currentCharacter->GetStats().ModifyStat("fitness", 8);
            PauseForUser();
            break;
        case 3:
            sports.Compete();
            currentCharacter->AddFame(10);
            currentCharacter->GetFinances().Earn(1500);
            PauseForUser();
            break;
        case 4:
            sports.SignSponsorship();
            currentCharacter->AddFame(15);
            currentCharacter->GetFinances().Earn(5000);
            PauseForUser();
            break;
        case 5:
            break;
    }
}

void MenuSystem::ShowWriterCareerMenu() {
    WriterCareer writer;
    
    std::cout << "\n=== WRITER CAREER ===" << std::endl;
    std::cout << "1. Research Topic" << std::endl;
    std::cout << "2. Write Article" << std::endl;
    std::cout << "3. Submit to Publisher" << std::endl;
    std::cout << "4. Attend Literary Event" << std::endl;
    std::cout << "5. Back to Career Menu" << std::endl;
    std::cout << "=====================" << std::endl;
    
    int choice = GetUserChoice(1, 5);
    
    switch (choice) {
        case 1:
            writer.Research();
            currentCharacter->GetStats().ModifyStat("intelligence", 8);
            currentCharacter->GetStats().ModifyStat("creativity", 5);
            PauseForUser();
            break;
        case 2:
            writer.Write();
            currentCharacter->GetStats().ModifyStat("creativity", 12);
            PauseForUser();
            break;
        case 3:
            writer.Submit();
            currentCharacter->AddFame(8);
            currentCharacter->GetFinances().Earn(800);
            PauseForUser();
            break;
        case 4:
            writer.AttendEvent();
            currentCharacter->GetStats().ModifyStat("charisma", 6);
            currentCharacter->AddFame(3);
            PauseForUser();
            break;
        case 5:
            break;
    }
}

void MenuSystem::ShowLoadGameMenu() {
    auto savedCharacters = database->GetSavedCharacters();
    
    if (savedCharacters.empty()) {
        std::cout << "No saved characters found." << std::endl;
        PauseForUser();
        return;
    }
    
    std::cout << "\n=== LOAD GAME ===" << std::endl;
    for (size_t i = 0; i < savedCharacters.size(); ++i) {
        std::cout << (i + 1) << ". " << savedCharacters[i] << std::endl;
    }
    std::cout << (savedCharacters.size() + 1) << ". Back to Main Menu" << std::endl;
    std::cout << "=================" << std::endl;
    
    int choice = GetUserChoice(1, static_cast<int>(savedCharacters.size()) + 1);
    
    if (choice <= static_cast<int>(savedCharacters.size())) {
        std::string characterName = savedCharacters[choice - 1];
        currentCharacter = std::make_unique<Character>(characterName, "Unknown", 2000);
        
        if (database->LoadCharacter(*currentCharacter, characterName)) {
            std::cout << "Character loaded successfully!" << std::endl;
        } else {
            std::cout << "Failed to load character." << std::endl;
            currentCharacter.reset();
        }
        PauseForUser();
    }
}

void MenuSystem::ShowSaveGameMenu() {
    if (!currentCharacter) {
        std::cout << "No character to save!" << std::endl;
        PauseForUser();
        return;
    }
    
    if (database->SaveCharacter(*currentCharacter)) {
        std::cout << "Game saved successfully!" << std::endl;
    } else {
        std::cout << "Failed to save game." << std::endl;
    }
    PauseForUser();
}

std::unique_ptr<Character> MenuSystem::CreateNewCharacter() {
    ClearScreen();
    std::cout << "\n=== CHARACTER CREATION ===" << std::endl;
    
    std::string name = GetUserInput("Enter character name: ");
    
    std::cout << "\nSelect gender:" << std::endl;
    std::cout << "1. Male" << std::endl;
    std::cout << "2. Female" << std::endl;
    std::cout << "3. Non-binary" << std::endl;
    
    int genderChoice = GetUserChoice(1, 3);
    std::string gender;
    switch (genderChoice) {
        case 1: gender = "Male"; break;
        case 2: gender = "Female"; break;
        case 3: gender = "Non-binary"; break;
    }
    
    std::cout << "\nEnter birth year (1980-2006): ";
    int birthYear = GetUserChoice(1980, 2006);
    
    auto character = std::make_unique<Character>(name, gender, birthYear);
    
    std::cout << "\nCharacter created successfully!" << std::endl;
    character->DisplayStatus();
    PauseForUser();
    
    return character;
}

void MenuSystem::SimulateDay() {
    if (!currentCharacter) return;
    
    std::cout << "\n=== SIMULATING DAY ===" << std::endl;
    std::cout << "Starting time: " << currentCharacter->GetCalendar().GetTimeString() << std::endl;
    
    // Reset daily progress
    currentCharacter->GetPlanner().ResetDailyProgress();
    
    // Simulate hour by hour
    for (int hour = 6; hour < 24; ++hour) {
        currentCharacter->GetCalendar().SetTime(hour, 0);
        
        // Execute scheduled activities
        currentCharacter->GetPlanner().ExecuteActivitiesAtTime(hour, 0);
        
        // Random events
        if (rand() % 10 == 0) { // 10% chance
            std::vector<std::string> events = {
                "Found £20 on the street!",
                "Met an interesting person",
                "Had a great idea",
                "Felt a bit under the weather"
            };
            
            std::string event = events[rand() % events.size()];
            std::cout << "Random event: " << event << std::endl;
            
            if (event.find("£20") != std::string::npos) {
                currentCharacter->GetFinances().Earn(20);
            } else if (event.find("under the weather") != std::string::npos) {
                currentCharacter->GetStats().ModifyStat("health", -5);
            }
        }
    }
    
    // End of day processing
    currentCharacter->DailyUpdate();
    currentCharacter->GetCalendar().AdvanceToNextDay();
    
    std::cout << "\nDay completed!" << std::endl;
    std::cout << "New date: " << currentCharacter->GetCalendar().GetDateString() << std::endl;
    
    currentCharacter->DisplayStatus();
    PauseForUser();
}

int MenuSystem::GetUserChoice(int minChoice, int maxChoice) {
    int choice;
    while (true) {
        std::cin >> choice;
        
        if (std::cin.fail() || choice < minChoice || choice > maxChoice) {
            std::cin.clear();
            std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
            std::cout << "Invalid choice. Please enter a number between " 
                      << minChoice << " and " << maxChoice << ": ";
        } else {
            std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
            return choice;
        }
    }
}

std::string MenuSystem::GetUserInput(const std::string& prompt) {
    std::cout << prompt;
    std::string input;
    std::getline(std::cin, input);
    return input;
}

void MenuSystem::PauseForUser() {
    std::cout << "\nPress Enter to continue...";
    std::cin.get();
}

void MenuSystem::ClearScreen() {
    // Cross-platform screen clearing
    #ifdef _WIN32
        system("cls");
    #else
        system("clear");
    #endif
}
