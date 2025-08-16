#include "SportsCareer.h"
#include <iostream>
#include <cstdlib>
#include <ctime>

SportsCareer::SportsCareer() : sport(SportType::FOOTBALL), athleticSkill(20), mentalToughness(15), 
                               fame(0), fans(0), injuries(0) {
    std::srand(static_cast<unsigned>(std::time(nullptr)));
    
    // Randomly assign sport
    sport = static_cast<SportType>(std::rand() % 5);
    InitializeCompetitions();
}

void SportsCareer::InitializeCompetitions() {
    competitions = {
        {"Local Tournament", 30, 500, 10},
        {"Regional Championship", 50, 2000, 25},
        {"National Competition", 70, 10000, 50},
        {"International Event", 85, 50000, 100},
        {"World Championship", 95, 200000, 200}
    };
}

std::string SportsCareer::GetSportName() const {
    switch (sport) {
        case SportType::FOOTBALL: return "Football";
        case SportType::BASKETBALL: return "Basketball";
        case SportType::TENNIS: return "Tennis";
        case SportType::SWIMMING: return "Swimming";
        case SportType::ATHLETICS: return "Athletics";
        default: return "Unknown";
    }
}

void SportsCareer::Train() {
    std::cout << "\nIntense training session for " << GetSportName() << "!" << std::endl;
    
    athleticSkill += 8;
    mentalToughness += 3;
    
    // Small chance of injury during intense training
    if (std::rand() % 20 == 0) {
        injuries++;
        athleticSkill -= 5;
        std::cout << "You suffered a minor injury during training!" << std::endl;
        std::cout << "Injuries: " << injuries << std::endl;
    } else {
        std::cout << "Great training session!" << std::endl;
    }
    
    std::cout << "Athletic skill: " << athleticSkill << std::endl;
    std::cout << "Mental toughness: " << mentalToughness << std::endl;
}

void SportsCareer::PracticeSkills() {
    std::cout << "\nPracticing " << GetSportName() << " techniques..." << std::endl;
    
    athleticSkill += 5;
    mentalToughness += 2;
    
    std::cout << "Skill practice completed!" << std::endl;
    std::cout << "Athletic skill: " << athleticSkill << std::endl;
    std::cout << "Mental toughness: " << mentalToughness << std::endl;
}

void SportsCareer::Compete() {
    // Find suitable competition based on skill level
    Competition* suitableComp = nullptr;
    for (auto& comp : competitions) {
        if (athleticSkill >= comp.difficulty - 20) {
            suitableComp = &comp;
            break;
        }
    }
    
    if (!suitableComp) {
        std::cout << "You need more training before competing!" << std::endl;
        return;
    }
    
    std::cout << "\nCompeting in: " << suitableComp->name << std::endl;
    std::cout << "Difficulty: " << suitableComp->difficulty << std::endl;
    
    int performanceScore = athleticSkill + mentalToughness + (std::rand() % 30 - 15);
    performanceScore -= injuries * 5; // Injuries affect performance
    
    if (performanceScore >= suitableComp->difficulty + 10) {
        std::cout << "VICTORY! Outstanding performance!" << std::endl;
        fame += suitableComp->fameReward * 1.5;
        fans += suitableComp->fameReward * 25;
        std::cout << "Prize money: £" << suitableComp->prizePool << std::endl;
    } else if (performanceScore >= suitableComp->difficulty) {
        std::cout << "Good performance! You placed well." << std::endl;
        fame += suitableComp->fameReward;
        fans += suitableComp->fameReward * 15;
        std::cout << "Prize money: £" << suitableComp->prizePool / 2 << std::endl;
    } else {
        std::cout << "Disappointing result. Keep training!" << std::endl;
        fame += suitableComp->fameReward / 3;
        fans += suitableComp->fameReward * 5;
    }
    
    athleticSkill += 2; // Competition experience
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

void SportsCareer::SignSponsorship() {
    if (fame < 50) {
        std::cout << "You need more fame to attract sponsors!" << std::endl;
        return;
    }
    
    std::vector<std::string> sponsors = {
        "SportsTech Pro", "Athletic Gear Co", "Performance Plus", 
        "Champion Sports", "Elite Athletics", "Victory Wear"
    };
    
    std::string sponsor = sponsors[std::rand() % sponsors.size()];
    int dealValue = fame * 100 + (std::rand() % 5000);
    
    std::cout << "\nSigned sponsorship deal with " << sponsor << "!" << std::endl;
    std::cout << "Deal value: £" << dealValue << std::endl;
    
    fame += 20;
    fans += 150;
    
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}

void SportsCareer::TriggerEvent() {
    std::vector<std::string> events = {
        "Featured on sports magazine cover!",
        "Broke a personal record in training!",
        "Invited to train with professional team!",
        "Won 'Rising Star' award!",
        "Appeared on sports talk show!",
        "Signed with top-tier coach!",
        "Selected for national team trials!"
    };
    
    std::string event = events[std::rand() % events.size()];
    std::cout << "\nSports Career Event: " << event << std::endl;
    
    if (event.find("magazine") != std::string::npos || event.find("award") != std::string::npos) {
        fame += 40;
        fans += 300;
        std::cout << "Major boost to your reputation!" << std::endl;
    } else if (event.find("record") != std::string::npos) {
        athleticSkill += 10;
        fame += 25;
        fans += 200;
        std::cout << "Your skills and reputation improved!" << std::endl;
    } else if (event.find("national team") != std::string::npos) {
        fame += 60;
        fans += 500;
        std::cout << "Huge honor! National recognition!" << std::endl;
    } else {
        fame += 20;
        fans += 150;
        std::cout << "Positive career development!" << std::endl;
    }
    
    std::cout << "Current fame: " << fame << " | Current fans: " << fans << std::endl;
}
