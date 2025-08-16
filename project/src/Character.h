#pragma once
#include <string>
#include <memory>
#include "Stats.h"
#include "Traits.h"
#include "Education.h"
#include "Career.h"
#include "Finance.h"
#include "RelationshipManager.h"
#include "Calendar.h"
#include "DailyPlanner.h"

class Character {
public:
    Character(const std::string& name, const std::string& gender, int birthYear);
    ~Character() = default;

    // Core lifecycle methods
    void AgeUp();
    void DailyUpdate();
    void ApplyLifeEvent(const std::string& event);
    void DisplayStatus() const;

    // Accessors
    const std::string& GetName() const { return name; }
    const std::string& GetGender() const { return gender; }
    int GetAge(int currentYear) const { return currentYear - birthYear; }
    int getBirthYear() const { return birthYear; }
    bool IsAlive() const { return alive; }

    // System accessors
    Stats& GetStats() { return stats; }
    const Stats& GetStats() const { return stats; }
    Traits& GetTraits() { return traits; }
    const Traits& GetTraits() const { return traits; }
    Education& GetEducation() { return education; }
    const Education& GetEducation() const { return education; }
    Career& GetCareer() { return career; }
    const Career& GetCareer() const { return career; }
    Finance& GetFinances() { return finances; }
    const Finance& GetFinances() const { return finances; }
    RelationshipManager& GetRelationships() { return relationships; }
    const RelationshipManager& GetRelationships() const { return relationships; }
    Calendar& GetCalendar() { return calendar; }
    const Calendar& GetCalendar() const { return calendar; }
    DailyPlanner& GetPlanner() { return planner; }
    const DailyPlanner& GetPlanner() const { return planner; }

    // Fame and money for special careers
    void SetFame(int newFame) { fame = newFame; }
    int GetFame() const { return fame; }
    void AddFame(int amount) { fame += amount; }

private:
    std::string name;
    std::string gender;
    int birthYear;
    bool alive;
    int fame;

    Stats stats;
    Traits traits;
    Education education;
    Career career;
    Finance finances;
    RelationshipManager relationships;
    Calendar calendar;
    DailyPlanner planner;
};
