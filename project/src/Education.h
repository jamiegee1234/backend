#pragma once
#include <string>
#include <vector>

class Education {
public:
    Education();
    
    void EnrollInSchool(const std::string& schoolName);
    void Graduate(const std::string& level);
    void AddGrade(float score);
    
    std::string GetCurrentLevel() const { return educationLevel; }
    std::string GetCurrentSchool() const { return currentSchool; }
    float GetGPA() const;
    
    void DisplayEducation() const;
    
private:
    std::string currentSchool;
    std::string educationLevel;
    std::vector<float> grades;
};
