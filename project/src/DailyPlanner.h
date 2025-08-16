#pragma once
#include <vector>
#include <string>
#include <functional>
#include <memory>

struct Activity {
    std::string name;
    std::string description;
    int startHour;
    int durationMinutes;
    std::function<void()> onExecute;
    bool completed;
    
    Activity(const std::string& name, const std::string& desc, int hour, int duration, std::function<void()> func)
        : name(name), description(desc), startHour(hour), durationMinutes(duration), onExecute(func), completed(false) {}
};

class DailyPlanner {
public:
    DailyPlanner();
    
    void AddActivity(std::shared_ptr<Activity> activity);
    void RemoveActivity(int index);
    void ClearSchedule();
    
    void DisplaySchedule() const;
    void DisplayFreeTime() const;
    
    std::vector<std::shared_ptr<Activity>> GetActivitiesForHour(int hour) const;
    bool HasActivityAtTime(int hour) const;
    
    void ExecuteActivitiesAtTime(int hour, int minute);
    void ResetDailyProgress();
    
    const std::vector<std::shared_ptr<Activity>>& GetAllActivities() const { return activities; }
    
private:
    std::vector<std::shared_ptr<Activity>> activities;
    
    void SortActivitiesByTime();
    bool IsTimeSlotFree(int hour, int duration) const;
};
