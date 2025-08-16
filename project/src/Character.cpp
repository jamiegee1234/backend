#include "Character.h"
#include <iostream>
#include <iomanip>

Character::Character(const std::string& name, const std::string& gender, int birthYear)
    : name(name), gender(gender), birthYear(birthYear), alive(true), fame(0) {
}

void Character::AgeUp() {
    // Age-related stat changes
    if (GetAge(2024) > 30) {
        stats.ModifyStat("fitness", -1);
    }
    if (GetAge(2024) > 50) {
        stats.ModifyStat("health", -2);
    }
}

void Character::DailyUpdate() {
    // Daily stat decay
    stats.ModifyStat("energy", -10);
    stats.ModifyStat("hygiene", -5);
    stats.ModifyStat("hunger", -15);
    
    // Ensure stats don't go below 0
    stats.ClampStats();
}

void Character::ApplyLifeEvent(const std::string& event) {
    std::cout << "Life event: " << event << std::endl;
    
    if (event == "promotion") {
        career.Promote();
        stats.ModifyStat("happiness", 20);
    } else if (event == "illness") {
        stats.ModifyStat("health", -30);
        stats.ModifyStat("energy", -20);
    } else if (event == "lottery_win") {
        finances.Earn(10000);
        stats.ModifyStat("happiness", 50);
    }
}

void Character::DisplayStatus() const {
    std::cout << "\n=== CHARACTER STATUS ===" << std::endl;
    std::cout << "Name: " << name << " (" << gender << ")" << std::endl;
    std::cout << "Age: " << GetAge(2024) << std::endl;
    std::cout << "Fame: " << fame << std::endl;
    std::cout << "Money: £" << finances.GetBalance() << std::endl;
    
    std::cout << "\n--- Stats ---" << std::endl;
    stats.DisplayStats();
    
    std::cout << "\n--- Career ---" << std::endl;
    std::cout << "Job: " << career.GetJobTitle() << std::endl;
    std::cout << "Salary: £" << career.GetSalary() << std::endl;
    std::cout << "Level: " << career.GetLevel() << std::endl;
    
    std::cout << "\n--- Education ---" << std::endl;
    std::cout << "Level: " << education.GetCurrentLevel() << std::endl;
    
    std::cout << "=========================" << std::endl;
}
