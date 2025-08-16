#include "Career.h"
#include <iostream>

Career::Career() : jobTitle("Unemployed"), salary(0), level(0), performance(50) {
}

void Career::SetJob(const std::string& title, int startingSalary) {
    jobTitle = title;
    salary = startingSalary;
    level = 1;
    performance = 50;
    std::cout << "Started new job: " << title << " with salary £" << salary << std::endl;
}

void Career::Promote() {
    level++;
    salary = static_cast<int>(salary * 1.2);
    std::cout << "Promoted to level " << level << "! New salary: £" << salary << std::endl;
}

void Career::Demote() {
    if (level > 1) {
        level--;
        salary = static_cast<int>(salary * 0.9);
        std::cout << "Demoted to level " << level << ". New salary: £" << salary << std::endl;
    }
}

void Career::WorkDay() {
    performance += (rand() % 10 - 5); // Random performance change
    if (performance > 100) performance = 100;
    if (performance < 0) performance = 0;
    
    std::cout << "Completed work day. Performance: " << performance << std::endl;
}

void Career::DisplayCareer() const {
    std::cout << "Job: " << jobTitle << std::endl;
    std::cout << "Level: " << level << std::endl;
    std::cout << "Salary: £" << salary << std::endl;
    std::cout << "Performance: " << performance << std::endl;
}
