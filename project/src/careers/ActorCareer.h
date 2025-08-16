#pragma once
#include <string>
#include <vector>

struct Role {
    std::string title;
    int fameReward;
    int pay;
    int skillRequirement;
};

class ActorCareer {
public:
    ActorCareer();
    
    void Train();
    bool Audition(const Role& role);
    void Perform();
    void TriggerEvent();
    
    int GetSkill() const { return actingSkill; }
    int GetFame() const { return fame; }
    int GetFans() const { return fans; }
    
    std::vector<Role> GetAvailableRoles() const;
    
private:
    int actingSkill;
    int fame;
    int fans;
    Role currentRole;
    bool hasRole;
    
    std::vector<Role> availableRoles;
    void InitializeRoles();
};
