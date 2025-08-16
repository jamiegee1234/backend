#include "Education.h"
#include <iostream>
#include <numeric>

Education::Education() : educationLevel("None") {
}

void Education::EnrollInSchool(const std::string& schoolName) {
    currentSchool = schoolName;
    std::cout << "Enrolled in: " << schoolName << std::endl;
}

void Education::Graduate(const std::string& level) {
    educationLevel = level;
    std::cout << "Graduated from " << level << " level education!" << std::endl;
}

void Education::AddGrade(float score) {
    grades.push_back(score);
    std::cout << "Received grade: " << score << std::endl;
}

float Education::GetGPA() const {
    if (grades.empty()) return 0.0f;
    
    float sum = std::accumulate(grades.begin(), grades.end(), 0.0f);
    return sum / grades.size();
}

void Education::DisplayEducation() const {
    std::cout << "Education Level: " << educationLevel << std::endl;
    if (!currentSchool.empty()) {
        std::cout << "Current School: " << currentSchool << std::endl;
    }
    if (!grades.empty()) {
        std::cout << "GPA: " << GetGPA() << std::endl;
    }
}
