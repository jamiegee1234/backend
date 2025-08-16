#include "ActorCareer.h"
#include <iostream>
#include <cstdlib>
#include <ctime>

ActorCareer::ActorCareer() : actingSkill(10), fame(0), fans(0), hasRole(false) {
    std::srand(static_cast<unsigned>(std::time(nullptr)));
    InitializeRoles();
}

void ActorCareer::InitializeRoles() {
    availableRoles = {
        {"Student Film", 5, 100, 5},
        {"Commercial", 15, 500, 20},
        {"TV Show Episode", 25, 1500, 35},
        {"Indie Film", 50, 5000, 50},
        {"Major TV Series", 100, 15000, 70},
        {"Blockbuster Movie", 200, 50000, 85}
    };
}

void ActorCareer::Train() {
    actingSkill += 5;
    std::cout << "You practiced acting techniques and improved your craft." << std::endl;
    std::cout << "Acting skill increased to: " << actingSkill << std::endl;
}

bool ActorCareer::Audition(const Role& role) {
    std::cout << "\nAuditioning for: " << role.title << std::endl;
    std::cout << "Required skill level: " << role.skillRequirement << std::endl;
    std::cout << "Your skill level: " << actingSkill << std::endl;
    
    // Calculate success chance based on skill
    int successChance = std::min(90, actingSkill * 2);
    int roll = std::rand() % 100;
    
    if (roll < successChance) {
        currentRole = role;
        hasRole = true;
        std::cout << "Congratulations! You got the role in " << role.title << "!" << std::endl;
        std::cout << "Payment: £" << role.pay << " | Fame reward: " << role.fameReward << std::endl;
        return true;
    } else {
        std::cout << "Unfortunately, you didn't get the role. Keep practicing!" << std::endl;
        return false;
    }
}

void ActorCareer::Perform() {
    if (!hasRole) {
        std::cout << "You don't have a role to perform. Try auditioning first!" << std::endl;
        return;
    }
    
    std::cout << "\nPerforming in: " << currentRole.title << std::endl;
    
    // Performance quality based on skill
    int performanceQuality = std::min(100, actingSkill + (std::rand() % 20 - 10));
    
    if (performanceQuality >= 80) {
        std::cout << "Outstanding performance! Critics are raving!" << std::endl;
        fame += currentRole.fameReward * 1.5;
        fans += currentRole.fameReward * 20;
    } else if (performanceQuality >= 60) {
        std::cout << "Good performance. The audience enjoyed it." << std::endl;
        fame += currentRole.fameReward;
        fans += currentRole.fameReward * 15;
    } else {
        std::cout << "Mediocre performance. Room for improvement." << std::endl;
        fame += currentRole.fameReward * 0.5;
        fans += currentRole.fameReward * 10;
    }
    
    std::cout << "Fame gained: " << currentRole.fameReward << " | Total fame: " << fame << std::endl;
    std::cout << "New fans: " << currentRole.fameReward * 15 << " | Total fans: " << fans << std::endl;
    
    hasRole = false; // Role completed
}

void ActorCareer::TriggerEvent() {
    std::vector<std::string> events = {
        "Positive media buzz about your latest performance!",
        "Paparazzi scandal - your reputation takes a hit.",
        "Won a minor acting award!",
        "Interviewed on a popular talk show.",
        "Rumored to be dating a co-star.",
        "Method acting preparation impresses directors."
    };
    
    std::string event = events[std::rand() % events.size()];
    std::cout << "\nCareer Event: " << event << std::endl;
    
    if (event.find("Positive") != std::string::npos || event.find("award") != std::string::npos) {
        fame += 15;
        fans += 100;
        std::cout << "Fame and fan base increased!" << std::endl;
    } else if (event.find("scandal") != std::string::npos) {
        fame -= 10;
        fans -= 50;
        std::cout << "Fame and fan base decreased." << std::endl;
    } else if (event.find("talk show") != std::string::npos) {
        fame += 8;
        fans += 75;
        std::cout << "Great publicity! Fame increased." << std::endl;
    }
    
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

std::vector<Role> ActorCareer::GetAvailableRoles() const {
    std::vector<Role> suitable;
    for (const auto& role : availableRoles) {
        if (actingSkill >= role.skillRequirement - 10) { // Allow some stretch roles
            suitable.push_back(role);
        }
    }
    return suitable;
}
