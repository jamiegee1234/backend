#include "DailyPlanner.h"
#include <iostream>
#include <algorithm>
#include <iomanip>

DailyPlanner::DailyPlanner() {
}

void DailyPlanner::AddActivity(std::shared_ptr<Activity> activity) {
    if (IsTimeSlotFree(activity->startHour, activity->durationMinutes)) {
        activities.push_back(activity);
        SortActivitiesByTime();
        std::cout << "Added activity: " << activity->name << " at " << activity->startHour << ":00" << std::endl;
    } else {
        std::cout << "Time slot conflict! Cannot add activity: " << activity->name << std::endl;
    }
}

void DailyPlanner::RemoveActivity(int index) {
    if (index >= 0 && index < static_cast<int>(activities.size())) {
        std::cout << "Removed activity: " << activities[index]->name << std::endl;
        activities.erase(activities.begin() + index);
    }
}

void DailyPlanner::ClearSchedule() {
    activities.clear();
    std::cout << "Schedule cleared." << std::endl;
}

void DailyPlanner::DisplaySchedule() const {
    std::cout << "\n=== DAILY SCHEDULE ===" << std::endl;
    
    if (activities.empty()) {
        std::cout << "No activities scheduled." << std::endl;
        return;
    }
    
    for (size_t i = 0; i < activities.size(); ++i) {
        const auto& activity = activities[i];
        int endHour = activity->startHour + (activity->durationMinutes / 60);
        int endMinute = activity->durationMinutes % 60;
        
        std::cout << "[" << i << "] " << std::setfill('0') << std::setw(2) << activity->startHour << ":00 - "
                  << std::setfill('0') << std::setw(2) << endHour << ":"
                  << std::setfill('0') << std::setw(2) << endMinute << " | "
                  << activity->name;
        
        if (activity->completed) {
            std::cout << " [COMPLETED]";
        }
        
        std::cout << std::endl;
        std::cout << "    " << activity->description << std::endl;
    }
    std::cout << "======================" << std::endl;
}

void DailyPlanner::DisplayFreeTime() const {
    std::cout << "\n=== FREE TIME SLOTS ===" << std::endl;
    
    std::vector<bool> occupied(24, false);
    
    // Mark occupied hours
    for (const auto& activity : activities) {
        int duration = (activity->durationMinutes + 59) / 60; // Round up to hours
        for (int h = activity->startHour; h < activity->startHour + duration && h < 24; ++h) {
            occupied[h] = true;
        }
    }
    
    // Display free slots
    for (int hour = 6; hour < 23; ++hour) {
        if (!occupied[hour]) {
            std::cout << std::setfill('0') << std::setw(2) << hour << ":00 - "
                      << std::setfill('0') << std::setw(2) << (hour + 1) << ":00 [FREE]" << std::endl;
        }
    }
    std::cout << "=======================" << std::endl;
}

std::vector<std::shared_ptr<Activity>> DailyPlanner::GetActivitiesForHour(int hour) const {
    std::vector<std::shared_ptr<Activity>> result;
    
    for (const auto& activity : activities) {
        if (activity->startHour == hour) {
            result.push_back(activity);
        }
    }
    
    return result;
}

bool DailyPlanner::HasActivityAtTime(int hour) const {
    return !GetActivitiesForHour(hour).empty();
}

void DailyPlanner::ExecuteActivitiesAtTime(int hour, int minute) {
    for (auto& activity : activities) {
        if (activity->startHour == hour && minute == 0 && !activity->completed) {
            std::cout << "\n>>> Executing: " << activity->name << " <<<" << std::endl;
            if (activity->onExecute) {
                activity->onExecute();
            }
            activity->completed = true;
        }
    }
}

void DailyPlanner::ResetDailyProgress() {
    for (auto& activity : activities) {
        activity->completed = false;
    }
}

void DailyPlanner::SortActivitiesByTime() {
    std::sort(activities.begin(), activities.end(),
              [](const std::shared_ptr<Activity>& a, const std::shared_ptr<Activity>& b) {
                  return a->startHour < b->startHour;
              });
}

bool DailyPlanner::IsTimeSlotFree(int hour, int durationMinutes) const {
    int endHour = hour + (durationMinutes + 59) / 60; // Round up
    
    for (const auto& activity : activities) {
        int activityEndHour = activity->startHour + (activity->durationMinutes + 59) / 60;
        
        // Check for overlap
        if (!(endHour <= activity->startHour || hour >= activityEndHour)) {
            return false;
        }
    }
    
    return true;
}
