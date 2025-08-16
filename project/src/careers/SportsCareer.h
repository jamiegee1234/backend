#pragma once
#include <string>
#include <vector>

enum class SportType {
    FOOTBALL,
    BASKETBALL,
    TENNIS,
    SWIMMING,
    ATHLETICS
};

struct Competition {
    std::string name;
    int difficulty;
    int prizePool;
    int fameReward;
};

class SportsCareer {
public:
    SportsCareer();
    
    void Train();
    void PracticeSkills();
    void Compete();
    void SignSponsorship();
    void TriggerEvent();
    
    int GetSkill() const { return athleticSkill; }
    int GetFame() const { return fame; }
    int GetFans() const { return fans; }
    SportType GetSport() const { return sport; }
    
private:
    SportType sport;
    int athleticSkill;
    int mentalToughness;
    int fame;
    int fans;
    int injuries;
    
    std::vector<Competition> competitions;
    void InitializeCompetitions();
    std::string GetSportName() const;
};
