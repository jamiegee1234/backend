#pragma once
#include <string>

class Career {
public:
    Career();
    
    void SetJob(const std::string& title, int startingSalary);
    void Promote();
    void Demote();
    void WorkDay();
    
    std::string GetJobTitle() const { return jobTitle; }
    int GetSalary() const { return salary; }
    int GetLevel() const { return level; }
    int GetPerformance() const { return performance; }
    
    void DisplayCareer() const;
    
private:
    std::string jobTitle;
    int salary;
    int level;
    int performance;
};
